"""ZONE-04, SOGLIA-STIMA-01 and FC-OSS-01 with synthetic data only."""

import pytest
from test_features import client, post

from cycling_test.athlete_references import estimate_fthr, estimate_threshold, sustained_max, floor5
from cycling_test.training_zones import for_test
from cycling_test.zone_policy import effective


def historical(date, zones=None, trace=None):
    return {
        'id': 't-' + date,
        'date': date,
        'revision': 'r1',
        'trace_hash': trace,
        'settings': {},
        'historical_fields': {'fthr_bpm': '180', 'soglia_w': '200'},
        'analysis': {'zones': zones or []},
    }


def hr_bounds(zones):
    return [z['upper'] for z in next(z for z in zones if z['scheme']['channel'] == 'hr')['scheme']['zones']]


def test_builtin_periods_keep_the_past_and_align_new_dates_to_the_guide():
    assert effective(None, '2025-06-01')[1]['hr']['version'] == '1'
    period, schemes = effective(None, '2026-11-25')
    assert period['id'] == 'builtin-v2' and schemes['hr']['version'] == '2'
    assert [z['upper'] for z in schemes['hr']['zones']] == [81, 90, 94, 102, None]
    assert [z['upper'] for z in schemes['power']['zones']] == [55, 75, 90, 105, 120, None]
    old = for_test(historical('2025-06-01'))
    new = for_test(historical('2026-12-01'))
    assert hr_bounds(old) == [81, 90, 100, 105, None]
    assert hr_bounds(new) == [81, 90, 94, 102, None]
    # Guide 7.3: Z4 of HR from 94 % to 102 % of FTHR; with FTHR 180 bpm, 169.2–183.6 bpm.
    z4 = next(z for z in new if z['scheme']['channel'] == 'hr')['zones'][3]
    assert (z4['lower_value'], z4['upper_value']) == (pytest.approx(169.2), pytest.approx(183.6))


def test_society_period_applies_to_the_past_only_when_chosen_and_never_to_traces():
    snapshot = for_test(historical('2024-03-12'))
    stored = [{k: v for k, v in z.items() if k not in ('test_id', 'test_revision', 'test_date')} for z in snapshot]
    org = {'zone_policy': [{'id': 'p1', 'hr': 'pcrs-v2-hr', 'power': 'pcrs-v2-power', 'from_date': None}]}
    reread = for_test(historical('2024-03-12', stored), org)
    hr = next(z for z in reread if z['scheme']['channel'] == 'hr')
    assert hr['definition_source'] == 'society_policy' and hr['saved_scheme']['version'] == '1'
    assert hr_bounds(reread) == [81, 90, 94, 102, None]
    traced = for_test(historical('2024-03-12', stored, trace='abc'), org)
    assert hr_bounds(traced) == [81, 90, 100, 105, None]
    later = {'zone_policy': [{'id': 'p2', 'hr': 'pcrs-v2-hr', 'power': 'pcrs-v2-power', 'from_date': '2026-01-01'}]}
    assert hr_bounds(for_test(historical('2024-03-12', stored), later)) == [81, 90, 100, 105, None]
    # Without a choice the built-in v2 period never rewrites a saved snapshot read.
    assert hr_bounds(for_test(historical('2026-12-01', stored))) == [81, 90, 100, 105, None]


def test_estimates_reproduce_the_guide_examples():
    test = {'id': 't', 'analysis': {'map_w': 240, 'map_alt_w': 253}}
    # Guide 6.5: Esordiente, Pstep 240 W, stop after 39 s at 260 W: Pint 253, base 243, threshold 190 W.
    assert estimate_threshold(test, 0.80, 'pint')['value'] == 190
    allievo = {'id': 't', 'analysis': {'map_w': 240, 'map_alt_w': 258}}
    assert estimate_threshold(allievo, 0.75, 'pint')['value'] == 185
    assert estimate_threshold(allievo, 0.775, 'pint')['value'] == 190
    assert estimate_threshold(test, 0.80, 'pstep')['value'] == 190
    assert estimate_threshold(test, 0.75, 'pstep')['inputs']['base'] == 'pstep'
    with pytest.raises(ValueError):
        estimate_threshold({'id': 't', 'analysis': {'map_w': 240}}, 0.8, 'pint')
    assert floor5(194.4) == 190 and floor5(195) == 195
    assert estimate_fthr(200, 0.91, 'test')['value'] == 182


