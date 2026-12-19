import test from 'node:test';
import assert from 'node:assert/strict';
import {protocolColors, seriesStyles} from '../src/seriesStyleModel.ts';
const t = (protocol_id, date, organization_id = 'o') => ({protocol_id, date, organization_id});
const tests = [
  t('ramp', '2026-03-01'),
  t('efforts', '2026-01-01'),
  t('ramp', '2026-02-01'),
  t('other', '2025-01-01', 'x')
];

test('a protocol keeps its colour for every athlete and after later tests', () => {
  const colors = protocolColors(tests, 'o');
  assert.deepEqual([...colors.keys()], ['efforts', 'ramp']);
  const ramp = {id: 'r', protocol_id: 'ramp'},
    efforts = {id: 'e', protocol_id: 'efforts'};
  assert.equal(seriesStyles([ramp], colors).get('r').color, seriesStyles([efforts, ramp], colors).get('r').color);
  assert.notEqual(colors.get('ramp'), colors.get('efforts'));
  const later = protocolColors([...tests, t('new', '2026-04-01'), t('efforts', '2026-05-01')], 'o');
  for (const [id, color] of colors) assert.equal(later.get(id), color);
});
test('series of one protocol share the colour and differ by marker', () => {
  const styles = seriesStyles(
    [
      {id: 'a', protocol_id: 'ramp'},
      {id: 'b', protocol_id: 'ramp'}
    ],
    protocolColors(tests, 'o')
  );
  assert.equal(styles.get('a').color, styles.get('b').color);
  assert.notEqual(styles.get('a').symbol, styles.get('b').symbol);
});
