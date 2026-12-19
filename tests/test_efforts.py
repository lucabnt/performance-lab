"""TEST-PROVE-01: aerobic tests made of efforts, with vectors computed by hand."""

import csv
import io
import zipfile
import pytest
from fastapi.testclient import TestClient
from cycling_test.api import create_app
from cycling_test.efforts import describe, suggest, measure

PHASES = [
    {'phase': 'warmup', 'duration_s': 300, 'target_w': 150},
    {'phase': 'effort', 'duration_s': 480},
    {'phase': 'recovery', 'duration_s': 600, 'target_w': 100},
    {'phase': 'effort', 'duration_s': 480},
    {'phase': 'cooldown', 'duration_s': 300, 'target_w': 100},
]
FTP = {'result': 'ftp_w', 'quantity': 'power', 'efforts': [1, 2], 'combine': 'mean', 'coefficient': 0.9}
FTHR = {
    'result': 'fthr_bpm',
    'quantity': 'hr',
    'efforts': [1, 2],
    'combine': 'mean',
    'coefficient': 1,
    'rounding': 'none',
}


def bands(channel, reference, uppers):
    return {
        'name': 'Sei zone ' + channel,
        'version': '1',
        'channel': channel,
        'reference': reference,
        'zones': [{'name': f'Z{i + 1}', 'upper': u, 'inclusive': True} for i, u in enumerate(uppers)]
        + [{'name': 'Z6', 'upper': None, 'inclusive': False}],
    }


SCHEMES = [bands('power', 'ftp_w', [55, 75, 90, 105, 120]), bands('hr', 'fthr_bpm', [85, 89, 94, 99, 106])]


@pytest.fixture
def lab(tmp_path):
    c = TestClient(create_app(tmp_path, token='t'))
    c.headers['X-Fuorigiri-Token'] = 't'

    def post(path, data, status=200, method='POST'):
        r = c.request(method, '/api/v1/' + path, json=data)
        assert r.status_code == status, r.text
        return r.json()

    org = post('organizations', {'name': 'Club sintetico'})
    athlete = post('athletes', {'organization_id': org['id'], 'name': 'Demo', 'surname': 'Atleta'})

    def protocol(version='1', calculations=(FTP, FTHR), parent=None, **extra):
        return post(
            'efforts/protocols',
            {
                'organization_id': org['id'],
                'name': '2 × 8 minuti',
                'code': '2X8',
                'version': version,
                'parent_id': parent,
                'reason': 'Nuovo calcolo' if parent else '',
                'phases': PHASES,
                'calculations': list(calculations),
                **extra,
            },
        )

    return c, post, org, athlete, protocol


def manual(post, athlete, p, rows, weight=None, status=200):
    return post(
        'efforts/tests',
        {
            'athlete_id': athlete['id'],
            'protocol_id': p['id'],
            'date': '2026-12-12',
            'settings': {'weight_kg': weight, 'weight_source': 'misurato'},
            'manual': rows,
        },
        status,
    )


def test_description_is_generated_from_the_choices():
    assert describe({**FTP, 'rounding': 'int'}) == (
        'FTP = 0,9 × media della potenza media delle prove 1 e 2, arrotondata all’intero'
    )
    assert describe(FTHR) == 'FTHR = media della FC media delle prove 1 e 2'


