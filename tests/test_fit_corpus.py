"""FIT-COMPAT-01: regression on authorised real FIT files, when present."""

import json
from pathlib import Path

import pytest

from cycling_test.fit import decode_fit

CORPUS = Path(__file__).parent / 'fit_corpus'
FILES = sorted(CORPUS.rglob('*.fit'))


@pytest.mark.skipif(not FILES, reason='Nessun FIT reale autorizzato nel corpus (tests/fit_corpus).')
@pytest.mark.parametrize('path', FILES, ids=[str(p.relative_to(CORPUS)) for p in FILES])
def test_real_fit_matches_expected(path):
    expected = json.loads(path.with_suffix('.json').read_text(encoding='utf-8'))
    if expected.get('error_contains'):
        with pytest.raises(ValueError, match=expected['error_contains']):
            decode_fit(path.read_bytes(), session_index=expected.get('session_index'))
        return
    decoded = decode_fit(path.read_bytes(), session_index=expected.get('session_index'))
    samples = decoded['samples']
    assert len(samples) == expected['samples']
    assert decoded['duration_s'] == pytest.approx(expected['duration_s'], abs=1)
    powers = [s['power'] for s in samples if s.get('power') is not None]
    hrs = [s['hr'] for s in samples if s.get('hr') is not None]
    if expected.get('max_power_w') is not None:
        assert max(powers) == expected['max_power_w']
    if expected.get('max_hr_bpm') is not None:
        assert max(hrs) == expected['max_hr_bpm']
    for text in expected.get('warnings_contain') or []:
        assert any(text in w for w in decoded['warnings'])
