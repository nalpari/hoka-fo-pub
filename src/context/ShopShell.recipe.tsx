import type { CSSProperties } from 'react';

import { css, cva } from 'styled-system/css';

// Mobile navigation

export const menuDrawerFrameStyles = {
  viewport: css({ position: 'fixed', inset: 0, zIndex: 100 }),
  backdrop: css({ position: 'fixed', inset: 0, zIndex: 100, bg: 'transparent' }),
  popup: css({
    position: 'fixed',
    inset: 0,
    display: 'flex',
    flexDirection: 'column',
    overflowY: 'auto',
    overscrollBehavior: 'contain',
    bg: 'var(--color-white-000)',
    color: 'var(--color-text-primary)',
  }),
};

export const headerAuthLink = css({
  whiteSpace: 'nowrap',
  '&&': {
    color: 'var(--hoka-black)',
  },
});

export const headerUtilityLinks = css({
  '& > :first-child': {
    columnGap: '4px',
    _mobile: { columnGap: '6px' },
  },
});

export const MenuDrawerHeaderStyles = {
  close: css({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    p: 0,
    cursor: 'pointer',
    _focusVisible: { outline: '2px solid currentColor!', outlineOffset: '3px!' },
  }),
};

export const menuDrawerAccountIcon = css({ transform: 'translateY(-1px)' });

export const MenuDrawerGroupsStyles = {
  accordion: css({ '& h3': { m: 0 } }),
  group: css({ minH: '50px' }),
  panel: css({ pt: '4', pb: '6' }),
  subLink: css({
    display: 'flex',
    alignItems: 'center',
    pl: '4',
    color: 'inherit',
    textDecoration: 'none',
  }),
  sale: css({ color: '#ff0000' }),
  indicator: css({
    display: 'flex',
    '& > :nth-child(2)': { display: 'none' },
    'button[aria-expanded="true"] &': {
      '& > :nth-child(1)': { display: 'none' },
      '& > :nth-child(2)': { display: 'inline-block' },
    },
  }),
};

export const menuDrawerGroupLink = css({
  display: 'flex',
  alignItems: 'center',
  minH: '50px',
  color: 'inherit',
  textDecoration: 'none',
});

export const menuDrawerShoppingRow = cva({
  base: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    w: '100%',
    minH: '49px',
    py: '3',
    color: 'inherit',
    textDecoration: 'none',
    textAlign: 'left',
  },
  variants: {
    button: {
      true: {
        px: 0,
        border: 0,
        bg: 'transparent',
        cursor: 'pointer',
        _focusVisible: { outline: '2px solid currentColor', outlineOffset: '3px' },
      },
    },
  },
});

export const menuDrawerShoppingStyles = {
  categoryLabel: css({ fontFamily: 'ko', fontWeight: 'extrabold' }),
};

export const megaMenuAdLink = (isMobile: boolean) =>
  css({
    display: 'block',
    alignSelf: isMobile ? undefined : 'start',
    w: isMobile ? '100%' : '358px',
    aspectRatio: isMobile ? '1' : undefined,
    color: isMobile ? 'var(--color-white-000)' : undefined,
    textDecoration: isMobile ? 'none' : undefined,
    overflow: isMobile ? 'hidden' : undefined,
    _focusVisible: {
      '& > [data-mega-menu-ad-card]': {
        outline: '2px solid var(--hoka-black)',
        outlineOffset: '3px',
      },
    },
  });

export const megaMenuAdImage = css({ display: 'block', w: '100%', h: '100%', objectFit: 'cover' });

export const megaMenuAdOverlay = css.raw({ '&&': { color: 'var(--hoka-white)' } });

export const megaMenuAdTitle = css({ m: 0 });

export const megaMenuAdDetails = (isMobile: boolean) =>
  css({
    textDecoration: 'underline',
    textDecorationStyle: 'solid',
    textUnderlineOffset: isMobile ? '3px' : '2px',
  });

export const MenuDrawerBackButtonStyles = {
  button: css({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-start',
    w: '100%!',
    pt: '32px',
    pb: '16px',
    px: 0,
    textDecoration: 'none',
    textAlign: 'left',
    cursor: 'pointer',
    _focusVisible: { outline: '2px solid currentColor!', outlineOffset: '3px!' },
  }),
};

export const menuDrawerUtilityLabel = css({ lineHeight: '18.2px' });

export const menuDrawerUtilityLink = css({
  display: 'flex',
  alignItems: 'center',
  gap: '2',
  minH: '9',
  color: 'inherit',
  textDecoration: 'none',
});

// Footer

export const FooterBrandLogoStyles = {
  logo: css({
    display: 'block',
    w: '144.455px',
    h: '28px',
    objectFit: 'contain',
    _mobile: { w: '115px', h: 'auto' },
  }),
};

export const socialLink = css({
  color: 'var(--color-text-inverse)',
  flexShrink: '0',
  transition: 'border-color 0.15s ease, background-color 0.15s ease',
  _hover: {
    borderColor: 'color-mix(in srgb, var(--color-white-000) 80%, transparent)',
    backgroundColor: 'color-mix(in srgb, var(--color-white-000) 12%, transparent)',
  },
  _focusVisible: {
    outline: '2px solid currentColor',
    outlineOffset: '2px',
  },
});

