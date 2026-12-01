import { sva } from 'styled-system/css';

import { type CarouselSectionProps } from '@/components/common/molecules/CarouselSection';

export const productRecommendationRecipe = sva({
  slots: ['section', 'rail', 'slide'],
  base: {
    section: {
      '--layout-web-content-max-width': '1776px',
      '--layout-web-content-inline-space': '144px',
      _mobile: { '& > div': { gap: '16px' } },
    },
    rail: { _mobile: { px: '11px!' } },
    slide: { w: '160px!', '& > *': { w: '100%' } },
  },
});

export const productRecommendationCarousel = {
  titleVariant: 'h4B',
  mobileTitleVariant: 'h8',
  desktopCenteredItemCount: 5,
  desktopItemGutter: 8,
  mobileItemGutter: 5,
} satisfies Pick<
  CarouselSectionProps,
  | 'titleVariant'
  | 'mobileTitleVariant'
  | 'desktopCenteredItemCount'
  | 'desktopItemGutter'
  | 'mobileItemGutter'
>;
