import { defineGlobalStyles } from '@pandacss/dev';

const campaign = '.hoka-event:where(:has(.event-campaign--lets-fly-korea))';

const desktop = `.platform-web ${campaign}`;

export const letsFlyKoreaHtmlStyles = defineGlobalStyles({
  [campaign]: {
    '--event-highlight': '#e1ff04',
    '--event-blue': 'var(--hoka-brand)',
    '--event-focus-ring': 'white',
    '--event-cta-background': 'var(--event-blue)',
    '--event-cta-color': 'black',
    '--event-cta-hover': '#5bbfff',
    background: 'black',
    color: 'white',
  },
  [`${campaign} .event-hero, ${campaign} .event-intro`]: {
    isolation: 'isolate',
  },
  [`${campaign} .event-hero`]: { minHeight: 'clamp(430px, 37.5vw, 720px)' },
  [`${campaign} .event-intro`]: { minHeight: 'clamp(480px, 43.75vw, 840px)' },
  [`${campaign} .event-hero .event-frame`]: {
    width: 'auto',
    marginInline: 'max(6.35%, calc((100% - 1676px) / 2)) max(3.75%, calc((100% - 1776px) / 2))',
  },
  [`${campaign} .event-hero-mark`]: {
    width: 'clamp(76px, 9.22vw, 178px)',
  },
  [`${campaign} .event-hero h1`]: {
    color: 'var(--event-highlight)',
    fontSize: 'clamp(56px, 5.6328vw, 108.15px)',
    lineHeight: '0.94',
  },
  [`${campaign} .event-intro h2, ${campaign} .event-heading h2`]: {
    fontSize: 'clamp(36px, 3.125vw, 60px)',
    lineHeight: '1',
  },
  [`${campaign} .event-intro p`]: { textStyle: 'ko-common-b3' },
  [`${campaign} .event-sections`]: {
    gap: 'clamp(64px, 8.333vw, 160px)',
    paddingBlock: 'clamp(64px, 8.333vw, 160px)',
  },
  [`${campaign} .event-section`]: { gap: 'clamp(28px, 2.0833vw, 40px)' },
  [`${campaign} .event-heading`]: {
    gap: '8px 16px',
  },
  [`${campaign} .event-heading h2`]: { color: 'var(--event-blue)', lineHeight: '1.1667' },
  [`${campaign} .event-heading > p`]: { textStyle: 'ko-wide-h8B' },
  [`${campaign} .event-benefits`]: {
    gridTemplateColumns: 'minmax(0, 1fr)',
    gap: '24px',
  },
  [`${campaign} .event-shopping`]: {
    gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
  },
  [`${campaign} .event-benefit-description`]: { gap: '14px' },
  [`${campaign} .event-benefit`]: {
    gridTemplateColumns: 'minmax(0, 1fr)',
    rowGap: '32px',
  },
  [`${campaign} .event-benefit-desktop-break`]: { display: 'none' },
  [`${campaign} .event-art img`]: {
    aspectRatio: '1',
  },
  [`${campaign} .event-benefit-copy h3, ${campaign} .event-shopping h3`]: {
    fontSize: 'clamp(22px, 1.6667vw, 32px)',
    lineHeight: '1.2',
  },
  [`${campaign} .event-benefit-copy p, ${campaign} .event-shopping p, ${campaign} .event-week-summary p`]:
    {
      fontSize: 'clamp(16px, 1.25vw, 24px)',
      lineHeight: '1.5',
    },
  [`${campaign} .event-benefit-note`]: {
    gridColumn: '1 / -1',
    borderTop: '1px solid var(--color-black-60)',
    paddingTop: '32px',
  },
  [`${campaign} .event-benefit-note, ${campaign} .event-shopping-note`]: {
    fontSize: 'clamp(14px, 0.9375vw, 18px)',
    lineHeight: '1.5',
  },
  [`${campaign} .event-benefit-note p:first-child, ${campaign} .event-shopping-note p`]: {
    fontSize: 'clamp(16px, 1.0417vw, 20px)',
    lineHeight: '1.5',
  },
  [`${campaign} .event-shopping-note ul`]: { paddingInlineStart: '1em', listStyleType: '"- "' },
  [`${campaign} .event-shopping-art`]: {
    aspectRatio: '495 / 415',
  },
  [`${campaign} .event-week-heading`]: {
    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  },
  [`${campaign} .event-week-summary h3`]: { textStyle: 'ko-wide-h8B' },
  [`${campaign} .event-week-heading h2`]: {
    fontSize: 'clamp(40px, 4.0625vw, 78px)',
    lineHeight: '0.92',
  },
  [`${campaign} .event-week-heading small`]: {
    color: 'var(--event-blue)',
    marginInlineStart: '12px',
    fontSize: 'clamp(16px, 1.25vw, 24px)',
    lineHeight: '0.92',
  },
  [`${campaign} .event-week-track`]: {
    gridTemplateColumns: 'repeat(5, minmax(0, 1fr))',
    padding: '0',
  },
  [`${campaign} .event-week-body`]: {
    alignContent: 'space-between',
    minHeight: 'clamp(118px, 7.76vw, 149px)',
    padding: '14px',
    background: '#f5f5f7',
    color: 'var(--event-blue)',
  },
  [`${campaign} .event-week-body h3`]: {
    fontSize: 'clamp(22px, 1.6667vw, 32px)',
    lineHeight: '0.92',
  },
  [`${campaign} .event-week-card-meta`]: {
    fontSize: 'clamp(16px, 1.1458vw, 22px)',
    lineHeight: '1.2',
  },
  [`${campaign} .event-week-card-meta small`]: { fontSize: 'clamp(11px, 0.78vw, 15px)' },
  [`${campaign} .event-week-card .event-cta`]: {
    justifySelf: 'stretch',
    marginInline: 'clamp(8px, 1.25vw, 24px)',
  },
  [`${desktop} .event-section:has(> .event-benefits) > .event-heading`]: {
    alignContent: 'center',
    columnGap: '24px',
    minHeight: '70px',
  },
  [`${desktop} .event-benefits`]: { gap: '40px' },
  [`${desktop} .event-benefit`]: {
    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
    columnGap: 'clamp(24px, 2.5vw, 48px)',
  },
  [`${desktop} .event-art img`]: { aspectRatio: '742 / 510' },
  [`${desktop} .event-benefit-note p:has(> .event-benefit-reward)`]: {
    display: 'contents',
  },
  [`${desktop} .event-benefit-description`]: {
    order: '-2',
    gap: '16px',
    marginBottom: '24px',
  },
  [`${desktop} .event-benefit-reward`]: {
    order: '-1',
    marginBottom: '24px',
  },
  [`${desktop} .event-benefit-desktop-break`]: { display: 'initial' },
  [`${desktop} .event-benefit-mobile-break`]: { display: 'none' },
  [`${desktop} .event-benefit-period, ${desktop} .event-benefit-note p:first-child:not(:has(> .event-benefit-reward))`]:
    {
      marginTop: '24px',
      borderTop: '1px solid var(--color-black-60)',
      paddingTop: '32px',
    },
  [`${desktop} .event-benefit-note p + p`]: { marginTop: '16px' },
  [`${desktop} .event-intro h2, ${desktop} .event-section > .event-heading h2`]: {
    fontSize: 'clamp(36px, 3.0208vw, 58px)',
    lineHeight: '1',
  },
  [`${desktop} .event-intro h2`]: { lineHeight: '1.4' },
  [`${desktop} .event-intro p`]: {
    textStyle: 'ko-common-b1',
    fontSize: 'clamp(16px, 1.25vw, 24px)',
  },
  [`${desktop} .event-heading > p, ${desktop} .event-week-summary h3`]: {
    textStyle: 'ko-wide-h4B',
    fontSize: 'clamp(28px, 1.875vw, 36px)',
    lineHeight: '1',
  },
  [`${desktop} .event-week-summary h3`]: { lineHeight: '1.5' },
  [`${desktop} .event-benefit-copy h3, ${desktop} .event-shopping h3`]: {
    fontFamily: 'ko',
  },
  [`${desktop} .event-benefit-copy p, ${desktop} .event-benefit-note, ${desktop} .event-shopping p, ${desktop} .event-shopping-note, ${desktop} .event-week-summary p`]:
    {
      fontFamily: 'ko',
      fontWeight: '400',
    },
  [`${desktop} .event-intro p span[lang='en'], ${desktop} .event-benefit-copy span[lang='en']`]: {
    fontFamily: 'en',
    letterSpacing: '0',
  },
  [`${desktop} .event-benefit-note strong, ${desktop} .event-shopping-note strong`]: {
    fontWeight: '700',
  },
  [`${desktop} .event-week-body h3`]: {
    fontSize: 'clamp(22px, 1.5625vw, 30px)',
    lineHeight: '0.98',
  },
  [`${desktop} .event-week-card-meta`]: {
    fontSize: 'clamp(16px, 1.09375vw, 21px)',
    lineHeight: '1.5',
  },
  [`${desktop} .event-week-card-meta small`]: { fontSize: 'clamp(11px, 0.7292vw, 14px)' },
  [`${desktop} .event-cta`]: {
    textStyle: 'ko-common-b4S',
    lineHeight: '1.3',
  },
  [`${desktop} .event-benefit .event-cta`]: {
    fontSize: '15.75px',
    width: '197px',
    maxWidth: '100%',
  },
  [`.platform-mobile ${campaign} .event-hero`]: { minHeight: '420px' },
  [`.platform-mobile ${campaign} .event-hero .event-frame`]: {
    width: 'calc(100% - 40px)',
    marginInline: 'auto',
  },
  [`.platform-mobile ${campaign} .event-hero .event-cover img`]: { objectPosition: '61% center' },
  [`.platform-mobile ${campaign} .event-hero .event-cover::after`]: {
    content: "''",
    position: 'absolute',
    inset: '0',
    background: 'linear-gradient(90deg, rgb(0 0 0 / 55%), transparent 78%)',
  },
  [`.platform-mobile ${campaign} .event-intro`]: { minHeight: '430px' },
  [`.platform-mobile ${campaign} .event-hero h1`]: { fontSize: 'clamp(48px, 12vw, 72px)' },
  [`.platform-mobile ${campaign} .event-intro h2, .platform-mobile ${campaign} .event-heading h2`]:
    {
      textStyle: 'en-compact-h5B',
    },
  [`.platform-mobile ${campaign} .event-intro p`]: { textStyle: 'ko-common-b6' },
  [`.platform-mobile ${campaign} .event-benefit-content`]: {
    gap: '24px',
  },
  [`.platform-mobile ${campaign} .event-benefit-note`]: {
    borderTop: '0',
    paddingTop: '17px',
    _after: {
      content: "''",
      position: 'absolute',
      insetBlockStart: 'calc(100% + 12px)',
      insetInline: '0',
      borderTop: '1px solid var(--color-black-40)',
    },
  },
  [`.platform-mobile ${campaign} .event-shopping, .platform-mobile ${campaign} .event-week-heading`]:
    {
      gridTemplateColumns: 'minmax(0, 1fr)',
    },
  [`.platform-mobile ${campaign} .event-week-track`]: {
    overflowX: 'auto',
    scrollSnapType: 'x mandatory',
    scrollbarWidth: 'none',
    overscrollBehaviorInline: 'contain',
    padding: '4px',
    marginInline: '-4px',
  },
  [`.platform-mobile ${campaign} .event-week-card`]: {
    flex: '0 0 min(76%, 260px)',
    scrollSnapAlign: 'start',
    scrollMarginInline: '4px',
  },
  [`.platform-mobile ${campaign} .event-week-card .event-cta`]: { minHeight: '44px' },
});
