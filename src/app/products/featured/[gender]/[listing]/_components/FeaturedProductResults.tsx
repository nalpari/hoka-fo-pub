'use client';

import { useCallback, useRef, useState } from 'react';
import { usePlatform } from '@/context/platform';
import { useListingLoadMore } from '@/lib/useListingLoadMore';

import { css } from 'styled-system/css';
import { Box, Grid, Stack } from 'styled-system/jsx';

import { Button } from '@/components/common/atoms/Button';
import { EmptyState } from '@/components/common/atoms/EmptyState';
import { Typography } from '@/components/common/atoms/Typography';

import { Breadcrumb, type BreadcrumbItem } from '@/components/common/molecules/Breadcrumb';
import { ContentHeader } from '@/components/common/molecules/ContentHeader';
import {
  listingCardOptions,
  ProductCard,
} from '@/components/common/molecules/ProductCard/ProductCard';

import type { FeaturedProductItem } from '@/app/products/featured/[gender]/[listing]/featuredProductFixture';

const styles = {
  layout: css({
    maxW: '1532px',
    w: 'calc(100% - 144px)',
    mx: 'auto',
    pb: '96px',
    _mobile: { w: '100%', px: '16px', pb: '72px' },
  }),
  title: css({ m: '0' }),
  content: css.raw({ minW: '0', pt: '32px', _mobile: { pt: '24px' } }),
  products: css.raw({
    gridTemplateColumns: 'repeat(5, minmax(0, 1fr))',
    columnGap: '16px',
    rowGap: '40px',
    _mobile: {
      gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
      columnGap: '8px',
      mx: '-16px',
    },
  }),
};

/**
 * [ 개발팀 바인딩 ] 기본 라우트는 고정 fixtureItems를 표시합니다. 통합 소유자는 경로의 성별·목록 종류에 맞는 정렬된 items,
 * totalCount, hasMore, pending, error와 추가 조회·재시도 콜백을 data에 전달합니다. 응답마다 최신 목록과 건수를 교체하고
 * 실패 시 기존 목록을 유지하며 이전 요청의 응답을 폐기합니다. 실제 상품·뱃지 판정과 관심상품 저장은 통합 소유자가 담당합니다.
 * onLikedChange 연결 시 현재 항목의 liked를 전달하고 상품 ID를 기준으로 성공 갱신과 실패 복원을 처리합니다.
 * variantSummaryDisplay는 PC 요약 모드입니다. 고정 예시는 색상 썸네일 개수를 사용하고 첫 신발 카드에 발볼도 표시합니다.
 * 모바일은 요약 문구 없이 컬러칩만 표시합니다. product.activityLabels에 빈 배열을 전달하면 추천 활동을 숨깁니다.
 */
type FeaturedResultsData = {
  items: readonly FeaturedProductItem[];
  totalCount: number;
  hasMore: boolean;
  pending: boolean;
  error?: string;
  onLoadMore: () => Promise<void>;
  onRetry: () => Promise<void>;
  onLikedChange?: (productId: string, liked: boolean) => void;
};

type FeaturedProductResultsProps = {
  breadcrumbItems: BreadcrumbItem[];
  title: string;
} & (
  | { fixtureItems: readonly FeaturedProductItem[]; data?: never }
  | { fixtureItems?: never; data: FeaturedResultsData }
);

/** Featured 목록의 상품과 추가 표시 상태를 구성합니다. (Renders Featured products and incremental loading states.) */
export function FeaturedProductResults({
  breadcrumbItems,
  title,
  fixtureItems,
  data,
}: FeaturedProductResultsProps) {
  const platform = usePlatform();
  const batchSize = platform === 'mobile' ? 12 : 20;
  const [batches, setBatches] = useState(1);
  const [requesting, setRequesting] = useState(false);
  const [requestError, setRequestError] = useState(false);
  const inFlight = useRef(false);
  const items = data ? data.items : fixtureItems.slice(0, batches * batchSize);
  const totalCount = data ? data.totalCount : fixtureItems.length;
  const hasMore = data ? data.hasMore : items.length < fixtureItems.length;
  const pending = requesting || data?.pending;
  const error = data?.error || (requestError ? '상품을 불러오지 못했습니다.' : undefined);
  const loadNext = data?.onLoadMore;
  const request = useCallback(async (action: () => Promise<void>) => {
    if (inFlight.current) return;
    inFlight.current = true;
    setRequesting(true);
    setRequestError(false);
    try {
      await action();
    } catch {
      setRequestError(true);
    } finally {
      inFlight.current = false;
      setRequesting(false);
    }
  }, []);
  const loadMore = useCallback(() => {
    if (loadNext) {
      void request(loadNext);
    } else {
      setBatches((count) => (count === batches ? count + 1 : count));
    }
  }, [batches, loadNext, request]);
  const loadMoreRef = useListingLoadMore(hasMore && !pending && !error, loadMore);
  const thumbnailSizes =
    platform === 'mobile'
      ? '(max-width: 1024px) calc((100vw - 8px) / 2), 50vw'
      : '(max-width: 1200px) 200px, (max-width: 1676px) calc((100vw - 208px) / 5), 294px';

  return (
    <Stack as="main" className={styles.layout} gap="0">
      <Stack as="header" gap={{ base: '24px', _mobile: '10px' }}>
        <Breadcrumb items={breadcrumbItems} variant="featured" />
        <ContentHeader
          alignItems="end"
          gap={{ base: '8px', _mobile: '10px' }}
          orientation="horizontal"
          title={title}
          titleAs="h1"
          titleProps={{
            className: styles.title,
            language: platform === 'mobile' ? 'en' : 'ko',
            web: 'h6',
            mo: 'h7',
          }}
        />
      </Stack>
      <Stack css={styles.content} gap="24px">
        {items.length > 0 && (
          <Grid as="section" css={styles.products} aria-label={`${title}, ${totalCount}개 상품`}>
            {items.map(({ key, product, href, soldOut, liked, variantSummaryDisplay }) => (
              <ProductCard
                key={key}
                href={href}
                liked={liked}
                onLikedChange={
                  data?.onLikedChange
                    ? (active) => data.onLikedChange?.(product.id, active)
                    : undefined
                }
                activityLabels={product.activityLabels}
                colorCount={data ? undefined : product.colorThumbnails?.length}
                options={listingCardOptions}
                product={product}
                soldOut={soldOut}
                thumbnailSizes={thumbnailSizes}
                variant="listing"
                variantSummaryDisplay={variantSummaryDisplay ?? 'colors'}
              />
            ))}
          </Grid>
        )}
        {pending && <Typography role="status">상품을 불러오는 중입니다.</Typography>}
        {error && !pending && (
          <Stack alignItems="center" gap="12px">
            <Typography role="alert">{error}</Typography>
            {data && <Button onClick={() => void request(data.onRetry)}>다시 시도</Button>}
          </Stack>
        )}
        {items.length === 0 && !pending && !error && (
          <EmptyState layout="catalog" title="표시할 상품이 없습니다." variant="page" />
        )}
        {hasMore && <Box aria-hidden="true" h="1px" ref={loadMoreRef} />}
      </Stack>
    </Stack>
  );
}
