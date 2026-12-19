"""IMPORT-PROVE-01: effort tests from two CSV files, with synthetic data only."""

import io
import zipfile

import pytest
from test_features import client, post

TESTS = 'test_id,atleta_id,data,protocollo_id,peso_kg,peso_fonte,soglia_w,coeff_soglia,soglia_origine,fc_max_riferimento_bpm,fc_max_riferimento_fonte,fthr_bpm,fthr_pct_fcmax,note\n'
EFFORTS = 'test_id,prova_n,durata_s,media_w,fc_media_bpm,fc_max_test_bpm,cadenza_media_rpm,cadenza_max_rpm,segnale_fc_interrotto,note\n'
ROW = 'FTP-1,DEMO-1,2025-12-12,2X8,60,da_confermare,221,0.9,stimata_da_ftp_8min,200,campo_2025,182,0.91,Prova QA\n'
ROWS = 'FTP-1,1,480,250,172,190,95,110,,Inizio stimato\nFTP-1,2,480,240,176,192,93,108,,\n'
FTP = {'result': 'ftp_w', 'quantity': 'power', 'efforts': [1, 2], 'combine': 'mean', 'coefficient': 0.9}


def effort(duration, **extra):
    return {'phase': 'effort', 'duration_s': duration, **extra}


@pytest.fixture
def lab(tmp_path):
    c = client(tmp_path)
    org = post(c, 'organizations', {'name': 'DEMO prove'})['id']
    post(c, 'athletes', {'organization_id': org, 'name': 'Demo', 'surname': 'Rossi'})

    def send(tests, efforts=None, mode='create', profile='test_prove', status=200):
        files = {'file': ('t.csv', tests.encode())}
        if efforts is not None:
            files['efforts_file'] = ('p.csv', efforts.encode())
        r = c.post(
            '/api/v1/import/preview', data={'organization_id': org, 'profile': profile, 'mode': mode}, files=files
        )
        assert r.status_code == status, r.text
        return r.json()

    def commit(p, mode='create', profile='test_prove', status=200):
        r = c.post(
            '/api/v1/import/commit',
            json={
                'organization_id': org,
                'profile': profile,
                'mode': mode,
                **{k: p.get(k) for k in ('staged_hash', 'staged_efforts_hash', 'plan_hash')},
            },
        )
        assert r.status_code == status, r.text
        return r.json()

    commit(send('atleta_id,cognome,nome\nDEMO-1,Bianchi,Demo\n', profile='atleti'), profile='atleti')

    def protocol(phases=None, code='2X8', version='1', calculations=(FTP,), parent=None):
        return post(
            c,
            'efforts/protocols',
            {
                'organization_id': org,
                'name': code,
                'code': code,
                'version': version,
                'parent_id': parent,
                'reason': 'Nuova versione' if parent else '',
                'phases': phases or [effort(480), {'phase': 'recovery', 'duration_s': 600}, effort(480)],
                'calculations': list(calculations),
            },
        )

    def tests():
        return [t for t in c.get('/api/v1/state').json()['test'] if t.get('test_type') == 'efforts']

    return c, org, send, commit, protocol, tests


def messages(p):
    return ' '.join(n['message'] for n in p['notices'])


def test_import_computes_ftp_and_keeps_declared_values(lab):
    c, org, send, commit, protocol, tests = lab
    protocol()
    p = send(TESTS + ROW, EFFORTS + ROWS)
    assert not p['errors'] and p['ready_rows'] == 1 and not p['new_protocols']
    assert 'da confermare' in messages(p) and 'calcolo' not in messages(p)
    assert not tests()
    commit(p)
    (t,) = tests()
    a = t['analysis']
    # 0.9 * (250 + 240) / 2 = 220.5 -> 221; the file states 0.91 * 200 = 182 bpm.
    assert a['ftp_w'] == 221 and a['threshold_w'] is None and a['fthr_bpm'] == 182
    assert 'fthr_bpm' in a['estimated_keys'] and a['fc_max_test_bpm'] == 192
    assert a['efforts'][0]['cadence_rpm'] == 95 and a['efforts'][0]['notes'] == 'Inizio stimato'
    assert t['settings']['weight_source'] == 'dichiarato'
    assert t['historical_fields']['peso_fonte'] == 'da_confermare'
    hr = next(z for z in a['zones'] if z['scheme']['channel'] == 'hr')
    assert hr['reference_value'] == 182 and hr['zones']
    for report in ('md', 'pdf'):
        assert c.get(f'/api/v1/tests/{t["id"]}/report/{report}').status_code == 200
    assert send(TESTS + ROW, EFFORTS + ROWS)['skipped'] == 1
    assert send(TESTS + ROW, EFFORTS + ROWS, 'update')['updated'] == 0


