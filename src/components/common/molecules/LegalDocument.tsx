import { type ReactNode } from 'react';

import { css } from 'styled-system/css';

const styles = {
  document: css({
    minW: '0',
    textStyle: 'ko-common-b6',
    overflowWrap: 'anywhere',
    '& > * + *': { mt: '12px' },
    '& ol': {
      listStyleType: 'symbols(numeric "⓪" "①" "②" "③" "④" "⑤" "⑥" "⑦" "⑧" "⑨")',
      pl: '24px',
    },
    '& a': { textDecoration: 'underline' },
    '& .legal-table': { maxW: '100%', overflowX: 'auto' },
    '& table': { w: '100%', minW: '480px', borderCollapse: 'collapse' },
    '& th, & td': {
      p: '8px',
      border: '1px solid var(--color-border-default)',
      verticalAlign: 'top',
    },
    '& th': { bg: 'black.10' },
    '& thead th, & thead strong': { fontWeight: 'bold' },
  }),
};

/** 약관 원문의 문단과 표를 표시합니다. (Displays legal document paragraphs and tables.) */
export function LegalDocument({ children }: { children: ReactNode }) {
  return <div className={styles.document}>{children}</div>;
}
