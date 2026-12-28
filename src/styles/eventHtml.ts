import { defineGlobalStyles } from '@pandacss/dev';

// React 이벤트와 BO 등록 HTML이 함께 쓰는 스타일입니다.
export const eventHtmlStyles = defineGlobalStyles({
  '.hoka-event': {
    fontFamily: 'en',
    overflowX: 'clip',
  },
  '.hoka-event :where(h1, h2, h3, p, ol, ul)': { margin: '0' },
  '.hoka-event :where(a, button, [tabindex], summary[data-disclosure-toggle]):focus-visible': {
    outline: '2px solid var(--event-focus-ring, currentColor)',
    outlineOffset: '2px',
  },
  '.hoka-event :where([id])': {
    scrollMarginTop: 'var(--layout-site-header-height)',
  },
  '.hoka-event .event-cover': {
    position: 'absolute',
    inset: '0',
    zIndex: '-1',
  },
  '.hoka-event .event-cover img': {
    display: 'block',
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  '.hoka-event .event-frame': {
    width: 'min(80%, 1532px)',
    marginInline: 'auto',
  },
  '.hoka-event .event-cta': {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    justifySelf: 'start',
    minHeight: '48px',
    paddingInline: '18px',
    borderRadius: '999px',
    border: '0',
    background: 'var(--event-cta-background, var(--button-primary-bg))',
    color: 'var(--event-cta-color, var(--button-primary-fg))',
    textDecoration: 'none',
    textStyle: 'ko-common-b6M',
  },
  '.hoka-event a.event-cta:hover': {
    background: 'var(--event-cta-hover, var(--button-primary-bg-hover))',
  },
  // details의 open 상태가 표시 문구와 본문을 함께 제어한다. BO 스크립트나 별도 초기화가 필요 없다.
  '.hoka-event details[data-disclosure][open]': {
    display: 'flex',
    flexDirection: 'column-reverse',
  },
  '.hoka-event [data-disclosure] > summary[data-disclosure-toggle]': {
    display: 'block',
    position: 'relative',
    width: 'fit-content',
    cursor: 'pointer',
    listStyle: 'none',
    textDecoration: 'underline',
    '&::-webkit-details-marker': { display: 'none' },
    '&::after': {
      content: '""',
      position: 'absolute',
      inset: '50% 0 auto',
      height: '44px',
      transform: 'translateY(-50%)',
    },
  },
  '.hoka-event details[data-disclosure]': {
    '&:not([open]) > [data-disclosure-toggle] > [data-disclosure-label="open"]': {
      display: 'none',
    },
    '&[open] > [data-disclosure-toggle] > [data-disclosure-label="closed"]': { display: 'none' },
    '& > [data-disclosure-panel]': { overflowWrap: 'anywhere' },
  },
  '.platform-mobile .hoka-event .event-frame': { width: 'calc(100% - 40px)' },
  '.platform-mobile .hoka-event p': { wordBreak: 'keep-all', overflowWrap: 'anywhere' },
});
