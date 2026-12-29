import type { ModalDialogVariant } from '@/components/common/layouts/ModalDialog';

import { orderPreviews } from '@/app/mypage/orders/orderPreviews';
import { rewardsPreviews } from '@/app/mypage/rewards/rewardsPreviews';
import { productDetailPreviews } from '@/app/products/[id]/productDetailPreviews';
import {
  getProductListingIaKey,
  getProductListingRoute,
} from '@/app/screen-index/productListingIaRoute';
import { getScreenPreviewCaseGroup } from '@/app/screen-index/screenPreviewCaseGroups';
import { inquiryFormPreviews, inquiryListPreviews } from '@/app/support/inquiries/inquiryPreviews';
import type { ScreenDefinition } from '@/data/screenRegistry';

import sourceGraph from './sourceGraph.generated.json';
export type ScreenConnection = {
  route?: string;
  routeLabel?: string;
  defaultStateLabel?: string;
  previewRoutes?: {
    label: string;
    href: string;
    group?: string;
  }[];
  sourceFiles: string[];
};
const connections: Record<number, ScreenConnection> = {
  153: {
    route: '/explore/guides/road-running',
    sourceFiles: ['src/app/explore/guides/road-running/page.tsx'],
  },
  154: {
    route: '/explore/guides/trail-running',
    sourceFiles: ['src/app/explore/guides/trail-running/page.tsx'],
  },
  243: {
    route: '/our-story',
    sourceFiles: ['src/app/our-story/page.tsx'],
  },
  244: {
    route: '/our-impact',
    sourceFiles: ['src/app/our-impact/page.tsx'],
  },
  158: {
    route: '/story/utmb',
    sourceFiles: ['src/app/explore/partnerships/utmb/page.tsx'],
  },
  268: {
    route: '/explore/partnerships/collaborations',
    routeLabel: '컬렉션 보러가기 버튼 있음',
    previewRoutes: [
      {
        label: '컬렉션 보러가기 버튼 없음',
        href: '/explore/partnerships/collaborations/preview-without-collection-button',
      },
    ],
    sourceFiles: [
      'src/app/explore/partnerships/collaborations/page.tsx',
      'src/app/explore/partnerships/collaborations/preview-without-collection-button/page.tsx',
    ],
  },
  166: {
    route: '/collection',
    sourceFiles: ['src/app/collection/page.tsx'],
  },
  269: {
    route: '/events/lets-fly-korea',
    sourceFiles: [
      'src/app/events/[slug]/page.tsx',
      'src/app/events/events.data.ts',
      'src/app/events/[slug]/_components/LetsFlyKoreaEvent.tsx',
      'src/app/events/[slug]/_components/LetsFlyKoreaControls.tsx',
    ],
  },
  270: {
    route: '/events/bondi-10-coming-soon',
    previewRoutes: [
      { label: '등록된 휴대폰 번호', href: '/events/bondi-10-coming-soon?preview=phone' },
      { label: '휴대폰 번호 미등록', href: '/events/bondi-10-coming-soon?preview=no-phone' },
      { label: '번호 등록 안내', href: '/events/bondi-10-coming-soon?preview=phone-error' },
      { label: '중복 신청', href: '/events/bondi-10-coming-soon?preview=already-applied' },
      { label: '신청 종료', href: '/events/bondi-10-coming-soon?preview=closed' },
      { label: '신청 완료', href: '/events/bondi-10-coming-soon?preview=complete' },
    ],
    sourceFiles: [
      'src/app/events/[slug]/page.tsx',
      'src/app/events/[slug]/_components/Bondi10Event.tsx',
      'src/app/events/[slug]/_components/Bondi10Notification.tsx',
    ],
  },
  271: {
    route: '/events/membership',
    sourceFiles: [
      'src/app/events/[slug]/page.tsx',
      'src/app/events/events.data.ts',
      'src/app/events/[slug]/_components/MembershipEvent.tsx',
      'src/styles/eventHtml.ts',
    ],
  },
  159: {
    route: '/launch-calendar',
    previewRoutes: [
      { label: '발매 예정 상품 상세', href: '/launch-calendar/clifton-11-gtx' },
      { label: '입고 알림 신청', href: '/launch-calendar/clifton-11-gtx/preview-notification' },
      { label: '입고 알림 신청 완료', href: '/launch-calendar/clifton-11-gtx/preview-notified' },
      {
        label: '휴대폰 번호 입력 안내',
        href: '/launch-calendar/clifton-11-gtx/preview-phone-required',
      },
    ],
    sourceFiles: [
      'src/app/launch-calendar/page.tsx',
      'src/app/launch-calendar/clifton-11-gtx/page.tsx',
      'src/app/launch-calendar/clifton-11-gtx/preview-notification/page.tsx',
      'src/app/launch-calendar/clifton-11-gtx/preview-notified/page.tsx',
      'src/app/launch-calendar/clifton-11-gtx/preview-phone-required/page.tsx',
    ],
  },
  160: {
    route: '/launch-calendar',
    previewRoutes: [{ label: '런칭 일정 없음', href: '/launch-calendar/preview-empty' }],
    sourceFiles: [
      'src/app/launch-calendar/page.tsx',
      'src/app/launch-calendar/preview-empty/page.tsx',
    ],
  },
  161: {
    route: '/launch-calendar/upcoming',
    previewRoutes: [
      { label: '출시 예정 상품 없음', href: '/launch-calendar/upcoming/preview-empty' },
    ],
    sourceFiles: [
      'src/app/launch-calendar/upcoming/page.tsx',
      'src/app/launch-calendar/upcoming/preview-empty/page.tsx',
    ],
  },
  162: {
    route: '/launch-calendar/in-stock',
    sourceFiles: ['src/app/launch-calendar/in-stock/page.tsx'],
  },
  '267': {
    route: '/locales',
    sourceFiles: ['src/app/locales/page.tsx'],
  },
  '202': {
    route: '/mypage/profile/preview-edit',
    previewRoutes: [{ label: '입력 오류', href: '/mypage/profile/preview-error' }],
    sourceFiles: [
      'src/app/mypage/profile/preview-edit/page.tsx',
      'src/app/mypage/profile/preview-error/page.tsx',
    ],
  },
  '197': {
    route: '/mypage/coupons/preview-detail',
    sourceFiles: ['src/app/mypage/coupons/preview-detail/page.tsx'],
  },
  '257': {
    route: '/signup/verify/phone/preview-already-registered',
    sourceFiles: [
      'src/app/signup/verify/phone/preview-already-registered/page.tsx',
      'src/app/signup/verify/phone/preview-existing-social-account/page.tsx',
    ],
    previewRoutes: [
      {
        label: '카카오 기존 회원',
        href: '/signup/verify/phone/preview-existing-social-account',
      },
      {
        label: '네이버 기존 회원',
        href: '/signup/verify/phone/preview-existing-social-account?provider=naver',
      },
    ],
  },
  '205': {
    route: '/mypage/addresses/preview-edit',
    previewRoutes: [
      { label: '입력 오류', href: '/mypage/addresses/preview-error' },
      { label: '기본 배송지 변경 알럿', href: '/mypage/addresses/preview-default-address-confirm' },
      { label: '배송지 수정 취소 알럿', href: '/mypage/addresses/preview-edit-cancel-confirm' },
    ],
    sourceFiles: [
      'src/app/mypage/addresses/preview-edit/page.tsx',
      'src/app/mypage/addresses/preview-error/page.tsx',
      'src/app/mypage/addresses/preview-default-address-confirm/page.tsx',
      'src/app/mypage/addresses/preview-edit-cancel-confirm/page.tsx',
    ],
  },
  '204': {
    route: '/mypage/addresses/preview-new',
    previewRoutes: [{ label: '입력 오류', href: '/mypage/addresses/preview-error' }],
    sourceFiles: [
      'src/app/mypage/addresses/preview-new/page.tsx',
      'src/app/mypage/addresses/preview-error/page.tsx',
    ],
  },
  '181': {
    route: '/mypage/orders/preview-cancel-detail',
    routeLabel: '취소 상세',
    previewRoutes: [{ label: '반품 상세', href: '/mypage/orders/preview-return-detail' }],
    sourceFiles: [
      'src/app/mypage/orders/preview-cancel-detail/page.tsx',
      'src/app/mypage/orders/preview-return-detail/page.tsx',
    ],
  },
  '174': {
    sourceFiles: ['src/app/checkout/page.tsx'],
  },
  '179': {
    route: '/mypage/orders/preview-detail',
    sourceFiles: [
      'src/app/mypage/orders/page.tsx',
      'src/app/mypage/orders/preview-detail/page.tsx',
    ],
  },
  '245': {
    sourceFiles: ['src/context/ShopShell.tsx'],
  },
  '246': {
    sourceFiles: ['src/context/ShopShell.tsx'],
  },
  '1': {
    route: '/',
    sourceFiles: ['src/app/page.tsx'],
  },
  '2': {
    previewRoutes: [{ label: '홍보 레이어 팝업', href: '/preview-promotion' }],
    sourceFiles: ['src/app/preview-promotion/page.tsx'],
  },
  '155': {
    sourceFiles: ['src/app/running/running-session/page.tsx'],
  },
  '170': {
    route: '/cart',
    defaultStateLabel: '목록 있음',
    previewRoutes: [
      { label: '빈 목록', href: '/cart/preview-empty' },
      { label: '옵션 변경 · 신발', href: '/cart/preview-options' },
      { label: '옵션 변경 · 의류', href: '/cart/preview-options-apparel' },
      { label: '옵션 변경 · 의류 변경됨', href: '/cart/preview-options-apparel-changed' },
      { label: '수량 제한 안내', href: '/cart/preview-limit' },
    ],
    sourceFiles: [
      'src/app/cart/page.tsx',
      'src/app/cart/preview-empty/page.tsx',
      'src/app/cart/preview-options/page.tsx',
      'src/app/cart/preview-options-apparel/page.tsx',
      'src/app/cart/preview-options-apparel-changed/page.tsx',
      'src/app/cart/preview-limit/page.tsx',
    ],
  },
  '171': {
    route: '/checkout',
    previewRoutes: [
      { label: '입력·동의 오류', href: '/checkout/preview-error' },
      { label: '필수 입력 누락 안내', href: '/checkout/preview-required-fields' },
      { label: '주문 완료', href: '/checkout/preview-complete' },
      { label: '기본배송지 주소가 없는 사용자', href: '/checkout/preview-shipping' },
      { label: '배송 요청사항 직접입력', href: '/checkout/preview-delivery-request' },
      { label: '보유 쿠폰 조회', href: '/checkout/preview-coupons' },
      { label: '쿠폰 변경 확인 얼럿', href: '/checkout/preview-coupon-change' },
    ],
    sourceFiles: [
      'src/app/checkout/page.tsx',
      'src/app/checkout/preview-error/page.tsx',
      'src/app/checkout/preview-required-fields/page.tsx',
      'src/app/checkout/preview-complete/page.tsx',
      'src/app/checkout/preview-shipping/page.tsx',
      'src/app/checkout/preview-delivery-request/page.tsx',
      'src/app/checkout/preview-coupons/page.tsx',
      'src/app/checkout/preview-coupon-change/page.tsx',
    ],
  },
  '172': {
    previewRoutes: [{ label: '배송지 목록 팝업', href: '/checkout/preview-address-change' }],
    sourceFiles: ['src/app/checkout/preview-address-change/page.tsx'],
  },
  '173': {
    previewRoutes: [
      { label: '배송지 수정 팝업', href: '/checkout/preview-address-edit' },
      { label: '배송지 추가 팝업', href: '/checkout/preview-address-new' },
    ],
    sourceFiles: [
      'src/app/checkout/preview-address-edit/page.tsx',
      'src/app/checkout/preview-address-new/page.tsx',
    ],
  },
  '177': {
    route: '/mypage',
    defaultStateLabel: '회원 요약 및 메뉴',
    previewRoutes: [
      { label: '이전 주문 없음 주소 (마이페이지 이동)', href: '/mypage/preview-no-orders' },
      { label: '로그아웃 확인', href: '/mypage/preview-logout' },
    ],
    sourceFiles: [
      'src/app/mypage/page.tsx',
      'src/app/mypage/preview-no-orders/page.tsx',
      'src/app/mypage/preview-logout/page.tsx',
    ],
  },
  '178': {
    route: '/mypage/orders',
    defaultStateLabel: '목록 있음',
    previewRoutes: [
      { label: '빈 목록', href: '/mypage/orders/preview-empty' },
      ...orderPreviews.map(({ label, href }) => ({ label, href })),
    ],
    sourceFiles: [
      'src/app/mypage/orders/page.tsx',
      'src/app/mypage/orders/preview-empty/page.tsx',
      'src/app/mypage/orders/preview-detail/page.tsx',
      'src/app/mypage/orders/preview-cancel-detail/page.tsx',
      'src/app/mypage/orders/preview-return-detail/page.tsx',
      'src/app/mypage/orders/[preview]/page.tsx',
    ],
  },
  '180': {
    route: '/mypage/returns',
    defaultStateLabel: '목록 있음',
    previewRoutes: [{ label: '빈 목록', href: '/mypage/returns/preview-empty' }],
    sourceFiles: [
      'src/app/mypage/returns/page.tsx',
      'src/app/mypage/returns/preview-empty/page.tsx',
      'src/app/mypage/orders/preview-cancel-detail/page.tsx',
      'src/app/mypage/orders/preview-return-detail/page.tsx',
    ],
  },
  '182': {
    route: '/mypage/wishlist',
    defaultStateLabel: '목록 있음',
    previewRoutes: [{ label: '빈 목록', href: '/mypage/wishlist/preview-empty' }],
    sourceFiles: [
      'src/app/mypage/wishlist/page.tsx',
      'src/app/mypage/wishlist/preview-empty/page.tsx',
    ],
  },
  '183': {
    route: '/mypage/recent',
    defaultStateLabel: '목록 있음',
    previewRoutes: [{ label: '최근 본 상품 목록 없음', href: '/mypage/recent/preview-empty' }],
    sourceFiles: ['src/app/mypage/recent/page.tsx', 'src/app/mypage/recent/preview-empty/page.tsx'],
  },
  '184': {
    route: '/mypage/restock-alerts',
    defaultStateLabel: '목록 있음',
    previewRoutes: [{ label: '빈 목록', href: '/mypage/restock-alerts/preview-empty' }],
    sourceFiles: [
      'src/app/mypage/restock-alerts/page.tsx',
      'src/app/mypage/restock-alerts/preview-empty/page.tsx',
    ],
  },
  '185': {
    route: '/mypage/faq',
    defaultStateLabel: '검색 결과 있음',
    previewRoutes: [
      { label: '검색 결과 없음', href: '/mypage/faq/preview-no-results' },
      { label: '답변 펼침', href: '/mypage/faq/preview-expanded' },
    ],
    sourceFiles: ['src/app/mypage/faq/page.tsx', 'src/app/mypage/faq/[preview]/page.tsx'],
  },
  '187': {
    route: '/mypage/inquiries/preview-list',
    defaultStateLabel: '목록 있음',
    previewRoutes: [{ label: '없음', href: '/mypage/inquiries' }],
    sourceFiles: [
      'src/app/mypage/inquiries/page.tsx',
      'src/app/mypage/inquiries/[preview]/page.tsx',
    ],
  },
  '189': {
    route: '/mypage/inquiries/new',
    previewRoutes: [
      { label: '입력 오류', href: '/mypage/inquiries/new/preview-error' },
      { label: '주문 선택 안내', href: '/mypage/inquiries/new/preview-order-required' },
      {
        label: '첨부 방법 선택 (모바일)',
        href: '/mypage/inquiries/new/preview-attachment-picker',
      },
      { label: '첨부 형식 오류', href: '/mypage/inquiries/new/preview-attachment-type' },
      { label: '첨부 크기 오류', href: '/mypage/inquiries/new/preview-attachment-size' },
      { label: '첨부 개수 오류', href: '/mypage/inquiries/new/preview-attachment-count' },
      { label: '주문 상품 조회 · 1년', href: '/mypage/inquiries/new/order-products' },
      {
        label: '조회 내역 없음',
        href: '/mypage/inquiries/new/order-products/preview-empty',
      },
    ],
    sourceFiles: [
      'src/app/mypage/inquiries/new/page.tsx',
      'src/app/mypage/inquiries/new/[preview]/page.tsx',
      'src/app/mypage/inquiries/new/order-products/page.tsx',
      'src/app/mypage/inquiries/new/order-products/[preview]/page.tsx',
    ],
  },
  '191': {
    route: '/mypage/reviews',
    previewRoutes: [
      { label: '작성 가능한 리뷰 목록', href: '/mypage/reviews/preview-ready' },
      { label: '작성 가능한 리뷰 목록 없음', href: '/mypage/reviews/preview-empty' },
      { label: '내가 작성한 리뷰', href: '/mypage/reviews/preview-written' },
      { label: '내가 작성한 리뷰 목록 없음', href: '/mypage/reviews/preview-written-empty' },
    ],
    sourceFiles: [
      'src/app/mypage/reviews/page.tsx',
      'src/app/mypage/reviews/preview-ready/page.tsx',
      'src/app/mypage/reviews/preview-written/page.tsx',
      'src/app/mypage/reviews/preview-empty/page.tsx',
      'src/app/mypage/reviews/preview-written-empty/page.tsx',
    ],
  },
  '195': {
    previewRoutes: rewardsPreviews.map(({ label, state }) => ({
      label,
      href: `/mypage/rewards/preview/${state}`,
      group: '회원등급 산정',
    })),
    route: '/mypage/rewards',
    sourceFiles: [
      'src/app/mypage/rewards/page.tsx',
      'src/app/mypage/rewards/preview/[state]/page.tsx',
    ],
  },
  '196': {
    route: '/mypage/coupons',
    previewRoutes: [
      { label: '빈 목록', href: '/mypage/coupons/preview-empty' },
      // 1차 개발 범위 제외: 쿠폰 등록.
      // { label: '등록 오류', href: '/mypage/coupons/preview-error' },
      { label: '임직원 쿠폰 등록 팝업', href: '/mypage/coupons/preview-complete' },
      { label: '임직원 쿠폰', href: '/mypage/coupons/preview-employee' },
    ],
    sourceFiles: [
      'src/app/mypage/coupons/page.tsx',
      'src/app/mypage/coupons/preview-empty/page.tsx',
      'src/app/mypage/coupons/preview-error/page.tsx',
      'src/app/mypage/coupons/preview-complete/page.tsx',
      'src/app/mypage/coupons/preview-detail/page.tsx',
      'src/app/mypage/coupons/preview-employee/page.tsx',
    ],
  },
  '200': {
    route: '/mypage/event-entries',
    defaultStateLabel: '목록 있음',
    previewRoutes: [
      { label: '빈 목록', href: '/mypage/event-entries/preview-empty' },
      { label: '신청 취소 모달', href: '/mypage/event-entries/preview-cancel' },
    ],
    sourceFiles: [
      'src/app/mypage/event-entries/page.tsx',
      'src/app/mypage/event-entries/preview-empty/page.tsx',
      'src/app/mypage/event-entries/preview-cancel/page.tsx',
    ],
  },
  '201': {
    route: '/mypage/profile',
    previewRoutes: [
      { label: '인증번호 입력', href: '/mypage/profile/preview-code-entry' },
      { label: '인증번호 불일치', href: '/mypage/profile/preview-code-mismatch' },
      { label: '인증 만료', href: '/mypage/profile/preview-expired' },
      { label: '비밀번호 변경 완료', href: '/mypage/profile/preview-password-complete' },
      { label: '저장 확인', href: '/mypage/profile/preview-save' },
      { label: '수정 완료', href: '/mypage/profile/preview-save-complete' },
      { label: '본인인증 안내', href: '/mypage/profile/preview-phone-required' },
      { label: '탈퇴 확인', href: '/mypage/profile/preview-withdraw' },
      { label: '탈퇴 완료', href: '/mypage/profile/preview-withdraw-complete' },
      { label: '수정 취소 확인', href: '/mypage/profile/preview-cancel' },
      { label: '비밀번호 입력', href: '/mypage/profile/preview-password' },
      { label: '비밀번호 입력 오류', href: '/mypage/profile/preview-password-error' },
      { label: '비밀번호 변경 확인', href: '/mypage/profile/preview-password-confirm' },
    ],
    sourceFiles: [
      'src/app/mypage/profile/page.tsx',
      'src/app/mypage/profile/preview-edit/page.tsx',
      'src/app/mypage/profile/preview-error/page.tsx',
      'src/app/mypage/profile/preview-code-entry/page.tsx',
      'src/app/mypage/profile/preview-expired/page.tsx',
      'src/app/mypage/profile/preview-password-complete/page.tsx',
      'src/app/mypage/profile/[preview]/page.tsx',
    ],
  },
  '203': {
    route: '/mypage/addresses',
    defaultStateLabel: '목록 있음',
    previewRoutes: [
      { label: '빈 목록', href: '/mypage/addresses/preview-empty' },
      { label: '배송지 삭제 확인', href: '/mypage/addresses/preview-delete' },
    ],
    sourceFiles: [
      'src/app/mypage/addresses/page.tsx',
      'src/app/mypage/addresses/preview-empty/page.tsx',
      'src/app/mypage/addresses/preview-new/page.tsx',
      'src/app/mypage/addresses/preview-edit/page.tsx',
      'src/app/mypage/addresses/preview-error/page.tsx',
      'src/app/mypage/addresses/preview-delete/page.tsx',
    ],
  },
  '206': {
    route: '/support',
    sourceFiles: ['src/app/support/page.tsx'],
  },
  '207': {
    route: '/support/faq',
    defaultStateLabel: '검색 결과 있음',
    previewRoutes: [
      { label: '검색 결과 없음', href: '/support/faq/preview-no-results' },
      { label: '답변 펼침', href: '/support/faq/preview-expanded' },
    ],
    sourceFiles: [
      'src/app/support/faq/page.tsx',
      'src/app/support/faq/preview-no-results/page.tsx',
      'src/app/support/faq/preview-expanded/page.tsx',
    ],
  },
  '208': {
    route: '/support/notices',
    defaultStateLabel: '목록 있음',
    previewRoutes: [{ label: '빈 목록', href: '/support/notices/preview-empty' }],
    sourceFiles: [
      'src/app/support/notices/page.tsx',
      'src/app/support/notices/preview-empty/page.tsx',
    ],
  },
  '209': {
    route: '/support/notices/1',
    sourceFiles: ['src/app/support/notices/[id]/page.tsx'],
  },
  '210': {
    route: '/support/inquiries/preview-list',
    defaultStateLabel: '목록 있음',
    previewRoutes: [{ label: '없음', href: '/support/inquiries' }],
    sourceFiles: [
      'src/app/support/inquiries/page.tsx',
      'src/app/support/inquiries/preview-list/page.tsx',
    ],
  },
  '211': {
    route: '/support/inquiries/new',
    previewRoutes: [
      { label: '입력 오류', href: '/support/inquiries/new/preview-error' },
      { label: '주문 선택 안내', href: '/support/inquiries/new/preview-order-required' },
      {
        label: '첨부 방법 선택 (모바일)',
        href: '/support/inquiries/new/preview-attachment-picker',
      },
      { label: '첨부 형식 오류', href: '/support/inquiries/new/preview-attachment-type' },
      { label: '첨부 크기 오류', href: '/support/inquiries/new/preview-attachment-size' },
      { label: '첨부 개수 오류', href: '/support/inquiries/new/preview-attachment-count' },
      { label: '주문 상품 조회 · 1년', href: '/support/inquiries/new/order-products' },
      {
        label: '조회 내역 없음',
        href: '/support/inquiries/new/order-products/preview-empty',
      },
    ],
    sourceFiles: [
      'src/app/support/inquiries/new/page.tsx',
      'src/app/support/inquiries/new/preview-error/page.tsx',
      'src/app/support/inquiries/new/preview-order-required/page.tsx',
      'src/app/support/inquiries/new/preview-attachment-picker/page.tsx',
      'src/app/support/inquiries/new/preview-attachment-type/page.tsx',
      'src/app/support/inquiries/new/preview-attachment-size/page.tsx',
      'src/app/support/inquiries/new/preview-attachment-count/page.tsx',
      'src/app/support/inquiries/new/order-products/page.tsx',
      'src/app/support/inquiries/new/order-products/preview-empty/page.tsx',
    ],
  },
  '212': {
    route: '/support/store',
    sourceFiles: ['src/app/support/store/page.tsx'],
  },
  '213': {
    defaultStateLabel: '현재 로그인 상태',
    previewRoutes: [
      { label: '로그인 전', href: '/support/member-benefits?preview=logged-out' },
      { label: '로그인 후', href: '/support/member-benefits?preview=logged-in' },
    ],
    route: '/support/member-benefits',
    sourceFiles: ['src/app/support/member-benefits/page.tsx'],
  },
  '216': {
    previewRoutes: [
      { label: '반품 안내', href: '/support/after-sales?tab=product-returns' },
      { label: '상품 반품안내', href: '/support/after-sales?tab=return-cautions' },
    ],
    route: '/support/after-sales',
    sourceFiles: ['src/app/support/after-sales/page.tsx'],
  },
  '217': {
    previewRoutes: [{ label: '의류/용품', href: '/support/care?tab=apparel' }],
    route: '/support/care',
    sourceFiles: ['src/app/support/care/page.tsx'],
  },
  '218': {
    route: '/support/terms?tab=privacy',
    sourceFiles: ['src/app/support/terms/page.tsx'],
  },
  '219': {
    route: '/support/terms',
    sourceFiles: ['src/app/support/terms/page.tsx'],
  },
  '223': {
    route: '/login',
    previewRoutes: [
      { label: '에러 메시지', href: '/login/preview-error' },
      { label: '아이디 저장 도움말', href: '/login/preview-help' },
    ],
    sourceFiles: [
      'src/app/login/page.tsx',
      'src/app/login/preview-error/page.tsx',
      'src/app/login/preview-help/page.tsx',
    ],
  },
  '224': {
    route: '/login/find-account',
    previewRoutes: [
      { label: '입력 오류', href: '/login/find-account/preview-error' },
      { label: '인증번호 입력', href: '/login/find-account/preview-code-entry' },
      { label: '인증 만료', href: '/login/find-account/preview-expired' },
    ],
    sourceFiles: [
      'src/app/login/find-account/page.tsx',
      'src/app/login/find-account/preview-error/page.tsx',
      'src/app/login/find-account/preview-code-entry/page.tsx',
      'src/app/login/find-account/preview-expired/page.tsx',
    ],
  },
  '226': {
    route: '/login/find-account/id-confirmation-modal',
    sourceFiles: ['src/app/login/find-account/id-confirmation-modal/page.tsx'],
  },
  '229': {
    route: '/login/find-account/password-reset',
    previewRoutes: [
      { label: '입력 오류', href: '/login/find-account/password-reset/preview-error' },
      { label: '변경 완료', href: '/login/find-account/password-reset/preview-complete' },
    ],
    sourceFiles: [
      'src/app/login/find-account/password-reset/page.tsx',
      'src/app/login/find-account/password-reset/preview-error/page.tsx',
      'src/app/login/find-account/password-reset/preview-complete/page.tsx',
    ],
  },
  '233': {
    route: '/signup',
    previewRoutes: [{ label: '인증방법 선택', href: '/signup/verify' }],
    sourceFiles: ['src/app/signup/page.tsx', 'src/app/signup/verify/page.tsx'],
  },
  '234': {
    route: '/signup/verify/phone',
    previewRoutes: [
      { label: '필수 동의 오류', href: '/signup/verify/phone/preview-agreement-error' },
      { label: '입력 오류', href: '/signup/verify/phone/preview-error' },
      { label: '인증번호 입력', href: '/signup/verify/phone/preview-code-entry' },
      { label: '인증 만료', href: '/signup/verify/phone/preview-expired' },
    ],
    sourceFiles: [
      'src/app/signup/verify/phone/page.tsx',
      'src/app/signup/verify/phone/preview-error/page.tsx',
      'src/app/signup/verify/phone/preview-code-entry/page.tsx',
      'src/app/signup/verify/phone/preview-expired/page.tsx',
      'src/app/signup/verify/phone/preview-agreement-error/page.tsx',
    ],
  },
  '236': {
    route: '/signup/terms',
    previewRoutes: [
      { label: '필수 동의 오류', href: '/signup/terms/preview-error' },
      { label: '필수 약관 상세', href: '/signup/terms/preview-detail' },
    ],
    sourceFiles: [
      'src/app/signup/terms/page.tsx',
      'src/app/signup/terms/preview-error/page.tsx',
      'src/app/signup/terms/preview-detail/page.tsx',
    ],
  },
  '237': {
    route: '/signup/information',
    previewRoutes: [
      { label: '입력 오류', href: '/signup/information/preview-error' },
      { label: '아이디 중복확인 성공', href: '/signup/information/preview-id-available' },
    ],
    sourceFiles: [
      'src/app/signup/information/page.tsx',
      'src/app/signup/information/preview-error/page.tsx',
      'src/app/signup/information/preview-id-available/page.tsx',
    ],
  },
  '238': {
    route: '/signup/complete',
    sourceFiles: ['src/app/signup/complete/page.tsx'],
  },
  '239': {
    route: '/signup/terms?provider=kakao',
    defaultStateLabel: '카카오톡 가입 약관',
    sourceFiles: ['src/app/signup/terms/page.tsx'],
  },
  '240': {
    route: '/signup/complete?provider=kakao',
    defaultStateLabel: '카카오톡 가입 완료',
    sourceFiles: ['src/app/signup/complete/page.tsx'],
  },
  '241': {
    route: '/signup/terms?provider=naver',
    defaultStateLabel: '네이버 가입 약관',
    sourceFiles: ['src/app/signup/terms/page.tsx'],
  },
  '242': {
    route: '/signup/complete?provider=naver',
    defaultStateLabel: '네이버 가입 완료',
    sourceFiles: ['src/app/signup/complete/page.tsx'],
  },
  '247': {
    route: '/search',
    defaultStateLabel: '검색 결과 있음',
    previewRoutes: [{ label: '검색 결과 없음', href: '/search/preview-no-results' }],
    sourceFiles: ['src/app/search/page.tsx', 'src/app/search/preview-no-results/page.tsx'],
  },
  '248': {
    route: '/preview-not-found',
    routeLabel: '404 (기본)',
    previewRoutes: [{ label: '404 (전체 화면)', href: '/preview-not-found/preview-full-screen' }],
    sourceFiles: [
      'src/app/not-found.tsx',
      'src/app/preview-not-found/page.tsx',
      'src/app/preview-not-found/preview-full-screen/page.tsx',
    ],
  },
  '249': {
    route: '/maintenance',
    routeLabel: '시스템 점검 (기본)',
    previewRoutes: [{ label: '시스템 점검 (전체 화면)', href: '/maintenance/preview-full-screen' }],
    sourceFiles: ['src/app/maintenance/page.tsx', 'src/app/maintenance/preview-full-screen/page.tsx'],
  },
  '250': {
    route: '/service-unavailable',
    routeLabel: '서비스 이용 불가 (기본)',
    previewRoutes: [
      { label: '서비스 이용 불가 (전체 화면)', href: '/service-unavailable/preview-full-screen' },
    ],
    sourceFiles: [
      'src/app/service-unavailable/page.tsx',
      'src/app/service-unavailable/preview-full-screen/page.tsx',
    ],
  },
  '251': {
    route: '/login/account-locked',
    sourceFiles: ['src/app/login/account-locked/page.tsx'],
  },
  '252': {
    route: '/login/find-account/password-reset/preview-complete',
    sourceFiles: [
      'src/app/login/find-account/password-reset/page.tsx',
      'src/app/login/find-account/password-reset/preview-complete/page.tsx',
    ],
  },
  '253': {
    route: '/login/account-locked/verification',
    previewRoutes: [
      {
        label: '필수 동의 오류',
        href: '/login/account-locked/verification/preview-agreement-error',
      },
      { label: '입력 오류', href: '/login/account-locked/verification/preview-error' },
      { label: '인증번호 입력', href: '/login/account-locked/verification/preview-code-entry' },
      { label: '인증 만료', href: '/login/account-locked/verification/preview-expired' },
      { label: '알뜰폰 사업자', href: '/login/account-locked/verification/preview-carriers' },
      { label: '필수 약관', href: '/login/account-locked/verification/preview-required-terms' },
      { label: '선택 약관', href: '/login/account-locked/verification/preview-optional-terms' },
      {
        label: '이전 약관 선택',
        href: '/login/account-locked/verification/preview-previous-terms',
      },
    ],
    sourceFiles: [
      'src/app/login/account-locked/verification/page.tsx',
      'src/app/login/account-locked/verification/preview-error/page.tsx',
      'src/app/login/account-locked/verification/preview-code-entry/page.tsx',
      'src/app/login/account-locked/verification/preview-expired/page.tsx',
      'src/app/login/account-locked/verification/preview-agreement-error/page.tsx',
      'src/app/login/account-locked/verification/preview-carriers/page.tsx',
      'src/app/login/account-locked/verification/preview-required-terms/page.tsx',
      'src/app/login/account-locked/verification/preview-optional-terms/page.tsx',
      'src/app/login/account-locked/verification/preview-previous-terms/page.tsx',
    ],
  },
  '254': {
    route: '/login/account-locked/complete',
    sourceFiles: ['src/app/login/account-locked/complete/page.tsx'],
  },
  '256': {
    route: '/signup/information/preview-marketing-consent',
    sourceFiles: [
      'src/app/signup/information/page.tsx',
      'src/app/signup/information/preview-marketing-consent/page.tsx',
    ],
  },
  '258': {
    previewRoutes: [
      { label: '목록 있음', href: '/running/running-session' },
      { label: '빈 목록', href: '/running/running-session/preview-empty' },
    ],
    sourceFiles: [
      'src/app/running/running-session/page.tsx',
      'src/app/running/running-session/preview-empty/page.tsx',
    ],
  },
  '259': {
    previewRoutes: [
      { label: '신청 가능', href: '/running/running-session/yeouido-night' },
      { label: '모집 마감', href: '/running/running-session/bukhansan-trail' },
      { label: '신청 예정', href: '/running/running-session/inwangsan-trail' },
      { label: '러닝세션 신청 확인 팝업', href: '/running/running-session/preview-application' },
      {
        label: '러닝세션 신청 완료 팝업',
        href: '/running/running-session/preview-application-complete',
      },
      {
        label: '미성년자 신청 제한 팝업',
        href: '/running/running-session/preview-application-underage',
      },
      {
        label: '모집 마감 안내 팝업',
        href: '/running/running-session/preview-application-closed',
      },
      { label: '신청완료 상세', href: '/running/running-session/preview-application-registered' },
    ],
    sourceFiles: [
      'src/app/running/running-session/[sessionId]/page.tsx',
      'src/app/running/running-session/preview-application/page.tsx',
      'src/app/running/running-session/preview-application-complete/page.tsx',
      'src/app/running/running-session/preview-application-underage/page.tsx',
      'src/app/running/running-session/preview-application-closed/page.tsx',
      'src/app/running/running-session/preview-application-registered/page.tsx',
    ],
  },
  '260': {
    route: '/support/size-guide',
    sourceFiles: ['src/app/support/size-guide/page.tsx'],
  },
};
const productConnections: Record<'listing' | 'detail', ScreenConnection> = {
  listing: {
    defaultStateLabel: '일반 상품 목록',
    previewRoutes: [
      { label: '조건 결과 없음', href: '/products/preview-no-results' },
      { label: '품절 표시 예시', href: '/products/preview-sold-out' },
    ],
    sourceFiles: [
      'src/app/products/page.tsx',
      'src/app/products/preview-no-results/page.tsx',
      'src/app/products/preview-sold-out/page.tsx',
    ],
  },
  detail: {
    defaultStateLabel: '신발 · 상품문의 접힘',
    previewRoutes: [
      ...productDetailPreviews.map(({ state, label }) => ({
        label,
        href: `/products/pdp-preview/${state}`,
      })),
      { label: '옵션 입고 알림', href: '/products/preview-restock' },
      {
        label: '신발 · 상품문의 없음',
        href: '/products/preview-empty-inquiries#product-inquiries',
      },
      { label: '사이즈 미선택 오류', href: '/products/preview-options-required' },
    ],
    sourceFiles: [
      'src/app/products/[id]/page.tsx',
      'src/app/products/pdp-preview/[state]/page.tsx',
      'src/app/products/[id]/productDetailPreviews.ts',
      'src/app/products/preview-empty-inquiries/page.tsx',
      'src/app/products/preview-options-required/page.tsx',
      'src/app/products/preview-restock/page.tsx',
    ],
  },
};
export function isScreenDeleted(screen: ScreenDefinition) {
  return screen.note.replace(/상품\s*삭제/g, '').includes('삭제');
}
function getRegisteredConnection(screen: ScreenDefinition): ScreenConnection {
  if (isScreenDeleted(screen)) return { sourceFiles: [] };
  const connection = connections[screen.iaNumber];
  if (connection) {
    const inquirySectionRoute = connection.route?.replace(/^\/mypage\//, '/support/');
    const group =
      inquirySectionRoute === '/support/inquiries/new'
        ? 'form'
        : inquirySectionRoute === '/support/inquiries/preview-list'
          ? 'list'
          : undefined;
    if (!group) return connection;
    const isMyPage = connection.route?.startsWith('/mypage/');
    const additionalPreviews: NonNullable<ScreenConnection['previewRoutes']> = (
      group === 'list' ? inquiryListPreviews : inquiryFormPreviews
    ).map(({ label, href }) => ({
      label,
      href,
    }));
    if (group === 'form') {
      additionalPreviews.push({
        label: '주문 상품 조회 · 직접설정',
        href: '/support/inquiries/new/order-products/preview-custom',
      });
    }
    return {
      ...connection,
      previewRoutes: [
        ...(connection.previewRoutes ?? []),
        ...additionalPreviews.map(({ label, href }) => ({
          label,
          href: isMyPage ? href.replace('/support/', '/mypage/') : href,
        })),
      ],
      sourceFiles: isMyPage
        ? connection.sourceFiles
        : [
            ...connection.sourceFiles,
            ...(group === 'list'
              ? ['src/app/support/inquiries/[preview]/page.tsx']
              : [
                  'src/app/support/inquiries/new/[preview]/page.tsx',
                  'src/app/support/inquiries/new/order-products/preview-custom/page.tsx',
                ]),
          ],
    };
  }
  if (screen.screenCode === 'eland_hca_01') {
    const route = getProductListingRoute(getProductListingIaKey(screen.iaNumber));
    if (route?.startsWith('/products/featured/')) {
      const [gender, , listing] = screen.depths;
      return {
        route,
        defaultStateLabel: `${gender} · ${listing.toLowerCase() === 'best' ? 'Best' : 'New'}`,
        sourceFiles: ['src/app/products/featured/[gender]/[listing]/page.tsx'],
      };
    }
    return { ...productConnections.listing, route };
  }
  if (screen.screenCode === 'eland_hca_02') {
    if (screen.iaNumber === 43 || screen.iaNumber === 100) {
      return {
        ...productConnections.detail,
        defaultStateLabel: '양말 기본',
        route: '/products/pdp-preview/socks',
      };
    }
    return { ...productConnections.detail, route: '/products/shoe-1' };
  }
  return { sourceFiles: [] };
}
/** [ 개발팀 바인딩 ] 현재는 준비된 표시 데이터와 고정 상태의 마크업입니다. 입력·선택·열람·열기/닫기만 로컬로 처리하며 인증·조회·저장·삭제·결제·완료 전환은 실행하지 않습니다. 실제 콘텐츠 연결 소유자가 표시 모델과 식별자·입력/선택 payload, 요청 중/실패/성공/재시도 및 응답 갱신을 별도로 구현해야 합니다. */
const resolvedSourceFiles = new Map<string, string[]>();

const bindingFiles = new Set(sourceGraph.bindingFiles);

const graph: Record<string, string[]> = sourceGraph.imports;

const routeSourceFiles = new Map<string, string[]>();

const pageFiles = Object.keys(graph).filter(
  (file) => /^src\/app\/.*\/page\.[jt]sx?$/.test(file) || file === 'src/app/page.tsx',
);

function resolveSourceFiles(roots: string[], includePrivateComponents = false) {
  const key = String(includePrivateComponents) + ':' + roots.join('\n');
  const cached = resolvedSourceFiles.get(key);
  if (cached) return cached;
  const visited = new Set<string>();
  const files: string[] = [];
  const pending = [...roots];
  for (let index = 0; index < pending.length; index++) {
    const file = pending[index];
    if (visited.has(file) || !Object.hasOwn(graph, file)) continue;
    visited.add(file);
    if (
      roots.includes(file) ||
      bindingFiles.has(file) ||
      (includePrivateComponents && file.includes('/_components/'))
    )
      files.push(file);
    if (file === 'src/context/ShopShell.tsx' && !roots.includes(file)) continue;
    pending.push(...graph[file]);
  }
  resolvedSourceFiles.set(key, files);
  return files;
}

/** [ 개발팀 바인딩 ] IA 관리 소유자가 상태 URL별 진입점과 해당 화면의 인계 파일을 표시합니다.
 * 생성된 import 그래프를 사용하며 query/hash 상태는 같은 진입점을 공유합니다. 런타임 요청은 없습니다.
 */
export function getRouteSourceFiles(connection: ScreenConnection, href?: string): string[] {
  if (!href) {
    const previewFiles = new Set(
      (connection.previewRoutes ?? []).flatMap((preview) =>
        getRouteSourceFiles(connection, preview.href),
      ),
    );
    return connection.sourceFiles.filter((file) => !previewFiles.has(file));
  }
  const pathname = new URL(href, 'https://ia.local').pathname;
  const cached = routeSourceFiles.get(pathname);
  if (cached) return cached;
  const segments = pathname.split('/').filter(Boolean);
  const matches = pageFiles.flatMap((file) => {
    const parts = file
      .replace(/^src\/app\//, '')
      .replace(/page\.[jt]sx?$/, '')
      .split('/')
      .filter((part) => part && !part.startsWith('(') && !part.startsWith('@'));
    let cursor = 0;
    let score = 0;
    for (const part of parts) {
      if (/^\[\[\.\.\..+\]\]$/.test(part)) {
        cursor = segments.length;
        continue;
      }
      if (/^\[\.\.\..+\]$/.test(part)) {
        if (cursor >= segments.length) return [];
        cursor = segments.length;
        continue;
      }
      if (cursor >= segments.length) return [];
      if (part.startsWith('[')) score += 1;
      else if (part === segments[cursor]) score += 10;
      else return [];
      cursor += 1;
    }
    return cursor === segments.length ? [{ file, score }] : [];
  });
  const bestScore = Math.max(...matches.map(({ score }) => score));
  const roots = matches.filter(({ score }) => score === bestScore).map(({ file }) => file);
  const files = resolveSourceFiles(roots);
  routeSourceFiles.set(pathname, files);
  return files;
}

export function getScreenConnection(screen: ScreenDefinition): ScreenConnection {
  const connection = getRegisteredConnection(screen);
  return { ...connection, sourceFiles: resolveSourceFiles(connection.sourceFiles) };
}

export function getScreenStatePreviews(
  connection: ScreenConnection | undefined,
  defaultLabel = '기본',
): NonNullable<ScreenConnection['previewRoutes']> {
  const previews = (connection?.previewRoutes ?? []).map((preview) => {
    const group = preview.group ?? getScreenPreviewCaseGroup(preview.href);
    return group ? { ...preview, group } : preview;
  });
  return connection?.route
    ? [
        { label: defaultLabel, href: connection.route },
        ...previews.filter(({ href }) => href !== connection.route),
      ]
    : previews;
}

// Only dialogs opened by the route's prepared state are listed; shared imports and closed
// interaction dialogs do not establish a modal state. Keep nested dialogs together.
const stateModalVariants: Readonly<Record<string, readonly ModalDialogVariant[]>> = {
  '/events/bondi-10-coming-soon?preview=phone': ['form'],
  '/events/bondi-10-coming-soon?preview=no-phone': ['form'],
  '/events/bondi-10-coming-soon?preview=phone-error': ['form'],
  '/events/bondi-10-coming-soon?preview=already-applied': ['alert'],
  '/events/bondi-10-coming-soon?preview=closed': ['alert'],
  '/events/bondi-10-coming-soon?preview=complete': ['alert'],
  '/products/pdp-preview/inquiry-form': ['form'],
  '/products/pdp-preview/socks-size-guide': ['sizeGuide'],
  ...Object.fromEntries(
    productDetailPreviews.flatMap((preview) =>
      'notice' in preview
        ? [[`/products/pdp-preview/${preview.state}`, [preview.notice.variant]]]
        : [],
    ),
  ),
  '/launch-calendar/clifton-11-gtx/preview-notification': ['form'],
  '/launch-calendar/clifton-11-gtx/preview-phone-required': ['alert'],
  // CartDialogs and CheckoutStatePreview.
  '/cart/preview-options': ['productOption'],
  '/cart/preview-options-apparel': ['productOption'],
  '/cart/preview-options-apparel-changed': ['productOption'],
  '/cart/preview-limit': ['alert'],
  '/checkout/preview-coupons': ['productSelection'],
  '/checkout/preview-coupon-change': ['confirm'],
  '/checkout/preview-required-fields': ['alert'],
  '/checkout/preview-address-change': ['form'],
  '/checkout/preview-address-edit': ['form'],
  '/checkout/preview-address-new': ['form'],
  // MyPageContent, OrdersPage and their dialog owners.
  '/mypage/preview-logout': ['confirm'],
  '/mypage/orders/preview-cancel-request': ['productSelection'],
  '/mypage/orders/preview-return-request': ['productSelection'],
  '/mypage/orders/preview-tracking': ['tracking'],
  '/mypage/orders/preview-purchase-confirm': ['confirm'],
  '/mypage/orders/preview-delete-confirm': ['confirm'],
  '/mypage/orders/preview-delete-blocked': ['alert'],
  '/mypage/orders/preview-cart-sold-out': ['alert'],
  '/mypage/orders/preview-cart-added': ['alert'],
  '/mypage/coupons/preview-detail': ['detail'],
  '/mypage/coupons/preview-complete': ['alert'],
  '/mypage/event-entries/preview-cancel': ['confirm'],
  '/mypage/addresses/preview-delete': ['confirm'],
  '/mypage/addresses/preview-default-address-confirm': ['confirm'],
  '/mypage/addresses/preview-edit-cancel-confirm': ['confirm'],
  // ProfileContent and ProfileStatePreview select distinct variants for each step.
  '/mypage/profile/preview-code-mismatch': ['alert'],
  '/mypage/profile/preview-expired': ['alert'],
  '/support/inquiries/new/preview-attachment-picker': ['selection'],
  '/mypage/profile/preview-password': ['form'],
  '/mypage/profile/preview-password-error': ['form'],
  '/mypage/profile/preview-password-confirm': ['confirm'],
  '/mypage/profile/preview-password-complete': ['alert'],
  '/mypage/profile/preview-save': ['confirm'],
  '/mypage/profile/preview-save-complete': ['alert'],
  '/mypage/profile/preview-phone-required': ['alert'],
  '/mypage/profile/preview-withdraw': ['confirm'],
  '/mypage/profile/preview-withdraw-complete': ['alert'],
  '/mypage/profile/preview-cancel': ['confirm'],
  // Recovery and phone verification. Ordinary signup expiry is inline, not a modal.
  '/login/account-locked': ['alert'],
  '/login/find-account/id-confirmation-modal': ['confirm'],
  '/login/find-account/password-reset/preview-complete': ['alert'],
  '/login/account-locked/verification/preview-expired': ['alert'],
  '/login/account-locked/verification/preview-carriers': ['terms'],
  '/login/account-locked/verification/preview-required-terms': ['terms'],
  '/login/account-locked/verification/preview-optional-terms': ['terms'],
  '/login/account-locked/verification/preview-previous-terms': ['selection'],
  '/signup/verify/phone/preview-already-registered': ['alert'],
  '/signup/verify/phone/preview-existing-social-account': ['alert'],
  '/signup/verify/phone/preview-existing-social-account?provider=naver': ['alert'],
  '/signup/terms/preview-detail': ['terms'],
  '/signup/information/preview-marketing-consent': ['alert'],
  // InquiryFormStatePreview and InquiryAttachmentPreview.
  '/support/inquiries/preview-attachment': ['image'],
  '/support/inquiries/new/preview-cancel': ['confirm'],
  '/support/inquiries/new/preview-order-required': ['alert'],
  '/support/inquiries/new/order-products': ['orderLookup'],
  '/support/inquiries/new/order-products/preview-empty': ['orderLookup'],
  '/support/inquiries/new/order-products/preview-custom': ['orderLookup'],
  // These PDP option sheets open only in the existing mobile presentation.
  '/products/pdp-preview/options-selected': ['selection'],
  '/products/pdp-preview/options-scroll': ['selection'],
  '/running/running-session/preview-application': ['selection'],
  '/running/running-session/preview-application-complete': ['alert'],
  '/running/running-session/preview-application-underage': ['alert'],
  '/running/running-session/preview-application-closed': ['alert'],
};

/** 지정 STATE URL에서 처음 열리는 모달 유형을 반환합니다. */
export function getScreenStateModalVariants(href: string): readonly ModalDialogVariant[] {
  const stateHref = href.replace(/^\/mypage\/inquiries\//, '/support/inquiries/');
  return stateModalVariants[stateHref] ?? [];
}

export function getScreenModalSearchText(connection: ScreenConnection): string {
  const variants = new Set(
    getScreenStatePreviews(connection).flatMap(({ href }) => getScreenStateModalVariants(href)),
  );
  return Array.from(variants, (variant) => `variant="${variant}"`).join(' ');
}

/** [ 개발팀 바인딩 ] 두 개 이상의 상태 URL이 사용하는 공통 인계 파일은 상위 화면에 표시합니다.
 * page 진입점은 같은 동적 파일을 공유해도 상태 행에 유지하고, _components는 기존 상위 비고를 사용합니다.
 */
export function getSharedStateSourceFiles(connections: readonly ScreenConnection[]): string[] {
  const routes = new Map<string, ScreenConnection>();
  connections.forEach((connection) =>
    getScreenStatePreviews(connection).forEach(({ href }) => {
      if (!routes.has(href)) routes.set(href, connection);
    }),
  );
  const counts = new Map<string, number>();
  routes.forEach((connection, href) =>
    getRouteSourceFiles(connection, href).forEach((file) => {
      if (file.includes('/_components/') || /\/page\.[jt]sx?$/.test(file)) return;
      counts.set(file, (counts.get(file) ?? 0) + 1);
    }),
  );
  return Array.from(counts)
    .filter(([, count]) => count > 1)
    .map(([file]) => file);
}

/** route-private 파일을 상위 IA의 비고에 모으며 상품 목록은 공용 인계 파일도 포함합니다. */
export function getScreenComponentFiles(
  connection: ScreenConnection,
  includeSharedFiles = false,
): string[] {
  return resolveSourceFiles(connection.sourceFiles, true).filter(
    (file) =>
      file.includes('/_components/') || (includeSharedFiles && !/\/page\.[jt]sx?$/.test(file)),
  );
}

/** 현재 필터 결과에 남은 실제 상위 화면이 표시하는 파일만 상속합니다. */
export function getAncestorScreenSourceFiles(
  screen: ScreenDefinition,
  visibleScreens: readonly ScreenDefinition[],
): string[] {
  const path = [...screen.depths];
  while (path.at(-1) === '') path.pop();
  const ancestors = visibleScreens.filter((candidate) => {
    if (isScreenDeleted(candidate)) return false;
    const parentPath = [...candidate.depths];
    while (parentPath.at(-1) === '') parentPath.pop();
    return (
      parentPath.length < path.length && parentPath.every((depth, index) => depth === path[index])
    );
  });
  return Array.from(
    new Set(
      ancestors.flatMap((ancestor) => {
        const connection = getScreenConnection(ancestor);
        const files = getScreenStatePreviews(connection).length
          ? getSharedStateSourceFiles([connection])
          : getRouteSourceFiles(connection).filter(
              (file) => !file.includes('/_components/') && !/\/page\.[jt]sx?$/.test(file),
            );
        return [...getScreenComponentFiles(connection), ...files];
      }),
    ),
  );
}

/** 실제 화면이 없는 분류 행도 직접 하위 화면 둘 이상이 공유하는 파일의 소유자가 됩니다. */
export function getSiblingScreenSourceFiles(
  visibleScreens: readonly ScreenDefinition[],
): Map<string, string[]> {
  const groups = new Map<string, Map<string, number>>();
  visibleScreens.forEach((screen) => {
    if (isScreenDeleted(screen)) return;
    const path = [...screen.depths];
    while (path.at(-1) === '') path.pop();
    path.pop();
    if (path.length < 2) return;
    const key = path.join('|');
    const counts = groups.get(key) ?? new Map<string, number>();
    groups.set(key, counts);
    const connection = getScreenConnection(screen);
    const files = new Set([
      ...getScreenComponentFiles(connection),
      ...connection.sourceFiles.filter((file) => !/\/page\.[jt]sx?$/.test(file)),
    ]);
    files.forEach((file) => counts.set(file, (counts.get(file) ?? 0) + 1));
  });
  return new Map(
    Array.from(groups, ([path, counts]) => [
      path,
      Array.from(counts)
        .filter(([, count]) => count > 1)
        .map(([file]) => file),
    ]),
  );
}
