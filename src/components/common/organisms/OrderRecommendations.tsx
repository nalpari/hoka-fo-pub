'use client';

import { usePlatform } from '@/context/platform';

import { Box, HStack } from 'styled-system/jsx';

import { CarouselSection } from '@/components/common/molecules/CarouselSection';
import { ProductCard } from '@/components/common/molecules/ProductCard/ProductCard';

import { ContentSection } from '@/components/common/layouts/ContentSection';

import type { OrderRecommendation } from '@/types/component-contracts/components-common-organisms-OrderRecommendations-OrderRecommendations';

import {
  orderRecommendationCarousel,
  orderRecommendationSection,
} from './OrderRecommendations.recipe';
import { recommendationListRecipe } from './ProductRecommendations.recipe';

type OrderRecommendationLayout = 'compact' | 'carousel';

const carouselStyles = recommendationListRecipe();

export type OrderRecommendationsProps = {
  items: readonly OrderRecommendation[];
  title?: string;
  /** 생략 또는 undefined이면 소형 가로 목록, carousel이면 주문 흐름 공통 추천을 표시합니다. */
  layout?: OrderRecommendationLayout;
};

/**
 * [ 개발팀 바인딩 ] items는 장바구니·주문완료 호출자가 준비한 추천 표시 목록입니다. id/name/gender/price/href/imageSrc를 전달합니다.
 * 원격 조회와 로딩·오류·재시도·갱신은 호출 화면 소유자가 처리하며, 이 컴포넌트는 가로 탐색과 표시만 담당합니다.
 */
/** 주문 흐름의 추천 상품을 화면별 가로 목록으로 표시합니다. (Displays recommendations for each order screen in a horizontal list.) */
export function OrderRecommendations({
  items,
  title = '함께 구매하면 좋은 상품',
  layout = 'compact',
}: OrderRecommendationsProps) {
  const platform = usePlatform();
  const cards = items.map((item) => (
    <ProductCard
      key={item.id}
      bodyPresentation={layout === 'compact' ? 'default' : 'recommendation'}
      href={item.href}
      product={{
        id: item.id,
        name: item.name,
        gender: item.gender,
        price: item.price,
        primaryImage: item.imageSrc,
      }}
      variant={layout === 'compact' ? 'history' : 'showcase'}
    />
  ));

  if (layout === 'compact') {
    return (
      <ContentSection
        as="section"
        gap="4"
        overflow="hidden"
        title={title}
        headerProps={{
          titleAs: 'h2',
          orientation: 'horizontal',
          titleProps: { web: 'h10B', mo: 'h8' },
        }}
      >
        <HStack gap="1" overflowX="auto" alignItems="flex-start">
          {cards.map((card) => (
            <Box key={card.key} minW="0" flex="0 0 140px">
              {card}
            </Box>
          ))}
        </HStack>
      </ContentSection>
    );
  }

  return (
    <CarouselSection
      {...orderRecommendationCarousel}
      className={orderRecommendationSection}
      itemCount={items.length}
      platform={platform}
      railClassName={carouselStyles.rail}
      slideClassName={carouselStyles.slide}
      title={title}
    >
      {cards}
    </CarouselSection>
  );
}
