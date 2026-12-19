type Row = Record<string, any>;

/** SOGLIA-UNICA-01: threshold_w and ftp_w are one quantity by different methods; same rules as threshold_power.py. */
export const thresholdMetrics = ['threshold_power_w', 'threshold_power_wkg'];
export const storedThresholdMetrics = ['threshold_w', 'threshold_wkg', 'ftp_w', 'ftp_wkg'];
export const isThreshold = (key: string) => key === 'threshold_w' || key === 'ftp_w';

export function thresholdKey(a: Row): 'threshold_w' | 'ftp_w' | null {
  return a.threshold_w != null ? 'threshold_w' : a.ftp_w != null ? 'ftp_w' : null;
}

export function thresholdSource(a: Row): string | null {
  const key = thresholdKey(a);
  if (!key) return null;
  if ((a.references || []).some((r: Row) => r.result === key)) return 'stimata_protocollo';
  return key === 'ftp_w' ? 'dichiarata_ftp' : a.threshold_source || null;
}

/** Read-only view for charts; the stored analysis is not changed. */
export function withThresholdPower(test: Row): Row {
  const a = test.analysis || {},
    key = thresholdKey(a);
  return {
    ...test,
    analysis: {
      ...a,
      threshold_power_w: key ? a[key] : null,
      threshold_power_wkg: key ? (a[key + 'kg'] ?? null) : null,
      threshold_power_source: thresholdSource(a)
    }
  };
}

/** Saved warnings about missing power zones no longer apply when threshold power is available. */
export function currentWarnings(a: Row): string[] {
  const rows: string[] = a.warnings || [];
  return thresholdKey(a)
    ? rows.filter(w => !/^Zone watt non calcolate: .* usa il riferimento (Watt Soglia|FTP|Potenza di soglia), /.test(w))
    : rows;
}

/**
 * Latest threshold power of an athlete, by any method: same choice as the automatic profile zones.
 * On the same date a reference entered in the profile precedes a test, then threshold_w precedes ftp_w.
 */
export function latestThreshold(athlete: Row, tests: Row[]): Row | null {
  const found = [
    ...tests
      .filter(t => thresholdKey(t.analysis || {}))
      .map(t => {
        const key = thresholdKey(t.analysis)!;
        return {date: t.date, value: t.analysis[key], key, test: t, explicit: 0};
      }),
    ...(athlete.training_references || [])
      .filter((r: Row) => isThreshold(r.type) && (r.record_status ?? 'active') === 'active')
      .map((r: Row) => ({date: r.date, value: r.value, key: r.type, reference: r, explicit: 1}))
  ];
  const stated = (c: Row) => Number(c.key === 'threshold_w');
  return (
    found.sort((a, b) => b.date.localeCompare(a.date) || b.explicit - a.explicit || stated(b) - stated(a))[0] ?? null
  );
}
