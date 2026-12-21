import { defineGlobalStyles } from '@pandacss/dev';

const campaign = '.hoka-event:where(:has(.event-campaign--lets-fly-korea))';

const desktop = `.platform-web ${campaign}`;

const mobile = `.platform-mobile ${campaign}`;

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
  [`${campaign} .event-hero`]: { minHeight: 'clamp(430px, 37.5vw, 720px)', alignItems: 'center' },
  [`${campaign} .event-intro`]: { minHeight: 'clamp(480px, 37.5vw, 720px)', paddingBlock: '48px' },
  [`${campaign} .event-hero .event-frame`]: {
    alignItems: 'center',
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
  [`${campaign} .event-heading h2`]: {
    color: 'var(--event-blue)',
    fontSize: 'clamp(36px, 3.125vw, 60px)',
    lineHeight: '1.1667',
  },
  [`${campaign} .event-intro-copy`]: { gap: '36px', opacity: '0.95' },
  [`${campaign} .event-intro p`]: { textStyle: 'ko-common-b3' },
  [`${campaign} .event-intro p:last-child`]: { fontWeight: '500' },
  [`${campaign} .event-mobile-nav, ${campaign} .event-mobile-break`]: { display: 'none' },
  [`${campaign} .event-sections`]: {
    gap: 'clamp(64px, 8.333vw, 160px)',
    paddingBlock: 'clamp(64px, 8.333vw, 160px)',
  },
  [`${campaign} .event-section`]: { gap: 'clamp(28px, 2.0833vw, 40px)' },
  [`${campaign} .event-heading`]: {
    gap: '8px 16px',
  },
  [`${campaign} .event-heading > p`]: { textStyle: 'ko-wide-h8B' },
  [`${campaign} .event-benefits`]: {
    gridTemplateColumns: 'minmax(0, 1fr)',
    gap: '40px',
  },
  [`${campaign} .event-shopping`]: {
    gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
  },
  [`${campaign} .event-benefit-description`]: { gap: '16px' },
  [`${campaign} .event-benefit-content, ${campaign} .event-benefit-copy`]: { gap: '24px' },
  [`${campaign} .event-benefit`]: {
    gridTemplateColumns: 'minmax(0, 1fr)',
    rowGap: '16px',
  },
  [`${campaign} .event-benefit-desktop-break`]: { display: 'none' },
  [`${campaign} .event-art img`]: {
    aspectRatio: '343 / 280',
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
  [`${campaign} .event-benefit-content > .event-benefit-note`]: {
    borderTop: '1px solid var(--color-black-60)',
    paddingTop: '32px',
    gap: '16px',
  },
  [`${campaign} .event-benefit-note, ${campaign} .event-shopping-note`]: {
    fontSize: 'clamp(14px, 0.9375vw, 18px)',
    lineHeight: '1.5',
  },
  [`${campaign} .event-benefit-note p:first-child, ${campaign} .event-benefit-copy .event-benefit-reward, ${campaign} .event-shopping-note p`]:
    {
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
  [`${desktop} .event-benefit`]: {
    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
    columnGap: 'clamp(24px, 2.5vw, 48px)',
  },
  [`${desktop} .event-art img`]: { aspectRatio: '742 / 510' },
  [`${desktop} .event-benefit-desktop-break`]: { display: 'initial' },
  [`${desktop} .event-section > .event-heading h2`]: {
    fontSize: 'clamp(36px, 3.0208vw, 58px)',
    lineHeight: '1',
  },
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
  [`${campaign} .event-benefit strong, ${campaign} .event-shopping-note strong`]: {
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
  [`${mobile} .event-hero`]: { minHeight: '400px', alignItems: 'end', paddingBottom: '23px' },
  [`${mobile} .event-hero .event-frame`]: {
    width: 'calc(100% - 32px)',
    alignItems: 'end',
    marginInline: 'auto',
  },
  [`${mobile} .event-frame`]: { width: 'calc(100% - 32px)' },
  [`${mobile} .event-hero-mark`]: { width: 'min(26vw, 98px)' },
  [`${mobile} .event-hero h1`]: { fontSize: 'clamp(44px, 14.3467vw, 53.8px)' },
  [`${mobile} .event-intro`]: { minHeight: '424px' },
  [`${mobile} .event-intro-copy`]: { gap: '24px' },
  [`${mobile} .event-intro p`]: { textStyle: 'ko-common-b4' },
  [`${mobile} .event-intro p:last-child`]: { textStyle: 'ko-common-b4M' },
  [`${mobile} .event-mobile-break`]: { display: 'initial' },
  [`${mobile} .event-mobile-nav`]: {
    position: 'sticky',
    top: 'var(--layout-site-header-height)',
    zIndex: '2',
    display: 'grid',
    gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
    background: 'black',
    boxShadow: 'inset 0 -1px var(--color-black-60)',
  },
  [`${mobile} .event-mobile-nav a`]: {
    display: 'grid',
    placeItems: 'center',
    minHeight: '44px',
    paddingInline: '4px',
    borderBottom: '2px solid transparent',
    color: '#777',
    textStyle: 'ko-common-b6S',
    textDecoration: 'none',
  },
  [`${mobile} .event-mobile-nav a[aria-current='location']`]: {
    color: 'var(--event-blue)',
    borderBottomColor: 'currentColor',
    fontWeight: '700',
  },
  [`${mobile} .event-section h2[id]`]: {
    scrollMarginTop: 'calc(var(--layout-site-header-height) + 44px + 12px)',
  },
  [`${mobile} .event-sections`]: { gap: '72px', paddingBlock: '72px' },
  [`${mobile} .event-section`]: { gap: '24px' },
  [`${mobile} .event-section > .event-heading`]: { flexDirection: 'column', gap: '8px' },
  [`${mobile} .event-section > .event-heading h2`]: { textStyle: 'en-compact-h3B' },
  [`${mobile} .event-heading > p`]: { textStyle: 'ko-compact-h7B' },
  [`${mobile} .event-benefits`]: { gap: '72px' },
  [`${mobile} .event-benefit-description`]: { gap: '12px' },
  [`${mobile} .event-benefit-copy`]: { gap: '16px' },
  [`${mobile} .event-benefit-content > .event-benefit-note`]: { gap: '12px', paddingTop: '24px' },
  [`${mobile} .event-benefit-note p:first-child`]: { fontSize: '14px' },
  [`${mobile} .event-benefit .event-cta`]: { minHeight: '44px', width: 'min(200px, 100%)' },
  [`${mobile} .event-shopping`]: { rowGap: '16px' },
  [`${mobile} .event-shopping-note`]: {
    borderTop: '1px solid var(--color-black-60)',
    paddingTop: '16px',
  },
  [`${mobile} .event-shopping-art`]: { aspectRatio: '343 / 280' },
  [`${mobile} .event-week-heading h2`]: {
    fontSize: 'clamp(30px, 10.1333vw, 38px)',
    lineHeight: '0.96',
  },
  [`${mobile} .event-week-heading small`]: { fontSize: '20px', lineHeight: '0.96' },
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
    flex: '0 0 min(76%, 254px)',
    scrollSnapAlign: 'start',
    scrollMarginInline: '4px',
  },
  [`.platform-mobile ${campaign} .event-week-card .event-cta`]: {
    width: 'min(200px, 100%)',
    minHeight: '44px',
    justifySelf: 'center',
    marginInline: '0',
  },
});
