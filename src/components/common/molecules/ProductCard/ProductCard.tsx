'use client';
/** [ 개발팀 바인딩 ] 현재는 준비된 표시 데이터와 고정 상태의 마크업입니다. 입력·선택·열람·열기/닫기만 로컬로 처리하며 인증·조회·저장·삭제·결제·완료 전환은 실행하지 않습니다. 실제 상품 연결 소유자가 표시 모델과 식별자·입력/선택 payload, 요청 중/실패/성공/재시도 및 응답 갱신을 별도로 구현해야 합니다. */
import Link from 'next/link';

import { type PointerEventHandler, type ReactNode, useState } from 'react';
import { type Platform, usePlatform } from '@/context/platform';

import { cx } from 'styled-system/css';
import { Box, Grid, HStack, VStack } from 'styled-system/jsx';
import { token } from 'styled-system/tokens';

import { Badge, type Promotions } from '@/components/common/atoms/Badge';
import { Button } from '@/components/common/atoms/Button';
import { Card } from '@/components/common/atoms/Card';
import { Divider } from '@/components/common/atoms/Divider';
import { Typography, type TypographyProps } from '@/components/common/atoms/Typography';
import { Wishlist } from '@/components/common/atoms/Wishlist';

import { ContentHeader } from '@/components/common/molecules/ContentHeader';
import { type ProductCardVariant } from '@/components/common/molecules/ProductCard/productCardTypography';
import {
  ProductOptionList,
  type ProductOptionThumbnail,
} from '@/components/common/molecules/ProductOptionList';
import {
  ProductThumbnail,
  type ProductThumbnailVariant,
} from '@/components/common/molecules/ProductThumbnail';

import { type Product } from '@/mocks/products';

import {
  orderProductTypographyRecipe,
  productBodyStyles,
  productCardActionRecipe,
  productCardBodyRecipe,
  productCardContentRecipe,
  productCardGenderRecipe,
  productCardRecipe,
  productCardStyles,
  productDetailIdentityStyles,
} from './ProductCard.recipe';

type ProductGenderOption = string;

export type ProductCardProduct = Pick<Product, 'id' | 'name' | 'price' | 'primaryImage'> &
  Partial<
    Pick<
      Product,
      | 'hoverImage'
      | 'originalPrice'
      | 'discountLabel'
      | 'colors'
      | 'colorOptions'
      | 'colorThumbnails'
      | 'promotion'
      | 'use'
      | 'width'
      | 'cushioning'
      | 'stability'
    >
  > & { gender?: string };

type ProductGenderProps = {
  gender: ProductGenderOption;
  variant?: ProductCardVariant;
};
/** 상품 성별 정보를 표시합니다. (Displays a product's gender label.) */
function ProductGender({ gender, variant = 'listing' }: ProductGenderProps) {
  return (
    <Typography
      data-product-gender
      className={productCardGenderRecipe({ variant })}
      variant={variant === 'history' ? 'b4M' : 'b4'}
      mo={variant === 'history' ? 'b7M' : undefined}
    >
      {gender}
    </Typography>
  );
}

type ProductNameProps = {
  name: string;
  href?: string;
  variant?: ProductCardVariant;
};
/** Product name styled for its card presentation context. */
function ProductName({ name, href, variant = 'listing' }: ProductNameProps) {
  const nameContent = name.split(/([가-힣ㄱ-ㅎㅏ-ㅣ]+)/g).map((part, index) =>
    /[가-힣ㄱ-ㅎㅏ-ㅣ]/.test(part) ? (
      <span className={productCardStyles.koreanName} key={index}>
        {part}
      </span>
    ) : (
      part
    ),
  );
  return (
    <Typography
      as="p"
      className={productCardStyles.name}
      data-product-card-variant={variant}
      data-product-name
      variant={variant === 'history' ? 'b4M' : 'b4'}
      mo={variant === 'history' ? 'b7M' : 'b6'}
    >
      {href ? <Link href={href}>{nameContent}</Link> : nameContent}
    </Typography>
  );
}

const won = (value: number) => value.toLocaleString('ko-KR');

