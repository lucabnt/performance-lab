"""Synthetic FIT and CSV recordings of different effort tests (TEST-PROVE-01). No real athlete data."""

import math
import struct

import pytest
from synthetic import crc
from test_features import client, post

START = 1_100_000_000
LAST20 = {'analysis_last_s': 1200}


def calculation(result, quantity, efforts, combine='mean', coefficient=1, rounding='int'):
    return {
        'result': result,
        'quantity': quantity,
        'efforts': efforts,
        'combine': combine,
        'coefficient': coefficient,
        'rounding': rounding,
    }


# phases (kind, seconds, watts, bpm, extra); calculations; laps; format; tolerance on the proposed starts.
CASES = {
    '20MIN': (
        [('warmup', 1200, 140, 125, {}), ('effort', 1200, 262, 176, {}), ('cooldown', 900, 110, 130, {})],
        [calculation('ftp_w', 'power', [1], 'single', 0.95), calculation('fthr_bpm', 'hr', [1], 'single')],
        [0, 1200, 1800, 2400],
        'fit',
    ),
    '30MIN': (
        [('warmup', 900, 150, 125, {}), ('effort', 1800, 245, 174, LAST20), ('cooldown', 600, 100, 130, {})],
        [calculation('fthr_bpm', 'hr', [1], 'single'), calculation('threshold_w', 'power', [1], 'single', 1, 'floor5')],
        [0, 900, 2700],
        'fit',
    ),
    '3-5-7': (
        [
            ('warmup', 900, 140, 125, {}),
            ('effort', 180, 340, 180, {}),
            ('recovery', 900, 100, 130, {}),
            ('effort', 300, 305, 181, {}),
            ('recovery', 900, 100, 130, {}),
            ('effort', 420, 290, 182, {}),
            ('cooldown', 600, 100, 130, {}),
        ],
        [],
        [],
        'fit',
    ),
    '2X8': (
        [
            ('warmup', 900, 150, 125, {}),
            ('effort', 480, 270, 174, {}),
            ('recovery', 600, 100, 130, {}),
            ('effort', 480, 281, 178, {}),
            ('cooldown', 1200, 110, 125, {}),
        ],
        [
            calculation('ftp_w', 'power', [1, 2], 'mean', 0.9),
            calculation('fthr_bpm', 'hr_max', [1, 2], 'max', 0.9),
        ],
        [0, 900, 1010, 1380, 1980, 2300],
        'fit',
    ),
    '2X20': (
        [
            ('warmup', 600, 150, 125, {}),
            ('effort', 1200, 240, 170, {}),
            ('recovery', 300, 110, 135, {}),
            ('effort', 1200, 248, 175, {}),
        ],
        [calculation('ftp_w', 'power', [1, 2], 'max', 0.95)],
        [],
        'csv',
    ),
    '3X10': (
        [
            ('warmup', 600, 150, 125, {}),
            ('effort', 600, 230, 168, {}),
            ('recovery', 300, 100, 135, {}),
            ('effort', 600, 236, 172, {}),
            ('recovery', 300, 100, 135, {}),
            ('effort', 600, 244, 176, {}),
            ('cooldown', 600, 100, 130, {}),
        ],
        [calculation('threshold_w', 'power', [1, 2, 3], 'mean'), calculation('fthr_bpm', 'hr', [3], 'single')],
        [],
        'csv',
    ),
}


def recording(phases):
    """One sample per second, with irregular power and a slow HR drift inside every phase."""
    rows, t = [], 0
    for _, seconds, watts, bpm, _ in phases:
        for k in range(seconds):
            power = watts + 9 * math.sin(k / 7) + 5 * math.sin(k / 2.3)
            rows.append((t, round(power), round(bpm + 4 * k / seconds), 88 + k % 5))
            t += 1
    return rows + [(t, 90, 120, 80)]


def fit(rows, laps):
    """FIT with file id, records, laps and one session; laps are cut where the case says."""

    def message(local, number, fields):
        sizes = {'I': (4, 0x86), 'H': (2, 0x84), 'B': (1, 2)}
        head = bytes([0x40 | local, 0, 0]) + struct.pack('<HB', number, len(fields))
        return head + b''.join(bytes([id, *sizes[code]]) for id, code in fields)

    body = message(0, 20, [(253, 'I'), (7, 'H'), (3, 'B'), (4, 'B')])
    for t, power, hr, cadence in rows:
        body += bytes([0]) + struct.pack('<IHBB', START + t, power, hr, cadence)
    end = START + rows[-1][0]
    body += message(1, 19, [(253, 'I'), (2, 'I')])
    for a, b in zip(laps, laps[1:] + [rows[-1][0]]):
        body += bytes([1]) + struct.pack('<II', START + b, START + a)
    body += message(2, 18, [(253, 'I'), (2, 'I'), (7, 'I')])
    body += bytes([2]) + struct.pack('<III', end, START, rows[-1][0] * 1000)
    content = struct.pack('<BBHI4s', 12, 0x10, 100, len(body), b'.FIT') + body
    return content + struct.pack('<H', crc(content))


def csv_trace(rows):
    return ('t,power,hr,cadence\n' + ''.join(','.join(map(str, r)) + '\n' for r in rows)).encode()


def mean(rows, column, a, b):
    values = [r[column] for r in rows if a <= r[0] < b]
    return sum(values) / len(values)


