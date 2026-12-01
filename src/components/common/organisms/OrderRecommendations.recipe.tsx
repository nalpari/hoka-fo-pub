import { sva } from 'styled-system/css';

import { type CarouselSectionProps } from '@/components/common/molecules/CarouselSection';

export const orderRecommendationRecipe = sva({
  slots: ['section', 'rail', 'slide'],
  base: {
    section: {
      '--layout-web-content-inline-space': '144px',
      '--layout-web-content-max-width': '1776px',
      '--layout-mobile-content-inline-space': '32px',
    },
    rail: { _mobile: { w: 'calc(100% - var(--layout-mobile-content-inline-space))' } },
    slide: { w: '160px!', '& > *': { w: '100%' } },
  },
});

export const orderRecommendationCarousel = {
  titleVariant: 'h6',
  mobileTitleVariant: 'h8',
  desktopCenteredItemCount: 5,
  desktopItemGutter: 8,
  mobileItemGutter: 5,
  spacing: 'tight',
} satisfies Pick<
  CarouselSectionProps,
  | 'titleVariant'
  | 'mobileTitleVariant'
  | 'desktopCenteredItemCount'
  | 'desktopItemGutter'
  | 'mobileItemGutter'
  | 'spacing'
>;
