"""SOGLIA-UNICA-01: one threshold power by several methods, without touching saved data."""

from cycling_test import threshold_power
from cycling_test.athlete_references import current
from cycling_test.observations import enrich
from cycling_test.training_zones import for_test
from cycling_test.zones import preset


def test(id, date, trace=None, **analysis):
    return {
        'id': id,
        'revision': id + '-r',
        'date': date,
        'trace_hash': trace,
        'settings': {},
        'analysis': analysis,
    }


test.__test__ = False


def test_value_method_and_second_estimate():
    stated = {'threshold_w': 240, 'threshold_source': 'dichiarato', 'ftp_w': 235, 'threshold_wkg': 4, 'ftp_wkg': 3.9}
    assert threshold_power.metric(stated, 'threshold_power_w') == 240
    assert threshold_power.metric(stated, 'threshold_power_wkg') == 4
    assert threshold_power.source(stated) == 'dichiarato'
    ftp = {'ftp_w': 235, 'ftp_wkg': 3.9}
    assert threshold_power.metric(ftp, 'threshold_power_wkg') == 3.9
    assert threshold_power.source(ftp) == 'dichiarata_ftp'
    assert threshold_power.source({**ftp, 'references': [{'result': 'ftp_w'}]}) == 'stimata_protocollo'
    # Other quantities never stand in for threshold power, nor the reverse.
    assert threshold_power.metric({'map_w': 300, 'cp_w': 250}, 'threshold_power_w') is None
    assert threshold_power.reference({'ftp_w': 235}, 'map_w') == (None, 'map_w')


def test_incremental_zones_accept_a_stated_ftp_but_prefer_the_exact_reference():
    base = {'map_w': 300, 'recovery': [], 'steps': [], 'warnings': []}
    settings = {'ftp_w': 200, 'end_s': 0, 'zone_schemes': [preset('power', '2')]}
    zones = enrich(base, [], settings)['zones']
    assert (zones[0]['reference_value'], zones[0]['reference_key']) == (200, 'ftp_w')
    assert enrich(base, [], {**settings, 'threshold_w': 220})['zones'][0]['reference_value'] == 220
    assert enrich(base, [], {**settings, 'ftp_w': None})['zones'][0]['zones'] == []


def test_saved_tests_without_power_zones_are_completed_only_when_read():
    empty = {'scheme': preset('power', '2'), 'reference_value': None, 'zones': [], 'unclassified_s': 10}
    saved = test('t', '2026-12-12', 'trace', ftp_w=221, zones=[empty])
    power = next(z for z in for_test(saved) if z['scheme']['channel'] == 'power')
    assert (power['reference_value'], power['reference_key']) == (221, 'ftp_w')
    assert power['definition_source'] == 'saved_references' and all(z['seconds'] is None for z in power['zones'])
    assert saved['analysis']['zones'] == [empty]


def test_profile_uses_the_latest_threshold_power_by_any_method():
    tests = [
        test('old', '2026-01-10', threshold_w=240, threshold_source='stimata_da_map'),
        test('new', '2026-06-10', ftp_w=250),
    ]
    values = current({}, tests)
    assert values['threshold_w']['value'] == values['ftp_w']['value'] == 250
    assert values['threshold_w']['key'] == 'ftp_w' and values['threshold_w']['threshold_source'] == 'dichiarata_ftp'
    both = current({}, [test('both', '2026-06-10', threshold_w=240, ftp_w=250)])
    assert (both['threshold_w']['value'], both['ftp_w']['value']) == (240, 250)
    # Same date in two tests: the athlete list (latestThreshold) makes the same choice.
    same_day = [test('ftp', '2026-06-10', ftp_w=250), test('stated', '2026-06-10', threshold_w=240)]
    assert current({}, same_day)['threshold_w']['value'] == 240


def test_saved_warning_is_hidden_only_when_the_zones_are_available():
    old = 'Zone watt non calcolate: lo schema della società usa il riferimento Watt Soglia, che questo protocollo non calcola.'
    assert threshold_power.warnings({'ftp_w': 221, 'warnings': [old, 'Altro']}) == ['Altro']
    assert threshold_power.warnings({'fthr_bpm': 170, 'warnings': [old]}) == [old]
