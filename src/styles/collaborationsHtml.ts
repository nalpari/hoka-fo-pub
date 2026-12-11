import { defineGlobalStyles } from '@pandacss/dev';

// These selectors match the markup registered through the back office.
export const collaborationsHtmlStyles = defineGlobalStyles({
  '.hoka-bo-collaborations': {
    '--bo-gutter': '48px',
    '--bo-content-width': '1532px',
    '--bo-header-height': 'var(--layout-site-header-height, 0px)',
    '--bo-nav-height': '76px',
    '--bo-surface': 'var(--color-black-10)',
    overflowX: 'clip',
    color: 'text.primary',
    fontFamily: 'en',
    '@media (min-width: 1025px) and (max-width: 1199px)': {
      minWidth: '1200px',
    },
    '@media (max-width: 1024px)': {
      '--bo-gutter': '16px',
      '--bo-nav-height': '0px',
    },
    bg: 'white',
  },
  '.hoka-bo-collaborations :where(h1, h2, p, figure, ul)': {
    margin: '0',
  },
  '.hoka-bo-collaborations :where(ul)': {
    padding: '0',
    listStyle: 'none',
  },
  '.hoka-bo-collaborations :where(img)': {
    display: 'block',
  },
  '.hoka-bo-collaborations :where(a)': {
    color: 'inherit',
  },
  '.hoka-bo-collaborations :where(a, button, [tabindex]):focus-visible': {
    outline: '2px solid currentColor',
    outlineOffset: '2px',
  },
  '.hoka-bo-collaborations .bo-inner': {
    width: 'min(var(--bo-content-width), 100% - var(--bo-gutter) * 2)',
    marginInline: 'auto',
  },
  '.hoka-bo-collaborations :where(h1, h2)': {
    textStyle: 'en-wide-h1B',
  },
  '.hoka-bo-collaborations .bo-title': {
    paddingBlock: '72px 4px',
    '@media (max-width: 1024px)': {
      paddingBlock: '42px 8px',
    },
  },
  '.hoka-bo-collaborations .bo-nav': {
    position: 'sticky',
    top: 'var(--bo-header-height)',
    zIndex: '2',
    marginBottom: '52px',
    background: '#fff',
    '@media (max-width: 1024px)': {
      position: 'static',
      marginBottom: '8px',
    },
  },
  '.hoka-bo-collaborations .bo-nav ul': {
    display: 'flex',
    gap: '8px',
    overflowX: 'auto',
    paddingBlock: '20px',
    scrollbarWidth: 'none',
    '@media (max-width: 1024px)': {
      gap: '6px',
      paddingBlock: '16px',
    },
  },
  '.hoka-bo-collaborations .bo-nav a': {
    display: 'inline-flex',
    alignItems: 'center',
    minHeight: '36px',
    paddingInline: '16px',
    borderRadius: '52px',
    background: 'var(--bo-surface)',
    whiteSpace: 'nowrap',
    textDecoration: 'none',
    '@media (max-width: 1024px)': {
      minHeight: '30px',
      paddingInline: '14px',
      textStyle: 'en-common-b8',
    },
    textStyle: 'en-common-b4',
  },
  '.hoka-bo-collaborations .bo-nav a[aria-current]': {
    background: '#000',
    color: '#fff',
    '@media (max-width: 1024px)': {
      textStyle: 'en-common-b8B',
    },
  },
  '.hoka-bo-collaborations .bo-nav a:focus-visible': {
    outlineOffset: '-3px',
  },
  '.hoka-bo-collaborations :where(.bo-campaign, .bo-archive)': {
    paddingBottom: '96px',
    scrollMarginTop: 'calc(var(--bo-header-height) + var(--bo-nav-height) + 16px)',
    '@media (max-width: 1024px)': {
      paddingBottom: '72px',
      scrollMarginTop: 'var(--bo-header-height)',
    },
  },
  '.hoka-bo-collaborations .bo-campaign': {
    display: 'grid',
    gridTemplateAreas: "'info info info' 'first product second'",
    gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
    gap: '48px 16px',
    '@media (max-width: 1024px)': {
      gridTemplateAreas: "'first' 'second' 'info' 'product'",
      gridTemplateColumns: 'minmax(0, 1fr)',
      gap: '8px',
    },
  },
  '.hoka-bo-collaborations .bo-info': {
    gridArea: 'info',
    display: 'grid',
    justifyItems: 'start',
    gap: '32px',
    '@media (max-width: 1024px)': {
      gap: '24px',
      paddingBlock: '8px 32px',
    },
  },
  '.hoka-bo-collaborations .bo-copy': {
    display: 'grid',
    gap: '16px',
    '@media (max-width: 1024px)': {
      gap: '12px',
    },
  },
  '.hoka-bo-collaborations .bo-copy p': {
    maxWidth: 'var(--bo-copy-width)',
    textStyle: 'ko-common-b4',
  },
  ".hoka-bo-collaborations .bo-copy [lang='en']": {
    letterSpacing: '0',
  },
  '.hoka-bo-collaborations .bo-collection': {
    display: 'grid',
    textDecoration: 'underline',
    textUnderlineOffset: '2px',
    '@media (max-width: 1024px)': {
      textStyle: 'ko-common-b6M',
    },
    textStyle: 'ko-common-b4M',
  },
  ".hoka-bo-collaborations[data-collection-links='hidden'] .bo-collection": {
    display: 'none',
  },
  '.hoka-bo-collaborations .bo-photo': {
    display: 'block',
    '@media (max-width: 1024px)': {
      width: 'calc(100% + var(--bo-gutter) * 2)',
      maxWidth: 'none',
      marginInline: '-16px',
    },
  },
  '.hoka-bo-collaborations .bo-photo img': {
    width: '100%',
    height: 'auto',
    aspectRatio: '500 / 560',
    objectFit: 'cover',
  },
  '.hoka-bo-collaborations .bo-first': {
    gridArea: 'first',
  },
  '.hoka-bo-collaborations .bo-second': {
    gridArea: 'second',
  },
  '.hoka-bo-collaborations .bo-products': {
    gridArea: 'product',
    display: 'grid',
    gridTemplateRows: 'minmax(0, 1fr) auto',
    minWidth: '0',
    aspectRatio: '500 / 560',
    background: 'var(--bo-surface)',
    '@media (max-width: 1024px)': {
      display: 'block',
      aspectRatio: 'auto',
      background: 'none',
    },
  },
  '.hoka-bo-collaborations .bo-rail': {
    position: 'relative',
    display: 'flex',
    overflowX: 'auto',
    scrollSnapType: 'x mandatory',
  },
  '.hoka-bo-collaborations[data-bo-ready] .bo-rail': {
    scrollbarWidth: 'none',
  },
  '.hoka-bo-collaborations .bo-rail > figure': {
    flexShrink: '0',
    scrollSnapAlign: 'start',
  },
  '.hoka-bo-collaborations .bo-product': {
    display: 'grid',
    gridTemplateRows: 'minmax(0, 1fr) auto',
    justifyItems: 'center',
    width: '100%',
    paddingBottom: '12px',
    '@media (max-width: 1024px)': {
      gridTemplateRows: 'auto auto',
      justifyItems: 'start',
      gap: '12px',
      width: 'min(253px, 100%)',
      paddingBottom: '0',
    },
  },
  '.hoka-bo-collaborations .bo-product picture': {
    display: 'grid',
    placeItems: 'center',
    width: '100%',
    minHeight: '0',
    '@media (max-width: 1024px)': {
      aspectRatio: '1',
      background: 'var(--bo-surface)',
    },
  },
  '.hoka-bo-collaborations .bo-product img': {
    width: '88.2%',
    height: 'auto',
    maxHeight: '100%',
    objectFit: 'contain',
    mixBlendMode: 'multiply',
  },
  '.hoka-bo-collaborations .bo-product figcaption': {
    '@media (max-width: 1024px)': {
      textStyle: 'en-compact-h8B',
    },
    textStyle: 'en-wide-h10B',
  },
  '.hoka-bo-collaborations .bo-controls': {
    display: 'flex',
    gap: '10px',
    '@media (max-width: 1024px)': {
      display: 'none',
    },
  },
  '.hoka-bo-collaborations .bo-controls[hidden]': {
    display: 'none',
  },
  '.hoka-bo-collaborations .bo-controls button': {
    display: 'grid',
    placeItems: 'center',
    width: '48px',
    height: '48px',
    padding: '0',
    border: '0',
    borderRadius: '50%',
    color: '#fff',
    background: '#000',
    cursor: 'pointer',
  },
  '.hoka-bo-collaborations .bo-controls button:disabled': {
    color: '#424242',
    background: 'var(--bo-surface)',
    cursor: 'default',
  },
  '.hoka-bo-collaborations .bo-controls button::before': {
    content: "''",
    width: '12px',
    height: '12px',
    borderRight: '2px solid',
    borderBottom: '2px solid',
    transform: 'translateX(-2px) rotate(-45deg)',
  },
  '.hoka-bo-collaborations .bo-controls [data-bo-prev]::before': {
    transform: 'translateX(2px) rotate(135deg)',
  },
  '.hoka-bo-collaborations .bo-products .bo-controls': {
    justifyContent: 'center',
    paddingBottom: '24px',
  },
  '.hoka-bo-collaborations .bo-products .bo-controls button': {
    width: '40px',
    height: '40px',
  },
  '.hoka-bo-collaborations .bo-archive': {
    display: 'grid',
    gap: '40px',
    '@media (max-width: 1024px)': {
      gap: '14px',
    },
  },
  '.hoka-bo-collaborations .bo-archive header': {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  '.hoka-bo-collaborations .bo-archive .bo-rail': {
    gap: '16px',
  },
  '.hoka-bo-collaborations .bo-archive figure': {
    display: 'grid',
    gap: '16px',
    width: 'min(500px, (100% - 32px) / 3)',
    '@media (max-width: 1024px)': {
      gap: '8px',
      width: 'min(253px, 100%)',
    },
  },
  '.hoka-bo-collaborations .bo-archive img': {
    width: '100%',
    height: 'auto',
    aspectRatio: '500 / 666',
    objectFit: 'cover',
  },
  '.hoka-bo-collaborations .bo-archive figcaption': {
    '@media (max-width: 1024px)': {
      textStyle: 'en-common-b6',
    },
    textStyle: 'en-common-b3',
  },
  '.hoka-bo-collaborations .bo-collection span': {
    '@media (min-width: 1025px)': {
      textBox: 'trim-both cap alphabetic',
    },
  },
  '.hoka-bo-collaborations h1': {
    '@media (max-width: 1024px)': {
      textStyle: 'en-compact-h5B',
    },
  },
  '.hoka-bo-collaborations h2': {
    '@media (max-width: 1024px)': {
      textStyle: 'en-compact-h7B',
    },
  },
  '.hoka-bo-collaborations .bo-products .bo-rail': {
    '@media (max-width: 1024px)': {
      gap: '10px',
    },
  },
  '.hoka-bo-collaborations .bo-archive [data-bo-desktop-only]': {
    '@media (max-width: 1024px)': {
      display: 'none',
    },
  },
});