def test_update_revises_and_editor_correction_keeps_imported_data(lab):
    c, org, send, commit, protocol, tests = lab
    protocol()
    commit(send(TESTS + ROW, EFFORTS + ROWS))
    old = tests()[0]
    p = send(TESTS + ROW.replace('221,', '239,'), EFFORTS + ROWS.replace(',250,', ',290,'), 'update')
    assert {ch['column'] for ch in p['updates'][0]['changes']} == {'soglia_w', 'prova 1 · media_w'}
    assert commit(p, 'update')['updated'] == 1
    new = tests()[0]
    # 0.9 * 265 = 238.5 -> 239
    assert new['id'] == old['id'] and new['revision'] != old['revision'] and new['analysis']['ftp_w'] == 239
    commit(p, 'update', status=409)

    # A file without the optional columns does not erase them.
    short = send(
        'test_id,atleta_id,data,protocollo_id\nFTP-1,DEMO-1,2025-12-12,2X8\n',
        'test_id,prova_n,durata_s,media_w\nFTP-1,1,480,290\nFTP-1,2,480,250\n',
        'update',
    )
    assert [ch['column'] for ch in short['updates'][0]['changes']] == ['prova 2 · media_w']
    commit(short, 'update')
    t = tests()[0]
    assert t['analysis']['fthr_bpm'] == 182 and t['settings']['weight_kg'] == 60 and t['notes'] == 'Prova QA'
    assert t['analysis']['efforts'][1]['hr_bpm'] == 176 and t['analysis']['efforts'][1]['cadence_rpm'] == 93

    body = {
        'athlete_id': t['athlete_id'],
        'protocol_id': t['protocol_id'],
        'date': t['date'],
        'settings': {'weight_kg': 60, 'weight_source': 'misurato'},
        'manual': [{'power_w': 300, 'hr_bpm': 172, 'hr_max_bpm': 190}, {'power_w': 250, 'hr_bpm': 176}],
        'revision': t['revision'],
        'reason': 'Correzione QA',
    }
    assert c.post('/api/v1/efforts/preview', json=body).json()['fthr_bpm'] == 182
    r = c.put('/api/v1/efforts/tests/' + t['id'], json=body)
    assert r.status_code == 200, r.text
    edited = r.json()
    assert edited['analysis']['fthr_bpm'] == 182 and edited['analysis']['efforts'][0]['cadence_rpm'] == 95
    assert edited['external_id'] == 'FTP-1' and edited['entry_source'] == 'csv'
    # The corrected test is still recognised, and the file shows how it now differs.
    assert send(TESTS + ROW, EFFORTS + ROWS)['skipped'] == 1
    columns = {ch['column'] for ch in send(TESTS + ROW, EFFORTS + ROWS, 'update')['updates'][0]['changes']}
    assert {'peso_fonte', 'prova 1 · media_w'} <= columns


def test_declared_values_that_differ_are_reported(lab):
    _, _, send, _, protocol, _ = lab
    fthr = {'result': 'fthr_bpm', 'quantity': 'hr_max', 'efforts': [1, 2], 'combine': 'max', 'coefficient': 0.9}
    protocol(calculations=(FTP, fthr))
    p = send(TESTS + ROW.replace('221,0.9', '230,0.95'), EFFORTS + ROWS)
    text = messages(p)
    assert '230 W nel file, 221 W' in text and 'coeff_soglia 0.95' in text and 'FTHR 182' in text
    a = p['preview'][0]['analysis']
    assert a['ftp_w'] == 221 and a['fthr_bpm'] == 182 and a['references'][1]['value'] == 173


