import {useState} from 'react';
import {language} from './i18n';
type Row = Record<string, any>;
const blank = (v: any) => v == null || v === '';

/** One input for stated threshold power; the choice keeps the original field (threshold_w or ftp_w). */
export function ThresholdPowerField({draft, change}: {draft: Row; change: (key: string, value: string) => void}) {
  const en = language === 'en';
  const [chosen, setChosen] = useState<string | null>(null);
  const key = chosen ?? (blank(draft.threshold_w) && !blank(draft.ftp_w) ? 'ftp_w' : 'threshold_w');
  const other = key === 'ftp_w' ? 'threshold_w' : 'ftp_w';
  const both = !blank(draft[other]);
  const input = (k: string) => (
    <input
      type="number"
      step="any"
      min="0"
      inputMode="decimal"
      value={draft[k] ?? ''}
      onChange={e => {
        setChosen(key);
        change(k, e.target.value);
      }}
    />
  );
  return (
    <>
      <label>
        {en ? 'Stated threshold power · W' : 'Potenza di soglia dichiarata · W'}
        {input(key)}
      </label>
      {both ? (
        <label>
          {other === 'ftp_w'
            ? en
              ? 'Other saved estimate: FTP · W'
              : 'Altra stima salvata: FTP · W'
            : en
              ? 'Other saved estimate: threshold watts · W'
              : 'Altra stima salvata: Watt Soglia · W'}
          {input(other)}
        </label>
      ) : (
        <label>
          {en ? 'Stated as' : 'Dichiarata come'}
          <select
            value={key}
            onChange={e => {
              const next = e.target.value;
              if (next === key) return;
              change(next, draft[key] ?? '');
              change(key, '');
              setChosen(next);
            }}
          >
            <option value="threshold_w">{en ? 'Threshold watts' : 'Watt Soglia'}</option>
            <option value="ftp_w">FTP</option>
          </select>
        </label>
      )}
    </>
  );
}
