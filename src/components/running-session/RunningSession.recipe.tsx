import { css, cva } from 'styled-system/css';

const layout = css.raw({
  w: 'min(calc(100% - var(--layout-web-content-inline-space)), var(--layout-web-content-max-width))',
  mx: 'auto',
  pt: '96px',
  _mobile: { w: '100%', gap: '0', pt: '12', alignItems: 'stretch' },
});

const headerControls = css.raw({
  _mobile: {
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: '8px',
    pb: '24px',
  },
});

export const runClubCategoryBadge = css({
  _web: { minH: '27px', py: '3px' },
  _mobile: { '&&': { minH: '0', py: '4px' } },
});

export const runClubStyles = {
  layout: css.raw(layout, { gap: '4', pb: '96px', _mobile: { pb: '72px' } }),
  emptyLayout: css.raw(layout, { gap: '4', pb: '160px', _mobile: { pb: '0' } }),
  body: css.raw({ w: '100%', gap: '32px', _mobile: { gap: '0' } }),
  header: css.raw({
    gap: '10',
    alignItems: 'center',
    _mobile: { alignItems: 'stretch', gap: '0', px: '4' },
  }),
  heading: css.raw({
    gap: '8',
    alignItems: 'center',
    textAlign: 'center',
    _mobile: {
      gap: '16px',
      pb: '24px',
      alignItems: 'flex-start',
      textAlign: 'left',
      w: '100%',
    },
  }),
  pageTitle: css({ '&&': { lineHeight: '30.72px' } }),
  headerControls,
  desktopHistory: css.raw({ justifyContent: 'flex-end', _mobile: { display: 'none' } }),
  mobileHistory: css.raw({ display: 'none', _mobile: { display: 'block', ml: 'auto' } }),
  historyLabel: css({ display: 'block' }),
  filters: css({ display: 'flex', alignItems: 'center', gap: '8px', _mobile: { gap: '6px' } }),
  filterButton: css({
    w: '120px',
    minW: '0',
    '& > span': { w: '100%' },
    _mobile: {
      w: 'auto',
      '--button-height': '32px',
      '--button-padding-x': '16px',
      '&:nth-child(1)': { w: '58px' },
      '&:nth-child(2)': { w: '87px' },
      '&:nth-child(3)': { w: '100px' },
    },
  }),
  results: css.raw({
    gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
    columnGap: '4',
    rowGap: '24',
    _mobile: {
      gridTemplateColumns: 'minmax(0, 1fr)',
      rowGap: '32px',
    },
  }),
  result: css.raw({ gap: '3' }),
  card: css({ gap: '20px', _mobile: { gap: '0' } }),
  cardImageLink: css({
    position: 'relative',
    aspectRatio: '3 / 4',
    overflow: 'hidden',
    borderRadius: '0',
    _mobile: { aspectRatio: '1' },
    '&::before': { bg: 'rgba(0, 0, 0, 0.3)' },
  }),
  cardImage: css({ w: '100%', h: '100%', objectFit: 'cover' }),
  imageOverlay: css.raw({ pos: 'absolute', left: '0', top: '0', w: '100%', h: '100%' }),
  overlayContent: css.raw({
    w: '100%',
    px: '32px',
    gap: '8px',
    color: 'white.0',
    _mobile: { px: '16px' },
  }),
  overlayLocation: css.raw({ w: '100%', flexWrap: 'wrap', justifyContent: 'center', gap: '8px' }),
  overlayLocationName: css({ maxW: '100%', truncate: true }),
  overlayDistance: css({ flexShrink: 0, whiteSpace: 'nowrap' }),
  cardContent: css.raw({ gap: '24px', _mobile: { p: '16px' } }),
  cardHeader: css.raw({ gap: '14px', _mobile: { gap: '8px' } }),
  badgeLine: css.raw({ justifyContent: 'flex-start' }),
  cardTitle: css({ truncate: true }),
  cardTitleFont: { fontFamily: 'var(--font-family-korean)' },
  cardAction: css({ w: '140px', '& > span': { w: '100%' }, _mobile: { display: 'none' } }),
};

