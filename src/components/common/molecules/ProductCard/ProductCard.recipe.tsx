import { css, cva, sva } from 'styled-system/css';

const mobileTilePrice = css.raw({
  '& [data-product-price] span, & [data-product-price] del': {
    fontSize: 'body.13',
    lineHeight: 'body',
  },
  '& [data-product-price] span > span': { fontWeight: 'normal' },
});

const catalogTextWeight = css.raw({
  '&&& :is([data-product-gender], [data-product-name], [data-product-selling-price])': {
    fontWeight: 'medium',
  },
});

const mobileRecommendationText = css.raw({
  '&&& :is([data-product-gender], [data-product-name], [data-product-price] :is(del, span))': {
    fontSize: 'body.14',
  },
});

const orderName = css.raw({
  fontFamily: 'en',
  fontWeight: 'medium',
  fontSize: 'body.16',
  lineHeight: 'body',
  _mobile: { fontSize: 'body.13' },
});

const orderPriceText = css.raw({
  fontSize: 'body.16',
  lineHeight: 'body',
  _mobile: { fontSize: 'body.13' },
});

const cartPriceText = css.raw({ _web: { fontSize: 'body.14' } });

const exhibitionBodyText = css.raw({
  fontSize: 'body.16',
  lineHeight: 'body',
  _mobile: { fontSize: 'body.13' },
});

export const orderProductTypographyRecipe = sva({
  slots: ['name', 'options', 'optionAction', 'originalPrice', 'sellingPrice', 'unit'],
  base: {
    name: orderName,
    options: {
      fontFamily: 'ko',
      fontSize: 'body.14',
      fontWeight: 'normal',
      lineHeight: 'body',
      letterSpacing: 'korean',
      color: 'text.subtle',
      _mobile: { fontSize: 'body.12' },
    },
    optionAction: {
      fontFamily: 'ko',
      fontSize: 'body.14',
      fontWeight: 'medium',
      letterSpacing: 'korean',
      _mobile: { fontSize: 'body.13' },
    },
    originalPrice: {
      '&&': { ...orderPriceText, fontWeight: 'normal', fontFamily: 'ko', letterSpacing: 'korean' },
    },
    sellingPrice: {
      '&&': { ...orderPriceText, fontWeight: 'medium', fontFamily: 'en', letterSpacing: 'normal' },
    },
    unit: {
      '&&': { ...orderPriceText, fontWeight: 'bold', fontFamily: 'ko', letterSpacing: 'korean' },
    },
  },
  variants: {
    variant: {
      cart: {
        name: cartPriceText,
        originalPrice: { '&&': cartPriceText },
        sellingPrice: { '&&': cartPriceText },
        unit: { '&&': cartPriceText },
      },
      checkout: {},
      coupon: { options: { _web: { color: 'text.primary' } } },
    },
  },
  defaultVariants: { variant: 'checkout' },
});