def test_protocol_definition_drives_other_tests(lab):
    _, _, send, commit, protocol, tests = lab
    protocol([effort(180), effort(300), effort(420)], code='3-5-7', calculations=())
    best20 = {**FTP, 'efforts': [1], 'combine': 'single', 'coefficient': 0.95}
    protocol([effort(1200)], code='20MIN', calculations=(best20,))
    mean = {'result': 'fthr_bpm', 'quantity': 'hr', 'efforts': [1], 'combine': 'single', 'coefficient': 1}
    protocol([effort(1800, analysis_last_s=1200)], code='30MIN', calculations=(mean,))
    head = 'test_id,atleta_id,data,protocollo_id\n'
    rows = ''.join(f'{i},DEMO-1,2025-12-1{n},{i}\n' for n, i in enumerate(('3-5-7', '20MIN', '30MIN')))
    efforts = (
        'test_id,prova_n,durata_s,finestra_analisi_s,media_w,fc_media_bpm\n'
        '3-5-7,1,180,,330,\n3-5-7,2,300,,300,\n3-5-7,3,420,,285,\n20MIN,1,1200,,260,\n30MIN,1,1800,1200,,178\n'
    )
    p = send(head + rows, efforts)
    assert not p['errors'], p['errors']
    commit(p)
    found = {t['external_id']: t['analysis'] for t in tests()}
    assert [e['power_w'] for e in found['3-5-7']['efforts']] == [330, 300, 285]
    assert found['20MIN']['ftp_w'] == 247 and found['30MIN']['fthr_bpm'] == 178
    wrong = send(head + '30B,DEMO-1,2025-12-20,30MIN\n', efforts.split('\n')[0] + '\n30B,1,1800,600,,178\n')
    assert 'finestra_analisi_s' in wrong['errors'][0]['error']


def test_errors_and_versions(lab):
    c, _, send, commit, protocol, tests = lab
    assert 'non trovato' in send(TESTS + ROW, EFFORTS + ROWS)['errors'][0]['error']
    first = protocol()
    for bad_tests, bad_efforts, expected in (
        (ROW, ROWS.replace('480', '300'), 'non corrispondono'),
        (ROW, ROWS.replace('FTP-1,2', 'FTP-1,3'), 'senza salti'),
        (ROW, ROWS.replace('FTP-1,2', 'FTP-1,1'), 'ripetuta'),
        (ROW, ROWS.replace('FTP-1,2', 'ALTRO,2'), 'non è presente'),
        (ROW, ROWS.replace(',172,190', ',195,190'), 'superiore'),
        (ROW, ROWS.replace(',250,', ',x,'), 'non numerico'),
        (ROW.replace('DEMO-1', 'DEMO-9'), ROWS, 'riconciliato'),
        (ROW.replace('da_confermare', 'boh'), ROWS, 'peso_fonte'),
        (ROW + ROW, ROWS, 'ripetuto'),
    ):
        p = send(TESTS + bad_tests, EFFORTS + bad_efforts)
        assert any(expected in e['error'] for e in p['errors']), (expected, p['errors'])
    commit(send(TESTS + ROW.replace('DEMO-1', 'DEMO-9'), EFFORTS + ROWS), status=422)
    assert not tests()
    assert 'invertito' in str(send(EFFORTS + ROWS, TESTS + ROW, status=422))
    assert 'file delle prove' in str(send(TESTS + ROW, status=422))
    # The latest matching version is used; an explicit older one is respected.
    protocol(version='2', parent=first['id'], calculations=({**FTP, 'coefficient': 0.95},))
    assert send(TESTS + ROW, EFFORTS + ROWS)['preview'][0]['analysis']['ftp_w'] == 233
    head = TESTS.replace('protocollo_id', 'protocollo_id,protocollo_versione')
    explicit = send(head + ROW.replace('2X8,', '2X8,1,'), EFFORTS + ROWS)
    assert explicit['preview'][0]['analysis']['ftp_w'] == 221


