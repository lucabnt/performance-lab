type Row = Record<string, any>;

const palette = ['#1a62b7', '#bf523e', '#248777', '#7952a3', '#ad7419', '#63734b', '#b44d78', '#3d9bd1'];
const symbols = ['circle', 'diamond', 'square', 'triangle-up', 'x', 'star'];

/**
 * One colour per protocol version for the whole organization, whatever athlete, filter or metric is shown.
 * Protocols are ranked by their first test, deleted ones included, so later tests do not move the colours.
 */
export function protocolColors(tests: Row[], org: string): Map<string, string> {
  const first = new Map<string, string>();
  for (const t of tests)
    if (t.organization_id === org && t.protocol_id && !(first.get(t.protocol_id)! <= t.date))
      first.set(t.protocol_id, t.date);
  return new Map(
    [...first]
      .sort((a, b) => a[1].localeCompare(b[1]) || a[0].localeCompare(b[0]))
      .map(([id], i) => [id, palette[i % palette.length]])
  );
}

/** Series sharing a colour (methods of one protocol, or a palette used up) differ by marker. */
export function seriesStyles(series: Row[], colors: Map<string, string>): Map<string, {color: string; symbol: string}> {
  const used = new Map<string, number>();
  return new Map(
    series.map(s => {
      const color = colors.get(s.protocol_id) ?? palette[0],
        n = used.get(color) ?? 0;
      used.set(color, n + 1);
      return [s.id, {color, symbol: symbols[n % symbols.length]}];
    })
  );
}
