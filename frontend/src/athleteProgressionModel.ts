type Row = Record<string, any>;
export function progressionSeries(tests: Row[], protocols: Row[], metric: string) {
  const buckets = new Map<string, Row>();
  for (const t of [...tests].sort((a, b) => a.date.localeCompare(b.date) || a.id.localeCompare(b.id))) {
    const a = t.analysis;
    const valid =
      typeof a[metric] === 'number' &&
      Number.isFinite(a[metric]) &&
      !(metric.endsWith('wkg') && t.settings?.weight_source === 'stimato');
    const source = (metric.startsWith('threshold_power_') ? a.threshold_power_source : a.threshold_source) || 'n.d.';
    const method =
      a.comparison_key ||
      JSON.stringify([
        a.preset?.hash,
        a.engine,
        a.source,
        a.gas?.source,
        a.gas?.vo2peak?.method_id,
        t.settings?.conditions || {}
      ]);
    const id = JSON.stringify([t.protocol_id, method, source]);
    if (!buckets.has(id)) {
      const p = protocols.find(p => p.id === t.protocol_id);
      buckets.set(id, {
        id,
        protocol_id: t.protocol_id,
        title: (p?.name || 'Protocollo') + ' · ' + (p?.version || '?'),
        method:
          a.preset?.name ||
          ({computed: 'Calcolato dal tracciato', manual: 'Dichiarato manualmente', 'legacy-csv': 'Storico CSV'} as Row)[
            a.source
          ] ||
          'Metodo storico',
        source,
        valid: 0,
        tests: []
      });
    }
    buckets.get(id)!.tests.push(valid ? t : {...t, analysis: {...a, [metric]: null}});
    if (valid) buckets.get(id)!.valid++;
  }
  return [...buckets.values()]
    .filter(s => s.valid > 0)
    .sort((a, b) => b.valid - a.valid || a.id.localeCompare(b.id))
    .map((s, i): Row => ({...s, code: 'S' + (i + 1)}));
}

/**
 * Segments between consecutive tests of different series: a visual guide through a change of
 * method, not a trend. Null values separate the segments; series and statistics are unchanged.
 */
export function seriesConnector(series: Row[], metric: string): {x: string[]; y: (number | null)[]} | null {
  const points = series
    .flatMap(s =>
      s.tests
        .filter((t: Row) => Number.isFinite(t.analysis[metric]))
        .map((t: Row) => ({series: s.id, date: t.date, value: t.analysis[metric]}))
    )
    .sort((a, b) => a.date.localeCompare(b.date));
  const x: string[] = [],
    y: (number | null)[] = [];
  for (let i = 1; i < points.length; i++) {
    const a = points[i - 1],
      b = points[i];
    if (a.series === b.series) continue;
    x.push(a.date, b.date, b.date);
    y.push(a.value, b.value, null);
  }
  return x.length ? {x, y} : null;
}

/** Threshold power is common to the aerobic protocols; MAP only when no test has a threshold. */
export function defaultProgression(tests: Row[]): string {
  const has = (...keys: string[]) => tests.some(t => keys.some(k => t.analysis?.[k] != null));
  return !has('threshold_w', 'ftp_w') && has('map_w') ? 'map_w' : 'threshold_power_w';
}
