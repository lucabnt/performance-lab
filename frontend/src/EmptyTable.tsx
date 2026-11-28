import {DataTable} from '@cycling-suite/ui';
import {language} from './i18n';

/** UI-VUOTI-01: a table stays visible when empty and says so explicitly. */
export function EmptyTable({
  rows,
  columns,
  empty
}: {
  rows: Record<string, any>[];
  columns: Parameters<typeof DataTable>[0]['columns'];
  empty?: string;
}) {
  return (
    <>
      <DataTable rows={rows} columns={columns} />
      {!rows.length && (
        <p className="muted empty-table">{empty ?? (language === 'en' ? 'No data.' : 'Nessun dato.')}</p>
      )}
    </>
  );
}