type ProductPriceProps = {
  /** Optional desktop typography override for the price block. */
  web?: TypographyProps['web'];
  /** Alignment within the price block. Defaults to start. */
  align?: 'start' | 'end';
  /** Prepared display label; preview fixtures can preserve an approved design value. */
  discountLabel?: string;
  /** Current selling price, including any discount. */
  price: number;
  /** Original price; discount details appear only when this exceeds price. */
  originalPrice?: number;
  /** 생략·undefined는 listing입니다. cart와 checkout은 주문 상품 목록용 가격입니다. */
  variant?: ProductCardVariant | 'detail' | 'cart' | 'checkout';
};
/** 판매가와 선택적 정상가·할인율을 표시합니다. (Displays the selling price with an optional original price and discount rate.) */
function ProductPrice({
  align = 'start',
  price,
  originalPrice,
  discountLabel,
  variant = 'listing',
  web,
}: ProductPriceProps) {
  const hasDiscount = originalPrice !== undefined && Boolean(discountLabel);
  const historyPrice = variant === 'history';
  const checkoutPrice = variant === 'checkout';
  const detailPrice = variant === 'detail';
  const detailPriceText = detailPrice ? productDetailIdentityStyles.discount : undefined;
  const orderTypography =
    variant === 'cart' || checkoutPrice ? orderProductTypographyRecipe({ variant }) : undefined;

  return (
    <VStack
      data-product-price
      data-product-card-variant={variant}
      gap={detailPrice ? '14px' : 'var(--product-card-price-row-gap, var(--spacing-1))'}
      alignItems={align === 'end' ? 'flex-end' : 'flex-start'}
    >
      {(checkoutPrice ? Boolean(originalPrice) : hasDiscount) ? (
        <Typography
          as="del"
          variant="b4"
          web={web}
          mo={historyPrice ? 'b7' : 'b6'}
          tone="tertiary"
          language="en"
          aria-label={`정상가 ${won(originalPrice ?? 0)}원`}
          className={cx(
            productCardStyles.originalPrice,
            detailPriceText,
            orderTypography?.originalPrice,
          )}
        >
          {won(originalPrice ?? 0)}
          <Typography
            variant="b4"
            web={web}
            mo={historyPrice ? 'b7' : 'b6'}
            className={orderTypography?.originalPrice}
          >
            원
          </Typography>
        </Typography>
      ) : null}
      <HStack gap="var(--product-card-discount-column-gap, var(--spacing-2))" alignItems="baseline">
        {(checkoutPrice ? Boolean(discountLabel) : hasDiscount) ? (
          <Typography
            data-product-discount
            variant={historyPrice ? 'b4M' : 'b4'}
            web={web}
            mo={historyPrice ? 'b7M' : 'b6'}
            className={cx(detailPriceText, orderTypography?.sellingPrice)}
            tone="accent"
            aria-label={`${discountLabel} 할인`}
          >
            {discountLabel}
          </Typography>
        ) : null}
        <Typography
          data-product-selling-price
          language="en"
          variant={detailPrice ? 'b3M' : historyPrice ? 'b4M' : 'b4'}
          web={web}
          mo={detailPrice ? 'b4M' : historyPrice ? 'b7M' : 'b6'}
          className={
            detailPrice ? productDetailIdentityStyles.price : orderTypography?.sellingPrice
          }
        >
          {won(price)}
          <Typography
            data-product-price-unit
            language="ko"
            variant={detailPrice ? 'b3B' : 'b4B'}
            web={web}
            weight={web ? 'bold' : undefined}
            mo={detailPrice ? 'b4B' : historyPrice ? 'b7B' : undefined}
            className={detailPrice ? productDetailIdentityStyles.unit : orderTypography?.unit}
          >
            원
          </Typography>
        </Typography>
      </HStack>
    </VStack>
  );
}

export type ProductIdentityProps = Omit<
  Pick<
    ProductDetailsProps,
    'promotion' | 'gender' | 'name' | 'price' | 'originalPrice' | 'discountLabel' | 'variant'
  >,
  'variant'
> & {
  variant: ProductCardVariant | 'detail';
  activities?: readonly string[];
  nameHref?: string;
  orderDate?: string;
  optionText?: string;
  applicationDate?: string;
};

