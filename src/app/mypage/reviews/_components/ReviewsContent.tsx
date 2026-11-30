'use client';

import { useState } from 'react';
import { usePlatform } from '@/context/platform';

import { css } from 'styled-system/css';
import { Box, Flex, Grid, HStack, Stack, VStack } from 'styled-system/jsx';

import { Button } from '@/components/common/atoms/Button';
import { dataListBoundaryRecipe, dataListRecipe } from '@/components/common/atoms/DataList.recipe';
import { Dropdown } from '@/components/common/atoms/Dropdown';
import { EmptyState } from '@/components/common/atoms/EmptyState';
import { FormField } from '@/components/common/atoms/FormField';
import { RatingStars } from '@/components/common/atoms/RatingStars';
import { SegmentedControl } from '@/components/common/atoms/SegmentedControl';
import { Typography } from '@/components/common/atoms/Typography';
import { Wishlist } from '@/components/common/atoms/Wishlist';

import { TextFormField } from '@/components/common/molecules/FormFields/TextFormField';
import { OrderProductSummary } from '@/components/common/molecules/OrderProductSummary';

import { ContentSection } from '@/components/common/layouts/ContentSection';
import { ModalDialog } from '@/components/common/layouts/ModalDialog';

import { MyPageFrame } from '@/app/mypage/_components/MyPageFrame';
import {
  demoWrittenReview,
  reviewListPreview,
  reviewPagePreview,
  reviewStatePreview,
} from '@/app/mypage/reviews/reviewFixtures';
import type { ReviewListEntry, ReviewTab } from '@/app/mypage/reviews/reviews.types';
import type { RatingValue } from '@/types/component-contracts/components-common-atoms-RatingStars-RatingStars';

type ReviewDialogProps = {
  open: boolean;
  productName: string;
  title: string;
  rating: RatingValue;
  body: string;
  invalid: boolean;
  onOpenChange: (open: boolean) => void;
  onRatingChange: (value: RatingValue) => void;
  onBodyChange: (value: string) => void;
};

/** 리뷰 작성 입력과 제출 상태를 표시합니다. (Displays review inputs and submission status.) */
function ReviewDialog({
  productName,
  open,
  title,
  rating,
  body,
  invalid,
  onOpenChange,
  onRatingChange,
  onBodyChange,
}: ReviewDialogProps) {
  return (
    <ModalDialog
      variant="form"
      closeLabel="리뷰 작성창 닫기"
      onOpenChange={onOpenChange}
      open={open}

      title={title}
      actions={{
        kind: 'single',
        label: '저장',
      }}
    >
      <Stack gap="20px">
        <Typography as="p" variant="b4">
          {productName}은(는) 어떠셨나요?
        </Typography>
        <FormField htmlFor="review-rating" error={invalid ? '별점을 선택해 주세요.' : undefined}>
          <RatingStars ariaLabel="상품 만족도" value={rating} onValueChange={onRatingChange} />
        </FormField>
        <TextFormField
          id="review-body"
          error={invalid ? '리뷰 내용을 입력해 주세요.' : undefined}
          inputProps={{
            'aria-label': '리뷰 내용',
            multiline: true,
            value: body,
            onChange: (event) => onBodyChange(event.target.value),
          }}
        />
        {invalid ? (
          <Typography variant="b8" tone="error">
            별점과 리뷰 내용을 입력해 주세요.
          </Typography>
        ) : null}
      </Stack>
    </ModalDialog>
  );
}

const styles = {
  action: css({ flexShrink: '0', '& > span > span': { lineHeight: '1.3' } }),
  reviewText: css({ lineClamp: 1 }),
  writtenAction: css({ '& > span > span': { lineHeight: '1.3' } }),
};

type ReviewItemProps = {
  entry: ReviewListEntry;
  onEdit?: () => void;
};

const writtenReviewColumns = 'minmax(220px, 304fr) minmax(0, 320fr) 140px 80px';

function WrittenReviewItem({ entry: { product, purchasedAt, review }, onEdit }: ReviewItemProps) {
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
  const reviewText = review?.body && (
    <Typography as="p" web="b6" mo="b8" className={styles.reviewText}>
      {review.body}
    </Typography>
  );

  return (
    <Grid
      as="li"
      gridTemplateColumns={{ base: writtenReviewColumns, _mobile: 'minmax(0, 1fr)' }}
      alignItems="center"
      gap={{ base: '0', _mobile: '12px' }}
      py={{ base: '24px', _mobile: '16px' }}
    >
      <Box pos="relative" minW="0">
        <OrderProductSummary
          variant="review"
          name={product.name}
          image={product.imageSrc}
          imageSize={{ web: 96, mobile: 96 }}
          content={
            <Stack gap="6px" minW="0" flex="1">
              {mobile && date}
              <Typography web="b4M" mo="b7M">
                {product.name}
              </Typography>
              <Typography web="b6" mo="b8" tone="subtle">
                {product.optionLabel}
              </Typography>
              {review && (
                <HStack gap="8px" pt={mobile ? '4px' : '0'}>
                  <RatingStars value={review.rating} size={16} />
                  {review.count !== undefined && (
                    <Typography variant="b8">({review.count})</Typography>
                  )}
                </HStack>
              )}
              {mobile && reviewText}
            </Stack>
          }
        />
        <Box pos="absolute" top="0" left="64px">
          <Wishlist
            active={favorite}
            ariaLabel={`${product.name} 관심상품`}
            iconSize="16px"
            size="32px"
            onActiveChange={setFavorite}
          />
        </Box>
      </Box>
      {!mobile && (
        <>
          <Box minW="0" px="16px">
            {reviewText}
          </Box>
          {date}
        </>
      )}
      <Button
        variant="secondary"
        size="short"
        fullWidth={mobile}
        className={styles.writtenAction}
        onClick={onEdit}
      >
        수정하기
      </Button>
    </Grid>
  );
}

