import type { Promotion } from '@/components/common/atoms/Badge';

import type {
  ProductCardProduct,
  ProductVariantSummaryDisplay,
} from '@/components/common/molecules/ProductCard/ProductCard';

import type { FeaturedProductGender, FeaturedProductListing } from '@/lib/featuredProductRoutes';
import { products } from '@/mocks/products';

export type FeaturedProductItem = {
  key: string;
  product: ProductCardProduct;
  href?: string;
  soldOut?: boolean;
  liked?: boolean;
  variantSummaryDisplay?: ProductVariantSummaryDisplay;
};

const promotionOrder: readonly Promotion[] = ['New', 'Best', 'Exclusive', 'Goretex'];

// 한 페이지보다 긴 퍼블리싱 예시를 위해 기존 상품과 해당 상품의 색상별 카드를 함께 준비합니다.
export function getFeaturedProductFixture(
  gender: FeaturedProductGender,
  listing: FeaturedProductListing,
): FeaturedProductItem[] {
  const eligible = products.filter(({ colorThumbnails, gender: productGender }) => {
    const matchesGender =
      gender === 'men'
        ? productGender === "Men's" || productGender === 'All Gender'
        : productGender === "Women's";
    return matchesGender && Boolean(colorThumbnails?.length);
  });
  const ordered = listing === 'new' ? [...eligible].reverse() : eligible;
  const summaryExample = ordered.find(({ productKind }) => productKind === 'footwear');
  const entries = ordered.map((product): FeaturedProductItem => {
    const displayProduct = { ...product };
    const promotions = product.promotion ?? [];
    const labels = new Set(typeof promotions === 'string' ? [promotions] : promotions);
    if (listing === 'new') labels.add('New');
    displayProduct.promotion = promotionOrder.filter((label) => labels.has(label)).slice(0, 2);
    return {
      key: product.id,
      product: displayProduct,
      href: `/products/${product.id}`,
      soldOut: product.listingSoldOut,
      variantSummaryDisplay: product === summaryExample ? 'colors-widths' : undefined,
    };
  });

  return [
    ...entries,
    ...entries.flatMap((entry) =>
      (entry.product.colorThumbnails ?? []).slice(0, 2).map((color) => ({
        ...entry,
        key: `${entry.key}/${color.id}`,
        product: { ...entry.product, primaryImage: color.image },
        variantSummaryDisplay: undefined,
      })),
    ),
  ];
}
