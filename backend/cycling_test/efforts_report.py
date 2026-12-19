"""Report of an aerobic test made of efforts (TEST-PROVE-01)."""

import io
import json
from xml.sax.saxutils import escape
from matplotlib.figure import Figure
from .custom_fields import display_rows
from .report_zip import report_zip
from .reports import val
from .report_labels import metric_label
from . import threshold_power
from .training_zones import complete, references as test_references

# Change it with the report content: saved files are reused only within the same version.
RENDERER_VERSION = 'efforts-3'


def chart(test):
    samples = test.get('samples') or []
    if not samples:
        return None
    fig = Figure(figsize=(9, 3.6), layout='constrained')
    ax = fig.subplots()
    ax.plot([r['t'] / 60 for r in samples], [r.get('power') for r in samples], color='#247d70', linewidth=1)
    hr = ax.twinx()
    hr.plot([r['t'] / 60 for r in samples], [r.get('hr') for r in samples], color='#b85850', linewidth=1)
    for e in test['analysis'].get('efforts', []):
        if e.get('start_s') is not None:
            ax.axvspan(e['start_s'] / 60, e['end_s'] / 60, color='#1a62b7', alpha=0.1)
            ax.text(
                e['start_s'] / 60, 0.98, f" {e['number']}", transform=ax.get_xaxis_transform(), va='top', fontsize=8
            )
    ax.set(xlabel='Tempo trascorso (min)', ylabel='Potenza (W)')
    hr.set_ylabel('FC (bpm)')
    ax.grid(alpha=0.15)
    out = io.BytesIO()
    fig.savefig(out, format='png', dpi=150)
    return out.getvalue()


def rows(test):
    a = test['analysis']
    efforts = [
        [
            str(e['number']),
            val(e.get('duration_s')),
            val(e.get('start_s')),
            val(e.get('power_w')),
            val(e.get('hr_bpm')),
            val(e.get('hr_max_bpm')),
            val(e.get('cadence_rpm')),
            val(e.get('cadence_max_rpm')),
            '—' if e.get('power_coverage') is None else f"{e['power_coverage'] * 100:.1f} %",
        ]
        for e in a.get('efforts', [])
    ]
    references = [[r['description'], val(r['value']), val(r['unrounded'])] for r in a.get('references', [])]
    declared = a.get('declared_references') or {}
    calculated = {r['result'] for r in a.get('references', [])} | set(declared)
    origin = (
        'tracciato'
        if a['source'] == 'computed'
        else 'file CSV'
        if test.get('entry_source') == 'csv'
        else 'inserimento manuale'
    )
    summary = [
        row
        for key, row in (
            ('ftp_w', ('Potenza di soglia stimata - FTP (W)', val(a.get('ftp_w')))),
            ('ftp_w', ('Potenza di soglia / peso - FTP (W/kg)', val(a.get('ftp_wkg')))),
            ('threshold_w', ('Potenza di soglia stimata (W)', val(a.get('threshold_w')))),
            ('threshold_w', ('Potenza di soglia / peso (W/kg)', val(a.get('threshold_wkg')))),
            (
                'fthr_bpm',
                ('FTHR dichiarata (bpm)' if 'fthr_bpm' in declared else 'FTHR stimata (bpm)', val(a.get('fthr_bpm'))),
            ),
        )
        if key in calculated
    ] + [
        (
            'FC massima mantenuta 5 s (bpm)' if a['source'] == 'computed' else 'FC massima dichiarata (bpm)',
            val(a.get('fc_max_test_bpm')),
        ),
        ('Peso (kg)', val(test['settings'].get('weight_kg'))),
        ('Fonte peso', test['settings'].get('weight_source', 'dichiarato')),
        ('Origine dei valori', origin),
    ]
    source = a['protocol_snapshot']['spec'].get('method_source')
    if source:
        summary.append(('Fonte del metodo', source))
    origins = a.get('zone_sources') or {}
    if origins:
        summary.append(
            (
                'Zone',
                '; '.join(
                    ('FC' if c == 'hr' else 'potenza')
                    + ': schema '
                    + ('del protocollo' if origins[c] == 'protocol' else 'della società')
                    for c in ('hr', 'power')
                    if c in origins
                ),
            )
        )
    zones = []
    refs = test_references(test)
    for scheme in (complete(z, refs) for z in a.get('zones', [])):
        label = (
            ('FC' if scheme['scheme']['channel'] == 'hr' else 'Potenza')
            + ' / '
            + metric_label(scheme.get('reference_key', scheme['scheme']['reference']))
            + ' = '
            + val(scheme['reference_value'])
        )
        if not scheme['zones']:
            zones.append([label, 'n.d.', 'Riferimento assente', '-', '—', '—', '—'])
        for z in scheme['zones']:
            interval = ('>=' if z['lower_inclusive'] else '>') + str(round(z['lower_value'], 2))
            if z['upper_value'] is not None:
                interval += ' / ' + ('<=' if z['inclusive'] else '<') + str(round(z['upper_value'], 2))
            phases = z.get('phase_seconds') or {}
            zones.append(
                [label, z['name'], interval, 'n.d.' if z['seconds'] is None else str(round(z['seconds']))]
                + ['—' if phases.get(k) is None else str(round(phases[k])) for k in PHASES]
            )
    return summary, efforts, references, zones


