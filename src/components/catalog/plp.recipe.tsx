import { css, cva } from 'styled-system/css';

export const plpStyles = {
  filter: {
    legend: css({ p: '0', fontWeight: 'bold' }),
    icon: css({ w: '4', h: '4', flexShrink: 0 }),
    trigger: css({
      display: 'flex',
      alignItems: 'center',
      flexDirection: 'row',
      gap: '2',
      w: '100%',
      justifyContent: 'space-between',
      border: '0',
      bg: 'transparent',
      cursor: 'pointer',
      px: '0',
      py: 'var(--plp-filter-section-spacing, var(--spacing-6))',
      textAlign: 'left',
    }),
    fieldset: css({
      pb: 'var(--plp-filter-section-spacing, var(--spacing-6))',
    }),
    content: css({
      w: '100%',
      overflow: 'hidden',
    }),
    tag: css({
      h: '8',
      p: '7px 8px 7px 10px',
      bg: 'var(--color-black-20)',
      _mobile: {
        h: '7',
      },
    }),
    panel: css.raw({ '& > *': { w: '100%' } }),
  },

  color: {
    options: css({
      display: 'flex',
      flexWrap: 'wrap',
      gap: '4',
    }),
    swatch: css({
      w: '9',
      h: '9',
      bg: 'var(--color-white-000)',
      '&:has([role="checkbox"][data-checked])': {
        w: '38px',
        h: '38px',
        border: '1px solid var(--color-black-100)',
        '& [data-swatch]': { w: '8', h: '8' },
      },
    }),
    checkbox: css({
      position: 'absolute',
      opacity: '0',
    }),
  },

  priceRange: {
    root: css({
      w: '100%',
      '&[aria-invalid="true"]': {
        outline: '2px solid var(--colors-red-100)',
        outlineOffset: '2px',
      },
    }),
    control: css({
      position: 'relative',
      display: 'flex',
      alignItems: 'center',
      h: '34px',
    }),
    track: css({ position: 'relative', w: '100%', h: '4px', bg: 'var(--color-black-20)' }),
    indicator: css({ h: '100%', bg: 'var(--color-black-100)' }),
    thumb: css({
      w: '16px',
      h: '16px',
      border: '3px solid var(--color-black-100)',
      borderRadius: 'full',
      bg: 'var(--color-white-000)',
    }),
  },

  collapsible: {
    trigger: css({
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      w: '100%',
      p: '0',
      border: '0',
      bg: 'transparent',
      color: 'inherit',
      cursor: 'pointer',
      '&[data-panel-open] [data-collapsible-indicator]': { transform: 'rotate(180deg)' },
      _focusVisible: { outline: '2px solid var(--color-focus-ring)', outlineOffset: '2px' },
      _disabled: { cursor: 'not-allowed', opacity: '0.55' },
    }),
    indicator: css({
      display: 'block',
      flexShrink: 0,
      transition: 'transform 0.15s ease',
    }),
    defaultIndicator: css({
      display: 'block',
      flexShrink: 0,
    }),
  },

  results: {
    resultCount: css({ '&&': { lineHeight: '18.2px' } }),
    wideColumns: css.raw({
      _wideDesktop: { gridTemplateColumns: 'repeat(4, minmax(0, 1fr))' },
      _ultraWideDesktop: { gridTemplateColumns: 'repeat(5, minmax(0, 1fr))' },
    }),
  },

  search: {
    emptyQuery: css({
      minW: '0',
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      whiteSpace: 'nowrap',
    }),
    resultTitle: css({ minW: '0', overflowWrap: 'anywhere' }),
    emptyTitle: css({ flexShrink: '0' }),
  },

  layout: {
    catalog: css({
      w: 'min(calc(100% - var(--layout-web-content-inline-space)), var(--layout-web-content-max-width))',
      maxW: 'var(--layout-web-content-max-width)',
      mx: 'auto',
      pb: '28',
      _web: {
        '--plp-filter-section-spacing': '18px',
        '& > div:first-child': { pb: '18px' },
        '& > div:first-child > header': {
          gap: '18px',
          '& > div:has(> nav)': { h: 'auto' },
        },
      },
      _mobile: {
        w: '100%',
        px: '0',
        pb: '18',
        '& > div:first-child': {
          px: '4',
          pb: '2',
          '& > header > div:has(> nav)': { pb: '0' },
          '& > header > header': { alignItems: 'center' },
        },
      },
    }),
    activityFilter: css({ marginRight: '-9px' }),
    activityTabs: css({
      flex: '1',
      '& > [role="group"]': { h: '18px', mb: '0', gap: '4' },
      '& [data-filter-tabs-variant="plain"]': { px: '0', flexShrink: '0' },
    }),
  },

  promotion: {
    aspectRatios: {
      inline: {
        desktop: '371 / 464',
        mobile: '371 / 464',
      },
      fullWidth: { desktop: '375 / 281', mobile: '375 / 281' },
    } as const,
    imageSizes: {
      inline: '(max-width: 1024px) 50vw, 25vw',
      fullWidth: '(max-width: 1024px) 100vw, 1200px',
    },
  },

  typography: {
    koreanFont: { fontFamily: 'var(--font-family-korean)' },
  },
};

export const plpPromotionCardRecipe = cva({
  base: { w: '100%' },
  variants: {
    variant: {
      inline: {
        _mobile: {
          gap: '3',
          '& .card__header': { px: '3', gap: '2' },
          '& h3': { fontSize: 'heading.20', fontWeight: 'bold', lineHeight: 'koreanHeading' },
          '& .card__action': { px: '3' },
        },
      },
      fullWidth: {
        _mobile: {
          gap: '5',
          '& .card__header': { px: '4' },
          '& .card__action': { px: '4' },
          '& h3': { fontSize: 'heading.24', fontWeight: 'black', lineHeight: 'koreanHeading' },
        },
      },
    },
  },
  defaultVariants: { variant: 'inline' },
});