def test_manual_vectors_zones_and_missing_effort(lab):
    c, post, org, athlete, protocol = lab
    p = protocol(zone_schemes=SCHEMES)
    assert p['test_type'] == 'efforts' and p['definition']['points'] == []
    t = manual(post, athlete, p, [{'power_w': 250, 'hr_bpm': 172}, {'power_w': 240, 'hr_bpm': 176}])
    assert t['analysis']['ftp_w'] == 221 and t['analysis']['fthr_bpm'] == 174
    assert t['analysis']['map_w'] is None and t['historical'] is True
    t = manual(post, athlete, p, [{'power_w': 260, 'hr_bpm': 180}, {'power_w': 250, 'hr_bpm': 178}], weight=65.0)
    a = t['analysis']
    assert (a['ftp_w'], a['fthr_bpm'], round(a['ftp_wkg'], 2)) == (230, 179, 3.54)
    zones = {z['scheme']['channel']: [round(r['upper_value'], 2) for r in z['zones'][:5]] for z in a['zones']}
    assert zones['power'] == [126.5, 172.5, 207.0, 241.5, 276.0]
    assert zones['hr'] == [152.15, 159.31, 168.26, 177.21, 189.74]
    read = c.get(f"/api/v1/tests/{t['id']}/zones").json()['zones']
    assert {z['definition_source'] for z in read} == {'saved_test'}
    t = manual(post, athlete, p, [{'power_w': 250, 'hr_bpm': 172}, {'power_w': None, 'hr_bpm': 176}])
    a = t['analysis']
    assert a['ftp_w'] is None and a['fthr_bpm'] == 174
    assert next(z for z in a['zones'] if z['scheme']['channel'] == 'power')['zones'] == []
    assert any('FTP non calcolata' in w for w in a['warnings'])
    references = c.get(f"/api/v1/athletes/{athlete['id']}/references").json()['current']
    assert references['fthr_bpm']['status'] == 'provvisorio'
    # SOGLIA-UNICA-01: the FTP is threshold power by another method, so it fills the society zones.
    society = manual(
        post, athlete, protocol('2', parent=p['id']), [{'power_w': 250, 'hr_bpm': 172}, {'power_w': 240, 'hr_bpm': 176}]
    )
    a = society['analysis']
    assert a['zone_source'] == 'society' and a['ftp_w'] == 221
    power = next(z for z in a['zones'] if z['scheme']['channel'] == 'power')
    assert power['scheme']['reference'] == 'threshold_w' and power['reference_key'] == 'ftp_w'
    assert power['reference_value'] == 221 and power['zones']
    with zipfile.ZipFile(io.BytesIO(c.get('/api/v1/export/' + org['id']).content)) as z:
        rows = list(csv.DictReader(io.StringIO(z.read('extended/zones.csv').decode())))
    # The export names the method that gave the value, not only the reference asked by the scheme.
    used = {r['reference'] for r in rows if r['test_id'] == society['id'] and r['channel'] == 'power'}
    assert used == {'ftp_w'}
    assert not any(w.startswith('Zone watt non calcolate') for w in a['warnings'])


def test_protocol_choices_versions_and_other_routes(lab):
    c, post, org, athlete, protocol = lab
    first = protocol()
    for bad in (
        {**FTP, 'quantity': 'hr'},
        {**FTP, 'quantity': 'hr_max'},
        {**FTP, 'efforts': [1, 3]},
        {**FTP, 'combine': 'single'},
    ):
        r = c.post(
            '/api/v1/efforts/protocols',
            json={
                'organization_id': org['id'],
                'name': 'x',
                'code': 'BAD',
                'version': '1',
                'phases': PHASES,
                'calculations': [bad],
            },
        )
        assert r.status_code == 422, r.text
    best = protocol('2', [{**FTP, 'combine': 'max'}], parent=first['id'])
    t1 = manual(post, athlete, first, [{'power_w': 250}, {'power_w': 240}])
    t2 = manual(post, athlete, best, [{'power_w': 250}, {'power_w': 240}])
    assert t2['analysis']['ftp_w'] == 225
    assert t1['analysis']['comparison_key'] != t2['analysis']['comparison_key']
    r = c.post(
        '/api/v1/manual-tests',
        json={'athlete_id': athlete['id'], 'protocol_id': first['id'], 'date': '2026-12-12', 'settings': {}},
    )
    assert r.status_code != 200
    for fmt, magic in (('md', b'PK'), ('pdf', b'%PDF')):
        r = c.get(f"/api/v1/tests/{t1['id']}/report/{fmt}")
        assert r.status_code == 200 and r.content.startswith(magic), r.text
    history = c.get(f"/api/v1/history/{org['id']}?mode=tests").json()
    assert sorted(g['metrics']['ftp_w']['mean'] for g in history['groups'] if g['metrics']['ftp_w']['n']) == [221, 225]
    assert c.get(f"/api/v1/archive/{org['id']}/report/pdf").status_code == 200
    revised = c.put(
        f"/api/v1/efforts/tests/{t1['id']}",
        json={
            'athlete_id': athlete['id'],
            'protocol_id': first['id'],
            'date': '2026-12-12',
            'manual': [{'power_w': 260}, {'power_w': 240}],
            'revision': t1['revision'],
            'reason': 'Correzione lettura',
        },
    )
    assert revised.status_code == 200 and revised.json()['analysis']['ftp_w'] == 225


