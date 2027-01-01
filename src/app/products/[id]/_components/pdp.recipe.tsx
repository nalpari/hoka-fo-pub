import { css, cva } from 'styled-system/css';

// These Figma text layers trim the outer leading while retaining the line spacing inside paragraphs.
const productInformationTrim = css.raw({
  textBoxTrim: 'trim-both',
  textBoxEdge: 'cap alphabetic',
});

const technicalSpecValue = css.raw({
  '&&': { fontSize: 'body.20', lineHeight: 'body', _mobile: { fontSize: 'body.18' } },
});

const detailContentWidth = css.raw({
  mx: 'auto',
  _web: { maxW: 'min(100%, 1016px)' },
});

// Three columns in the 1016:484 detail grid, including its 32px gap and the 1200px PC canvas.
export const editorialDesktopImageSizes =
  'calc(((min(calc(max(100vw, 1200px) - 110px), clamp(1532px, calc(79.375vw + 8px), 2040px)) - 32px) * 1016 / 1500 - 32px) / 3)';

export const productInformationPreviewLines = 4;

export const apparelProductInformationPreviewLines = 5;

const clampedProductDescription = css.raw({
  // Keep glyphs that extend past the trimmed text box visible.
  '&&': { overflow: 'clip', overflowClipMargin: '3px' },
});

const sizeGuideTable = css.raw({
  borderCollapse: 'collapse',
  tableLayout: 'fixed',
  w: '100%',
  textAlign: 'center',
  fontFamily: 'ko',
  fontSize: 'body.14',
  lineHeight: 'body',
  letterSpacing: 'korean',
  '& th, & td': { border: '1px solid #E9EAEB', h: '52px', px: '4px', fontWeight: '400' },
  '& thead th': { bg: '#F5F5F7', fontWeight: '600' },
  '& tbody tr:nth-child(even)': { bg: '#F5F5F7' },
  _mobile: { fontSize: 'body.13', '& th, & td': { h: '46px', px: '2px' } },
});

const socksTableBorder = '1px solid #E9EAEB';

