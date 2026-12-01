import { type Platform } from '@/context/platform';

import { CarouselSection } from '@/components/common/molecules/CarouselSection';
import {
  ProductCard,
  type ProductCardProduct,
} from '@/components/common/molecules/ProductCard/ProductCard';

import {
  productRecommendationCarousel,
  productRecommendationSection,
  recommendationListRecipe,
} from './ProductRecommendations.recipe';

export type RecommendedProduct = ProductCardProduct & { href?: string | null };

type ProductRecommendationsProps = {
  platform: Platform;
  products: readonly RecommendedProduct[];
  title: string;
};

const styles = recommendationListRecipe();

/**
 * [ 개발팀 바인딩 ] 상품상세·러닝세션 소유자가 추천 표시 모델과 상품 ID를 전달합니다.
 * href가 없으면 상품 ID로 상세 링크를 만들며, null은 링크 없는 표시 전용 카드입니다.
 * 추천 목록 조회와 요청 중·실패·재시도·성공 후 갱신은 호출 화면이 담당합니다.
 */
/** 추천 상품을 반응형 카드 캐러셀로 표시합니다. (Displays recommended products in a responsive card carousel.) */
export function ProductRecommendations({ platform, products, title }: ProductRecommendationsProps) {
  return (
    <CarouselSection
      {...productRecommendationCarousel}
      className={productRecommendationSection}
      itemCount={products.length}
      platform={platform}
      railClassName={styles.rail}
      slideClassName={styles.slide}
      title={title}
    >
      {products.map((product) => (
        <ProductCard
          bodyPresentation="recommendation"
          key={product.id}
          href={product.href}
          product={product}
          variant="showcase"
        />
      ))}
    </CarouselSection>
  );
}