export const socialIcon = css({
  display: 'block',
  width: '24px',
  height: '24px',
  objectFit: 'contain',
  flexShrink: '0',
  filter: 'brightness(0) invert(1)',
});

export const FooterLocaleSelectorsStyles = {
  link: css({
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    _hover: { textDecoration: 'underline' },
  }),
  flag: css({
    display: 'block',
    w: '16px',
    h: '12px',
    flexShrink: 0,
  }),
  arrow: css({
    w: '12px',
    h: '12px',
    pos: 'relative',
    top: '1px',
  }),
  label: css({ _mobile: { lineHeight: '15.6px' } }),
};

export const FooterLegalLinksStyles = {
  heading: css({
    fontSize: 'body.16',
    fontWeight: '700',
    lineHeight: '25.5px',
    _mobile: { fontSize: 'body.15', fontWeight: 'black', lineHeight: '22.5px' },
  }),
  meta: css({
    fontFamily: 'ko',
    fontSize: 'body.14',
    lineHeight: 'body',
    letterSpacing: 'korean',
    _mobile: {
      fontSize: 'body.12',
      '& h3, & p, & span, & a, & div': { textBoxTrim: 'trim-both', textBoxEdge: 'cap alphabetic' },
    },
    '& span > span, & span > a, & p': { fontSize: 'inherit' },
  }),
  row: css({
    flexWrap: 'wrap',
    alignItems: 'baseline',
    gap: '4',
  }),
  privacy: css({ fontWeight: 'medium' }),
  businessLink: css({
    fontWeight: 'medium',
    textDecoration: 'underline',
    textUnderlineOffset: '4px',
  }),
};

export const FooterNavigationLinksStyles = {
  mobileList: css({
    columnGap: '0',
    rowGap: '11px',
    '@supports (text-box-trim: trim-both)': { rowGap: '22px' },
  }),
  mobileLabel: css({
    display: 'block',
    textBoxTrim: 'trim-both',
    textBoxEdge: 'cap alphabetic',
  }),
  link: css({ color: 'var(--color-black-10)' }),
  webEnglishLabel: css({ lineHeight: '18.2px' }),
};

export const FooterNavigationWebStyles = {
  title: css({
    height: '26px',
    fontWeight: '700',
    lineHeight: '26px',
    textBoxTrim: 'trim-both',
    textBoxEdge: 'cap alphabetic',
  }),
};

export const footerNavigationColumn = css.raw({
  '&:nth-child(1)': { gridColumn: 1 },
  '&:nth-child(2)': { gridColumn: 3 },
  '&:nth-child(3)': { gridColumn: 5 },
  '&:nth-child(4)': { gridColumn: 7 },
});

export const footerAccordionStyles = {
  trigger: css({ minH: '56px' }),
  title: css({
    lineHeight: '20.8px',
    textBoxTrim: 'trim-both',
    textBoxEdge: 'cap alphabetic',
  }),
  panel: css({ pt: '0', pb: '4' }),
};

// Search dialog

export const searchDialogBackdrop = css({
  pos: 'fixed',
  inset: '0',
  zIndex: '100',
  bg: 'rgba(0, 0, 0, 0.2)',
});

export const searchDialogPopup = css({
  pos: 'fixed',
  inset: '0',
  zIndex: '100',
  bg: 'white.0',
  overflowY: 'auto',
});

export const searchSuggestionControl = css({
  minW: '0',
  maxW: '100%',
  '& > span, & > span > span': { minW: '0' },
});

export const searchFormLabel = css({ display: 'block', truncate: true });

export const searchFormFieldRoot = (hasError: boolean, mobile: boolean) =>
  css.raw({
    borderColor: hasError ? 'red.80' : 'black.100',
    borderWidth: hasError ? '2px' : undefined,
    px: hasError ? '11px' : undefined,
    display: mobile ? 'flex' : 'none',
    '&:has(input:focus)': { borderWidth: '2px', px: '11px' },
  });

export const searchFormFieldInput = css.raw({
  '&&': { outline: 'none!', '&::-webkit-search-cancel-button': { display: 'none' } },
});

export const searchRecentHeader = css.raw({
  justifyContent: 'flex-start',
  _mobile: { justifyContent: 'space-between' },
});

export const searchKeywordButtonStyle = { '--button-label-size': '14px' } as CSSProperties;

export const searchKeywordLabel = css({ display: 'block', lineHeight: 'body', truncate: true });

export const searchKeywordChipItem = css({ minW: '0', maxW: '100%' });

export const searchRecentIndex = css({ minW: '20px' });

// Header promotion

export const promotionLink = css({
  '&&': {
    '& span': {
      color: 'var(--hoka-white)',
    },
  },
});

export const promotionViewport = css({ minW: '0', h: '100%', gridColumn: '2', gridRow: '1' });