def trace_csv(missing=()):
    lines = ['t,power,hr,cadence']
    for t in range(0, 2161):
        if 300 <= t < 780:
            power, hr = 250, 170
        elif 1380 <= t < 1860:
            power, hr = 240, 172
        else:
            power, hr = (150 if t < 300 else 100), 130
        # One peak inside the first effort, a higher one during the recovery, none recorded at 1500 s.
        cadence = {400: 117, 1000: 130, 1500: ''}.get(t, 90)
        lines.append(f"{t},{'' if t in missing else power},{hr},{cadence}")
    return '\n'.join(lines).encode()


def test_trace_windows_suggested_confirmed_and_moved(lab):
    c, post, org, athlete, protocol = lab
    p = protocol()

    def upload(raw):
        r = c.post('/api/v1/traces', files={'file': ('prova.csv', raw, 'text/csv')})
        assert r.status_code == 200, r.text
        return r.json()['hash']

    def save(trace, windows, status=200):
        return post(
            'efforts/tests',
            {
                'athlete_id': athlete['id'],
                'protocol_id': p['id'],
                'date': '2026-12-12',
                'trace_hash': trace,
                'settings': {'weight_kg': 65, 'windows': windows},
            },
            status,
        )

    trace = upload(trace_csv())
    proposal = post('efforts/suggest', {'protocol_id': p['id'], 'trace_hash': trace})
    starts = [e['start_s'] for e in proposal['efforts']]
    assert starts == [300, 1380]
    t = save(trace, starts)
    a = t['analysis']
    assert [e['power_w'] for e in a['efforts']] == [250, 240]
    assert a['ftp_w'] == 221 and a['fthr_bpm'] == 171
    assert [e['cadence_max_rpm'] for e in a['efforts']] == [117, 90]
    assert t['settings']['effort_windows'] == [{'start_s': 300, 'end_s': 780}, {'start_s': 1380, 'end_s': 1860}]
    assert t['historical'] is False and all(z['zones'][0]['seconds'] is not None for z in a['zones'] if z['zones'])
    hr_zones = next(z for z in a['zones'] if z['scheme']['channel'] == 'hr')
    total = lambda key: sum(z['phase_seconds'][key] for z in hr_zones['zones']) + hr_zones['phase_unclassified_s'][key]
    # Only the two 480 s efforts count as time in zone; the other phases are kept apart.
    assert hr_zones['time_scope'] == 'efforts'
    assert sum(z['seconds'] for z in hr_zones['zones']) + hr_zones['unclassified_s'] == 960
    assert [total(k) for k in ('warmup', 'recovery', 'cooldown')] == [300, 600, 300]
    assert hr_zones['zones'][0]['seconds'] == 0 and hr_zones['zones'][0]['phase_seconds']['recovery'] == 600
    moved = save(trace, [360, 1380])
    assert moved['analysis']['efforts'][0]['power_w'] == pytest.approx((420 * 250 + 60 * 100) / 480)
    assert moved['settings']['windows'] == [360, 1380]
    gap = save(upload(trace_csv(missing=range(1400, 1430))), starts)
    e2 = gap['analysis']['efforts'][1]
    assert e2['power_coverage'] == pytest.approx(450 / 480) and e2['power_w'] is None
    assert gap['analysis']['ftp_w'] is None
    assert any('copertura potenza 93.8 %' in w for w in gap['analysis']['warnings'])
    r = c.post(
        '/api/v1/efforts/tests',
        json={
            'athlete_id': athlete['id'],
            'protocol_id': p['id'],
            'date': '2026-12-12',
            'trace_hash': trace,
            'settings': {'windows': [300, 600]},
        },
    )
    assert r.status_code != 200


