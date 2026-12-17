'use client';

import { useState } from 'react';

import { css } from 'styled-system/css';
import { Box, HStack, Stack } from 'styled-system/jsx';

import { Button } from '@/components/common/atoms/Button';
import { dataListBoundaryRecipe } from '@/components/common/atoms/DataList.recipe';
import { Dropdown } from '@/components/common/atoms/Dropdown';
import { Radio } from '@/components/common/atoms/Radio';
import { Typography } from '@/components/common/atoms/Typography';

import { AmountRow } from '@/components/common/molecules/AmountRow';
import { OrderProductSummary } from '@/components/common/molecules/OrderProductSummary';
import { ProductPrice } from '@/components/common/molecules/ProductCard/ProductCard';
import { orderProductTypographyRecipe } from '@/components/common/molecules/ProductCard/ProductCard.recipe';

import { ModalDialog } from '@/components/common/layouts/ModalDialog';
import { modalProductSelectionContentRecipe } from '@/components/common/layouts/ModalDialog.recipe';

import { checkoutCartCoupons, checkoutCouponGroups } from '@/app/checkout/checkout-coupons';

const classes = modalProductSelectionContentRecipe({ content: 'coupon' });

const contentStyles = modalProductSelectionContentRecipe.raw({ content: 'coupon' });

const productTypography = orderProductTypographyRecipe({ variant: 'coupon' });

const styles = {
  content: css({ _mobile: { pb: '24px' } }),
  cartCoupons: css({
    '&&': { gap: '0' },
    '& > label': { minH: '60px', gap: '8px' },
    '& > label > :last-child': { flex: '1', minW: '0' },
    '& > label[data-disabled]': { color: 'black.40' },
  }),
  couponCount: css({ py: '16px' }),
  primarySummaryRow: css({
    _web: {
      '& > [data-amount-label], & > [data-amount-value]': { fontSize: 'body.16' },
      '& > [data-amount-label]': { fontWeight: '400' },
      '& [data-amount-number]': { fontFamily: 'en', letterSpacing: 'normal' },
    },
  }),
  discountSummaryRow: css({
    '& > [data-amount-label]': {
      color: 'text.subtle',
      fontWeight: '400',
      _mobile: { fontSize: 'body.12' },
    },
    _web: {
      '& > [data-amount-value]': { color: 'text.subtle' },
      '& [data-amount-number]': { fontFamily: 'en', letterSpacing: 'normal' },
    },
  }),
  footer: css.raw({
    '--modal-product-button-width': '238px',
    _mobile: { borderTop: '1px solid var(--color-black-20)', mt: '0', pt: '16px' },
  }),
};