def test_sustained_hr_ignores_isolated_spikes_and_gaps():
    samples = [{'t': t, 'hr': 170} for t in range(10)]
    samples[4]['hr'] = 230
    assert sustained_max(samples) == 170
    rising = [{'t': t, 'hr': 180 + t} for t in range(8)]
    assert sustained_max(rising) == 182
    gap = [{'t': 0, 'hr': 199}, {'t': 1, 'hr': 199}, {'t': 9, 'hr': 199}, {'t': 10, 'hr': 199}]
    assert sustained_max(gap) is None


def test_api_policy_references_and_profile(tmp_path):
    c = client(tmp_path)
    org = post(c, 'organizations', {'name': 'DEMO zone'})
    athlete = post(c, 'athletes', {'organization_id': org['id'], 'name': 'Demo', 'surname': 'ZONE', 'birth_year': 2012})
    presets = c.get('/api/v1/zones/presets', params={'organization_id': org['id'], 'on': '2025-01-01'}).json()
    assert presets[0]['version'] == '1'
    view = c.get(f"/api/v1/organizations/{org['id']}/zone-policy").json()
    assert view['current']['schemes']['hr']['version'] == '2'
    r = c.post(
        f"/api/v1/organizations/{org['id']}/zone-schemes",
        json={
            'base': view['organization_revision'],
            'name': 'FC max QA',
            'channel': 'hr',
            'reference': 'fc_max_reference_bpm',
            'zones': [
                {'name': 'Z1', 'upper': 70, 'inclusive': False},
                {'name': 'Z2', 'upper': None, 'inclusive': False},
            ],
        },
    )
    assert r.status_code == 200, r.text
    view = r.json()
    custom = next(s for s in view['library'] if s['name'] == 'FC max QA')
    r = c.post(
        f"/api/v1/organizations/{org['id']}/zone-policy",
        json={
            'base': view['organization_revision'],
            'hr': custom['id'],
            'power': 'pcrs-v2-power',
            'apply_to_past': False,
        },
    )
    assert r.status_code == 422
    r = c.post(
        f"/api/v1/organizations/{org['id']}/zone-policy",
        json={
            'base': view['organization_revision'],
            'hr': custom['id'],
            'power': 'pcrs-v2-power',
            'apply_to_past': True,
        },
    )
    assert r.status_code == 200 and r.json()['current']['schemes']['hr']['name'] == 'FC max QA'
    refs = c.get(f"/api/v1/athletes/{athlete['id']}/references").json()
    for value, reliable in ((201, True), (215, False)):
        refs = c.post(
            f"/api/v1/athletes/{athlete['id']}/references",
            json={
                'base': refs['athlete_revision'],
                'type': 'hr_max_bpm',
                'date': '2026-06-01',
                'value': value,
                'method': 'osservata',
                'context': 'gara',
                'signal_reliable': reliable,
            },
        ).json()
    # The unreliable 215 bpm is kept but never becomes the reference maximum.
    assert refs['current']['fc_max_reference_bpm']['value'] == 201
    estimate = c.post(
        f"/api/v1/athletes/{athlete['id']}/references/estimate", json={'kind': 'fthr', 'fraction': 0.91}
    ).json()
    assert estimate['value'] == 183 and estimate['inputs']['hr_max_bpm'] == 201
    zones = c.get(f"/api/v1/athletes/{athlete['id']}/training-zones").json()
    hr = next(z for z in zones['zones'] if z['scheme']['channel'] == 'hr')
    assert hr['scheme']['name'] == 'FC max QA' and hr['reference_value'] == 201
    assert hr['reference']['origin'] == 'riferimento'
    power = next(z for z in zones['zones'] if z['scheme']['channel'] == 'power')
    assert power['reference_value'] is None and power['zones'] == []
    first = refs['references'][0]['id']
    refs = c.post(
        f"/api/v1/athletes/{athlete['id']}/references/{first}/status",
        json={'base': refs['athlete_revision'], 'status': 'deleted'},
    ).json()
    assert 'fc_max_reference_bpm' not in refs['current']
    assert len(refs['references']) == 2
