export type FeaturedProductGender = 'men' | 'women';

export type FeaturedProductListing = 'best' | 'new';

export function isFeaturedProductGender(value: unknown): value is FeaturedProductGender {
  return value === 'men' || value === 'women';
}

export function isFeaturedProductListing(value: unknown): value is FeaturedProductListing {
  return value === 'best' || value === 'new';
}

export function featuredProductHref(
  gender: FeaturedProductGender,
  listing: FeaturedProductListing,
) {
  return `/products/featured/${gender}/${listing}`;
}

export function getLegacyFeaturedProductHref(gender: unknown, sort: unknown) {
  if (!isFeaturedProductGender(gender)) return undefined;
  if (sort === 'popular') return featuredProductHref(gender, 'best');
  if (sort === 'new') return featuredProductHref(gender, 'new');
  return undefined;
}