/** 상품 타일과 상세 화면의 배지·식별 정보·가격을 표시합니다. (Displays shared identity and price information for product tiles and detail pages.) */
export function ProductIdentity({
  promotion,
  gender,
  name,
  price,
  originalPrice,
  discountLabel,
  variant,
  activities,
  nameHref,
  orderDate,
  optionText,
  applicationDate,
}: ProductIdentityProps) {
  if (variant === 'detail') {
    return (
      <VStack alignItems="start" gap="4" minW="0" w="full" _mobile={{ gap: '2' }}>
        {promotion || gender || activities?.length ? (
          <VStack alignItems="start" gap="2">
            {promotion && (
              <Badge
                variant="plain"
                weight="medium"
                web="b4"
                mo="b8"
                tone="accent"
                className={productDetailIdentityStyles.badges}
              >
                {promotion}
              </Badge>
            )}
            {gender || activities?.length ? (
              <HStack gap="2" color="black.60" flexWrap="wrap">
                {gender && (
                  <Typography variant="b6" tone="inherit">
                    {gender}
                  </Typography>
                )}
                {activities?.length ? (
                  <>
                    {gender && (
                      <Divider
                        orientation="vertical"
                        length="3"
                        className={productCardStyles.detailDivider}
                      />
                    )}
                    <Typography variant="b6" tone="inherit">
                      {activities.join(', ')}
                    </Typography>
                  </>
                ) : null}
              </HStack>
            ) : null}
          </VStack>
        ) : null}
        <VStack alignItems="start" gap="4" minW="0" w="full" _mobile={{ gap: '3' }}>
          <ContentHeader
            alignItems="start"
            titleAs="h1"
            title={name
              .split(/(\p{Script=Hangul}+(?:\s+\p{Script=Hangul}+)*)/u)
              .map((part, index) =>
                index % 2 ? (
                  <Typography
                    key={index}
                    web="h6B"
                    mo="h5B"
                    className={productDetailIdentityStyles.koreanTitle}
                  >
                    {part}
                  </Typography>
                ) : (
                  part
                ),
              )}
            titleProps={{
              className: productDetailIdentityStyles.title,
              web: 'h6B',
              mo: 'h5B',
              language: 'en',
            }}
          />
          <ProductPrice
            variant="detail"
            price={price}
            originalPrice={originalPrice}
            discountLabel={discountLabel}
          />
        </VStack>
      </VStack>
    );
  }
  const styles = productCardBodyRecipe.raw({ variant });
  const identity = (
    <>
      {gender && <ProductGender gender={gender} variant={variant} />}
      <ProductName name={name} href={nameHref} variant={variant} />
    </>
  );
  const priceContent = (
    <ProductPrice
      price={price}
      originalPrice={originalPrice}
      discountLabel={discountLabel}
      variant={variant}
    />
  );
  return (
    <VStack css={styles.identity} data-product-identity>
      {promotion && (
        <Badge
          variant="plain"
          data-product-promotion
          weight="medium"
          tone="accent"
          web={variant === 'history' ? 'b6M' : undefined}
          mo={variant === 'history' ? 'b7M' : undefined}
        >
          {promotion}
        </Badge>
      )}
      {orderDate && (
        <HStack gap="0.5">
          <Typography variant="b6" language="en">
            {orderDate}
          </Typography>
          <Typography variant="b6">구매</Typography>
        </HStack>
      )}
      <VStack css={styles.identityDetails} data-product-identity-details>
        <VStack css={styles.identityLabels} data-product-identity-labels>
          {identity}
        </VStack>
        {optionText && (
          <Typography variant="b6" tone="subtle">
            {optionText}
          </Typography>
        )}
        {priceContent}
        {applicationDate && (
          <HStack gap="1" color="black.50">
            <Typography variant="b6" tone="inherit">
              신청일 :
            </Typography>
            <Typography variant="b6" language="en" tone="inherit">
              {applicationDate}
            </Typography>
          </HStack>
        )}
      </VStack>
    </VStack>
  );
}