const facts = cva({
  base: {
    m: '0',
  },
  variants: {
    variant: {
      hero: {
        py: '32px',
        display: 'grid',
        borderBlock: '1px solid var(--color-border-default)',
        _mobile: {
          py: '24px',
        },
      },
      guide: {},
    },
  },
});

export const runClubSessionFactSlots = (variant: 'hero' | 'guide') => ({
  root: css.raw(facts.raw({ variant }), {
    display: variant === 'hero' ? 'grid' : 'block',
    gridTemplateColumns: 'none',
    gap: variant === 'hero' ? '16px normal' : 'normal',
    _web: variant === 'hero' ? { rowGap: '16px', columnGap: '16px' } : undefined,
  }),
  row: css.raw({
    display: 'grid',
    gridTemplateColumns: variant === 'hero' ? '58px minmax(0, 1fr)' : '60px minmax(0, 1fr)',
    gap: '16px',
    py: variant === 'hero' ? '0' : '18px',
    borderTop: variant === 'guide' ? '1px solid var(--color-border-default)' : undefined,
    _last:
      variant === 'guide' ? { borderBottom: '1px solid var(--color-border-default)' } : undefined,
    _mobile: { py: variant === 'hero' ? '0' : '16px' },
  }),
  description: css.raw({ m: '0' }),
});

export const runClubDetailStyles = {
  applyButton: css({
    w: '260px',
    '--button-height': '48px!',
    '& > span': { w: '100%' },
    _mobile: {
      w: '100%',
      '--button-height': '48px!',
      '--button-label-size': '16px!',
      '--button-disabled-bg': 'var(--color-black-20)!',
      '--button-disabled-color': 'var(--color-black-40)!',
    },
  }),
  noteHeading: css({ m: '0' }),
  noteItem: css({
    '&&': { lineHeight: '1.75' },
    _before: { content: '"- "' },
  }),
  mobileOnlyFact: css({ display: 'none!', _mobile: { display: 'grid!' } }),
  posterTitle: css({ overflowWrap: 'anywhere' }),
  detailText: css({ display: 'block', mt: '4px' }),
  image: css({ w: '100%', h: 'auto', aspectRatio: '1', objectFit: 'cover', display: 'block' }),
  opening: css({ color: 'accent' }),
};

export const runClubApplicationNoticeStyles = {
  popup: css({ '&&': { _mobile: { borderRadius: '8px' } } }),
  confirmHeader: css({ '& > button': { _mobile: { display: 'none' } } }),
  footer: css({
    '&& button': {
      h: '42px',
      minH: '42px',
      '--button-height': '42px',
      _mobile: { h: '42px', minH: '42px' },
    },
    '&& button > span > span': { fontSize: 'body.15' },
  }),
  confirmFooter: css({ '&&': { mt: '32px', _mobile: { mt: '24px' } } }),
  confirmContent: css({ scrollbarWidth: 'none' }),
  summaryList: css({
    '&&': { rowGap: '16px', _mobile: { rowGap: '8px' } },
    '& :is(dt, dd)': { fontFamily: 'ko', fontSize: 'body.14', lineHeight: 'body' },
  }),
  prompt: css({
    fontFamily: 'ko',
    letterSpacing: 'korean',
    textAlign: 'center',
    '&&': { lineHeight: 'body' },
  }),
  summaryTitle: css({
    fontFamily: 'ko',
    fontSize: 'body.20',
    letterSpacing: 'korean',
    _mobile: { fontSize: 'body.16' },
    '&&': { lineHeight: 'body' },
  }),
  address: css({
    display: 'block',
    mt: '4px',
    fontFamily: 'ko',
    fontSize: 'body.14',
    lineHeight: 'body',
  }),
  alertContent: css({
    '& > h3': {
      fontWeight: '500',
      lineHeight: 'koreanHeading',
    },
  }),
};