/** 상품별 쿠폰 초안과 고정 할인 내역을 표시합니다. (Displays per-product coupon drafts and prepared discount totals.) */
export function CheckoutCouponDialog({ onClose }: { onClose: () => void }) {
  const [cartCouponId, setCartCouponId] = useState('');
  const [selections, setSelections] = useState<Record<string, string>>({});
  // [ 개발팀 바인딩 ] 상품별 개수·쿠폰 ID/옵션·할인금액은 고정 표시 데이터입니다. Dropdown과 Radio는 각각 상품별 쿠폰 ID와 장바구니 쿠폰 ID 초안을 관리합니다. 주문 연결 소유자가 적용 시 전체 선택 payload를 요청하고 pending·중복 방지·실패 시 초안 유지와 재시도·성공 후 견적 갱신과 닫기를 담당합니다. 현재 적용 버튼은 요청하지 않습니다.
  return (
    <ModalDialog
      variant="productSelection"
      open
      onOpenChange={(open) => !open && onClose()}
      title="보유 쿠폰 조회"
      closeLabel="보유 쿠폰 조회 닫기"
      mobilePresentation="bottomSheet"
      contentClassName={styles.content}
      footerProps={{ css: styles.footer }}
      footer={
        <Button variant="primary" size="tall">
          쿠폰 적용하기
        </Button>
      }
    >
      <Stack css={contentStyles.root}>
        <Typography
          as="h2"
          web="h10"
          mo="h8"
          className={`${classes.sectionTitle} ${classes.sectionHeading}`}
        >
          상품 쿠폰
        </Typography>
        {checkoutCouponGroups.map((group, index) => {
          const couponCount = (
            <HStack gap="8px">
              <Typography variant="b6">
                사용 가능 쿠폰{' '}
                <Typography variant="b6M" language="en" tone="accent">
                  {group.available}
                </Typography>
                개
              </Typography>
              <Typography variant="b6" tone="tertiary">
                (전체 {group.total}개)
              </Typography>
            </HStack>
          );

          return (
            <Stack
              key={group.id}
              css={contentStyles.product}
              className={dataListBoundaryRecipe({ top: index === 0 ? 'thinStrong' : 'thinSubtle' })}
            >
              <Box css={contentStyles.productInfo}>
                <OrderProductSummary
                  variant="coupon"
                  image={group.image}
                  name={group.name}
                  imageSize={{ web: 96, mobile: 80 }}
                  content={
                    <Stack data-product-identity-details minW="0">
                      <Typography data-product-name className={productTypography.name}>
                        {group.name}
                      </Typography>
                      <Typography data-product-option className={productTypography.options}>
                        {group.optionText}
                      </Typography>
                      <ProductPrice variant="checkout" price={group.amount} />
                    </Stack>
                  }
                />
              </Box>
              <Box className={styles.couponCount}>{couponCount}</Box>
              <Dropdown
                variant="detailed"
                layer="modal"
                ariaLabel={group.name + ' ' + (index + 1) + ' 상품 쿠폰'}
                mobileSheetHeading={{ title: '상품 쿠폰', intro: couponCount }}
                value={selections[group.id] ?? group.initialCouponId}
                onValueChange={(value) =>
                  setSelections((previous) => ({ ...previous, [group.id]: value }))
                }
                options={group.options.map((option) => ({
                  value: option.id,
                  label: option.label,
                  detail: (
                    <>
                      <Typography variant="b7M" language="en">
                        {option.amount}
                      </Typography>
                      <Typography variant="b7B">원</Typography>
                    </>
                  ),
                  disabled: option.disabled,
                }))}
              />
            </Stack>
          );
        })}
        <Box className={css(contentStyles.toggle, contentStyles.cartToggle)}>
          <Typography as="h2" web="b2B" mo="b4S">
            장바구니 쿠폰
          </Typography>
        </Box>
        <Radio
          ariaLabel="장바구니 쿠폰"
          className={styles.cartCoupons}
          value={cartCouponId}
          onValueChange={setCartCouponId}
          options={checkoutCartCoupons.map((coupon) => ({
            value: coupon.id,
            disabled: coupon.disabled,
            label: (
              <HStack as="span" w="full" gap="8px" justify="space-between">
                <span>{coupon.label}</span>
                <Box as="span" w="100px" flexShrink="0" textAlign="right">
                  <Typography variant="b6M" language="en">
                    {coupon.amount}
                  </Typography>
                  <Typography variant="b6B">원</Typography>
                </Box>
              </HStack>
            ),
          }))}
        />
        <Stack css={contentStyles.summary}>
          <Stack css={contentStyles.summaryBody}>
            <AmountRow label="주문금액" amount={3350000} className={styles.primarySummaryRow} />
            <AmountRow
              label="할인금액"
              amount={15000}
              discount
              className={styles.primarySummaryRow}
            />
            <AmountRow label="상품할인" amount={0} className={styles.discountSummaryRow} />
            <AmountRow label="장바구니" amount={0} className={styles.discountSummaryRow} />
          </Stack>
          <AmountRow
            label="총 결제금액"
            amount={3200000}
            emphasis
            css={contentStyles.summaryTotal}
          />
        </Stack>
      </Stack>
    </ModalDialog>
  );
}