type ProductActivityProps = {
  activities: readonly string[];
  variant: ProductCardVariant;
};
/** 상품의 활동 목적을 쉼표로 구분해 표시합니다. (Displays a product's activity labels as a comma-separated list.) */
function ProductActivity({ activities, variant }: ProductActivityProps) {
  return (
    <Typography
      data-product-activity
      variant={variant === 'showcase' ? 'b8' : 'b6'}
      mo="b8"
      className={productCardBodyRecipe({ variant }).activity}
    >
      {activities.join(', ')}
    </Typography>
  );
}

export type ProductVariantSummaryDisplay = 'colors' | 'widths' | 'colors-widths';

type ProductVariantSummaryProps = {
  colorSelection?: Pick<
    NonNullable<ProductDetailsProps['colorPreview']>,
    'selectedId' | 'onSelect'
  >;
  colorCount: number;
  display?: ProductVariantSummaryDisplay;
  options: readonly ProductOptionThumbnail[];
  platform: Platform;
  history?: boolean;
  widthCount: number;
};
/** Product color and width option summary: text on web, swatches on mobile. */
function ProductVariantSummary({
  colorCount,
  colorSelection,
  display,
  history = false,
  options,
  platform,
  widthCount,
}: ProductVariantSummaryProps) {
  const countLabel = (count: number, word: string) => `${count} ${word}${count === 1 ? '' : 's'}`;

  const colorsLabel = countLabel(colorCount, 'Color');
  const widthsLabel = countLabel(widthCount, 'Width');
  const summaryText = {
    colors: colorsLabel,
    widths: widthsLabel,
    'colors-widths': `${colorsLabel}, ${widthsLabel}`,
  }[display ?? 'colors-widths'];
  const summary = (
    <Typography
      variant="b6"
      tone="subtle"
      data-product-color-count={display === 'colors' || undefined}
      data-product-variant-summary
    >
      {summaryText}
    </Typography>
  );
  if (
    display === 'widths' ||
    (history && display === 'colors-widths') ||
    (display === 'colors' && !colorSelection) ||
    (platform === 'web' && !history)
  ) {
    return summary;
  }
  return (
    <>
      {display === 'colors-widths' && summary}
      <ProductOptionList
        layout={history && platform === 'web' ? 'preview' : 'scroll'}
        options={options}
        selectedId={colorSelection?.selectedId}
        onSelect={colorSelection?.onSelect}
      />
    </>
  );
}

type ProductDetailsOptionsProps = Pick<
  ProductDetailsProps,
  | 'activities'
  | 'colorCount'
  | 'optionThumbnails'
  | 'platform'
  | 'widthCount'
  | 'variant'
  | 'colorPreview'
  | 'variantSummaryDisplay'
>;

function ProductDetailsOptions({
  activities,
  colorCount,
  optionThumbnails,
  platform,
  widthCount,
  variant,
  colorPreview,
  variantSummaryDisplay,
}: ProductDetailsOptionsProps) {
  const activity = activities?.length ? (
    <ProductActivity activities={activities} variant={variant} />
  ) : null;
  const colorSummary = (
    <ProductVariantSummary
      colorCount={colorCount}
      colorSelection={platform === 'mobile' ? colorPreview : undefined}
      display={variantSummaryDisplay}
      history={variant === 'history'}
      options={optionThumbnails}
      platform={platform}
      widthCount={widthCount}
    />
  );

  if (platform === 'web' && colorPreview) {
    // 숨긴 캐러셀도 높이 계산에 참여해 OS별 스크롤바 높이가 호버 레이아웃을 바꾸지 않게 합니다.
    const { keepActivity } = colorPreview;
    const preview = (
      <Grid
        data-product-preview
        gap="0"
        gridTemplateColumns="minmax(0, 1fr)"
        alignItems="start"
        minW="0"
        w="full"
      >
        <VStack
          data-product-options
          gridArea="1 / 1"
          gap="1.5"
          alignItems="flex-start"
          visibility={colorPreview.open ? 'hidden' : 'visible'}
          aria-hidden={colorPreview.open}
        >
          {!keepActivity && activity}
          {colorSummary}
        </VStack>
        <Box
          gridArea="1 / 1"
          minW="0"
          visibility={colorPreview.open ? 'visible' : 'hidden'}
          aria-hidden={!colorPreview.open}
          inert={!colorPreview.open}
        >
          <ProductOptionList
            ariaLabel="상품 색상 옵션"
            layout="preview"
            options={optionThumbnails}
            selectedId={colorPreview.selectedId}
            onSelect={colorPreview.onSelect}
          />
        </Box>
      </Grid>
    );
    return keepActivity && activity ? (
      <VStack data-product-options gap="3" alignItems="flex-start" minW="0" w="full">
        {activity}
        {preview}
      </VStack>
    ) : (
      preview
    );
  }

  return (
    <VStack css={productCardBodyRecipe.raw({ variant }).options} data-product-options>
      {activity}
      {colorSummary}
    </VStack>
  );
}

