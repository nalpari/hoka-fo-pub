import { css } from 'styled-system/css';

import { type CarouselSectionProps } from '@/components/common/molecules/CarouselSection';

import { recommendationListColumns } from './ProductRecommendations.recipe';

export const orderRecommendationSection = css({
  '--layout-web-content-inline-space': '144px',
  '--layout-web-content-max-width': '1776px',
  '--layout-mobile-content-inline-space': '32px',
});

export const orderRecommendationCarousel = {
  ...recommendationListColumns,
  titleVariant: 'h6',
  mobileTitleVariant: 'h8',
  spacing: 'tight',
} satisfies Pick<CarouselSectionProps, 'titleVariant' | 'mobileTitleVariant' | 'spacing'> &
  typeof recommendationListColumns;
