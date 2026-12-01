'use client';

import Image from 'next/image';

import { useState } from 'react';
import { usePlatform } from '@/context/platform';

import { css } from 'styled-system/css';
import { Box, Flex, Grid, HStack, Stack, VStack } from 'styled-system/jsx';

import { Button } from '@/components/common/atoms/Button';
import { dataListBoundaryRecipe, dataListRecipe } from '@/components/common/atoms/DataList.recipe';
import { Dropdown } from '@/components/common/atoms/Dropdown';
import { EmptyState } from '@/components/common/atoms/EmptyState';
import { RatingStars } from '@/components/common/atoms/RatingStars';
import { SegmentedControl } from '@/components/common/atoms/SegmentedControl';
import { Typography } from '@/components/common/atoms/Typography';

import { OrderProductSummary } from '@/components/common/molecules/OrderProductSummary';

import { ContentSection } from '@/components/common/layouts/ContentSection';

import { MyPageFrame } from '@/app/mypage/_components/MyPageFrame';
import { emptyReviewListPreview, reviewPagePreview } from '@/app/mypage/reviews/reviewFixtures';
import type { ReviewListEntry, ReviewTab } from '@/app/mypage/reviews/reviews.types';

const styles = {
  reviewText: css({ lineClamp: 1 }),
};

type ReviewItemProps = {
  entry: ReviewListEntry;
};

const writtenReviewColumns = 'minmax(0, 1fr) 200px 80px';

function WrittenReviewItem({ entry: { product, purchasedAt, review } }: ReviewItemProps) {
  const mobile = usePlatform() === 'mobile';
  const [favorite, setFavorite] = useState(false);
  const date = (
    <HStack gap="2px" justifyContent={mobile ? 'flex-start' : 'center'}>
      <Typography web="b6M" mo="b7M" language="en">
        {purchasedAt}
      </Typography>
      <Typography web="b6M" mo="b7M">
        구매
      </Typography>
    </HStack>
  );
  const attachments = review?.attachments?.slice(0, 4);
  const editButton = (
    <Button variant="secondary" size="short" fullWidth={mobile} type="button">
      수정하기
    </Button>
  );

  return (
    <Stack as="li" gap={{ base: '32px', _mobile: '16px' }} py={{ base: '24px', _mobile: '16px' }}>
      <Grid
        gridTemplateColumns={{ base: writtenReviewColumns, _mobile: 'minmax(0, 1fr)' }}
        alignItems="center"
        gap="0"
      >
        <OrderProductSummary
          variant="review"
          wishlist={{ active: favorite, onActiveChange: setFavorite }}
          name={product.name}
          image={product.imageSrc}
          content={
            <Stack gap={{ base: '18px', _mobile: '14px' }} minW="0" flex="1">
              <Stack gap="6px">
                {mobile && date}
                <Stack gap="4px">
                  <Typography web="b4M" mo="b7M">
                    {product.name}
                  </Typography>
                  <Typography web="b4" mo="b8" tone="subtle">
                    {product.optionLabel}
                  </Typography>
                </Stack>
              </Stack>
              {review && (
                <HStack gap="8px" alignItems="flex-start">
                  <RatingStars value={review.rating} size={16} />
                  {review.count !== undefined && (
                    <Typography variant="b8">({review.count})</Typography>
                  )}
                </HStack>
              )}
            </Stack>
          }
        />
        {!mobile && date}
        {!mobile && editButton}
      </Grid>
      {(review?.body || !!attachments?.length) && (
        <Stack gap={{ base: '20px', _mobile: '8px' }}>
          {review?.body && (
            <Typography as="p" web="b4" mo="b6" className={styles.reviewText}>
              {review.body}
            </Typography>
          )}
          {!!attachments?.length && (
            <Grid
              gridTemplateColumns={{
                base: 'repeat(4, minmax(0, 180px))',
                _mobile: 'repeat(4, minmax(0, 72px))',
              }}
              gap="6px"
            >
              {attachments.map(({ id, src, alt }) => (
                <Box key={id} position="relative" aspectRatio="1" width="100%">
                  <Image
                    fill
                    src={src}
                    alt={alt}
                    sizes="(max-width: 1024px) 72px, 180px"
                    className={css({ objectFit: 'cover' })}
                  />
                </Box>
              ))}
            </Grid>
          )}
        </Stack>
      )}
      {mobile && editButton}
    </Stack>
  );
}

function ReadyReviewItem({ entry: { product, purchasedAt } }: ReviewItemProps) {
  const mobile = usePlatform() === 'mobile';
  const [favorite, setFavorite] = useState(false);
  const date = (
    <HStack
      gap="2px"
      w={{ base: '200px', _mobile: 'auto' }}
      flexShrink="0"
      justifyContent={{ base: 'center', _mobile: 'flex-start' }}
    >
      <Typography web="b6M" mo="b7M" language="en">
        {purchasedAt}
      </Typography>
      <Typography web="b6M" mo="b7M">
        구매
      </Typography>
    </HStack>
  );

  return (
    <Flex
      as="li"
      alignItems="center"
      py={{ base: '24px', _mobile: '16px' }}
      _mobile={{ flexDirection: 'column', alignItems: 'stretch', gap: '12px' }}
    >
      <Box flex="1" minW="0">
        <OrderProductSummary
          variant="review"
          wishlist={{ active: favorite, onActiveChange: setFavorite }}
          name={product.name}
          image={product.imageSrc}
          content={
            <Stack flex="1" minW="0" gap="6px">
              {mobile && date}
              <Stack gap="4px">
                <Typography web="b4M" mo="b7M">
                  {product.name}
                </Typography>
                <Typography web="b4" mo="b8" tone="subtle">
                  {product.optionLabel}
                </Typography>
              </Stack>
            </Stack>
          }
        />
      </Box>
      {!mobile && date}
      <Button variant="primary" size="short" fullWidth={mobile} type="button">
        리뷰 작성
      </Button>
    </Flex>
  );
}

