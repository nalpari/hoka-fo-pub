import { css } from 'styled-system/css';

export const catalogHeading = css({
  '--catalog-heading-size': 'token(fontSizes.heading.32)',
  '--catalog-heading-line-height': '41.6px',
  _mobile: {
    '--catalog-heading-size': 'token(fontSizes.heading.24)',
    '--catalog-heading-line-height': '28.8px',
  },
  '&&': {
    fontFamily: 'en',
    fontSize: 'var(--catalog-heading-size)',
    fontWeight: '900',
    letterSpacing: '0',
    lineHeight: 'var(--catalog-heading-line-height)',
  },
});
