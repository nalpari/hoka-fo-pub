'use client';

import { usePlatform } from '@/context/platform';

import { Box, Stack } from 'styled-system/jsx';

import { OrderRecommendations } from '@/components/common/organisms/OrderRecommendations';

import { mobileOrderRecommendations, orderRecommendations } from '@/mocks/orderRecommendations';

import { CartEmptyState } from './CartEmptyState';

/** 빈 장바구니 안내와 추천 상품 영역을 함께 표시합니다. (Displays the empty cart message with recommended products.) */
export function CartEmptyContent() {
  const platform = usePlatform();
  const recommendations = platform === 'mobile' ? mobileOrderRecommendations : orderRecommendations;

  return (
    <Stack gap={{ base: '96px', _mobile: '72px' }}>
      <Box px={{ base: '34px', _mobile: '16px' }}>
        <CartEmptyState />
      </Box>
      <OrderRecommendations items={recommendations} layout="carousel" title="추천 상품" />
    </Stack>
  );
}
