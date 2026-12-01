// 같은 기능에서 비교할 기존 상태 URL만 폴더에 연결합니다.
const caseGroups = [
  ['상품 유형', '/products/pdp-preview/', ['apparel', 'accessories']],
  [
    '발볼 선택기',
    '/products/pdp-preview/',
    [
      'width-single',
      'width-double',
      'width-double-sold-out',
      'width-triple',
      'width-triple-sold-out',
    ],
  ],
  [
    '상품 문의',
    '/products/',
    [
      'pdp-preview/inquiry-form',
      'pdp-preview/inquiries-expanded',
      'preview-empty-inquiries#product-inquiries',
    ],
  ],
  ['사이즈 재고', '/products/pdp-preview/', ['partial-stock', 'sold-out']],
  [
    '옵션 선택',
    '/products/',
    ['pdp-preview/options-selected', 'pdp-preview/options-scroll', 'preview-options-required'],
  ],
  [
    '입고 알림',
    '/products/',
    [
      'preview-restock',
      'pdp-preview/restock-complete',
      'pdp-preview/restock-confirm',
      'pdp-preview/restock-phone-required',
    ],
  ],
  [
    '러닝세션 모집 상태',
    '/running/running-session/',
    ['yeouido-night', 'bukhansan-trail', 'inwangsan-trail'],
  ],
  [
    '러닝세션 신청',
    '/running/running-session/preview-',
    [
      'application',
      'application-complete',
      'application-underage',
      'application-closed',
      'application-registered',
    ],
  ],
  [
    '입고 알림',
    '/launch-calendar/clifton-11-gtx/',
    ['preview-notification', 'preview-notified', 'preview-phone-required'],
  ],
  ['옵션 변경', '/cart/preview-', ['options', 'options-apparel', 'options-apparel-changed']],
  ['필수 입력 확인', '/checkout/preview-', ['error', 'required-fields']],
  ['쿠폰 적용', '/checkout/preview-', ['coupons', 'coupon-change']],
  ['배송지 추가·수정', '/checkout/preview-', ['address-edit', 'address-new']],
  ['주문 내역 삭제', '/mypage/orders/preview-', ['delete-confirm', 'delete-blocked']],
  ['장바구니 담기', '/mypage/orders/preview-', ['cart-sold-out', 'cart-added']],
  ['접수완료', '/support/inquiries/preview-', ['pending', 'pending-attachments']],
  ['답변완료', '/support/inquiries/preview-', ['answered', 'answered-attachments', 'attachments']],
  ['첨부파일', '/support/inquiries/new/preview-attachment-', ['picker', 'type', 'size', 'count']],
  [
    '주문 상품 조회',
    '/support/inquiries/new/',
    [
      'preview-order-required',
      'order-products',
      'order-products/preview-empty',
      'preview-order-lookup',
      'preview-order-selected',
      'order-products/preview-custom',
    ],
  ],
  ['작성 가능한 리뷰', '/mypage/reviews/preview-', ['ready', 'empty']],
  ['내가 작성한 리뷰', '/mypage/reviews/preview-', ['written', 'written-empty']],
  ['임직원 쿠폰', '/mypage/coupons/preview-', ['complete', 'employee']],
  ['인증번호 확인', '/mypage/profile/preview-', ['code-entry', 'code-mismatch', 'expired']],
  [
    '비밀번호 변경',
    '/mypage/profile/preview-',
    ['password', 'password-error', 'password-confirm', 'password-complete'],
  ],
  ['회원정보 저장', '/mypage/profile/preview-', ['save', 'save-complete']],
  ['회원 탈퇴', '/mypage/profile/preview-', ['withdraw', 'withdraw-complete']],
  ['회원 로그인 상태', '/support/member-benefits?preview=', ['logged-out', 'logged-in']],
  ['반품 안내 탭', '/support/after-sales?tab=', ['product-returns', 'return-cautions']],
  ['인증번호 확인', '/login/find-account/preview-', ['code-entry', 'expired']],
  ['인증번호 확인', '/login/account-locked/verification/preview-', ['code-entry', 'expired']],
  [
    '약관 상세',
    '/login/account-locked/verification/preview-',
    ['required-terms', 'optional-terms', 'previous-terms'],
  ],
  ['인증번호 확인', '/signup/verify/phone/preview-', ['code-entry', 'expired']],
] as const;

const groupByHref = new Map<string, string>(
  caseGroups.flatMap(([group, base, states]) =>
    states.map((state) => [base + state, group] as const),
  ),
);

export function getScreenPreviewCaseGroup(href: string) {
  return groupByHref.get(href.replace(/^\/mypage\/inquiries\//, '/support/inquiries/'));
}