def test_laps_suggest_starts_but_never_durations():
    samples = []
    for t in range(0, 2161):
        power = 250 if 300 <= t < 780 else 240 if 1380 <= t < 1860 else 100
        samples.append({'t': t, 'power': power, 'hr': 150})
    base = '2026-12-12T10:00:00+00:00'

    def at(s):
        return f'2026-12-12T10:{s // 60:02d}:{s % 60:02d}+00:00'

    # Effort 1 split in three laps, the file starting 14 s earlier at a similar power
    # (as in a real FIT); effort 2 closed by a lap after 317 s.
    for s in samples[286:300]:
        s['power'] = 240
    laps = [0, 286, 300, 320, 400, 780, 1380, 1697]
    trace = {
        'samples': samples,
        'started_at': base,
        'laps': [{'start': at(a), 'end': at(b)} for a, b in zip(laps, laps[1:] + [2160])],
    }
    spec = {'phases': PHASES}
    proposal = suggest(trace, spec)
    assert [(e['start_s'], e['source']) for e in proposal['efforts']] == [(300, 'lap'), (1380, 'lap')]
    efforts = measure(samples, spec, [300, 1380])
    assert [(e['end_s'] - e['start_s'], e['power_w']) for e in efforts] == [(480, 250), (480, 240)]


@pytest.mark.parametrize('powers', [(250, 260), (250, 240), (250, 250)])
@pytest.mark.parametrize('cooldown', [0, 300, 1200])
def test_suggestion_keeps_order_whatever_effort_is_stronger(powers, cooldown):
    def power(t):
        return powers[0] if 300 <= t < 780 else powers[1] if 1380 <= t < 1860 else 100

    samples = [{'t': t, 'power': power(t), 'hr': 150} for t in range(0, 1861 + cooldown)]
    proposal = suggest({'samples': samples}, {'phases': PHASES})
    assert [e['start_s'] for e in proposal['efforts']] == [300, 1380]


def test_suggestion_of_an_incomplete_trace_leaves_the_missing_effort_empty():
    samples = [{'t': t, 'power': 250 if 300 <= t < 780 else 100, 'hr': 150} for t in range(0, 1000)]
    proposal = suggest({'samples': samples}, {'phases': PHASES})
    assert [(e['start_s'], e['source']) for e in proposal['efforts']] == [(300, 'best'), (None, 'none')]


def test_shared_ftp_label_does_not_call_an_estimate_declared():
    from cycling_test.report_labels import metric_label

    assert metric_label('ftp_w') == 'Potenza di soglia - FTP (W)'


FTHR_MAX = {
    'result': 'fthr_bpm',
    'quantity': 'hr_max',
    'efforts': [1, 2],
    'combine': 'max',
    'coefficient': 0.9,
    'rounding': 'int',
}


def test_fthr_from_maximum_hr_and_zones_chosen_per_channel(lab):
    c, post, org, athlete, protocol = lab
    assert describe(FTHR_MAX) == (
        'FTHR = 0,9 × valore più alto della FC massima delle prove 1 e 2, arrotondata all’intero'
    )
    # HR zones from the protocol, power zones from the society scheme.
    p = protocol(calculations=(FTP, FTHR_MAX), zone_schemes=[SCHEMES[1]])
    rows = [{'power_w': 250, 'hr_bpm': 172, 'hr_max_bpm': 186}, {'power_w': 240, 'hr_bpm': 176, 'hr_max_bpm': 190}]
    a = manual(post, athlete, p, rows)['analysis']
    assert (a['ftp_w'], a['fthr_bpm']) == (221, 171)
    assert a['zone_sources'] == {'hr': 'protocol', 'power': 'society'} and a['zone_source'] == 'mixed'
    hr = next(z for z in a['zones'] if z['scheme']['channel'] == 'hr')
    assert hr['scheme']['name'] == 'Sei zone hr' and hr['zones']
    assert next(z for z in a['zones'] if z['scheme']['channel'] == 'power')['reference_key'] == 'ftp_w'
    without = manual(post, athlete, p, [{'power_w': 250, 'hr_bpm': 172}, {'power_w': 240, 'hr_bpm': 176}])
    assert without['analysis']['fthr_bpm'] is None
    trace = c.post('/api/v1/traces', files={'file': ('prova.csv', trace_csv(), 'text/csv')}).json()['hash']
    traced = post(
        'efforts/tests',
        {
            'athlete_id': athlete['id'],
            'protocol_id': p['id'],
            'date': '2026-12-12',
            'trace_hash': trace,
            'settings': {'windows': [300, 1380]},
        },
    )
    assert traced['analysis']['fthr_bpm'] == 155  # 0.9 × 172
    read = c.get(f"/api/v1/tests/{traced['id']}/zones").json()['zones']
    hr = next(z for z in read if z['scheme']['channel'] == 'hr')
    assert hr['definition_source'] == 'saved_test' and hr['scheme']['name'] == 'Sei zone hr'
    for fmt in ('md', 'pdf'):
        assert c.get(f"/api/v1/tests/{traced['id']}/report/{fmt}").status_code == 200


