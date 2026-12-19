"""Threshold power: one quantity, several methods (SOGLIA-UNICA-01).

``threshold_w`` (stated, or coefficient × MAP) and ``ftp_w`` (field tests, or
stated as FTP) both estimate threshold power. They stay separate in records,
CSV files and sync; reading, histories and zones treat them as one quantity
and always keep the method next to the value. Values from different methods are
never averaged or joined in one series. MAP, CP, P1 and P2 are other quantities.
"""

import re

KEYS = ('threshold_w', 'ftp_w')
METRICS = ('threshold_power_w', 'threshold_power_wkg')
# Stored metrics replaced by METRICS wherever histories are presented.
STORED_METRICS = ('threshold_w', 'threshold_wkg', 'ftp_w', 'ftp_wkg')
ZONE_WARNING = re.compile(r'^Zone watt non calcolate: .* usa il riferimento (Watt Soglia|FTP|Potenza di soglia), ')


def key_of(values, preferred='threshold_w'):
    """Stored key holding threshold power: the preferred one, otherwise the other."""
    for key in (preferred, *(k for k in KEYS if k != preferred)):
        if values.get(key) is not None:
            return key
    return None


def reference(values, name):
    """Zone reference and its stored key; only threshold power has an alternative."""
    key = key_of(values, name) if name in KEYS else name
    return (values.get(key) if key else None), key


def metric(analysis, name):
    if name not in METRICS:
        return analysis.get(name)
    key = key_of(analysis)
    if key is None:
        return None
    return analysis.get(key if name.endswith('_w') else key[:-2] + '_wkg')


def source(analysis):
    """Method behind the value: coefficient, statement or protocol calculation."""
    key = key_of(analysis)
    if key is None:
        return None
    if any(r.get('result') == key for r in analysis.get('references') or []):
        return 'stimata_protocollo'
    return 'dichiarata_ftp' if key == 'ftp_w' else analysis.get('threshold_source')


def calculation(analysis):
    """Calculation declared by the effort protocol for the value, if any."""
    key = key_of(analysis)
    return next((r for r in analysis.get('references') or [] if r.get('result') == key), None)


def method(analysis, language='it'):
    from .report_labels import metric_label

    found = calculation(analysis)
    return found['description'] if found else metric_label(source(analysis) or 'n.d.', language)


def warnings(analysis):
    """Saved warnings, without the missing power zones that the unified reference now fills."""
    rows = analysis.get('warnings') or []
    return rows if key_of(analysis) is None else [w for w in rows if not ZONE_WARNING.match(w)]


def presented(metrics):
    return [m for m in metrics if m not in STORED_METRICS]
