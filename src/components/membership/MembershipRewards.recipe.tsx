import { css, cva } from 'styled-system/css';

import { dataListBoundaryRecipe } from '@/components/common/atoms/DataList.recipe';

export const membershipBadge = cva({
  base: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    flexShrink: 0,
    w: '63px',
    h: '72px',
    bg: 'offWhite.100',
    clipPath: 'polygon(50% 0,100% 25%,100% 75%,50% 100%,0 75%,0 25%)',
    _mobile: {
      '&[data-placement="summary"]': { display: 'none' },
      '&[data-placement="side"]': {
        position: 'absolute',
        top: '28px',
        right: '0',
        w: '56.7px',
        h: '64.8px',
      },
    },
  },
  variants: {
    tier: {
      ELITE: {
        w: '72px',
        bg: 'blue.100',
        borderRadius: 'full',
        clipPath: 'none',
        _mobile: {
          '&[data-placement="side"]': { w: '64.8px' },
        },
      },
      ADVANCED: {
        w: '72px',
        h: '70px',
        bg: 'citrus.100',
        clipPath: 'polygon(50% 0,100% 38%,81% 100%,19% 100%,0 38%)',
        _mobile: {
          '&[data-placement="side"]': { w: '64.8px', h: '62.1px' },
        },
      },
      RUNNER: {},
    },
  },
});

export const sideBadgeInitial = css({ _mobile: { '&&': { fontSize: '29.7px' } } });

const benefitDivider = {
  content: '""',
  position: 'absolute',
  insetInlineEnd: '-20px',
  top: '50%',
  transform: 'translateY(-50%)',
  w: '1px',
  h: '60px',
  bg: 'black.20',
} as const;

export const membershipStyles = {
  purchaseLabel: css({ _web: { alignSelf: 'flex-start' } }),
  tierBody: css({ '&&': { lineHeight: 'body' } }),
  purchaseAmount: css({ _mobile: { '&&': { lineHeight: 'hoka' } } }),
  benefitHeading: css({ pb: '16px' }, dataListBoundaryRecipe.raw({ bottom: 'strong' })),
  memberPerks: css({
    _web: {
      py: '32px',
      borderBottom: '1px solid var(--color-border-subtle)',
    },
    _mobile: {
      pt: '24px',
      '& > :not(:last-child), &[data-has-coupons] > :last-child': {
        borderBottom: '1px solid var(--color-border-subtle)',
      },
    },
  }),
  memberPerk: css({
    _web: {
      position: 'relative',
      minH: '60px',
      '&:nth-child(odd):not(:last-child)::after': benefitDivider,
    },
    _mobile: { py: '20px' },
  }),
  couponBenefit: css({
    _web: {
      py: '32px',
      borderBottom: '1px solid var(--color-border-subtle)',
      '&:nth-child(odd):not(:last-child)::after': benefitDivider,
      '&:nth-child(odd):not(:last-child)::before': {
        content: '""',
        position: 'absolute',
        right: '-40px',
        bottom: '-1px',
        w: '40px',
        h: '1px',
        bg: 'black.20',
      },
    },
    _mobile: {
      py: '20px',
      '&:first-child:not([data-follows-member-perks] > *)': { pt: '0' },
      '&:last-child': { pb: '0' },
      '&:not(:last-child)': { borderBottom: '1px solid var(--color-border-subtle)' },
    },
  }),
  couponDescription: css({ _mobile: { pl: '28px' } }),
  benefitTitle: css({ _mobile: { '&&': { lineHeight: '1.4' }, whiteSpace: 'pre-line' } }),
  notices: css({
    _web: { borderTopWidth: '0' },
    _mobile: { pt: '19px' }, // The 1px border completes the 20px spacing.
  }),
  couponValidity: css({ color: '#707070' }),
  progressNotice: css({
    _web: { gridColumn: '1 / -1', mt: '4px' },
    _mobile: { alignSelf: 'flex-start', maxW: 'full', mt: '8px', textAlign: 'right' },
  }),
  progressTooltip: css({
    textAlign: 'center',
    overflowWrap: 'anywhere',
    whiteSpace: 'pre-line',
  }),
  tierHeading: css(
    { pb: '16px', _mobile: { display: 'none' } },
    dataListBoundaryRecipe.raw({ bottom: 'strong' }),
  ),
};
