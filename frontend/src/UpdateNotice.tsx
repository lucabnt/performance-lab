import {useEffect, useState} from 'react';
import {tr} from './i18n';

/** Shown only when GitHub has a newer release; offline or up to date it renders nothing. */
export function UpdateNotice({api}: {api: any}) {
  const [update, setUpdate] = useState<{version: string; url: string} | null>(null);
  useEffect(() => {
    let timer = 0,
      closed = false,
      attempts = 0;
    const load = () =>
      api('updates')
        .then((answer: any) => {
          if (closed) return;
          setUpdate(answer.update);
          if (answer.checking && ++attempts < 10) timer = window.setTimeout(load, 1500);
        })
        .catch(() => {});
    load();
    return () => {
      closed = true;
      window.clearTimeout(timer);
    };
  }, []);
  if (!update) return null;
  return (
    <p className="alert success" role="status">
      <span>
        {tr('È disponibile una nuova versione di Fuorigiri:')} <strong>{update.version}</strong>.{' '}
        {tr('Fai un backup prima di aggiornare.')}{' '}
        <a href={update.url} target={(window as any).FuorigiriNative ? undefined : '_blank'} rel="noopener noreferrer">
          {tr('Apri la pagina di download')}
        </a>
      </span>
    </p>
  );
}