def test_wrong_profile_is_rejected_and_protocol_file_is_not_blocked(lab):
    c, _, send, commit, protocol, _ = lab
    assert 'Test a prove' in str(send(TESTS + ROW, profile='test_aerobico', status=422))
    aerobic = 'test_id,atleta_id,data,protocollo_id,pstep_w,soglia_w,soglia_origine\n'
    p = send(aerobic + 'FTP-1,DEMO-1,2025-12-12,2X8,,221,stimata_da_ftp_8min\n', profile='test_aerobico')
    assert 'Test a prove' in p['errors'][0]['error']
    rows = 'protocollo_id,tipo,ergometro\nRAMP,aerobico,QA\n2X8,ftp,QA\n'
    p = send(rows, profile='protocolli')
    assert not p['errors'] and p['ready_rows'] == 1 and 'non importato' in messages(p)
    commit(p, profile='protocolli')
    # A code left by an earlier aerobic import does not prevent defining the protocol.
    p = send(aerobic + 'OLD,DEMO-1,2025-12-12,2X8,200,,\n', profile='test_aerobico')
    commit(p, profile='test_aerobico')
    protocol()
    assert 'già definito' in messages(send(rows, profile='protocolli'))
    p = send(aerobic + 'NEW,DEMO-1,2025-12-12,2X8,200,,\n', profile='test_aerobico')
    assert 'Test a prove' in p['errors'][0]['error']


def test_templates_english_headers_export_and_undo(lab):
    c, org, send, commit, protocol, tests = lab
    protocol()
    headers = [
        c.get('/api/v1/import/template/' + name, params={'language': 'en'}).content.decode('utf-8-sig').strip()
        for name in ('test_prove', 'test_prove_dettaglio')
    ]
    assert headers[0].startswith('test_id,athlete_id,date,protocol_id,protocol_version')
    assert headers[1].startswith('test_id,effort_number,duration_s,analysis_window_s')
    english = send(
        'test_id,athlete_id,date,protocol_id\nFTP-1,DEMO-1,2025-12-12,2X8\n',
        'test_id,effort_number,duration_s,mean_w\nFTP-1,1,480,250\nFTP-1,2,480,240\n',
    )
    assert english['language'] == 'en' and not english['errors']
    batch = commit(send(TESTS + ROW, EFFORTS + ROWS))['batch_id']
    with zipfile.ZipFile(io.BytesIO(c.get('/api/v1/export/' + org).content)) as z:
        exported = [z.read(n + '.csv').decode() for n in ('test_prove', 'test_prove_dettaglio')]
    assert 'da_confermare,221' in exported[0] and len(exported[1].splitlines()) == 3
    # The export of the same archive reads back as unchanged.
    for mode in ('create', 'update'):
        p = send(*exported, mode)
        assert not p['errors'] and p['skipped'] == 1 and not p['updated'], p
    assert post(c, f'import/{batch}/undo', {'reason': 'QA'})['undone'] == 1


def test_update_keeps_optional_fields_that_the_files_do_not_carry(lab):
    c, org, send, commit, protocol, tests = lab
    protocol()
    commit(send(TESTS + ROW, EFFORTS + ROWS))
    old = tests()[0]
    field = {'key': 'rullo', 'label': 'Rullo', 'type': 'text', 'scope': 'test'}
    r = c.put(
        f'/api/v1/efforts/tests/{old["id"]}',
        json={
            'athlete_id': old['athlete_id'],
            'protocol_id': old['protocol_id'],
            'date': old['date'],
            'settings': {'weight_kg': 60, 'extra_fields': [field], 'custom_values': {'rullo': 'Cyclus 2'}},
            'manual': [{'power_w': 250, 'hr_bpm': 172, 'hr_max_bpm': 190}, {'power_w': 240, 'hr_bpm': 176}],
            'revision': old['revision'],
            'reason': 'Aggiunto il rullo',
        },
    )
    assert r.status_code == 200, r.text
    commit(send(TESTS + ROW, EFFORTS + ROWS.replace(',250,', ',290,'), 'update'), 'update')
    t = tests()[0]
    assert t['analysis']['efforts'][0]['power_w'] == 290
    assert t['settings']['custom_values'] == t['analysis']['custom_values'] == {'rullo': 'Cyclus 2'}
    assert [f['key'] for f in t['analysis']['custom_fields']] == ['rullo']