def managed_club(root):
    """Managed workspace with an efforts protocol, a manual and a traced test (current client)."""
    from cycling_test.store import Store
    from cycling_test.workspaces import Workspaces

    manager = Workspaces(root, Store(root))
    entry = manager.create('Club sintetico', 'Fondatore')
    c = TestClient(create_app(root, token='t'))
    c.headers.update({'X-Fuorigiri-Token': 't', 'X-Fuorigiri-Workspace': entry['id']})

    def post(path, data, method='POST'):
        r = c.request(method, '/api/v1/' + path, json=data)
        assert r.status_code == 200, r.text
        return r.json()

    org = entry['organization_id']
    athlete = post('athletes', {'organization_id': org, 'name': 'Demo', 'surname': 'Atleta'})
    p = post(
        'efforts/protocols',
        {
            'organization_id': org,
            'name': '2 × 8 minuti',
            'code': '2X8',
            'version': '1',
            'phases': PHASES,
            'calculations': [FTP, FTHR_MAX],
            'zone_schemes': [SCHEMES[1]],
        },
    )
    manual_test = post(
        'efforts/tests',
        {
            'athlete_id': athlete['id'],
            'protocol_id': p['id'],
            'date': '2026-12-12',
            'settings': {'weight_kg': 65, 'weight_source': 'misurato'},
            'manual': [{'power_w': 250, 'hr_max_bpm': 186}, {'power_w': 240, 'hr_max_bpm': 190}],
        },
    )
    trace = c.post('/api/v1/traces', files={'file': ('prova.csv', trace_csv(), 'text/csv')}).json()['hash']
    traced = post(
        'efforts/tests',
        {
            'athlete_id': athlete['id'],
            'protocol_id': p['id'],
            'date': '2026-12-13',
            'trace_hash': trace,
            'settings': {'weight_kg': 65, 'windows': [300, 1380]},
        },
    )
    return manager, entry, c, post, [p['id'], manual_test['id'], traced['id']]


def same_records(a, b, ids):
    for id in ids:
        assert a.history(id) == b.history(id), id
        for h in a.get(id).get('objects', []):
            assert a.read_object(h) == b.read_object(h)


