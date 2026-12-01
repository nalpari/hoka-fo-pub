import { css, sva } from 'styled-system/css';

import { type CarouselSectionProps } from '@/components/common/molecules/CarouselSection';

export const recommendationListRecipe = sva({
  slots: ['rail', 'slide'],
  base: {
    rail: { _mobile: { px: '11px!' } },
    slide: { w: '160px!', '& > *': { w: '100%' } },
  },
});

export const recommendationListColumns = {
  desktopCenteredItemCount: 5,
  desktopItemGutter: 8,
  mobileItemGutter: 5,
} satisfies Pick<
  CarouselSectionProps,
  'desktopCenteredItemCount' | 'desktopItemGutter' | 'mobileItemGutter'
>;

export const productRecommendationSection = css({
  '--layout-web-content-max-width': '1776px',
  '--layout-web-content-inline-space': '144px',
  _mobile: { '& > div': { gap: '16px' } },
});

export const productRecommendationCarousel = {
  ...recommendationListColumns,
  titleVariant: 'h4B',
  mobileTitleVariant: 'h8',
} satisfies Pick<CarouselSectionProps, 'titleVariant' | 'mobileTitleVariant'> &
  typeof recommendationListColumns;
