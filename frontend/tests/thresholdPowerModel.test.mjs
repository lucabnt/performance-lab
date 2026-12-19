import test from 'node:test';
import assert from 'node:assert/strict';
import {currentWarnings, latestThreshold, thresholdSource, withThresholdPower} from '../src/thresholdPowerModel.ts';
import {progressionSeries} from '../src/athleteProgressionModel.ts';

const row = (id, date, analysis) => withThresholdPower({id, date, protocol_id: 'p', settings: {}, analysis});

test('threshold power reads either stored field and keeps its method', () => {
  const ftp = row('a', '2026-01-01', {ftp_w: 235, ftp_wkg: 3.9}).analysis;
  assert.deepEqual([ftp.threshold_power_w, ftp.threshold_power_wkg], [235, 3.9]);
  assert.equal(ftp.threshold_power_source, 'dichiarata_ftp');
  assert.equal(thresholdSource({ftp_w: 1, references: [{result: 'ftp_w'}]}), 'stimata_protocollo');
  assert.equal(row('b', '2026-01-01', {map_w: 300}).analysis.threshold_power_w, null);
});

test('a change of method starts another series', () => {
  const tests = [
    row('a', '2026-01-01', {threshold_w: 240, threshold_source: 'stimata_da_map'}),
    row('b', '2026-02-01', {ftp_w: 250})
  ];
  const series = progressionSeries(tests, [], 'threshold_power_w');
  assert.deepEqual(series.map(s => s.source).sort(), ['dichiarata_ftp', 'stimata_da_map']);
});

test('the outdated zone warning disappears only with a threshold power', () => {
  const w =
    'Zone watt non calcolate: lo schema della società usa il riferimento Watt Soglia, che questo protocollo non calcola.';
  assert.deepEqual(currentWarnings({ftp_w: 221, warnings: [w]}), []);
  assert.deepEqual(currentWarnings({warnings: [w]}), [w]);
});

test('the athlete list shows the latest threshold power from tests or profile references', () => {
  const tests = [
    {date: '2026-03-01', analysis: {threshold_w: 240}},
    {date: '2026-12-12', analysis: {ftp_w: 221}},
    {date: '2026-12-13', analysis: {map_w: 300}}
  ];
  const ref = (date, value, extra = {}) => ({type: 'threshold_w', date, value, record_status: 'active', ...extra});
  assert.equal(latestThreshold({}, tests).value, 221);
  assert.equal(latestThreshold({training_references: [ref('2026-12-12', 230)]}, tests).value, 230);
  const ignored = [ref('2026-12-14', 250, {record_status: 'deleted'}), ref('2026-12-14', 260, {type: 'cp_w'})];
  assert.equal(latestThreshold({training_references: ignored}, tests).value, 221);
  assert.equal(latestThreshold({}, [tests[2]]), null);
  // Same date, two methods: the same choice as current() in athlete_references.py.
  const sameDay = [tests[1], {date: '2026-12-12', analysis: {threshold_w: 240}}];
  assert.equal(latestThreshold({}, sameDay).value, 240);
  const refs = [ref('2026-12-12', 225, {type: 'ftp_w'}), ref('2026-12-12', 230)];
  assert.equal(latestThreshold({training_references: refs}, sameDay).value, 230);
});