export const pdpStyles = {
  layout: {
    page: css({ w: '100%', pt: '14', pb: '24', _mobile: { pt: 0 } }),
    destination: css({
      scrollMarginTop:
        'calc(var(--layout-site-header-height) + var(--product-detail-nav-height, 0px) + 24px)',
    }),
  },

  viewer: {
    close: css({
      position: 'absolute',
      top: '8',
      right: '8',
      zIndex: '2',
      _focusVisible: { outline: '2px solid var(--color-focus-ring)', outlineOffset: '2px' },
    }),
    carousel: css({ '& .swiper-slide': { w: '100%' } }),
    pagination: css({
      display: 'flex',
      justifyContent: 'center',
      gap: '5px',
      mt: '5',
    }),
    thumbnails: css({ display: 'flex', flexDirection: 'column', gap: '2', alignSelf: 'start' }),
    thumbnailButton: css({
      pos: 'relative',
      w: '100px',
      p: '0',
      overflow: 'hidden',
      border: 'none',
      bg: 'var(--color-black-10)',
      cursor: 'pointer',
      _disabled: { cursor: 'default' },
      '&[aria-pressed="true"]': {
        _after: {
          content: '""',
          pos: 'absolute',
          inset: '0',
          bg: 'rgb(0 0 0 / 15%)',
          pointerEvents: 'none',
        },
      },
    }),
    thumbnailImage: css({ display: 'block', w: '100%', h: 'auto' }),
  },

  gallery: {
    dots: css({
      position: 'relative',
      zIndex: '1',
      mt: '-24px',
      pb: '16px',
      display: 'flex',
      justifyContent: 'center',
      gap: '5px',
    }),
  },

  inquiries: {
    productColumns: css({
      _mobile: {
        '& > :nth-child(1)': { gridColumn: '1', gridRow: '2' },
        '& > :nth-child(2)': { gridColumn: '1', gridRow: '1' },
        '& > :nth-child(3)': { gridColumn: '2', gridRow: '1', textAlign: 'right' },
        '& > :nth-child(4)': { gridColumn: '2', gridRow: '2', textAlign: 'right' },
      },
    }),
    action: css({
      _mobile: {
        '--pdp-inquiry-button-height': '32px',
        '& > span > span': { fontWeight: '400!' },
      },
    }),
    productItem: css({ '&&': { borderBottom: '1px solid var(--color-black-20)' } }),
    trigger: css({
      textAlign: 'left',
      _focusVisible: { outline: '2px solid var(--color-focus-ring)', outlineOffset: '-2px' },
    }),
    productPanel: css({
      p: '6',
      bg: 'black.10',
      borderTop: '1px solid token(colors.black.20)',
      overflowWrap: 'anywhere',
      whiteSpace: 'pre-wrap',
      _mobile: { mx: '-16px', px: '16px' },
    }),
    ellipsis: css({ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }),
    productTitle: css({
      _mobile: { whiteSpace: 'normal', overflowWrap: 'anywhere', lineClamp: 2 },
    }),
    metadata: css({ textAlign: 'center', _mobile: { textAlign: 'left' } }),
    panel: css({
      p: '32px 20px',
      bg: 'var(--colors-surface-subtle)',
      borderTop: '1px solid var(--color-border-default)',
      overflowWrap: 'anywhere',
      whiteSpace: 'pre-wrap',
      _mobile: { p: '24px 12px' },
    }),
    board: css({ pt: '24px' }),
  },

  techSpecs: {
    heading: css({
      '&&': {
        fontSize: 'heading.28',
        fontWeight: '900',
        lineHeight: '30.72px',
        _mobile: { fontSize: 'heading.22', lineHeight: 'koreanHeading' },
      },
    }),
    specificationColumn: css({ w: 'min(190px, 23%)', minW: '0', _mobile: { w: '100%' } }),
    specificationLabel: css({
      fontSize: 'body.16',
      fontWeight: '800',
      lineHeight: 'body',
      _mobile: { fontSize: 'body.18' },
      '&[lang="en"]': {
        fontSize: 'body.15',
        fontWeight: '700',
        _mobile: { fontSize: 'body.18', lineHeight: 'body' },
      },
    }),
    value: technicalSpecValue,
    scaleTitle: css({
      '&&': { fontSize: 'body.20', fontWeight: '800', lineHeight: 'body' },
    }),
    scaleLabel: css({
      textAlign: 'center',
      _first: { textAlign: 'start' },
      _last: { textAlign: 'end' },
      '&&': { fontSize: 'body.16', lineHeight: 'body', _mobile: { fontSize: 'body.13' } },
    }),
    valueClassName: css(technicalSpecValue),
    listRoot: css.raw({
      display: 'flex',
      flexDirection: 'column',
      gridTemplateColumns: 'none',
    }),
    listRow: css.raw({
      display: 'flex',
      flexDirection: 'column',
      gap: '2',
      _mobile: { flexDirection: 'row', alignItems: 'center', gap: '24px' },
    }),
    listDescription: css.raw({ m: '0', _mobile: { minW: '0' } }),
    controlAlignment: css.raw({ justifyContent: 'flex-start' }),
    labelOffset: css({ transform: 'translateY(1px)' }),
  },

  editorial: {
    featureHeading: css({
      _mobile: { '&&': { fontSize: 'body.18', fontWeight: '700', lineHeight: 'body' } },
    }),
    heading: css({ '&&': { lineHeight: '30.72px', _mobile: { lineHeight: '22px' } } }),
    apparelHeading: css({
      '&&': { lineHeight: '30.72px' },
      _mobile: { h: '24px', alignContent: 'center' },
    }),
    // A single Figma caption occupies 13px with the outer leading trimmed from its 27px line.
    apparelCaption: css({ _mobile: { marginBlock: '-7px', transform: 'none' } }),
    image: css({ display: 'block', w: '100%', h: 'auto' }),
    slide: css({
      w: 'calc((100% - 32px) / 3 + 16px)!',
      pr: '16px',
      '&:last-child': { w: 'calc((100% - 32px) / 3)!', pr: '0' },
    }),
    apparelImc: css({ _mobile: { mt: '6' } }),
    detailBlock: css({ ...detailContentWidth, w: '100%' }),
    detailImage: css({
      ...detailContentWidth,
      display: 'block',
      w: 'auto',
      maxW: '100%',
      h: 'auto',
    }),
  },

  navigation: {
    root: css({
      pos: 'sticky',
      top: 'var(--layout-site-header-height)',
      zIndex: '5',
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      borderBottom: '1px solid var(--color-black-20)',
      bg: 'var(--hoka-white)',
      _mobile: {
        mx: '-16px',
        borderBottomWidth: '0',
        boxShadow: 'inset 0 -1px var(--color-black-20)',
      },
    }),
    link: css({
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      textAlign: 'center',
      py: '5',
      color: 'inherit',
      textDecoration: 'none',
      borderBottom: '2px solid transparent',
      '&[aria-current="location"]': { borderBottomColor: 'var(--color-black-100)' },
      _focusVisible: { outline: '2px solid var(--color-focus-ring)' },
      _mobile: { minH: '44px', py: '0' },
    }),
    label: css({
      '&&': {
        fontSize: 'body.16',
        lineHeight: 'body',
        letterSpacing: 'korean',
        _mobile: { fontSize: 'body.14', lineHeight: 'body' },
      },
    }),
  },

  delivery: {
    list: css({ listStyleType: 'decimal', pl: '4' }),
    precautions: css({ listStyleType: 'disc', pl: '4' }),
    link: css({
      color: 'text.primary',
      textDecoration: 'underline',
      textUnderlineOffset: '3px',
      alignSelf: 'flex-start',
      _focusVisible: { outline: '2px solid', outlineOffset: '4px' },
    }),
  },

  support: {
    noticeNote: css({ _mobile: { '&&': { fontSize: 'body.10' } } }),
    root: css({ borderTop: '1px solid var(--color-black-20)' }),
    item: css({ borderBottom: '1px solid var(--color-black-20)' }),
    trigger: css({ minH: '77px', _mobile: { minH: '46px' } }),
    apparelTrigger: css({ minH: '77px', _mobile: { minH: '46px' } }),
    apparelEmptyInquiry: css({ _mobile: { gap: '0' } }),
    accordionItem: css({
      borderBottom: '1px solid var(--color-black-20)',
      py: '6',
      _mobile: { py: '4' },
    }),
    noticeSlots: {
      root: css.raw({
        display: 'flex',
        flexDirection: 'column',
        gap: '0',
        bg: 'black.10',
        mb: '8',
        _mobile: { mx: '-16px', mb: '0' },
      }),
      row: css.raw({
        display: 'grid',
        gridTemplateColumns: '28.5% minmax(0, 1fr)',
        gap: '0',
        minH: '60px',
        borderBottom: '1px solid token(colors.black.20)',
        _last: { borderBottom: 'none' },
        _mobile: {
          position: 'relative',
          gridTemplateColumns: '125px minmax(0, 1fr)',
          minH: '0',
          borderBottom: 'none',
          '&:not(:last-child)::after': {
            content: '""',
            position: 'absolute',
            bottom: '0',
            left: '16px',
            right: '16px',
            borderBottom: '1px solid token(colors.black.20)',
          },
        },
      }),
      term: css.raw({
        display: 'flex',
        flexDirection: 'column',
        gap: '0',
        px: '6',
        py: '5',
        alignItems: 'start',
        _mobile: { p: '12px 16px', '& > span:first-child': { fontWeight: '600!' } },
      }),
      description: css.raw({
        display: 'flex',
        flexDirection: 'column',
        gap: '0',
        px: '6',
        py: '5',
        minW: '0',
        overflowWrap: 'anywhere',
        _mobile: { pl: '0', pr: '16px', py: '12px' },
      }),
    },
  },

  measurement: {
    table: css({
      w: '100%',
      tableLayout: 'fixed',
      borderCollapse: 'separate',
      borderSpacing: '0',
      textAlign: 'center',
      whiteSpace: 'nowrap',
      '& th, & td': {
        h: '52px',
        borderRight: '1px solid var(--color-black-20)',
        borderBottom: '1px solid var(--color-black-20)',
        verticalAlign: 'middle',
        _mobile: { h: '46px' },
      },
      '& tr > :first-child': { borderLeft: '1px solid var(--color-black-20)' },
      '& thead th': { borderTop: '1px solid var(--color-black-20)' },
      '& thead th, & tbody tr:nth-child(even) > *': { bg: 'black.10' },
      '& tbody tr:nth-child(odd) > *': { bg: 'white' },
      _mobile: {
        '&[data-column-layout="narrow"] col:first-child': { w: '85.75px' },
        '&[data-column-layout="scroll"]': { minW: 'var(--measurement-table-min-width)' },
        '&[data-column-layout="scroll"] tr > :first-child': {
          pos: 'sticky',
          left: '0',
          zIndex: '1',
        },
      },
    }),
    unit: css({ textAlign: 'right', color: '#777777' }),
  },

  sizeGuide: {
    compactPopup: css({ '--modal-size-guide-width': '640px' }),
    unitSwitch: css({ '&& > button': { fontSize: 'body.14' } }),
    socksHeader: css.raw({
      minH: '69px',
      '& > h2': { alignSelf: 'start' },
      _mobile: { minH: 'auto', pt: '24px' },
    }),
    socksContent: css({ '&&': { pt: '32px', _mobile: { pt: '24px' } } }),
    socksTitle: css({
      '&&': { lineHeight: 'koreanHeading', transform: 'none' },
      _mobile: { minH: '22px' },
    }),
    table: css(sizeGuideTable),
    socksTable: css(sizeGuideTable, {
      // Keep single grid lines inside each row so the table fits the design frame exactly.
      borderCollapse: 'separate',
      borderSpacing: '0',
      fontSize: 'body.13',
      '& th, & td': { border: '0', borderTop: socksTableBorder, borderRight: socksTableBorder },
      '& tr > :first-child': { borderLeft: socksTableBorder },
      '& tbody tr:last-child > *': { borderBottom: socksTableBorder },
      '& thead th': { bg: '#F7F7F9', fontWeight: '500' },
      '& tbody tr:nth-child(even)': { bg: '#F7F7F9' },
      '& tbody tr:last-child': { bg: 'white.0' },
      _mobile: { fontSize: 'body.13' },
    }),
    apparelTable: css({
      '& th, & td': { fontSize: 'body.12' },
      '& tbody td:nth-child(-n+2)': { fontWeight: '600' },
      _mobile: { '& th, & td': { fontSize: 'body.13' } },
    }),
    measurementImage: css({ w: '100%', h: 'auto', borderRadius: '4px' }),
  },

  options: {
    apparelColorLabel: css({ '&&': { lineHeight: '1.3' } }),
  },

  information: {
    apparel: css({ '--product-information-description-line-height': '24px' }),
    root: css({
      '& :is(h2, h3, p, dt, dd, button span)': { color: 'black.100', transform: 'none' },
      '& h2': { translate: '0 0.5px', _mobile: { translate: '0 -0.5px' } },
      '& :is(dt, dd)': { _mobile: { translate: '0 -0.5px' } },
    }),
    subtitle: css(productInformationTrim, {
      '&&': { lineHeight: '1.3' },
      translate: '0 -0.5px',
      _mobile: { translate: '0 0.5px' },
    }),
    apparelSubtitle: css({ '&&': { _mobile: { fontSize: 'body.15' } } }),
    description: css(productInformationTrim, {
      wordBreak: 'keep-all',
      overflowWrap: 'anywhere',
      translate: '0 -0.5px',
      _mobile: {
        '&&': { lineHeight: 'var(--product-information-description-line-height, 23px)' },
        translate: '0 0.5px',
      },
    }),
    clampedDescription: css(clampedProductDescription, {
      lineClamp: productInformationPreviewLines,
    }),
    clampedApparelDescription: css(clampedProductDescription, {
      lineClamp: apparelProductInformationPreviewLines,
    }),
    // Keep the English font's metrics from changing the mobile Korean line spacing.
    modelSuffix: css({ '&&': { transform: 'none', _mobile: { lineHeight: '1' } } }),
    // Preserve the group height after removing the extra leading in the mixed-font lines.
    mixedDescription: css({ _mobile: { mb: '1px' } }),
    expandedMixedDescription: css({ _mobile: { mb: '2px' } }),
    feature: css({
      translate: '0 -1px',
      _mobile: {
        translate: 'none',
        '& h3': { translate: '0 -1.5px' },
        '& p': { translate: '0 -0.5px' },
      },
    }),
    keepTogether: css({ whiteSpace: 'nowrap', _mobile: { whiteSpace: 'normal' } }),
    toggleButton: css({
      '&&': { textUnderlineOffset: '2px' },
      translate: '0 -0.5px',
      '&[aria-expanded="true"]': { translate: '0 -1.5px', _mobile: { translate: '0 -0.5px' } },
    }),
    toggle: css(productInformationTrim, { display: 'block', '&&': { lineHeight: '1.3' } }),
    labelWidths: css.raw({
      '--product-information-label-width': '80px',
      _mobile: { '--product-information-label-width': '76px' },
    }),
    specificationSlots: {
      root: css.raw({
        columnGap: '3',
        rowGap: '6',
        alignItems: 'center',
        '&:empty': { display: 'none' },
      }),
      term: css.raw(productInformationTrim, { '&&': { lineHeight: '1.3' } }),
      description: productInformationTrim,
    },
  },

  purchase: {
    panelScrollbar: css({
      _web: {
        scrollbarWidth: 'none',
        '&::-webkit-scrollbar': { display: 'none' },
      },
    }),
    identity: css({
      minW: '0',
      '& h1': { overflowWrap: 'anywhere' },
      _web: {
        '& > :first-child, & > :first-child > :has(> [data-product-price])': { gap: '3' },
        // Override the shared detail title and price line heights only inside this PC header.
        '& h1, & h1 span': { fontSize: '36px', lineHeight: '36px!' },
        '& :is([data-product-selling-price], [data-product-price-unit])': {
          fontSize: '22px',
          lineHeight: '1.3!',
        },
      },
    }),
    resultsSheetContent: css({ '&&': { p: '24px 16px 0' } }),
    resultsSheetFooter: css({
      '&&': {
        flexDirection: 'column',
        alignItems: 'stretch',
        gap: '0',
        mt: '0',
        pt: '0',
        pb: '32px',
      },
    }),
    resultsList: css({
      '& [data-list-option]': {
        gap: '16px',
        pt: '23px',
        pb: '24px',
        borderTop: '1px solid var(--color-black-20)',
        _mobile: { gap: '12px', pt: '19px', pb: '20px' },
      },
    }),
    resultLabel: css({ '&&': { lineHeight: '1' } }),
    resultPrice: css({ '&&': { lineHeight: '1.3' } }),
    resultTotalAmount: css({ '&&': { lineHeight: '20.8px' } }),
    resultTotal: css({ _web: { '& span': productInformationTrim } }),
    resultQuantity: css({ _mobile: { '& input': { fontSize: 'body.12', lineHeight: '16.18px' } } }),
    maxSheet: css({
      _mobile: { maxH: 'calc(100dvh - 92px)' },
    }),
    wishlist: css({
      border: '1px solid var(--color-black-100)',
      borderRadius: '52px',
      bg: 'var(--color-white-000)',
    }),
    panelOptions: css.raw({ '& > section': { flexDirection: 'column-reverse', gap: '0' } }),
    apparelPanel: css({ _mobile: { gap: '34px' } }),
    apparelSummary: css({ _mobile: { gap: '5' } }),
    apparelIdentity: css({
      _mobile: {
        '& > :first-child': { gap: '2' },
        '& > :first-child > :has(> [data-product-price])': { gap: '2.5' },
      },
    }),
    apparelSize: css({
      _mobile: { '& section:has([aria-label="사이즈 선택"])': { gap: '3' } },
    }),
    noticeDescription: css({ wordBreak: 'keep-all' }),
  },

  afterSales: {
    link: css({ textDecoration: 'underline', textUnderlineOffset: '3px' }),
    processItems: css.raw({
      '& > li': { gridColumn: 'span 2', textAlign: 'center', alignItems: 'center' },
      '& > li:nth-child(4)': { gridColumn: '2 / 4' },
      '& > li:nth-child(5)': { gridColumn: '4 / 6' },
    }),
  },
};

export const pdpPurchaseActionsRecipe = cva({
  base: {
    gridTemplateColumns: '1fr 1fr',
    _mobile: { '& > button': { minH: '44px' } },
  },
  variants: {
    withWishlist: {
      true: { gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr) 48px' },
    },
    placement: {
      inline: { _mobile: { display: 'none' } },
      sheet: { w: 'full' },
      fixed: {
        display: 'none',
        _mobile: {
          position: 'fixed',
          right: '0',
          bottom: '0',
          left: '0',
          zIndex: '20',
          display: 'grid',
          px: '4',
          pt: '4',
          pb: 'calc(32px + env(safe-area-inset-bottom, 0px))',
          boxShadow: 'inset 0 1px 0 var(--color-black-20)',
          bg: 'var(--color-white-000)',
          _after: {
            content: '""',
            position: 'absolute',
            top: '100%',
            left: '0',
            right: '0',
            height: '100vh',
            bg: 'var(--color-white-000)',
            pointerEvents: 'none',
          },
        },
      },
    },
  },
});
