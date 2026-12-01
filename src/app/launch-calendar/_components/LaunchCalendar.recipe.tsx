import type { CSSProperties } from 'react';

import { css } from 'styled-system/css';

const card = css.raw({ gap: '26px', minW: '0' });

const media = css.raw({
  pos: 'relative',
  m: '0',
  aspectRatio: '4 / 5',
  bg: 'var(--color-black-10)',
  overflow: 'hidden',
  borderRadius: '0',
});

const cardInformation = css.raw({ gap: '16px', px: '8px', alignItems: 'start' });

export const launchCalendarStyles = {
  layout: (empty: boolean, feed: boolean) =>
    css({
      w: 'min(calc(100% - 144px), 1776px)',
      mx: 'auto',
      pt: '96px',
      pb: empty ? '160px' : '96px',
      minH: empty ? '711px' : undefined,
      _mobile: { w: '100%', minH: '0', pt: '48px', pb: empty || feed ? '0' : '72px' },
    }),
  body: css.raw({ gap: '60px', _mobile: { gap: '0' } }),
  emptyBody: css.raw({ gap: '160px', _mobile: { gap: '0' } }),
  header: css.raw({
    gap: '40px',
    alignItems: 'center',
    _mobile: { gap: '32px', alignItems: 'center', px: '16px', pb: '32px' },
  }),
  emptyHeading: css({ textAlign: 'center' }),
  feedTitle: css({ '&&': { lineHeight: '30.72px' } }),
  tabs: css.raw({ gap: '16px', _mobile: { gap: '8px', justifyContent: 'center' } }),
  tab: css({
    w: '120px',
    '& > span': { w: '100%' },
    _mobile: { w: '99px', minW: '0' },
  }),
  mobileTabButton: {
    '--button-height': '32px',
    '--button-padding-x': '16px',
    '--button-label-size': '14px',
    '--button-label-weight': '500',
  } as CSSProperties,
  tabLabel: css({ _mobile: { fontSize: 'body.14' } }),
  grid: css.raw({
    gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
    columnGap: '16px',
    rowGap: '96px',
    _mobile: { gridTemplateColumns: '1fr', rowGap: 0 },
  }),
  dateGroups: css.raw({ gap: '40px' }),
  dateGroup: css.raw({ gap: '16px' }),
  dateHeading: css.raw({ px: '16px' }),
  date: css({ fontSize: 'body.18', lineHeight: 'body' }),
  dateCards: css.raw({ gap: '8px' }),
  card: css.raw(card, { _mobile: { gap: '20px', pb: '54px' } }),
  compactCard: css.raw(card, {
    _mobile: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: '16px',
      pr: '16px',
      pb: '8px',
      borderBottom: '1px solid var(--color-black-20)',
    },
  }),
  media: css.raw(media, { _mobile: { w: '100%' } }),
  compactMedia: css.raw(media, {
    _mobile: { w: 'calc((100% + 16px) * 0.48)', flexShrink: 0 },
  }),
  crop: css.raw({ pos: 'absolute' }),
  mediaLink: css({
    display: 'block',
    position: 'absolute',
    inset: 0,
    _focusVisible: { outline: '2px solid var(--color-focus-ring)', outlineOffset: '-2px' },
  }),
  dateOverlay: css({
    position: 'absolute',
    top: '32px',
    left: '32px',
    _mobile: { top: '16px', left: '12px' },
  }),
  cardInformation: css.raw(cardInformation, { _mobile: { gap: '16px', px: '16px', w: '100%' } }),
  compactCardInformation: css.raw(cardInformation, {
    _mobile: { flexDirection: 'column', gap: '24px', p: 0, minW: 0, flex: 1 },
  }),
  cardCopy: css.raw({ gap: '16px', flex: '1', minW: '0' }),
  release: css({ _mobile: { fontSize: 'body.14', lineHeight: 'body' } }),
  feedRelease: css({ '&&': { fontSize: 'body.14', lineHeight: '21px' } }),
  releaseLatin: css({ fontFamily: 'en', letterSpacing: '0' }),
  productHeading: css.raw({ gap: '16px', _mobile: { gap: '8px' } }),
  productName: css({ _mobile: { fontSize: 'body.20', lineHeight: 'body' } }),
  feedProductName: css({ '&&': { lineHeight: '26px', _mobile: { fontSize: 'body.20' } } }),
  action: css({ w: '120px', flexShrink: 0 }),
  actionButton: (mobile: boolean, compact: boolean, buy: boolean): CSSProperties =>
    ({
      '--button-height': mobile ? (compact ? '36px' : '44px') : '48px',
      width: mobile ? (compact ? '96px' : '110px') : '120px',
      '--button-padding-x': buy ? '12px' : '20px',
      '--button-label-size': mobile ? (buy ? '14px' : '15px') : '16px',
      ...(buy
        ? {}
        : {
            '--button-disabled-bg': 'var(--color-black-20)',
            '--button-disabled-color': 'var(--color-black-40)',
          }),
    }) as CSSProperties,
};

export const launchCalendarDetailStyles = {
  galleryImage: css({ objectFit: 'contain' }),
  notificationAction: css({
    '--button-disabled-bg': 'var(--color-black-20)',
    '--button-disabled-color': 'var(--color-black-40)',
    '& > span > span': { flexDirection: 'row-reverse' },
  }),
  notificationTiming: css({ gap: '16px' }),
  maskedPhone: css({ fontFamily: 'en', fontSize: 'body.20' }),
  phoneHint: css({ color: '#777777' }),
  main: css({
    _mobile: {
      '& ~ footer::after': {
        content: '""',
        display: 'block',
        height: 'calc(92px + env(safe-area-inset-bottom))',
      },
    },
  }),
  galleryPagination: css({
    position: 'absolute',
    zIndex: 2,
    bottom: '16px',
    insetInline: 0,
    display: 'flex',
    justifyContent: 'center',
    gap: '4px',
  }),
  releaseLabel: css({ _mobile: { fontSize: 'body.16' } }),
  releaseInformation: css.raw({
    columnGap: '12px',
    rowGap: '30px',
    _mobile: { rowGap: '32px' },
  }),
};
