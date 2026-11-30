import { css, cva } from 'styled-system/css';

const layout = css.raw({
  w: 'min(calc(100% - var(--layout-web-content-inline-space)), var(--layout-web-content-max-width))',
  mx: 'auto',
  pt: '96px',
  _mobile: { w: '100%', gap: '0', pt: '12', alignItems: 'stretch' },
});

export const runClubStyles = {
  layout: css.raw(layout, { gap: '4', pb: '96px', _mobile: { pb: '72px' } }),
  emptyLayout: css.raw(layout, { gap: '0', pb: '160px', _mobile: { pb: '0' } }),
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
      gap: '24px',
      pb: '24px',
      alignItems: 'flex-start',
      textAlign: 'left',
      maxW: '316px',
    },
  }),
  pageTitle: css({ '&&': { lineHeight: '30.72px' } }),
  headerControls: css.raw({ gap: '0', _mobile: { w: '100%' } }),
  desktopHistory: css.raw({ _mobile: { display: 'none' } }),
  mobileHistory: css.raw({ display: 'none', _mobile: { display: 'block', pb: '24px' } }),
  history: css.raw({ justifyContent: 'flex-end' }),
  compactHistory: css.raw({ justifyContent: 'flex-start' }),
  historyLabel: css({ display: 'block' }),
  filterRegion: css.raw({ _mobile: { pt: '16px', pb: '24px' } }),
  emptyFilterRegion: css.raw({ _mobile: { pt: '16px', pb: '16px' } }),
  filters: (empty: boolean) =>
    css({
      display: 'flex',
      alignItems: 'center',
      gap: empty ? '0' : '8px',
      w: empty ? '484px' : undefined,
      maxW: '100%',
      bg: empty ? 'black.20' : undefined,
      _mobile: { w: '100%', gap: '0', bg: 'black.20' },
    }),
  filterButton: css({
    minW: '0',
    '& > span': { w: '100%' },
    _mobile: {
      minW: '0',
      flex: '1',
      h: '44px',
      p: '12px 8px',
      border: '0',
      borderRadius: '0',
      cursor: 'pointer',
      _focusVisible: { outline: '2px solid {colors.blue.100}', outlineOffset: '-2px' },
    },
  }),
  segmentedButton: (selected: boolean) =>
    css({
      flex: '1',
      h: '48px',
      p: '12px 8px',
      border: '0',
      borderRadius: '0',
      cursor: 'pointer',
      bg: selected ? 'black.100' : 'black.20',
      color: selected ? 'white.0' : 'black.100',
      fontSize: 'body.14',
      fontWeight: '500',
      _mobile: { h: '44px', fontSize: 'body.12' },
    }),
  results: css.raw({
    gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
    columnGap: '4',
    rowGap: '24',
    _mobile: {
      gridTemplateColumns: '1fr',
      rowGap: '16px',
      '& > :not(:last-child) article': { pb: '48px' },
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
  overlayContent: css.raw({ gap: '8px', color: 'white.0' }),
  overlayLocation: css.raw({ gap: '8px' }),
  cardContent: css.raw({ gap: '26px', _mobile: { p: '16px' } }),
  cardHeader: css.raw({ gap: '14px', _mobile: { gap: '16px' } }),
  badgeLine: css.raw({ justifyContent: 'flex-start' }),
  cardText: css.raw({ gap: '16px', _mobile: { gap: '2' } }),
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
        rowGap: '24px',
        borderBlock: '1px solid var(--color-border-default)',
        _mobile: {
          py: '32px',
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
    gap: variant === 'hero' ? '24px normal' : 'normal',
  }),
  row: css.raw({
    display: 'grid',
    gridTemplateColumns: variant === 'hero' ? '58px minmax(0, 1fr)' : '60px minmax(0, 1fr)',
    gap: '16px',
    py: variant === 'hero' ? '0' : '24px',
    borderTop: variant === 'guide' ? '1px solid var(--color-border-default)' : undefined,
    _last:
      variant === 'guide' ? { borderBottom: '1px solid var(--color-border-default)' } : undefined,
    _mobile: { py: variant === 'hero' ? '0' : '24px' },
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
  noteItem: css({ _before: { content: '"- "' } }),
  mobileOnlyFact: css({ display: 'none!', _mobile: { display: 'grid!' } }),
  posterTitle: css({ overflowWrap: 'anywhere' }),
  detailText: css({ display: 'block', mt: '4px' }),
  image: css({ w: '100%', h: 'auto', aspectRatio: '1', objectFit: 'cover', display: 'block' }),
  opening: css({ color: 'accent', mb: '24px' }),
  recommendations: css({ _mobile: { '& > div': { gap: '16px' } } }),
  recommendationRail: css({ _mobile: { px: '11px!' } }),
  mobileSlide: css({
    w: '160px!',
    '& > *': { w: '100%' },
  }),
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
      fontSize: 'heading.22',
      fontWeight: '500',
      lineHeight: 'koreanHeading',
      _mobile: { fontSize: 'heading.20' },
    },
  }),
};