@pytest.fixture
def lab(tmp_path):
    c = client(tmp_path)
    org = post(c, 'organizations', {'name': 'DEMO tracciati'})['id']
    athlete = post(c, 'athletes', {'organization_id': org, 'name': 'Demo', 'surname': 'Rossi'})['id']

    def protocol(code):
        phases, calculations, _, _ = CASES[code]
        return post(
            c,
            'efforts/protocols',
            {
                'organization_id': org,
                'name': code,
                'code': code,
                'version': '1',
                'phases': [{'phase': kind, 'duration_s': s, **extra} for kind, s, _, _, extra in phases],
                'calculations': calculations,
            },
        )

    def record(code, protocol_id):
        phases, _, laps, kind = CASES[code]
        rows = recording(phases)
        raw = fit(rows, laps) if kind == 'fit' else csv_trace(rows)
        r = c.post('/api/v1/traces', files={'file': (f'{code}.{kind}', raw)}, data={'session_index': '0'})
        assert r.status_code == 200, r.text
        trace = r.json()['hash']
        proposal = post(c, 'efforts/suggest', {'protocol_id': protocol_id, 'trace_hash': trace})['efforts']
        test = post(
            c,
            'efforts/tests',
            {
                'athlete_id': athlete,
                'protocol_id': protocol_id,
                'date': '2026-12-19',
                'trace_hash': trace,
                'settings': {'weight_kg': 60, 'windows': [e['start_s'] for e in proposal]},
            },
        )
        return rows, proposal, test

    return c, org, athlete, protocol, record


@pytest.mark.parametrize('code', CASES)
def test_recording_is_imported_measured_and_reported(lab, code):
    c, _, _, protocol, record = lab
    phases, calculations, laps, _ = CASES[code]
    rows, proposal, test = record(code, protocol(code)['id'])
    starts, t = [], 0
    for kind, seconds, *_ in phases:
        starts += [t] if kind == 'effort' else []
        t += seconds
    # Laps on the starts are used exactly; otherwise a few seconds of noise may move the best window.
    tolerance = 0 if laps else 10
    assert [abs(p['start_s'] - s) <= tolerance for p, s in zip(proposal, starts)] == [True] * len(starts), proposal
    assert {p['source'] for p in proposal} == ({'lap'} if laps else {'best'})

    a = test['analysis']
    for e, (_, seconds, _, _, extra) in zip(a['efforts'], [p for p in phases if p[0] == 'effort']):
        stop = e['start_s'] + seconds
        begin = stop - extra.get('analysis_last_s', seconds)
        assert e['end_s'] - e['start_s'] == seconds and e['power_coverage'] == pytest.approx(1)
        assert e['power_w'] == pytest.approx(mean(rows, 1, begin, stop))
        assert e['hr_bpm'] == pytest.approx(mean(rows, 2, begin, stop))
    for rule in calculations:
        name = {'power': 'power_w', 'hr': 'hr_bpm', 'hr_max': 'hr_max_bpm'}[rule['quantity']]
        values = [a['efforts'][n - 1][name] for n in rule['efforts']]
        raw = rule['coefficient'] * (max(values) if rule['combine'] == 'max' else sum(values) / len(values))
        expected = math.floor(raw + 0.5) if rule['rounding'] == 'int' else math.floor(raw / 5) * 5
        assert a[rule['result']] == expected
    assert a['map_w'] is None
    for report in ('md', 'pdf'):
        assert c.get(f'/api/v1/tests/{test["id"]}/report/{report}').status_code == 200


def test_history_files_of_every_protocol_next_to_recordings(lab):
    c, org, athlete, protocol, record = lab
    tests = 'test_id,atleta_id,data,protocollo_id,peso_kg,peso_fonte\n'
    efforts = 'test_id,prova_n,durata_s,finestra_analisi_s,media_w,fc_media_bpm,fc_max_test_bpm\n'
    recorded = {}
    for code in CASES:
        _, _, test = record(code, protocol(code)['id'])
        recorded[code] = test['analysis']
        tests += f'CSV-{code},{athlete},2025-12-19,{code},60,misurato\n'
        for e in test['analysis']['efforts']:
            window = round(e['end_s'] - e['analysis_start_s'])
            efforts += f'CSV-{code},{e["number"]},{e["duration_s"]:g},{window},{e["power_w"]},{e["hr_bpm"]},{e["hr_max_bpm"]}\n'

    def send(a, b, mode):
        r = c.post(
            '/api/v1/import/preview',
            data={'organization_id': org, 'profile': 'test_prove', 'mode': mode},
            files={'file': ('t.csv', a), 'efforts_file': ('p.csv', b)},
        )
        assert r.status_code == 200, r.text
        return r.json()

    p = send(tests.encode(), efforts.encode(), 'create')
    assert not p['errors'] and p['ready_rows'] == len(CASES), p['errors']
    keys = ('staged_hash', 'staged_efforts_hash', 'plan_hash')
    post(
        c,
        'import/commit',
        {'organization_id': org, 'profile': 'test_prove', 'mode': 'create', **{k: p[k] for k in keys}},
    )
    imported = [t for t in c.get('/api/v1/state').json()['test'] if t.get('external_id')]
    assert len(imported) == len(CASES)
    for t in imported:
        # The declared averages of the same efforts give the same references as the recording.
        expected = recorded[t['external_id'].removeprefix('CSV-')]
        for key in ('ftp_w', 'threshold_w', 'fthr_bpm'):
            assert t['analysis'][key] == expected[key]
