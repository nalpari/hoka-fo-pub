'use client';

import { usePlatform } from '@/context/platform';

import { css } from 'styled-system/css';
import { Grid, Stack } from 'styled-system/jsx';

import { dataListRecipe } from '@/components/common/atoms/DataList.recipe';
import { Typography } from '@/components/common/atoms/Typography';

import { OrderProductSummary } from '@/components/common/molecules/OrderProductSummary';
import { ProductPrice } from '@/components/common/molecules/ProductCard/ProductCard';
import { orderProductTypographyRecipe } from '@/components/common/molecules/ProductCard/ProductCard.recipe';

import { ContentSection } from '@/components/common/layouts/ContentSection';

import { type CheckoutRow } from '@/app/checkout/checkout-summary';
import { formatProductOptions } from '@/lib/formatProductOptions';
import { getThumbnailEdgeColor } from '@/lib/getThumbnailEdgeColor';
import { getCartImage } from '@/mocks/cartDisplay';

const productTypography = orderProductTypographyRecipe({ variant: 'checkout' });

/** 주문 상품의 준비된 수량·정상가·판매가를 표시합니다. (Displays prepared checkout quantities, original prices, and selling prices.) */
export function CheckoutSummary({ rows }: { rows: readonly CheckoutRow[] }) {
  const mobile = usePlatform() === 'mobile';
  return (
    <ContentSection
      as="section"
      gap={{ base: '24px', _mobile: '12px' }}
      title="주문상품 정보 및 할인 적용"
      headerProps={{ titleAs: 'h2', titleProps: { web: 'h8', mo: 'h8' } }}
    >
      <Stack
        gap="0"
        className={dataListRecipe({ top: 'thinSubtle', headerTypography: 'heading' }).root}
      >
        {!mobile ? (
          <Grid
            gridTemplateColumns="minmax(0, 1fr) 158px 200px"
            data-list-header
            className={dataListRecipe().header}
          >
            {['상품/옵션정보', '수량', '가격'].map((label) => (
              <span key={label} data-list-cell>
                {label}
              </span>
            ))}
          </Grid>
        ) : null}
        {rows.map(({ item, product, amount, originalAmount, discountLabel }) => (
          <Grid
            key={item.id}
            data-list-item
            gridTemplateColumns={{ base: 'minmax(0, 1fr) 158px 200px', _mobile: '1fr' }}
            rowGap="0"
            py={{ base: '24px', _mobile: '16px' }}
            alignItems="center"
          >
            <OrderProductSummary
              variant="history"
              imageSize={{ web: 96, mobile: 80 }}
              onImageLoad={({ currentTarget }) => {
                currentTarget.style.backgroundColor =
                  getThumbnailEdgeColor(currentTarget) ?? 'transparent';
              }}
              image={getCartImage(item, product.primaryImage ?? '/images/cart/speedgoat-black.png')}
              name={product.name}
              content={
                <Stack data-product-identity-details minW="0">
                  <Typography data-product-name className={productTypography.name}>
                    {product.name}
                  </Typography>
                  <Typography data-product-option className={productTypography.options}>
                    {formatProductOptions(item, mobile ? item.quantity : undefined)}
                  </Typography>
                  {mobile && (
                    <ProductPrice
                      variant="checkout"
                      price={amount}
                      originalPrice={originalAmount}
                      discountLabel={discountLabel}
                    />
                  )}
                </Stack>
              }
            />
            {!mobile ? (
              <>
                <Typography variant="b6" className={css({ textAlign: 'center' })}>
                  {item.quantity}개
                </Typography>
                <Stack gap="0" alignItems="flex-end" pr="24px">
                  <ProductPrice
                    variant="checkout"
                    align="end"
                    price={amount}
                    originalPrice={originalAmount}
                    discountLabel={discountLabel}
                  />
                </Stack>
              </>
            ) : null}
          </Grid>
        ))}
      </Stack>
      <Typography web="b6" mo="b7" tone="tertiary">
        * 상품수량 변경은 상품상세 또는 장바구니에서 하실 수 있습니다.
      </Typography>
    </ContentSection>
  );
}
