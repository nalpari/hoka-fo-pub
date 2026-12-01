import { type NextRequest, NextResponse } from 'next/server';

import { getLegacyFeaturedProductHref } from '@/lib/featuredProductRoutes';

export function proxy(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const genders = searchParams.getAll('gender');
  const sorts = searchParams.getAll('sort');
  if (genders.length !== 1 || sorts.length !== 1) return NextResponse.next();

  const href = getLegacyFeaturedProductHref(genders[0], sorts[0]);
  return href ? NextResponse.redirect(new URL(href, request.url)) : NextResponse.next();
}

export const config = {
  matcher: '/products',
};
