import { usePathname } from 'next/navigation';

import type { ReactNode } from 'react';
import { usePlatform } from '@/context/platform';

import { Stack } from 'styled-system/jsx';

import type { DateRangeSearchProps } from '@/components/common/molecules/DateRangeSearch';

import { ContentSection } from '@/components/common/layouts/ContentSection';

import { MyPageFrame } from '@/app/mypage/_components/MyPageFrame';
import type {
  ClaimHistoryItem,
  OrderClaim,
  OrderRecord,
  OrdersView,
} from '@/components/orders/orders.types';

import { OrderClaimDetail, OrderDetail } from './OrderDetails';
import { OrdersListContent } from './OrdersList';
import type { OrderCardActions } from './OrdersProducts';
import type { OrderStatusItem } from './OrdersStatus';

type OrdersContentProps = OrderCardActions & {
  dateSearch: DateRangeSearchProps;
  orders: readonly OrderRecord[];
  claimHistoryItems: readonly ClaimHistoryItem[];
  onHistoryDetail: (orderId: string, claimId: string) => void;
  statusItems: OrderStatusItem[];
  view: OrdersView;
  selectedOrder?: OrderRecord;
  selectedClaim?: OrderClaim;
  returns: boolean;
  dialogs: ReactNode;
  onList: () => void;
};

/** 주문 목록·주문 상세·신청 상세 화면을 공통 골격 안에 구성합니다. (Composes order list, order detail, and claim detail views.) */
export function OrdersContent({
  view,
  selectedOrder,
  selectedClaim,
  returns,
  dialogs,
  onList,
  ...props
}: OrdersContentProps) {
  const pathname = usePathname();
  const platform = usePlatform();
  const listPage = returns
    ? { label: '취소/반품내역', href: '/mypage/returns' }
    : { label: '주문/배송조회', href: '/mypage/orders' };
  const title =
    view === 'claim'
      ? selectedClaim?.kind === 'cancel'
        ? '취소 상세'
        : '반품 상세'
      : view === 'detail'
        ? '주문 상세'
        : listPage.label;
  return (
    <MyPageFrame
      activePath={listPage.href}
      breadcrumbs={view === 'list' ? [{ label: title }] : [listPage, { label: title }]}
      onBreadcrumbNavigate={({ href }) => {
        if (view === 'list' || href !== listPage.href || pathname !== listPage.href) return false;
        onList();
        return true;
      }}
    >
      <Stack gap="0">
        <ContentSection
          title={title}
          headerProps={{
            titleAs: 'h1',
            titleProps: view === 'detail' ? { web: 'h4B', mo: 'h7B' } : { web: 'h6', mo: 'h7' },
          }}
          gap={{ base: '40px', _mobile: view === 'claim' || returns ? '24px' : '32px' }}
          _mobile={{ pt: '24px' }}
        >
          {view === 'claim' && selectedOrder && selectedClaim ? (
            <OrderClaimDetail
              display={selectedClaim.detailDisplay[platform === 'mobile' ? 'mobile' : 'web']}
              claim={selectedClaim}
              onList={onList}
            />
          ) : view === 'detail' && selectedOrder ? (
            <OrderDetail
              display={selectedOrder.detailDisplay[platform === 'mobile' ? 'mobile' : 'web']}
              onList={onList}
              onTracking={
                selectedOrder.status === 'preparing'
                  ? undefined
                  : () => props.onTracking(selectedOrder)
              }
              onClaimDetail={(claimId) => {
                const claim = selectedOrder.claims.find((item) => item.id === claimId);
                if (claim) props.onClaimDetail(selectedOrder, claim);
              }}
            />
          ) : (
            <OrdersListContent {...props} returns={returns} />
          )}
          {dialogs}
        </ContentSection>
      </Stack>
    </MyPageFrame>
  );
}