function ReadyReviewItem({ entry: { product, purchasedAt }, onEdit }: ReviewItemProps) {
  const mobile = usePlatform() === 'mobile';
  const [favorite, setFavorite] = useState(false);
  const date = (
    <HStack
      gap="2px"
      flex={mobile ? undefined : '0 0 200px'}
      justify={mobile ? undefined : 'center'}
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
      py="16px"
      _mobile={{ flexDirection: 'column', alignItems: 'stretch', gap: '12px' }}
    >
      <Box pos="relative" flex="1" minW="0">
        <OrderProductSummary
          variant="review"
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
        <Box pos="absolute" top="0" left="64px">
          <Wishlist
            active={favorite}
            ariaLabel={`${product.name} 관심상품`}
            iconSize="16px"
            size="32px"
            onActiveChange={setFavorite}
          />
        </Box>
      </Box>
      {!mobile && date}
      <Button
        variant="primary"
        size="short"
        fullWidth={mobile}
        className={styles.action}
        onClick={onEdit}
      >
        리뷰 작성
      </Button>
    </Flex>
  );
}

/** 리뷰 목록·빈 상태와 작성·수정 오류를 고정 표시합니다. (Displays prepared review lists, empty states, and editing errors.)
 * [ 개발팀 바인딩 ] 디자인 목록·빈 결과·편집 오류 fixture이며 저장·조회·페이지 추가 요청은 실행하지 않습니다. 두 목록의 더보기는 표시용 카운터입니다. 리뷰 목록의 관심상품 토글은 화면 내 표시 상태이며 저장하지 않습니다. 목록 버튼은 고정 예시 팝업을 열며 실제 리뷰/구매 ID, 관심상품 상태와 요청·목록 갱신은 통합 소유자가 연결합니다. PC·모바일 목록과 총 건수는 시안별 fixture입니다. 이 preview의 편집은 저장 성공을 표시하거나 데이터를 갱신하지 않습니다.
 */
export function ReviewsContent({
  state,
}: {
  state: 'ready-list' | 'written-list' | 'empty' | 'written-empty' | 'new' | 'edit' | 'error';
}) {
  const platform = usePlatform();
  const list = state === 'ready-list' || state === 'written-list';
  const empty = state === 'empty' || state === 'written-empty';
  const [tab, setTab] = useState<ReviewTab>(
    state === 'written-list' || state === 'written-empty' || state === 'edit' ? 'written' : 'ready',
  );
  const written = tab === 'written';
  const Item = written ? WrittenReviewItem : ReadyReviewItem;
  const [open, setOpen] = useState(!list && !empty);
  const [sort, setSort] = useState('recent');
  const [rating, setRating] = useState<RatingValue>(
    state === 'edit' ? demoWrittenReview.rating : 0,
  );
  const [body, setBody] = useState(state === 'edit' ? demoWrittenReview.body : '');
  const display = empty
    ? reviewStatePreview.empty
    : list
      ? reviewPagePreview[platform][tab]
      : reviewStatePreview[state === 'edit' ? 'edit' : 'new'];
  const { items, totalCount, more } = display;
  return (
    <MyPageFrame
      fillAvailable={items.length === 0}
      activePath="/mypage/reviews"
      breadcrumbs={[{ label: '구매내역', href: '/mypage/orders' }, { label: '상품리뷰' }]}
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
                    <span data-list-cell>리뷰</span>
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
                    <Item
                      key={entry.id}
                      entry={entry}
                      onEdit={() => {
                        setRating(written ? demoWrittenReview.rating : 0);
                        setBody(written ? demoWrittenReview.body : '');
                        setOpen(true);
                      }}
                    />
                  ))}
                </Stack>
              </Stack>
              <VStack mt="24px">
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
      <ReviewDialog
        open={open}
        productName={items[0]?.product.name ?? reviewListPreview.ready.items[0].product.name}
        title={state === 'edit' || (list && tab === 'written') ? '상품리뷰 수정' : '상품리뷰 작성'}
        rating={rating}
        body={body}
        invalid={state === 'error'}
        onOpenChange={setOpen}
        onRatingChange={setRating}
        onBodyChange={setBody}
      />
    </MyPageFrame>
  );
}
