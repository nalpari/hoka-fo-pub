import { type ReactNode } from 'react';

import { Grid } from 'styled-system/jsx';

import { dataListBoundaryRecipe } from '@/components/common/atoms/DataList.recipe';
import { EmptyState } from '@/components/common/atoms/EmptyState';
import { Typography } from '@/components/common/atoms/Typography';

type DataRow = { label: ReactNode; value: ReactNode; meta?: ReactNode; id?: string };

type DataRowsProps = {
  rows: DataRow[];
  emptyMessage?: ReactNode;
  className?: string;
  ariaLabel?: string;
};

const list = dataListBoundaryRecipe({ top: 'strong' });

/** 레이블과 값으로 구성된 내역 목록을 표시합니다 (Label/value row list with a shared empty state for account and order histories). */
function DataRows({
  rows,
  emptyMessage = '표시할 내역이 없습니다.',
  className,
  ariaLabel,
}: DataRowsProps) {
  return (
    <section aria-label={ariaLabel} className={[list, className].filter(Boolean).join(' ')}>
      {rows.length ? (
        rows.map((item, index) => (
          <Grid
            as="article"
            gridTemplateColumns="minmax(120px, .7fr) 2fr auto"
            gap="4"
            alignItems="center"
            minH="16"
            px="4"
            borderBottom="1px solid var(--color-border-subtle)"
            _mobile={{
              gridTemplateColumns: '1fr auto',
              '& span:first-child': {
                gridColumn: '1 / -1',
              },
            }}
            css={{
              '&&': {
                _mobile: {
                  '& span:first-child': {
                    color: 'var(--color-text-tertiary)',
                  },
                },
              },
            }}
            key={item.id ?? index}
          >
            <Typography variant="b6">{item.label}</Typography>
            <Typography as="strong" variant="b6B">
              {item.value}
            </Typography>
            {item.meta ? (
              <Typography as="small" variant="b8">
                {item.meta}
              </Typography>
            ) : null}
          </Grid>
        ))
      ) : (
        <EmptyState description={emptyMessage} title="내역이 없습니다." />
      )}
    </section>
  );
}

export type AccountDataRow = { label: string; value: string; status?: string };

type Props = { rows: AccountDataRow[]; emptyMessage?: string };

/** 계정 내역의 행과 빈 상태를 표시합니다 (Displays the account data list composition). */
export function AccountDataList({ rows, emptyMessage }: Props) {
  return (
    <DataRows
      emptyMessage={emptyMessage}
      rows={rows.map((row) => ({
        label: row.label,
        value: row.value,
        meta: row.status,
        id: row.label,
      }))}
    />
  );
}

export { DataRows };