// 요약과 컬러칩의 실제 높이 차이만큼 여백을 리뷰 아래로 옮겨 호버 전후 카드 높이를 유지합니다.
function observeReviewSpacing(details: HTMLDivElement | null) {
  const preview = details?.querySelector<HTMLElement>('[data-product-preview]');
  const summary = preview?.querySelector<HTMLElement>('[data-product-options]');
  if (!details || !preview || !summary) return;

  let previewHeight = 0;
  let summaryHeight = 0;
  const observer = new ResizeObserver((entries) => {
    for (const { target, contentRect } of entries) {
      if (target === preview) previewHeight = contentRect.height;
      if (target === summary) summaryHeight = contentRect.height;
    }
    const extra = Math.max(0, previewHeight - summaryHeight);
    details.style.setProperty('--product-preview-space', `${extra}px`);
  });
  observer.observe(preview);
  observer.observe(summary);
  return () => {
    observer.disconnect();
    details.style.removeProperty('--product-preview-space');
  };
}

type ProductDetailsProps = {
  colorPreview?: {
    open: boolean;
    keepActivity: boolean;
    selectedId?: string;
    onSelect: (id: string) => void;
  };
  discountLabel?: string;
  activities?: readonly string[];
  colorCount: number;
  gender?: ProductGenderOption;
  name: string;
  nameHref?: string;
  optionThumbnails: readonly ProductOptionThumbnail[];
  platform: Platform;
  price: number;
  originalPrice?: number;
  promotion?: Promotions;
  review?: ReactNode;
  showVariantSummary?: boolean;
  variantSummaryDisplay?: ProductVariantSummaryDisplay;
  variant: ProductCardVariant;
  widthCount: number;
};
/** 상품 카드의 이름·성별·가격 요약을 구성합니다. (Composes product name, gender, and price details for a product card.) */
function ProductDetails({
  colorPreview,
  discountLabel,
  activities,
  colorCount,
  gender,
  name,
  nameHref,
  optionThumbnails,
  platform,
  price,
  originalPrice,
  promotion,
  review,
  showVariantSummary = false,
  variantSummaryDisplay,
  variant,
  widthCount,
}: ProductDetailsProps) {
  const alignReview =
    platform === 'web' &&
    showVariantSummary &&
    colorPreview &&
    !colorPreview.keepActivity &&
    !!review;

  return (
    <Card.Content className={cx(productBodyStyles, productCardContentRecipe({ variant }))}>
      <VStack
        ref={alignReview ? observeReviewSpacing : undefined}
        css={productCardBodyRecipe.raw({ variant }).details}
        data-product-details
        data-align-review={alignReview && !colorPreview?.open ? '' : undefined}
      >
        <ProductIdentity
          discountLabel={discountLabel}
          promotion={promotion}
          gender={gender}
          name={name}
          nameHref={nameHref}
          price={price}
          originalPrice={originalPrice}
          variant={variant}
        />

        {showVariantSummary && (
          <ProductDetailsOptions
            colorPreview={colorPreview}
            variant={variant}
            activities={activities}
            colorCount={colorCount}
            optionThumbnails={optionThumbnails}
            platform={platform}
            variantSummaryDisplay={variantSummaryDisplay}
            widthCount={widthCount}
          />
        )}
        {review}
      </VStack>
    </Card.Content>
  );
}

