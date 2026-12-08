import type { ProductCardProduct } from '@/components/common/molecules/ProductCard/ProductCard';

import { products } from '@/mocks/products';

export type SpecialExhibitionCategory = {
  id: string;
  title: string;
  products: readonly (ProductCardProduct & { listingSoldOut?: boolean })[];
};

const [firstTrailProduct, ...otherTrailProducts] = products.slice(0, 8);

export const specialExhibitionCategories: readonly SpecialExhibitionCategory[] = [
  {
    id: 'trail-running-shoes',
    title: '트레일 러닝화',
    products: [{ ...firstTrailProduct, listingSoldOut: true }, ...otherTrailProducts],
  },
  { id: 'base-layer', title: '베이스 레이어', products: products.slice(8, 12) },
  { id: 'outer-layer', title: '아우터 레이어', products: products.slice(12, 14) },
  { id: 'mid-layer', title: '미드 레이어', products: products.slice(14, 18) },
  { id: 'pants', title: '팬츠', products: products.slice(18, 22) },
  { id: 'accessories', title: '용품', products: products.slice(22, 26) },
];