EFFORT_HEADERS = [
    'Prova',
    'Durata s',
    'Inizio s',
    'Potenza W',
    'FC media',
    'FC max 5 s',
    'Cadenza media',
    'Cadenza max',
    'Copertura',
]
REFERENCE_HEADERS = ['Calcolo dichiarato', 'Risultato', 'Prima dell’arrotondamento']
PHASES = ('warmup', 'recovery', 'cooldown')


def zone_headers(test):
    """Tests saved before the split by phase hold the time of the whole session."""
    session = any(
        z.get('time_scope') != 'efforts' and any(r['seconds'] is not None for r in z['zones'])
        for z in test['analysis'].get('zones', [])
    )
    return [
        'Schema',
        'Zona',
        'Intervallo',
        'Secondi sessione' if session else 'Secondi prove',
        'Riscaldamento s',
        'Recupero s',
        'Defaticamento s',
    ]


def render(test, athlete, protocol, format, language='it', organization=None):
    from .pdf_style import styles, document, table, footer
    from reportlab.platypus import Paragraph, Image, Spacer
    from reportlab.lib.units import cm
    from .branding import ATTRIBUTION, logo_path

    a = test['analysis']
    title = athlete['surname'] + ' ' + athlete['name']
    summary, efforts, references, zones = rows(test)
    custom = display_rows(test)
    image = chart(test)
    if format == 'md':
        esc = lambda v: str(v).replace('|', '\\|').replace('\n', ' ')

        def grid(headers, body):
            if not body:
                return ''
            return (
                '| '
                + ' | '.join(headers)
                + ' |\n|'
                + '---|' * len(headers)
                + '\n'
                + ''.join('| ' + ' | '.join(esc(c) for c in r) + ' |\n' for r in body)
                + '\n'
            )

        text = (
            f'# {esc(protocol["name"])}\n\n## {esc(title)}\n\n{test["date"]} | versione {esc(protocol["version"])}\n\n'
            + esc(a['method'])
            + '\n\n'
            + grid(['Dato', 'Valore'], summary)
            + grid(EFFORT_HEADERS, efforts)
            + grid(REFERENCE_HEADERS, references)
            + grid(zone_headers(test), zones)
            + grid(['Campo', 'Valore'], custom)
            + ''.join('- ' + esc(w) + '\n' for w in threshold_power.warnings(a))
            + '\n'
            + esc(test.get('notes', ''))
            + '\n'
        )
        if image:
            text += '\n![Tracciato e finestre delle prove](tracciato.png)\n'
        text += '\n![Logo societario](logo.png)\n\n' + ATTRIBUTION + '\n'
        out = io.BytesIO()
        with report_zip(out) as z:
            z.writestr('report.md', text)
            z.writestr('manifest.json', json.dumps(test, ensure_ascii=False))
            z.writestr('logo.png', logo_path().read_bytes())
            if image:
                z.writestr('tracciato.png', image)
        return out.getvalue()
    out = io.BytesIO()
    s = styles()
    p = lambda v, style='BodyText': Paragraph(escape(str(v)), s[style])

    def grid(headers, body, widths):
        return table([[p(h, 'Small') for h in headers]] + [[p(c, 'Small') for c in r] for r in body], widths)

    story = [
        p('FUORIGIRI PERFORMANCE LAB', 'Small'),
        p(protocol['name'], 'Heading2'),
        p(title, 'Title'),
        p(test['date'] + ' | Versione ' + protocol['version'], 'Small'),
        p(a['method']),
    ]
    if image:
        story += [Spacer(1, 0.3 * cm), Image(io.BytesIO(image), width=17.7 * cm, height=7 * cm)]
    story += [p('Riepilogo', 'Heading2'), table([[p(k), p(v)] for k, v in summary], [10 * cm, 7.7 * cm], False)]
    if efforts:
        story += [
            p('Prove', 'Heading2'),
            grid(
                EFFORT_HEADERS,
                efforts,
                [1.4 * cm, 1.8 * cm, 1.8 * cm, 2.1 * cm, 1.8 * cm, 2.1 * cm, 2.2 * cm, 2.2 * cm, 2.3 * cm],
            ),
        ]
    if references:
        story += [
            p('Riferimenti calcolati', 'Heading2'),
            grid(REFERENCE_HEADERS, references, [10.7 * cm, 3 * cm, 4 * cm]),
        ]
    if zones:
        story += [
            p('Zone', 'Heading2'),
            grid(zone_headers(test), zones, [4.3 * cm, 1.4 * cm, 3.1 * cm, 1.7 * cm, 2.6 * cm, 2 * cm, 2.6 * cm]),
        ]
    if custom:
        story += [
            p('Campi aggiuntivi', 'Heading2'),
            table([[p(k), p(v)] for k, v in custom], [10 * cm, 7.7 * cm], False),
        ]
    if threshold_power.warnings(a):
        story += [p('Avvisi', 'Heading2')] + [p(w, 'Small') for w in threshold_power.warnings(a)]
    if test.get('notes'):
        story += [p('Note', 'Heading2'), p(test['notes'])]
    story += [
        p('Provenienza', 'Heading2'),
        p(
            (
                'Tracciato'
                if a['source'] == 'computed'
                else 'File CSV'
                if test.get('entry_source') == 'csv'
                else 'Inserimento manuale'
            )
            + ' | motore '
            + a['engine']
            + ' | revisione '
            + test['revision'],
            'Small',
        ),
    ]
    document(out, title).build(story, onFirstPage=footer, onLaterPages=footer)
    return out.getvalue()
