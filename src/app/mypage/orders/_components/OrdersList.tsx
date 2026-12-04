import { usePlatform } from '@/context/platform';

import { css } from 'styled-system/css';
import { Box, Grid, HStack, Stack } from 'styled-system/jsx';

import { dataListRecipe } from '@/components/common/atoms/DataList.recipe';
import { EmptyState } from '@/components/common/atoms/EmptyState';
import { Typography } from '@/components/common/atoms/Typography';

import {
  DateRangeSearch,
  type DateRangeSearchProps,
} from '@/components/common/molecules/DateRangeSearch';
import { OrderProductSummary } from '@/components/common/molecules/OrderProductSummary';

import type { ClaimHistoryItem, OrderRecord } from '@/components/orders/orders.types';

import { OrderCard, type OrderCardActions, OrderDateAndNumber } from './OrdersProducts';
import { type OrderStatusItem, OrderStatusTracker } from './OrdersStatus';

type OrdersListContentProps = OrderCardActions & {
  dateSearch: DateRangeSearchProps;
  orders: readonly OrderRecord[];
  claimHistoryItems: readonly ClaimHistoryItem[];
  onHistoryDetail: (orderId: string, claimId: string) => void;
  statusItems: OrderStatusItem[];
  returns?: boolean;
};

/** [ 개발팀 바인딩 ] items는 호출자가 준비한 주문 그룹입니다. orderDate·orderNumber·status를 머리글과 상태에 쓰고, line과 additionalLines를 같은 그룹 안에 표시합니다. 상품 분류와 상태 결정은 연결 소유자가 담당하며 onDetail은 전달된 orderId/claimId로 상세를 여는 로컬 UI 콜백입니다. */
/** 취소·반품 내역을 PC 표와 모바일 목록으로 표시합니다. (Displays claim history as a desktop table and mobile list.) */
function ClaimHistoryList({
  items,
  onDetail,
}: {
  items: readonly ClaimHistoryItem[];
  onDetail: (orderId: string, claimId: string) => void;
}) {
  const platform = usePlatform();
  if (!items.length && platform === 'mobile') {
    return (
      <EmptyState variant="plain" layout="claimHistory" title="취소나 환불한 상품이 없습니다." />
    );
  }

  if (platform === 'mobile') {
    return (
      <Stack
        as="ul"
        gap="24px"
        listStyleType="none"
        className={
          dataListRecipe({ top: 'none', rowBorder: 'strong', columnGap: 'unchanged' }).root
        }
      >
        {items.map((item) => (
          <Stack as="li" key={item.key} gap="0">
            <HStack
              gap="2px"
              flexWrap="wrap"
              pb="16px"
              borderBottom="1px solid var(--color-border-subtle)"
            >
              <HStack gap="4px">
                <Typography variant="b6M" language="en">
                  {item.mobileOrderDate ?? item.orderDate}
                </Typography>
                <Typography variant="b6M">주문</Typography>
              </HStack>
              <HStack aria-hidden="true" justifyContent="center" flexShrink="0" boxSize="8px">
                <Box boxSize="2px" borderRadius="full" bg="black.100" />
              </HStack>
              <HStack gap="4px" minW="0">
                <Typography variant="b6" tone="tertiary">
                  주문번호
                </Typography>
                <Typography variant="b6" language="en" tone="tertiary">
                  {item.orderNumber}
                </Typography>
              </HStack>
            </HStack>
            {[item.line, ...(item.additionalLines ?? [])].map((line) => (
              <Box
                key={line.key}
                pt="16px"
                pb="15px"
                borderBottom="1px solid var(--color-border-subtle)"
                _last={{ borderBottomWidth: '0' }}
              >
                <OrderProductSummary
                  variant="history"
                  image={line.image}
                  name={line.name}
                  amount={
                    line.displayAmount === undefined
                      ? undefined
                      : (line.mobileDisplayAmount ?? line.displayAmount)
                  }
                  amountLanguage="en"
                  compactAmount
                  onClick={() => onDetail(item.orderId, item.claimId)}
                  statusText={item.status.mobile}
                />
              </Box>
            ))}
          </Stack>
        ))}
      </Stack>
    );
  }

  const columns = 'minmax(0, 404fr) minmax(0, 120fr) minmax(0, 200fr) minmax(0, 120fr)';

  return (
    <Stack
      gap={items.length ? '16px' : '0'}
      className={
        dataListRecipe({
          top: items.length ? 'none' : 'thickSubtle',
          rowBorder: 'semanticSubtle',
          columnGap: 'unchanged',
          headerTypography: 'headingBold',
          cellVariant: 'heading',
        }).root
      }
    >
      <Grid
        gridTemplateColumns={columns}
        alignItems="center"
        gap="0"
        data-list-header
        className={dataListRecipe().header}
      >
        {['상품정보', '수량', '금액', '처리상태'].map((label) => (
          <span key={label} data-list-cell>
            {label}
          </span>
        ))}
      </Grid>
      {!items.length && (
        <EmptyState variant="plain" layout="claimHistory" title="취소나 환불한 상품이 없습니다." />
      )}
      {items.map((item, groupIndex) => (
        <Stack key={item.key} data-list-item gap="0" pt="32px">
          <Box pb="24px" borderBottom="1px solid token(colors.black.100)">
            <OrderDateAndNumber
              appearance="claimHistory"
              date={item.orderDate}
              orderNumber={item.orderNumber}
            />
          </Box>
          {[item.line, ...(item.additionalLines ?? [])].map((line) => (
            <Grid
              key={line.key}
              gridTemplateColumns={columns}
              alignItems="center"
              gap="0"
              pt="24px"
              pb="32px"
              borderBottom="1px solid var(--color-border-subtle)"
              _last={{
                borderBottomWidth: '0',
                pb: groupIndex === 0 || groupIndex === items.length - 1 ? '24px' : '32px',
              }}
            >
              <Box pe="24px">
                <OrderProductSummary
                  variant="history"
                  image={line.image}
                  name={line.name}
                  amountLanguage="en"
                  onClick={() => onDetail(item.orderId, item.claimId)}
                />
              </Box>
              <Box px="24px" textAlign="right">
                <Typography variant="b4M">
                  <Typography as="span" variant="b4M" language="en">
                    {line.quantity}
                  </Typography>
                  개
                </Typography>
              </Box>
              <Box px="24px" textAlign="right">
                <Typography variant="b4M">
                  {line.displayAmount === undefined ? (
                    '-'
                  ) : (
                    <>
                      <Typography as="span" variant="b4M" language="en">
                        {line.displayAmount.toLocaleString()}
                      </Typography>
                      원
                    </>
                  )}
                </Typography>
              </Box>
              <Typography variant="b4M" className={css({ textAlign: 'center' })}>
                {item.status.web}
              </Typography>
            </Grid>
          ))}
        </Stack>
      ))}
    </Stack>
  );
}