def test_effort_tests_survive_backup_restore_and_encrypted_backup(tmp_path, monkeypatch):
    from cycling_test import backup_crypto
    from cycling_test.store import Store
    from cycling_test.workspaces import Workspaces

    monkeypatch.setattr(backup_crypto, 'SCRYPT_N', 2**14)
    monkeypatch.setattr(backup_crypto.encrypt_file, '__kwdefaults__', {'n': 2**14})
    manager, entry, c, post, ids = managed_club(tmp_path / 'source')
    source = manager.get(entry['id'])
    plain = c.get('/api/v1/backup/scalable')
    sealed = c.post('/api/v1/backup/scalable/encrypted', json={'password': 'synthetic-pass-123'})
    assert plain.status_code == 200 and sealed.status_code == 200
    for name, content, extra in (
        ('backup.zip', plain.content, {}),
        ('backup.fgbak', sealed.content, {'backup_password': 'synthetic-pass-123'}),
    ):
        root = tmp_path / ('target-' + name)
        target = TestClient(create_app(root, 't'), headers={'X-Fuorigiri-Token': 't'})
        preview = target.post('/api/v1/workspaces/restore/preview', files={'file': (name, content)}, data=extra)
        assert preview.status_code == 200, preview.text
        restored = target.post(
            '/api/v1/workspaces/restore',
            data={'backup_hash': preview.json()['backup_hash'], 'mode': 'independent', 'operator': 'Nuovo'},
        )
        assert restored.status_code == 200, restored.text
        copy = Workspaces(root, Store(root)).get(restored.json()['id'])
        same_records(source, copy, ids)
        target.headers['X-Fuorigiri-Workspace'] = restored.json()['id']
        test = target.get('/api/v1/state').json()['test']
        assert sorted((t['analysis']['ftp_w'], t['analysis']['fthr_bpm']) for t in test) == [(221, 155), (221, 171)]
        for id in ids[1:]:
            assert target.get(f'/api/v1/tests/{id}/zones').json()['zones'][0]['definition_source'] == 'saved_test'
            assert target.get(f'/api/v1/tests/{id}/report/pdf').status_code == 200
        # A restored copy keeps working: a correction creates a new revision there.
        revised = target.put(
            f'/api/v1/efforts/tests/{ids[1]}',
            json={
                'athlete_id': copy.get(ids[1])['athlete_id'],
                'protocol_id': ids[0],
                'date': '2026-12-12',
                'manual': [{'power_w': 260, 'hr_max_bpm': 186}, {'power_w': 240, 'hr_max_bpm': 190}],
                'revision': copy.get(ids[1])['revision'],
                'reason': 'Correzione dopo ripristino',
            },
        )
        assert revised.status_code == 200 and revised.json()['analysis']['ftp_w'] == 225, revised.text


def test_effort_tests_sync_both_ways_between_current_clients(tmp_path):
    from cycling_test.store import Store
    from cycling_test.sync import exchange
    from cycling_test.workspaces import Workspaces, invitation, join

    manager, entry, c, post, ids = managed_club(tmp_path / 'founder')
    founder = manager.get(entry['id'])
    folder = tmp_path / 'cloud'
    folder.mkdir()
    other = Workspaces(tmp_path / 'admin', Store(tmp_path / 'admin'))
    joined = join(other, invitation(founder, 'Collaboratore', 'admin', 'synthetic-invite-123'), 'synthetic-invite-123')
    exchange(founder, folder, founder.identity['sync_key'])
    admin = other.get(joined['id'])
    exchange(admin, folder, admin.identity['sync_key'])
    same_records(founder, admin, ids)
    a = TestClient(create_app(other.root, token='t'))
    a.headers.update({'X-Fuorigiri-Token': 't', 'X-Fuorigiri-Workspace': joined['id']})
    assert a.get(f'/api/v1/tests/{ids[2]}/report/pdf').status_code == 200
    proposal = a.post(
        '/api/v1/efforts/suggest', json={'protocol_id': ids[0], 'trace_hash': admin.get(ids[2])['trace_hash']}
    )
    assert [e['start_s'] for e in proposal.json()['efforts']] == [300, 1380]
    # The collaborator moves a window of the traced test; the founder receives the revision.
    old = admin.get(ids[2])
    revised = a.put(
        f'/api/v1/efforts/tests/{ids[2]}',
        json={
            'athlete_id': old['athlete_id'],
            'protocol_id': ids[0],
            'date': old['date'],
            'trace_hash': old['trace_hash'],
            'settings': {'weight_kg': 65, 'windows': [360, 1380]},
            'revision': old['revision'],
            'reason': 'Finestra spostata',
        },
    )
    assert revised.status_code == 200, revised.text
    exchange(admin, folder, admin.identity['sync_key'])
    exchange(founder, folder, founder.identity['sync_key'])
    same_records(founder, admin, ids)
    received = founder.get(ids[2])
    assert received['reason'] == 'Finestra spostata' and received['settings']['windows'] == [360, 1380]
    assert received['analysis']['efforts'][0]['power_w'] == pytest.approx((420 * 250 + 60 * 100) / 480)
    assert c.get(f'/api/v1/tests/{ids[2]}/report/pdf').status_code == 200