export const productCardRecipe = cva({
  base: {
    minW: '0',
    position: 'relative',
    gap: '4',
    _hover: {
      '& [data-product-thumbnail-hover-image]': { opacity: '1' },
    },
    _focusWithin: {
      '& [data-product-thumbnail-hover-image]': { opacity: '1' },
    },
    _mobile: { gap: '2.5' },
  },
  variants: {
    identityMedium: {
      true: { '&& [data-product-name], && [data-product-gender]': { fontWeight: 'medium' } },
    },
    promotionMedium: { true: { '&& [data-product-promotion] > span': { fontWeight: 'medium' } } },
    cartMedium: { true: { '&& [data-product-cart-label]': { fontWeight: 'medium' } } },
    variant: {
      listing: {
        _mobile: mobileTilePrice,
      },
      history: { gap: '2.5', _mobile: { gap: '2.5' } },
      showcase: {
        w: 'full',
        flex: '0 0 auto',
        _mobile: {
          ...mobileTilePrice,
          w: '150px',
        },
      },
    },
    bodyPresentation: {
      default: {},
      search: catalogTextWeight,
      exhibition: {
        gap: '2.5',
        '&& :is([data-product-details], [data-product-identity], [data-product-options])': {
          gap: '1.5',
        },
        '&& [data-product-identity-details]': { gap: '1' },
        '&& [data-product-identity-labels]': { gap: '0', _mobile: { gap: '0.5' } },
        '&& [data-product-promotion] > span:not([aria-hidden])': {
          fontSize: 'body.14',
          fontWeight: 'medium',
          lineHeight: 'body',
          _mobile: { fontSize: 'body.13' },
        },
        '&&& :is([data-product-gender], [data-product-name], [aria-label$=" 할인"], [data-product-selling-price])':
          { ...exhibitionBodyText, fontFamily: 'en', fontWeight: 'medium' },
        '&&& [data-product-selling-price] > span': {
          ...exhibitionBodyText,
          fontWeight: 'bold',
        },
        '&&& [data-product-price] :is(del, del > span)': {
          ...exhibitionBodyText,
          color: 'black.50',
          fontWeight: 'normal',
        },
        '&&& [data-product-activity]': {
          pt: '1.5',
          pb: '0',
          fontSize: 'body.14',
          fontWeight: 'normal',
          lineHeight: 'body',
          _mobile: { pt: '0.5', fontSize: 'body.12' },
        },
        '&& [data-product-variant-summary]': {
          fontSize: 'body.14',
          fontWeight: 'normal',
          lineHeight: 'body',
        },
      },
      recommendation: {
        _mobile: { ...mobileRecommendationText, gap: '3' },
        '&& [data-product-identity-labels]': { gap: '0', _mobile: { gap: '0.5' } },
        '&& [data-product-identity-details]': { gap: '1' },
        '&& [data-product-price]': { pt: '1', _mobile: { pt: '0.5' } },
        '&&& :is([data-product-gender], [data-product-name], [data-product-selling-price], [data-product-selling-price] > span)':
          { fontSize: 'body.16', lineHeight: 'body' },
        '&& :is([data-product-gender], [data-product-name], [aria-label$=" 할인"], [data-product-selling-price])':
          {
            fontFamily: 'en',
            fontWeight: 'medium',
          },
        '&&& [data-product-selling-price] > span': { fontWeight: 'bold' },
      },
      featured: {
        ...catalogTextWeight,
        _mobile: {
          '& :is([data-product-gender][data-product-gender], [data-product-name][data-product-name], [data-product-promotion] > span:not([aria-hidden]))':
            {
              fontFamily: 'en',
              fontSize: 'body.13',
              fontWeight: 'medium',
              lineHeight: 'body',
            },
          '& [data-product-price]': { pt: '0.5' },
          '& [data-product-price] :is(del, del > span)': {
            fontFamily: 'ko',
            fontWeight: 'normal',
          },
          '& [data-product-price] :is([aria-label$=" 할인"], [data-product-selling-price])': {
            fontFamily: 'en',
            fontWeight: 'medium',
          },
          '& [data-product-price] [data-product-selling-price] > span': {
            fontFamily: 'ko',
            fontWeight: 'bold',
          },
          '& [data-product-activity]': { pb: '0' },
        },
      },
      plp: {
        ...catalogTextWeight,
        '&& :is([data-product-gender], [data-product-name], [data-product-regular-price])': {
          fontSize: 'body.16',
          lineHeight: '20.8px',
          _mobile: { fontSize: 'body.13', lineHeight: '18.2px' },
        },
        _web: {
          '& :is([data-product-details], [data-product-identity], [data-product-options])': {
            rowGap: '1.5',
          },
          '& [data-product-promotion]': { columnGap: '1.5' },
          '& [data-product-identity-details]': { rowGap: '1' },
          '& [data-product-identity-labels]': { rowGap: '0' },
          '& [data-product-price]': { pt: '1' },
          '& [data-product-activity]': { pt: '1.5' },
        },
        // The PLP size takes precedence over the listing gender label's mobile size.
        _mobile: { '&&& [data-product-gender]': { fontSize: 'body.13' } },
      },
      bestSeller: {
        _mobile: {
          ...mobileRecommendationText,
          '&&& [data-product-selling-price] > span': { fontWeight: 'bold' },
        },
        'article&&': { gap: '12px', _mobile: { gap: '8px' } },
        'article& div:has(> [data-product-gender])': { gap: '0', _mobile: { gap: '2px' } },
        'article& div:has(> [data-product-price])': { gap: '10px', _mobile: { gap: '4px' } },
        '& [data-product-gender], & [data-product-name]': { lineHeight: '1.3' },
        '& [data-product-price] span': {
          lineHeight: '1.3',
          fontWeight: 'medium',
        },
      },
    },
  },
  defaultVariants: {
    variant: 'listing',
    bodyPresentation: 'default',
    identityMedium: false,
    promotionMedium: false,
    cartMedium: false,
  },
});

