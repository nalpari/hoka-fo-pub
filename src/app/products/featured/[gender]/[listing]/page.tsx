import { notFound } from 'next/navigation';

import { getBreadcrumbItems } from '@/components/catalog/product-listing/productListingMetadata';
import { isFeaturedProductGender, isFeaturedProductListing } from '@/lib/featuredProductRoutes';

import { FeaturedProductResults } from './_components/FeaturedProductResults';
import { getFeaturedProductFixture } from './featuredProductFixture';

export const dynamicParams = false;

export function generateStaticParams() {
  return [
    { gender: 'men', listing: 'best' },
    { gender: 'men', listing: 'new' },
    { gender: 'women', listing: 'best' },
    { gender: 'women', listing: 'new' },
  ];
}

/** 성별과 목록 종류에 해당하는 Featured 상품을 표시합니다. (Displays the Featured products for the selected gender and listing.) */
export default async function Page({ params }: PageProps<'/products/featured/[gender]/[listing]'>) {
  const { gender, listing } = await params;
  if (!isFeaturedProductGender(gender) || !isFeaturedProductListing(listing)) notFound();

  const metadata = {
    gender,
    sort: listing === 'best' ? 'popular' : 'new',
    category: '',
    activity: '',
  };
  const breadcrumbItems = getBreadcrumbItems(metadata).map(({ label }) => ({ label }));
  const title = breadcrumbItems[breadcrumbItems.length - 1].label;

  return (
    <FeaturedProductResults
      key={`${gender}/${listing}`}
      breadcrumbItems={breadcrumbItems}
      fixtureItems={getFeaturedProductFixture(gender, listing)}
      title={title}
    />
  );
}