type ProductSpecProps = {
  cushioning: string;
  stability: string;
  width: string;
};
/** 상품의 쿠셔닝·안정성·발볼 정보를 요약합니다. (Summarizes a product's cushioning, stability, and width.) */
function ProductSpec({ cushioning, stability, width }: ProductSpecProps) {
  return (
    <Typography tone="subtle" variant="b8">
      {cushioning} · {stability} · {width}
    </Typography>
  );
}

type ProductCardFooterProps = {
  product: ProductCardProduct;
  showSpecifications: boolean;
};

function ProductCardFooter({ product, showSpecifications }: ProductCardFooterProps) {
  if (!showSpecifications || !product.cushioning || !product.stability || !product.width)
    return null;
  return (
    <Card.Footer className={productCardStyles.footer}>
      {showSpecifications && (
        <ProductSpec
          cushioning={product.cushioning}
          stability={product.stability}
          width={product.width}
        />
      )}
    </Card.Footer>
  );
}

type ProductCardSoldOutPresentation = 'default' | 'tile';

type ProductCardHeaderProps = {
  platform: Platform;
  selectedImage?: string;
  product: ProductCardProduct;
  href?: string;
  soldOut?: boolean;
  soldOutPresentation: ProductCardSoldOutPresentation;
  hoverThumbnail: boolean;
  thumbnailSizes?: string;
  variant: ProductThumbnailVariant;
};

function ProductCardHeader({
  product,
  href,
  platform,
  selectedImage,
  soldOut = false,
  soldOutPresentation,
  hoverThumbnail,
  thumbnailSizes,
  variant,
}: ProductCardHeaderProps) {
  const thumbnail = (
    <>
      <ProductThumbnail
        alt={product.name}
        hover={hoverThumbnail}
        hoverImage={platform === 'web' ? (selectedImage ?? product.hoverImage) : product.hoverImage}
        lazy
        sizes={thumbnailSizes}
        src={
          platform === 'mobile' || !hoverThumbnail
            ? (selectedImage ?? product.primaryImage)
            : product.primaryImage
        }
        variant={variant}
      />
      {soldOut && (
        <Grid as="span" css={productCardStyles.soldOut}>
          <Typography
            as="span"
            variant={soldOutPresentation === 'tile' ? 'b1B' : undefined}
            web={soldOutPresentation === 'default' ? 'h4B' : undefined}
            mo={soldOutPresentation === 'default' ? 'h8' : undefined}
            tone="inverse"
          >
            Sold Out
          </Typography>
        </Grid>
      )}
    </>
  );
  return (
    <Card.Header className={productCardStyles.header}>
      {href ? (
        <Link href={href} className={productCardStyles.thumbnailLink}>
          {thumbnail}
        </Link>
      ) : (
        <Box pos="relative">{thumbnail}</Box>
      )}
    </Card.Header>
  );
}

const productWidthCount = (product: ProductCardProduct) => {
  const widths = product.colorOptions?.flatMap((colorOption) =>
    colorOption.widths.map((width) => width.label),
  );
  return new Set(widths?.length ? widths : product.width ? [product.width] : []).size;
};

const productOptionThumbnails = (product: ProductCardProduct): ProductOptionThumbnail[] =>
  product.colorThumbnails?.length
    ? product.colorThumbnails
    : (product.colors ?? []).map((color) => ({
        id: color,
        image: product.primaryImage,
        label: color,
      }));

const activityLabel = (use: Product['use']) => {
  if (use === 'Everyday Run') return '데일리 러닝';
  if (use === 'Trail Running') return '트레일 러닝';
  return '워킹';
};

export type ProductCardOption =
  'promotion' | 'like' | 'colors' | 'color-count' | 'specifications' | 'cart';

