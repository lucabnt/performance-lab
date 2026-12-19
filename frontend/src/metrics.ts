import {language} from './i18n';
const labels: Record<string, [string, string]> = {
  peak_w: ['Picco dichiarato / finestra protocollo (W)', 'Declared peak / protocol window (W)'],
  peak_wkg: ['Picco / peso (W/kg)', 'Peak / weight (W/kg)'],
  best_1s_w: ['Migliori 1 s (W)', 'Best 1 s (W)'],
  best_5s_w: ['Migliori 5 s (W)', 'Best 5 s (W)'],
  time_to_peak_s: ['Tempo al picco (s)', 'Time to peak (s)'],
  mean_w: ['Potenza media (W)', 'Mean power (W)'],
  mean_wkg: ['Potenza media / peso (W/kg)', 'Mean power / weight (W/kg)'],
  work_kj: ['Lavoro meccanico osservato (kJ)', 'Observed mechanical work (kJ)'],
  end_power_w: ['Potenza finale (W)', 'End power (W)'],
  fatigue_pct: ['Calo picco-finale (%)', 'Peak-to-end decline (%)'],
  decline_ws: ['Pendenza picco-finale (W/s)', 'Peak-to-end slope (W/s)'],
  declared_fatigue_ws: [
    'Indice di fatica storico, formula non verificata (W/s)',
    'Historical fatigue index, unverified formula (W/s)'
  ],
  cadence_max_rpm: ['Cadenza massima (rpm)', 'Maximum cadence (rpm)'],
  cadence_mean_rpm: ['Cadenza media (rpm)', 'Mean cadence (rpm)'],

  lactate_2_w: ['Potenza a 2 mmol/L · W', 'Power at 2 mmol/L · W'],
  lactate_4_w: ['Potenza a 4 mmol/L · W', 'Power at 4 mmol/L · W'],
  vo2peak_l_min: ['VO₂peak · L/min', 'VO₂peak · L/min'],
  vo2peak_ml_kg_min: ['VO₂peak · mL/kg/min', 'VO₂peak · mL/kg/min'],
  map_w: ['MAP operativa · W', 'Operational MAP · W'],
  map_alt_w: ['MAP interpolata · W', 'Interpolated MAP · W'],
  map_wkg: ['MAP relativa · W/kg', 'Relative MAP · W/kg'],
  threshold_power_w: ['Potenza di soglia · W', 'Threshold power · W'],
  threshold_power_wkg: ['Potenza di soglia relativa · W/kg', 'Relative threshold power · W/kg'],
  threshold_w: ['Potenza di soglia · W', 'Threshold power · W'],
  threshold_wkg: ['Potenza di soglia relativa · W/kg', 'Relative threshold power · W/kg'],
  ftp_w: ['Potenza di soglia (FTP) · W', 'Threshold power (FTP) · W'],
  ftp_wkg: ['Potenza di soglia relativa (FTP) · W/kg', 'Relative threshold power (FTP) · W/kg'],
  weight_kg: ['Peso · kg', 'Weight · kg'],
  height_cm: ['Statura · cm', 'Height · cm'],
  fthr_bpm: ['FC di soglia (FTHR) · bpm', 'Threshold HR (FTHR) · bpm'],
  fc_max_test_bpm: ['FC massima osservata · bpm', 'Observed maximum HR · bpm'],
  fc_max_reference_bpm: ['FC massima di riferimento · bpm', 'Reference maximum HR · bpm'],
  hr_max_bpm: ['FC massima osservata · bpm', 'Observed maximum HR · bpm'],
  hr_lt1_bpm: ['FC alla prima soglia · bpm', 'HR at first threshold · bpm'],
  hr_lt2_bpm: ['FC alla seconda soglia · bpm', 'HR at second threshold · bpm'],
  p1_w: ['Prima soglia (P1) · W', 'First threshold (P1) · W'],
  p2_w: ['Seconda soglia (P2) · W', 'Second threshold (P2) · W'],
  cp_w: ['Potenza critica (CP) · W', 'Critical power (CP) · W'],
  rest_hr: ['FC a riposo · bpm', 'Resting HR · bpm'],
  rest_after_s: ['Durata riposo · s', 'Rest duration · s'],
  threshold_coefficient: ['Coefficiente MAP → soglia', 'MAP to threshold coefficient'],
  rpe: ['Sforzo percepito (RPE)', 'Perceived exertion (RPE)'],
  end_s: ['Durata sforzo · s', 'Effort duration · s'],
  dichiarato: ['Dichiarata', 'Declared'],
  dichiarata_ftp: ['Dichiarata come FTP', 'Stated as FTP'],
  stimata_da_map: ['Stimata dalla MAP', 'Estimated from MAP'],
  stimata_da_pstep: ['Stimata dalla potenza finale (Pstep)', 'Estimated from final step power (Pstep)'],
  stimata_protocollo: ['Stimata dal calcolo del protocollo a prove', 'Estimated by the effort protocol calculation'],
  effort: ['Prova', 'Effort'],
  warmup: ['Riscaldamento', 'Warm-up'],
  increment: ['Incremento', 'Increment'],
  recovery: ['Recupero', 'Recovery'],
  cooldown: ['Defaticamento', 'Cool-down']
};
export const metricLabel = (key: string) => {
  const m = /^lactate_(\d+(?:p\d+)?)_(w|wkg|hr_bpm)$/.exec(key);
  if (m) {
    const name = (
      language === 'en'
        ? {w: 'Power', wkg: 'Relative power', hr_bpm: 'HR'}
        : {w: 'Potenza', wkg: 'Potenza relativa', hr_bpm: 'FC'}
    )[m[2] as 'w' | 'wkg' | 'hr_bpm'];
    return (
      name +
      (language === 'en' ? ' at ' : ' a ') +
      m[1].replace('p', '.') +
      ' mmol/L · ' +
      {w: 'W', wkg: 'W/kg', hr_bpm: 'bpm'}[m[2] as 'w' | 'wkg' | 'hr_bpm']
    );
  }
  return labels[key]?.[language === 'en' ? 1 : 0] || key.replaceAll('_', ' ');
};
export const numberText = (v: any) =>
  v == null ? '—' : typeof v === 'number' ? new Intl.NumberFormat(language, {maximumFractionDigits: 2}).format(v) : v;