export const productCardBodyRecipe = sva({
  slots: ['identity', 'identityDetails', 'identityLabels', 'details', 'options', 'activity'],
  base: {
    identity: { alignItems: 'flex-start', minW: '0', w: 'full' },
    identityDetails: { alignItems: 'flex-start', minW: '0', w: 'full' },
    identityLabels: { alignItems: 'flex-start', minW: '0', w: 'full' },
    details: { alignItems: 'flex-start', minW: '0', w: 'full', gap: '4' },
    options: { alignItems: 'flex-start', minW: '0', w: 'full', gap: '0' },
  },
  variants: {
    variant: {
      listing: {
        identity: { gap: '1.5' },
        identityDetails: { gap: '3', _mobile: { gap: '1' } },
        identityLabels: { gap: '0', _mobile: { gap: '0.5' } },
        details: { _mobile: { gap: '1.5' } },
        options: { gap: '1.5' },
        activity: {
          '&&': { lineHeight: 'normal' },
          _mobile: { py: '0.5', '&&': { lineHeight: 'body' } },
        },
      },
      showcase: {
        identity: { gap: '1' },
        identityDetails: { gap: '4', _mobile: { gap: '1' } },
        identityLabels: { gap: '0', _mobile: { gap: '0.5' } },
      },
      history: {
        identity: { gap: '1.5' },
        identityDetails: { gap: '1' },
        identityLabels: { gap: '0', _mobile: { gap: '0.5' } },
        details: { gap: '2.5' },
        options: { gap: '1.5' },
      },
    },
  },
  defaultVariants: { variant: 'listing' },
});

const actionPosition = css.raw({ pos: 'absolute', right: '2.5', top: '2.5', zIndex: '4' });

export const productCardActionRecipe = sva({
  slots: ['action', 'wishlist'],
  base: {
    action: { ...actionPosition, right: '4', top: '4', _mobile: { right: '2.5', top: '2.5' } },
  },
  variants: {
    variant: {
      listing: { wishlist: { p: '0' } },
      showcase: {},
      history: { action: actionPosition, wishlist: { p: '0' } },
    },
  },
  defaultVariants: { variant: 'listing' },
});

export const productCardStyles = {
  name: css({
    minW: '0',
    maxW: 'full',
    truncate: true,
    '&[data-product-card-variant="listing"]': { _mobile: { fontWeight: 'normal' } },
  }),
  footer: css({ display: 'flex', flexDirection: 'column', gap: '2' }),
  header: css({ '& > a': { display: 'block' } }),
  thumbnailLink: css({ pos: 'relative' }),
  soldOut: css.raw({
    pos: 'absolute',
    inset: '0',
    placeItems: 'center',
    bg: 'black.100/30',
    pointerEvents: 'none',
  }),
  cart: css.raw({ pt: '2px', _mobile: { pt: '0', mt: '-4px', px: '10px' } }),
  originalPrice: css({ textDecoration: 'line-through' }),
  detailDivider: css({ bg: 'black.60' }),
};

export const productCardGenderRecipe = cva({
  base: {
    color: 'text.primary',
  },
  variants: {
    variant: {
      listing: {
        _mobile: {
          fontWeight: 'normal',
          '&&': { fontSize: 'body.14' },
          lineHeight: 'body',
        },
      },
      history: {},
      showcase: {
        _mobile: {
          '&&': { fontSize: 'body.14' },
        },
      },
    },
  },
  defaultVariants: { variant: 'listing' },
});

export const productCardContentRecipe = cva({
  base: {
    color: 'text.primary',
  },
  variants: {
    variant: {
      listing: {
        '& [data-product-promotion]': { gap: '2' },
        '& [data-product-promotion] > [aria-hidden]': { w: '1.5px', h: '13px' },
        _mobile: {
          px: '2.5',
        },
      },
      showcase: {},
      history: { w: 'full', minW: '0', _mobile: { px: '2.5' } },
    },
  },
  defaultVariants: { variant: 'listing' },
});

export const productDetailIdentityStyles = {
  badges: css({
    '&&': { gap: '2', _mobile: { gap: '1.5' } },
    '& > span:not([aria-hidden])': { lineHeight: '18.2px' },
    '& > span[aria-hidden]': { h: '13px', _mobile: { h: '11px' } },
  }),
  title: css({ '&&': { m: '0', lineHeight: '30.72px' } }),
  koreanTitle: css({ '&&': { lineHeight: 'inherit' } }),
  discount: css({
    fontSize: 'body.18',
    lineHeight: 'body',
    _mobile: { fontSize: 'body.16' },
  }),
  price: css({ display: 'inline-flex', alignItems: 'center', '&&': { lineHeight: '20.8px' } }),
  unit: css({ '&&': { lineHeight: '1.3', transform: 'none' } }),
};