export type ProductCardProps = {
  /** 썸네일과 본문 사이 간격을 선택합니다. 생략·undefined는 카드 variant의 기본 간격입니다. */
  thumbnailSpacing?: 'default' | 'bestSeller' | 'recommendation' | 'exhibition';
  discountLabel?: string;
  soldOut?: boolean;
  /** 품절 라벨의 타이포를 선택합니다. tile은 B1B를 사용하며 생략 또는 undefined이면 기본 타이포를 사용합니다. */
  soldOutPresentation?: ProductCardSoldOutPresentation;
  activityLabels?: readonly string[];
  /** 고정 표시 예시의 색상 개수이며, 생략하면 전달된 상품의 색상 데이터로 계산합니다. */
  colorCount?: number;
  liked?: boolean;
  onLikedChange?: (liked: boolean) => void;
  onAddToCart?: () => void;
  options?: readonly ProductCardOption[];
  /** 본문 끝의 리뷰 영역입니다. 생략하면 추가 공간을 남기지 않습니다. */
  review?: ReactNode;
  /** 옵션 요약 문구를 선택합니다. 생략 또는 undefined이면 기존 카드별 표시를 따릅니다. */
  variantSummaryDisplay?: ProductVariantSummaryDisplay;
  product: ProductCardProduct;
  /** null이면 표시 전용 카드이며, 생략 또는 undefined이면 기본 상품 상세 링크를 사용합니다. */
  href?: string | null;
  /** 상품 카드 변형입니다. 생략 또는 undefined이면 listing을 사용합니다. */
  variant?: ProductCardVariant;
  thumbnailVariant?: ProductThumbnailVariant;
  /** 기본 hover-image는 이미지와 옵션을 전환합니다. color-chips는 카드 전체 호버 시 추천 활동을 유지하고 옵션 요약만 컬러칩으로 바꿉니다. */
  thumbnailInteraction?: 'hover-image' | 'color-chips';
  thumbnailSizes?: string;
};

/**
 * [ 개발팀 바인딩 ] 검색·상품 목록 소유자가 대표 상품 ID와 product.colorThumbnails의 옵션 ID·이미지·선택적 상세 href를 전달합니다.
 * 추천 목록은 id/name/price/primaryImage와 선택적 gender/href만 전달할 수 있으며 미제공 활동·색상·스펙을 만들어 채우지 않습니다.
 * 선택 ID는 현재 옵션에서 찾으며, PC 미리보기·모바일에서 선택 이미지와 상세 링크를 함께 반영합니다.
 * 색상 URL이 없으면 카드 href 또는 대표 상품 ID 경로를 사용합니다. 표시 전용 고정 예시는 href를 null로 전달합니다.
 * variantSummaryDisplay는 표시 모드이며 개수는 전달된 상품의 색상·발볼 옵션을 사용합니다.
 * 일반 목록의 review 슬롯은 목록에서 전달하며 카드 본문과 같은 좌우 여백을 사용합니다.
 * 칩 선택은 로컬 상태만 갱신하고, 이미지·목록 상품명 링크를 눌렀을 때 상세로 이동합니다.
 */
