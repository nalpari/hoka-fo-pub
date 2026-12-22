import { css } from 'styled-system/css';

export const couponDescription = css({
  color: 'black.100',
  lineHeight: 'body!',
  _mobile: { color: '#4D4D4D' },
});

export const couponDetailNumber = css({
  '&&': {
    display: 'inline-flex',
    alignItems: 'center',
    fontWeight: '700',
    lineHeight: 'body',
  },
});

export const couponDetailStyles = {
  period: css({ color: '#040404', '&&&': { fontWeight: '500' } }),
  term: css({
    flexShrink: '0',
    lineHeight: 'body',
    color: '#4D4D4D',
  }),
  value: css({
    m: '0',
    minW: '0',
    textAlign: 'right',
    '&&': { fontWeight: '500' },
    color: 'black.100',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-end',
    lineHeight: 'body',
    overflowWrap: 'anywhere',
  }),
  conditionTitle: css({
    lineHeight: 'body',
    color: '#4D4D4D',
  }),
  body: css({ whiteSpace: 'pre-line', lineHeight: 'body', color: 'black.100' }),
  notice: css({
    '&&': {
      fontSize: 'body.13',
      lineHeight: 'body',
      color: '#777777',
    },
    pt: '16px',
    borderTop: '1px solid token(colors.black.20)',
  }),
};

export const couponStyles = {
  card: css({
    pos: 'relative',
    minW: '0',
    minH: '195px',
    h: '195px',
    '& > *': { flexShrink: '0' },
    py: '32px',
    pl: '33px',
    pr: '25px',
    gap: '32px',
    backgroundImage: 'url(/images/mypage/coupon.svg)',
    backgroundSize: '100% 100%',
    backgroundRepeat: 'no-repeat',
    _mobile: {
      minH: '170px',
      h: 'auto',
      pt: '25px',
      pb: '19px',
      gap: '24px',
      backgroundImage: 'url(/images/mypage/coupon-mobile.svg)',
    },
  }),
  detailsButton: css({
    flexShrink: '0',
    position: 'relative',
    '&::before': { content: '""', position: 'absolute', inset: '-8px' },
  }),
  condition: css({ minH: '1lh' }),
  benefitNumber: css({ lineHeight: '1!' }),
  benefitUnit: css({ lineHeight: '1.2!' }),
  registrationButton: css({
    w: '180px',
    _mobile: { flex: '1', minW: '0', w: 'auto', '--button-height': '42px' },
  }),
  registrationText: css({ lineHeight: 'body!' }),
};