/** 주문 현황·필터·주문 카드 목록과 빈 상태를 구성합니다. (Composes the order snapshot, filters, cards, and empty state.) */
export function OrdersListContent({
  orders,
  claimHistoryItems,
  onHistoryDetail,
  statusItems,
  dateSearch,
  returns = false,
  ...props
}: OrdersListContentProps) {
  if (returns) {
    return (
      <Stack gap="24px" css={{ '--color-text-primary': '#000' }}>
        {/* 취소·반품 조회 기간 필터 */}
        <DateRangeSearch {...dateSearch} />
        {/* 취소·반품 내역 목록 및 빈 화면 */}
        <ClaimHistoryList items={claimHistoryItems} onDetail={onHistoryDetail} />
      </Stack>
    );
  }

  return (
    <Stack gap={{ base: '48px', _mobile: '24px' }}>
      {/* 주문·배송 현황 */}
      <OrderStatusTracker items={statusItems} />
      <Stack gap={{ base: '32px', _mobile: '0' }}>
        {/* 주문 조회 기간 필터 */}
        <DateRangeSearch {...dateSearch} />
        {/* 주문 상품 목록 및 빈 화면 */}
        <Stack
          gap="0"
          className={
            dataListRecipe({
              top: 'unchanged',
              columnGap: 'unchanged',
              headerTypography: 'headingBold',
              cellVariant: 'heading',
            }).root
          }
        >
          <Grid
            data-list-header
            gridTemplateColumns="minmax(0, 536fr) minmax(0, 108fr) minmax(0, 200fr)"
            alignItems="center"
            gap={orders.length ? undefined : '0'}
            _mobile={{ display: 'none' }}
            className={dataListRecipe().header}
          >
            {['상품/옵션정보', '수량', '가격'].map((label) => (
              <span key={label} data-list-cell>
                {label}
              </span>
            ))}
          </Grid>
          {orders.length ? (
            <Stack as="ul" gap={{ base: '0', _mobile: '16px' }} listStyleType="none">
              {orders.map((order) => (
                <OrderCard key={order.id} order={order} {...props} />
              ))}
            </Stack>
          ) : (
            <Box minH={{ base: '267px', _mobile: '192px' }}>
              <EmptyState layout="orders" variant="standard" title="주문한 상품이 없습니다." />
            </Box>
          )}
        </Stack>
      </Stack>
    </Stack>
  );
}