/**
 * 리뷰 목록과 빈 상태를 표시합니다. (Displays review lists and empty states.)
 * [ 개발팀 바인딩 ] PC·모바일의 목록·건수·더보기는 고정 표시 데이터입니다. 작성·수정 버튼의 연결은 리뷰 통합 소유자가 실제 구매·리뷰 ID로 구성합니다.
 * 정렬·조회·저장과 최신 목록 갱신은 통합 소유자가 담당하며 관심상품 토글은 화면 내 표시 상태입니다.
 */
export function ReviewsContent({
  state,
}: {
  state: 'ready-list' | 'written-list' | 'empty' | 'written-empty';
}) {
  const platform = usePlatform();
  const empty = state === 'empty' || state === 'written-empty';
  const [tab, setTab] = useState<ReviewTab>(
    state === 'written-list' || state === 'written-empty' ? 'written' : 'ready',
  );
  const written = tab === 'written';
  const Item = written ? WrittenReviewItem : ReadyReviewItem;
  const [sort, setSort] = useState('recent');
  const display = empty ? emptyReviewListPreview : reviewPagePreview[platform][tab];
  const { items, totalCount, more } = display;
  return (
    <MyPageFrame
      fillAvailable={items.length === 0}
      activePath="/mypage/reviews"
      breadcrumbs={[{ label: '상품리뷰' }]}
    >
      <ContentSection
        flex={items.length === 0 ? '1' : undefined}
        title="상품리뷰"
        headerProps={{
          titleAs: 'h1',
          titleProps: { web: 'h6', mo: 'h7', className: css({ color: 'black.100' }) },
        }}
        gap="40px"
        _mobile={{ gap: '24px', pt: '24px' }}
        css={{ '--line-heights-body': '1.5' }}
      >
        <Box
          display={items.length === 0 ? 'flex' : undefined}
          flexDirection="column"
          flex={items.length === 0 ? '1' : undefined}
        >
          {/* [ 개발팀 바인딩 ] 정렬 선택은 현재 화면의 로컬 상태이며 서버 조회와 목록 갱신은 연동 소유자가 담당합니다. */}
          <SegmentedControl
            ariaLabel="상품리뷰 구분"
            variant="underlineList"
            value={tab}
            onValueChange={setTab}
            options={[
              { value: 'ready', label: '작성 가능한 리뷰' },
              { value: 'written', label: '내가 작성한 리뷰' },
            ]}
          />
          {items.length > 0 ? (
            <>
              <HStack justifyContent="space-between" pt="40px" pb="16px" _mobile={{ pt: '32px' }}>
                <Dropdown
                  ariaLabel="리뷰 정렬"
                  variant="sort"
                  popupAlign="start"
                  value={sort}
                  onValueChange={setSort}
                  options={[
                    { value: 'recent', label: '최근 구매순' },
                    { value: 'oldest', label: '오래된 구매순' },
                  ]}
                />
                <HStack gap="2px">
                  <Typography variant="b6">총</Typography>
                  <HStack gap="0">
                    <Typography variant="b6M" language="en">
                      {totalCount}
                    </Typography>
                    <Typography variant="b6">
                      {platform === 'mobile' && !written ? '개' : '건'}
                    </Typography>
                  </HStack>
                </HStack>
              </HStack>
              <Stack
                gap="0"
                className={
                  written
                    ? dataListRecipe({ top: 'thinSubtle', headerTypography: 'heading' }).root
                    : undefined
                }
              >
                {written && (
                  <Grid
                    display={{ base: 'grid', _mobile: 'none' }}
                    gridTemplateColumns={writtenReviewColumns}
                    gap="0"
                    textAlign="center"
                    data-list-header
                    className={css(
                      dataListRecipe.raw().header,
                      dataListBoundaryRecipe.raw({ top: 'strong' }),
                    )}
                  >
                    <span data-list-cell>상품정보</span>
                    <span data-list-cell>구매일</span>
                  </Grid>
                )}
                <Stack
                  as="ul"
                  gap="0"
                  aria-label={!written ? '작성 가능한 리뷰 목록' : '내가 작성한 리뷰'}
                  className={dataListRecipe({ top: !written ? 'thinSubtle' : 'unchanged' }).root}
                >
                  {items.map((entry) => (
                    <Item key={entry.id} entry={entry} />
                  ))}
                </Stack>
              </Stack>
              <VStack className={dataListRecipe().loadMore}>
                <Button
                  variant="plain"
                  size="lg"
                  onClick={more.onLoadMore}
                  loadMore={{ counter: more.counter }}
                />
              </VStack>
            </>
          ) : (
            <EmptyState
              layout="reviews"
              variant="page"
              as="section"
              title={tab === 'ready' ? '작성 가능한 상품이 없습니다.' : '작성한 리뷰가 없습니다.'}
            />
          )}
        </Box>
      </ContentSection>
    </MyPageFrame>
  );
}