/** 상품 이미지와 요약을 표시하고 목록에서 색상 미리보기를 제공합니다. (Displays product imagery, details, and color previews in listings.) */
export function ProductCard({
  href,
  discountLabel,
  activityLabels,
  colorCount,
  soldOut = false,
  soldOutPresentation = 'default',
  liked,
  onLikedChange,
  onAddToCart,
  options = [],
  review,
  variantSummaryDisplay,
  product,
  variant = 'listing',
  thumbnailVariant,
  thumbnailInteraction = 'hover-image',
  thumbnailSizes,
  thumbnailSpacing = 'default',
}: ProductCardProps) {
  const [internalLiked, setInternalLiked] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [selectedColorId, setSelectedColorId] = useState<string>();
  const platform = usePlatform();
  const isLiked = liked ?? internalLiked;
  const actionStyles = productCardActionRecipe({ variant });
  const hasOption = (option: ProductCardOption) => options.includes(option);
  const showColorCount = hasOption('color-count');
  const displayColorChips = thumbnailInteraction === 'color-chips';
  const colorOptions = displayColorChips
    ? (product.colorThumbnails ?? [])
    : productOptionThumbnails(product);
  const selectedColor = colorOptions.find((option) => option.id === selectedColorId);
  const canSelectColor =
    variant === 'listing' &&
    !showColorCount &&
    hasOption('colors') &&
    (platform === 'web' ? colorOptions.length > 0 : !!product.colorThumbnails?.length);
  const showColorPreview = platform === 'web' && canSelectColor && previewOpen;
  const previewColor =
    canSelectColor && (platform === 'mobile' || showColorPreview || displayColorChips)
      ? selectedColor
      : undefined;
  const detailHref =
    href === null ? undefined : previewColor?.href || (href ?? `/products/${product.id}`);

  const openColorPreview: PointerEventHandler<HTMLDivElement> = (event) => {
    if (event.pointerType === 'mouse') setPreviewOpen(true);
  };

  return (
    <Card
      className={productCardRecipe({
        variant,
        thumbnailSpacing,
      })}
      data-color-preview-open={showColorPreview ? '' : undefined}
      onPointerEnter={openColorPreview}
      onPointerLeave={(event) => {
        const hasFocus = displayColorChips
          ? event.currentTarget.querySelector(':focus-visible')
          : event.currentTarget.contains(document.activeElement);
        if (!hasFocus) setPreviewOpen(false);
      }}
      onFocusCapture={(event) => {
        if (event.target.matches(':focus-visible')) setPreviewOpen(true);
      }}
      onBlurCapture={(event) => {
        if (
          !event.currentTarget.contains(event.relatedTarget) &&
          !event.currentTarget.matches(':hover')
        )
          setPreviewOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape') {
          if (displayColorChips && showColorPreview)
            event.currentTarget.querySelector<HTMLElement>('a[href]')?.focus();
          setPreviewOpen(false);
          event.stopPropagation();
        }
      }}
    >
      <ProductCardHeader
        href={detailHref}
        hoverThumbnail={!displayColorChips}
        platform={platform}
        thumbnailSizes={thumbnailSizes}
        selectedImage={previewColor?.image}
        product={product}
        soldOut={soldOut}
        soldOutPresentation={soldOutPresentation}
        variant={thumbnailVariant ?? variant}
      />

      {hasOption('like') && (
        <Card.Action className={actionStyles.action}>
          <Wishlist
            className={actionStyles.wishlist}
            size={
              variant === 'history'
                ? token.var('sizes.4.5')
                : variant === 'listing'
                  ? platform === 'mobile'
                    ? '18px'
                    : token.var('sizes.6')
                  : undefined
            }
            iconSize={
              variant === 'history'
                ? '18px'
                : variant === 'listing'
                  ? platform === 'mobile'
                    ? '18px'
                    : '24px'
                  : undefined
            }
            active={isLiked}
            ariaLabel={`${product.name} 관심상품`}
            onActiveChange={(active) => {
              if (liked === undefined) setInternalLiked(active);
              onLikedChange?.(active);
            }}
          />
        </Card.Action>
      )}

      <ProductDetails
        colorPreview={
          canSelectColor
            ? {
                open: showColorPreview,
                keepActivity: displayColorChips,
                selectedId: selectedColor?.id,
                onSelect: setSelectedColorId,
              }
            : undefined
        }
        discountLabel={discountLabel ?? product.discountLabel}
        activities={activityLabels ?? (product.use ? [activityLabel(product.use)] : [])}
        colorCount={
          colorCount ??
          (displayColorChips && colorOptions.length
            ? colorOptions.length
            : (product.colors?.length ?? colorOptions.length))
        }
        gender={product.gender}
        name={product.name}
        nameHref={variant === 'listing' ? detailHref : undefined}
        optionThumbnails={colorOptions}
        platform={platform}
        price={product.price}
        originalPrice={product.originalPrice}
        promotion={hasOption('promotion') ? product.promotion : undefined}
        review={review}
        showVariantSummary={showColorCount || hasOption('colors')}
        variantSummaryDisplay={
          variantSummaryDisplay ?? (showColorCount || displayColorChips ? 'colors' : undefined)
        }
        variant={variant}
        widthCount={productWidthCount(product)}
      />

      <ProductCardFooter product={product} showSpecifications={hasOption('specifications')} />
      {hasOption('cart') && (
        <Box css={productCardStyles.cart}>
          <Button
            variant="plain"
            size="md"
            type="button"
            iconLeft="hoka-bag-shopping-regular"
            iconSize={16}
            onClick={onAddToCart}
          >
            <Typography web="b6M" mo="b8M" tone="primary">
              장바구니 담기
            </Typography>
          </Button>
        </Box>
      )}
    </Card>
  );
}

export { ProductGender, ProductPrice };
