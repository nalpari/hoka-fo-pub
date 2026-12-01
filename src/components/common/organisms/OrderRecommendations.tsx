'use client';

import { usePlatform } from '@/context/platform';

import { css } from 'styled-system/css';
import { Box, HStack } from 'styled-system/jsx';

import {
  Carousel,
  CarouselControls,
  CarouselViewport,
} from '@/components/common/molecules/Carousel/Carousel';
import { CarouselSection } from '@/components/common/molecules/CarouselSection';
import { ProductCard } from '@/components/common/molecules/ProductCard/ProductCard';

import { ContentSection } from '@/components/common/layouts/ContentSection';

import type { OrderRecommendation } from '@/types/component-contracts/components-common-organisms-OrderRecommendations-OrderRecommendations';

type OrderRecommendationLayout = 'compact' | 'checkout' | 'cart' | 'emptyCart';

const cartSection = css({
  '--layout-web-content-inline-space': '144px',
  '--layout-web-content-max-width': '1776px',
  '--layout-mobile-content-inline-space': '32px',
});

const emptyCartSection = css({
  '--layout-web-content-inline-space': '144px',
  '--layout-web-content-max-width': '1776px',
  '--layout-mobile-content-inline-space': '0px',
});

const cartSlide = css({ w: '161px!', '& > *': { w: '100%' } });

const emptyCartSlide = css({ w: '160px!', '& > *': { w: '100%' } });

const checkoutSlide = css({
  w: 'calc((100% + 16px) / 5)!',
  pr: '16px',
  _last: { w: 'calc((100% - 64px) / 5)!', pr: '0' },
  _mobile: {
    '&&': { w: '160px!', pr: '10px' },
    '&&:last-child': { w: '150px!', pr: '0' },
  },
});

export type OrderRecommendationsProps = {
  items: readonly OrderRecommendation[];
  title?: string;
  /** 생략하면 기존 소형 가로 목록을 표시합니다. (Defaults to the compact horizontal list.) */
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
      bodyPresentation={layout === 'compact' ? 'default' : 'plp'}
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

  if (layout === 'checkout') {
    return (
      <Carousel itemCount={items.length}>
        <ContentSection
          as="section"
          gap={{ base: '8', _mobile: '4' }}
          minW="0"
          title={title}
          headerProps={{
            titleAs: 'h2',
            orientation: 'horizontal',
            titleProps: { web: 'h4B', mo: 'h8' },
            action: (
              <Box _mobile={{ display: 'none' }}>
                <CarouselControls />
              </Box>
            ),
          }}
        >
          <CarouselViewport
            mode={platform}
            mobileItemGutter={0}
            showScrollbar={false}
            slideClassName={checkoutSlide}
          >
            {cards}
          </CarouselViewport>
        </ContentSection>
      </Carousel>
    );
  }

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

  const emptyCart = layout === 'emptyCart';
  return (
    <CarouselSection
      title={title}
      titleVariant="h4"
      mobileTitleVariant="h8"
      platform={platform}
      itemCount={items.length}
      desktopCenteredItemCount={5}
      desktopItemGutter={8}
      mobileItemGutter={5}
      slideClassName={emptyCart ? emptyCartSlide : cartSlide}
      className={emptyCart ? emptyCartSection : cartSection}
      spacing="tight"
    >
      {cards}
    </CarouselSection>
  );
}
