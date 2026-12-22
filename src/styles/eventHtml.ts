import { defineGlobalStyles } from '@pandacss/dev';

// Registered event HTML shares these base styles.
export const eventHtmlStyles = defineGlobalStyles({
  '.hoka-event': {
    fontFamily: 'en',
    overflowX: 'clip',
  },
  '.hoka-event :where(h1, h2, h3, p, ol, ul)': { margin: '0' },
  '.hoka-event :where(a, button, [tabindex]):focus-visible': {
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
  '.platform-mobile .hoka-event .event-frame': { width: 'calc(100% - 40px)' },
  '.platform-mobile .hoka-event p': { wordBreak: 'keep-all', overflowWrap: 'anywhere' },
});