export const promotionControls = css({
  display: 'contents',
  '& button': {
    w: '32px',
    h: '32px',
    gridRow: '1',
    '--icon-carousel-circle-color': 'transparent',
    '--icon-carousel-path-color': 'var(--hoka-white)',
  },
  '& button:first-child': { gridColumn: '1' },
  '& button:last-child': { gridColumn: '3' },
});

export const promotionSlide = css({
  w: '100%',
  overflow: 'hidden',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
});

export const headerPromotionFrame = css.raw({ '--promotion-frame-space': '16px' });

export const headerPromotionBanner = css.raw({ '&&': { color: 'var(--hoka-white)' } });

// Desktop mega menu

export const MegaMenuListStyles = {
  title: css({
    display: 'flex',
    alignItems: 'center',
    minH: '24px',
    m: 0,
    '&&': {
      color: 'black',
      lineHeight: '24px',
      textTransform: 'capitalize',
    },
  }),
  item: css({
    display: 'flex',
    alignItems: 'center',
    minH: '24px',
  }),
  featuredItem: css({ lineHeight: '20.8px' }),
};

export const megaMenuItemLink = css({
  display: 'inline-flex',
  gap: '5px',
});

export const megaMenuItemLabel = css({
  'a[aria-current="page"] > &, a:hover > &, a:active > &, a:focus-visible > &': {
    fontWeight: 'bold',
  },
});

export const MegaMenuPanelStyles = {
  overlay: css({
    appearance: 'none',
    position: 'fixed',
    display: 'block',
    zIndex: -1,
    inset: 'var(--layout-site-header-height) 0 0',
    w: '100%',
    h: 'calc(100dvh - var(--layout-site-header-height))',
    border: 0,
    p: 0,
    cursor: 'pointer',
    bg: 'color-mix(in srgb, var(--color-black-100) 52%, transparent)',
    _mobile: { display: 'none' },
  }),
};

// Header tools

export const headerLogo = css({
  display: 'flex',
  alignItems: 'center',
  flexShrink: 0,
  w: '85px',
  h: '23px',
  _mobile: { order: 0, w: '74px', h: '5' },
});

export const headerLogoImage = css({
  display: 'block',
  w: '100%',
  h: '100%',
  objectFit: 'contain',
});

export const headerIconLink = css({
  position: 'relative',
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  w: '34px',
  h: '9',
  '& img': { display: 'block' },
});

export const notificationCountLabel = css({ '&&': { fontSize: 'body.10', lineHeight: '1!' } });

export const notificationIcon = css({
  position: 'relative',
  display: 'inline-flex',
  flexShrink: '0',
  width: 'var(--notification-icon-size)',
  height: 'var(--notification-icon-size)',
  color: 'icon.default',
});

export const headerLoginLink = css({ _mobile: { display: 'none' } });

export const headerSearchInput = css({
  '&&': {
    minW: '0',
    minH: '0',
    h: '100%',
    p: '0',
    border: '0',
    borderRadius: '0',
    bg: 'transparent',
    fontSize: 'body.14',
    outline: 'none!',
    '&::-webkit-search-cancel-button': { display: 'none' },
  },
});

export const headerSearchButton = css({ '&&': { w: '34px', minW: '34px', color: 'black.100' } });

// Navigation triggers

export const megaNavigationStyles = {
  item: cva({
    base: {
      position: 'relative',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      h: '58px',
      minH: '0 !important',
      border: '0 !important',
      borderRadius: 0,
      px: '18px',
      pt: '0 !important',
      pb: '1 !important',
      bg: 'transparent !important',
      _after: {
        position: 'absolute',
        insetInline: '6px',
        bottom: 0,
        h: '1',
        borderRadius: 'full',
        bg: 'blue.100',
        content: '""',
        opacity: 0,
        transition: 'opacity 0.18s ease',
      },
      _hover: {
        _after: {
          opacity: 1,
        },
      },
      _focusVisible: {
        _after: {
          opacity: 1,
        },
      },
      '&&': {
        '--button-padding-x': '0px',
        color: 'var(--hoka-black)',
      },
    },
    variants: {
      active: {
        true: {
          _after: {
            opacity: 1,
          },
        },
        false: {},
      },
    },
  }),
  itemLabel: css({
    whiteSpace: 'nowrap',
  }),
};

export const menuButtonStyles = css({
  order: 2,
  '&&': { w: '34px', minW: '34px', color: 'black.100' },
  p: 0,
  border: 0,
  bg: 'transparent',
  color: 'var(--hoka-black)',
  lineHeight: 'body',
});

// Shell layout

export const fullWidthFrame = css({ '--layout-web-min-width': '0px' });

export const shopFrameActions = css({
  _mobile: {
    '&:has([data-pdp-fixed-purchase]) [data-back-to-top]': {
      bottom: 'calc(108px + env(safe-area-inset-bottom, 0px))',
    },
  },
});

export const shopShellContent = css({
  _mobile: {
    '&:has([data-pdp-fixed-purchase]) + footer': {
      paddingBottom: 'calc(128px + env(safe-area-inset-bottom, 0px))',
    },
  },
  '&:has(main[data-fill-available])': {
    minH: '100dvh',
    display: 'flex',
    flexDirection: 'column',
  },
});
