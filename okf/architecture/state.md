---
type: Architecture
title: '공통 상태와 데모 데이터'
description: '로그인, 장바구니와 목 데이터의 수명 및 제약을 설명한다.'
tags: [react, state, mock-data]
status: draft
updated: '2027-01-01T03:32:06Z'
generated:
  by: codex/gpt-6
  at: '2026-11-02T09:59:35Z'
source_revision: 84b1d96781349d795089b9e2f737aad11a02172d
working_tree_sources:
  - src/styles/typography.ts
  - src/app/layout.tsx
  - src/context/platform.tsx
  - src/context/platform-config.ts
  - src/context/ShopShell.recipe.tsx
  - src/components/catalog/ProductListingPage.tsx
  - src/app/screen-index/screenProgress.ts
  - src/app/support/member-benefits/_components/MemberBenefitsContent.tsx
  - src/app/support/member-benefits/page.tsx
  - src/components/membership/rewards-data.ts
  - src/components/membership/MembershipRewards.tsx
  - src/context/ShopPreviewContext.ts
  - src/context/ShopShell.tsx
  - src/app/checkout/checkout-address-preview.ts
  - src/context/ShopShell.tsx
  - src/types/component-contracts/context-ShopShell.d.ts
  - src/components/common/molecules/ProductCard/ProductCard.tsx
  - src/components/common/molecules/ProductOptionList.tsx
  - src/types/component-contracts/components-common-molecules-ProductCard-ProductCard.d.ts
  - src/app/signup/terms/page.tsx
  - src/app/page.tsx
  - src/components/common/molecules/SupportTabs.tsx
  - src/components/common/molecules/HelpTips.tsx
  - src/app/checkout/_components/CheckoutStatePreview.tsx
  - src/app/mypage/_components/MyPageContent.tsx
  - src/app/mypage/addresses/_components/AddressStatePreview.tsx
  - src/components/common/molecules/PreviousTermsPicker.tsx
  - src/app/signup/terms/_components/SignupTermsContent.tsx
  - src/components/phone-verification/phone-verification.types.ts
  - src/app/checkout/preview-shipping/page.tsx
  - src/app/checkout/preview-delivery-request/page.tsx
  - src/app/mypage/preview-logout/page.tsx
  - src/app/mypage/coupons/preview-employee/page.tsx
  - src/app/mypage/addresses/preview-delete/page.tsx
  - src/app/login/preview-help/page.tsx
  - src/app/signup/terms/preview-detail/page.tsx
  - src/app/login/account-locked/verification/preview-carriers/page.tsx
  - src/app/login/account-locked/verification/preview-required-terms/page.tsx
  - src/app/login/account-locked/verification/preview-optional-terms/page.tsx
  - src/app/login/account-locked/verification/preview-previous-terms/page.tsx
  - src/stories/components/common/molecules/SupportTabs/SupportTabs.stories.tsx
  - src/app/screen-index/sourceGraph.generated.json
  - src/components/phone-verification/PhoneVerificationStatePreview.tsx
  - src/app/signup/terms/_components/SignupTermsStatePreview.tsx
  - src/data/megaMenu.ts
  - src/components/common/organisms/Search/SearchHeader.tsx
  - src/app/mypage/event-entries/_components/RunningSessionEntriesContent.tsx
  - src/app/mypage/rewards/_components/RewardsContent.tsx
  - src/components/membership/rewards-data.ts
  - src/stories/features/mypage/MyPage.Rewards.Web.stories.tsx
  - src/app/mypage/event-entries/_components/RunClubEntriesContent.tsx
  - src/app/mypage/event-entries/eventEntries.data.ts
  - src/app/screen-index/_components/IaStructurePage.tsx
  - src/app/screen-index/screenConnections.ts
  - src/app/login/preview-error/page.tsx
  - src/app/login/_components/LoginContent.tsx
  - src/app/cart/preview-empty/page.tsx
  - src/app/cart/_components/CartDialogs.tsx
  - src/app/cart/_components/CartProductSection.tsx
  - src/app/cart/cart-preview.ts
  - src/context/SupportContentContext.ts
  - src/context/RunClubDataContext.ts
  - src/context/InquiryDataContext.ts
  - src/context/HomeContentContext.ts
  - src/context/AccountFlowContext.tsx
  - src/context/RoutePreview.tsx
  - src/context/CheckoutContext.ts
  - src/app/checkout/_components/CheckoutForm.tsx
  - src/app/checkout/_components/CheckoutDiscountSummary.tsx
  - src/app/checkout/_components/CheckoutShipping.tsx
  - src/stories/features/binding/Binding.stories.tsx
  - src/stories/features/binding/DesignBinding.stories.tsx
  - src/context/PhoneVerificationContext.ts
  - src/context/ProductListingContext.ts
  - src/context/MyPageDataContext.ts
  - src/context/OrdersContext.ts
  - src/context/InquiryPreviewContext.ts
  - src/context/RunClubSessionContext.ts
  - src/hooks/useRecentSearches.ts
  - src/components/common/atoms/Button.tsx
  - src/context/
  - eslint.config.js
  - src/context/MyPageInitialState.ts
  - src/stories/features/mypage/MyPagePreview.tsx
  - src/stories/features/mypage/MyPageRoutePreview.tsx
  - .codex/skills/component-reusability/SKILL.md
  - .codex/skills/component-reusability/references/page-ownership.md
  - src/components/cart/CartContent.tsx
  - src/components/cart/CartOrderActions.tsx
  - src/stories/features/cart/CartPage.mobile.stories.tsx
  - src/stories/features/cart/CartPage.scenarios.tsx
  - src/components/common/molecules/FormActionGroup/FormActionGroup.tsx
  - src/components/mypage/AddressEditor.tsx
  - src/components/mypage/AddressList.tsx
  - src/components/mypage/ProfileEditForm.tsx
  - src/components/mypage/ProfileField.tsx
  - src/components/mypage/ProfileReadView.tsx
  - src/types/mypage-address.types.ts
  - src/app/mypage/profile/mypage-profile.types.ts
  - src/stories/components/common/molecules/FormActionGroup/FormActionGroup.stories.tsx
  - src/stories/components/common/organisms/OrderRecommendations/OrderRecommendations.stories.tsx
  - src/components/common/atoms/TextInput/TextInput.tsx
  - src/components/common/organisms/OrderRecommendations/OrderRecommendations.tsx
  - src/components/login/LoginActions.tsx
  - src/app/mypage/addresses/page.tsx
  - src/app/mypage/profile/page.tsx
  - src/app/mypage/rewards/page.tsx
  - src/stories/components/common/atoms/TextInput/TextInput.stories.tsx
  - src/components/cart/CartSelectionBar.tsx
  - src/components/cart/CartProductSection.tsx
  - src/components/cart/CartProductList.tsx
  - src/components/cart/CartOptionsContent.tsx
  - src/components/common/molecules/ProductOptionList/ProductOptionList.tsx
  - src/components/common/molecules/ProductOptionSelectors/ProductWidthSelector.tsx
  - src/components/common/molecules/ProductOptionSelectors/ProductOptionSection.tsx
  - src/components/common/molecules/SizeSelector/SizeSelector.tsx

  - src/components/checkout/CheckoutForm.tsx
  - src/components/checkout/CheckoutContent.tsx
  - src/components/checkout/CheckoutAgreement.tsx
  - src/components/checkout/CheckoutAddressFields.tsx
  - src/components/common/organisms/Address/AddressFields.tsx
  - src/components/common/organisms/Address/AddressField.tsx
  - src/app/checkout/checkout-coupons.ts
  - src/components/checkout/CheckoutDiscountSummary.tsx
  - src/stories/features/checkout/CheckoutPage.scenarios.tsx
  - src/app/checkout/page.tsx
  - src/components/checkout/CheckoutPayment.tsx
  - src/components/common/atoms/Wishlist/Wishlist.tsx
  - src/components/common/molecules/OrderProductSummary/OrderProductSummary.tsx
  - src/components/common/molecules/OrderProductSummary/OrderProductSummaryContent.tsx
  - src/components/common/molecules/OrderProductSummary/OrderProductSummaryImage.tsx
  - src/components/common/molecules/AmountRow/AmountRow.tsx
  - src/components/cart/CartItemRow.tsx
  - src/components/cart/CartOptionsDialog.tsx
  - src/stories/features/forms/form-state-audit/account.scenarios.tsx
  - src/stories/features/find-account/FindAccountPage.scenarios.tsx
  - src/stories/features/login/LoginPage.scenarios.tsx
  - src/components/find-account/IdConfirmationModal.tsx
  - src/components/common/molecules/ConfirmDialog/ConfirmDialog.tsx
  - src/components/common/atoms/LoadMoreButton/LoadMoreButton.tsx
  - src/components/common/molecules/PageActionButton/PageActionButton.tsx
  - src/components/mypage/reviews/MyPageReviewLoadMore.tsx
  - src/stories/components/common/atoms/LoadMoreButton/LoadMoreButton.stories.tsx
  - src/components/common/layouts/ContentSection/ContentSection.tsx
  - src/components/common/layouts/CustomerCenterLayout/CustomerCenterLayout.tsx
  - src/components/common/organisms/StoreFinder/StoreResults.tsx
  - src/app/support/notices/page.tsx
  - src/app/support/faq/page.tsx
  - src/app/support/inquiries/page.tsx
  - src/app/support/notices/[id]/page.tsx
  - src/components/checkout/CheckoutComplete.tsx
  - src/stories/components/common/layouts/ContentSection/ContentSection.stories.tsx
  - .codex/skills/component-reusability/references/content-sections.md
  - src/app/support/page.tsx
  - src/components/signup/SignupLayout.tsx
  - src/app/support/after-sales/page.tsx
  - src/components/run-club/RunClubSessionHero.tsx
  - src/components/run-club/RunClubSessionGuideContent.tsx
  - src/components/run-club/RunClubSessionPoster.tsx
  - src/app/login/account-locked/complete/page.tsx
  - src/components/phone-verification/PhoneVerificationAgreements.tsx
  - src/app/support/care/page.tsx
  - src/app/signup/complete/page.tsx
  - src/app/mypage/_components/MyPageProductHistory.tsx
  - src/components/not-found/NotFoundPage.tsx
  - src/components/identity-verification/IdentityVerificationContent.tsx
  - src/components/find-account/PasswordResetContent.tsx
  - src/components/find-account/FindAccountContent.tsx
  - src/components/common/layouts/AccountFormLayout/AccountFormLayout.tsx
  - src/app/mypage/page.tsx
  - src/components/support/SupportContactCard.tsx
  - src/components/signup-registration/RegistrationAdditionalFields.tsx
  - src/components/product/ProductDetailDeliverySection.tsx
  - src/stories/features/mypage/MyPageRoutePreview.tsx
  - src/components/checkout/CheckoutSummary.tsx
  - src/components/common/organisms/MyPage/EmployeeCoupons.tsx
  - src/components/product/ProductSupportLink.tsx
  - src/components/product/ProductDetailAfterSalesContent.tsx
  - src/components/common/organisms/MyPage/CouponManager.tsx
  - src/components/product/ProductInformation.tsx
  - src/components/signup-terms/SignupTermsDetail.tsx
  - src/components/run-club/RunClubHeader.tsx
  - src/components/run-club/RunClubSessionCard.tsx
  - src/components/phone-verification/PhoneVerificationDetailDialog.tsx
  - src/components/mypage/MyPageWithdrawalDialog.tsx
  - src/components/find-account/PasswordResetCompleteModal.tsx
  - src/components/account-locked/AccountLockedContent.tsx
  - src/components/find-account/PasswordResetField.tsx
  - src/components/find-account/FindAccountIdentityFields.tsx
  - src/components/find-account/FindAccountCodeFields.tsx
  - src/components/phone-verification/VerificationCodeFields.tsx
  - src/components/phone-verification/PhoneInformationFields.tsx
  - src/components/signup-registration/RegistrationEmailFields.tsx
  - src/components/signup-registration/RegistrationPreferenceRow.tsx
  - src/app/cart/page.tsx
  - src/components/cart/CartDialogs.tsx
  - src/components/cart/CartLimitDialog.tsx
  - src/components/checkout/CheckoutShipping.tsx
  - src/components/checkout/CheckoutDeliveryRequest.tsx
  - src/stories/features/cart/CartPage.stories.tsx
  - src/app/cart/cart-item.ts
  - src/app/login/find-account/page.tsx
  - src/components/login/LoginForm.tsx
  - src/components/login/RememberIdHelp.tsx
  - src/context/ShopShell.tsx
  - src/mocks/cartDisplay.ts
  - src/components/common/layouts/OrderPageLayout/OrderPageLayout.tsx
  - src/components/checkout/CheckoutLayout.tsx
  - src/components/common/layouts/AccountPageLayout/AccountPageLayout.tsx
  - src/lib/emailValidation.ts
  - src/components/phone-verification/PhoneVerificationContent.tsx
  - src/lib/passwordValidation.ts
  - src/app/signup/page.tsx
  - src/app/signup/information/page.tsx
  - src/lib/passwordValidation.ts
  - src/hooks/usePhoneVerification.ts
  - src/app/login/page.tsx
  - src/stories/features/login/LoginPage.stories.tsx
  - src/components/login/LoginContent.tsx
  - src/components/login/LoginLayout.tsx
  - src/components/login/LoginMembership.tsx

sources:
  - id: figma-hoka-design-system
    resource: https://www.figma.com/design/0dCBZJvU7aacxImQTV843M/HOKA-design-system-v1.0
    title: 'HOKA design system v1.0'
  - id: src-shared-shopshell-tsx
    resource: https://github.com/nalpari/hoka-fo-pub/blob/b3f7243062b500eb4909961667ad142cc368ff91/src/shared/ShopShell.tsx
    title: 'src/context/ShopShell.tsx'
  - id: src-shared-context-platform-tsx
    resource: https://github.com/nalpari/hoka-fo-pub/blob/b3f7243062b500eb4909961667ad142cc368ff91/src/shared/context/platform.tsx
    title: 'src/context/platform.tsx'
  - id: src-shared-features-login-loginpage-tsx
    resource: https://github.com/nalpari/hoka-fo-pub/blob/b3f7243062b500eb4909961667ad142cc368ff91/src/shared/features/login/LoginPage.tsx
    title: 'src/app/login/page.tsx'
  - id: src-mocks-products-ts
    resource: https://github.com/nalpari/hoka-fo-pub/blob/b3f7243062b500eb4909961667ad142cc368ff91/src/mocks/products.ts
    title: 'src/mocks/products.ts'
  - id: src-app-cart-page-tsx
    resource: https://github.com/nalpari/hoka-fo-pub/blob/b3f7243062b500eb4909961667ad142cc368ff91/src/app/cart/page.tsx
    title: 'src/app/cart/page.tsx'
---

## PC 내비게이션 상하 여백

PC 메가메뉴 콘텐츠의 상하 패딩은 각각 56px이다. 출처는 HKIT-3904 사용자 첨부와 `src/context/ShopShell.tsx` 작업 트리다.

## 모바일 메뉴 2depth 제목 크기

모바일 메뉴 2depth 카테고리 제목은 20px의 `h8B`를 사용한다. 출처는 HKIT-3903 사용자 첨부와 `src/context/ShopShell.tsx` 작업 트리다.

## 상품 상세 푸터 하단 여백

상품 상세의 모바일 고정 구매 바가 있는 경우에만 공통 푸터의 하단 패딩에 고정 바 높이와 안전 영역을 더한다. Top 버튼은 고정 바 위로 16px 띄우며 안전 영역을 함께 반영한다. 다른 화면의 푸터와 Top 버튼은 기존 위치를 유지한다. 출처는 사용자 요청과 `src/context/ShopShell.recipe.tsx`, `src/app/products/[id]/_components/ProductDetailContent.tsx` 작업 트리다.

## 푸터 고객센터 안내 표시

2026-12-29 박규진 기획자 요청에 따라 `src/context/ShopShell.tsx`의 공통 푸터는 `onlineStoreContact`에서 온라인 스토어 문의 전화와 운영시간, 점심시간, 휴무일을 읽는다. 제품 및 매장 문의 전화는 푸터에서 계속 제외한다. [온라인 고객센터 안내](support-design.md#온라인-고객센터-운영시간과-문의-순서-2026-12-29)

## 모바일 공통 상단 띠배너 높이 (2026-12-14)

`HeaderPromotionBanner`는 플랫폼별 `--layout-promotion-banner-height`를 사용한다. 모바일은 44px, PC는 50px이다. 띠배너 아래 내비게이션에는 별도 헤더 높이 변수 52px·88px을 사용한다. 출처는 `ShopShell.tsx`와 `global.scss` 작업 트리다. [HKIT-3819](https://hokakorea.atlassian.net/jira/browse/HKIT-3819)

홈을 Chromium에서 실측했다. 320px·375px·1024px에서 띠배너 44px과 내비게이션 52px, 1025px·1440px에서 50px과 88px을 확인했다. 다섯 폭 모두 두 영역이 맞닿고 띠배너 링크는 배너 안에 표시됐다.

## PC GNB 로그인·계정·장바구니 이동 후 포커스 (2026-12-10)

PC 메가메뉴가 열린 상태에서 헤더의 로그인 텍스트 링크, 계정 아이콘 또는 장바구니 아이콘으로 같은 탭에서 이동하면 `SiteHeader`가 메뉴를 닫는다. `AppLayout`은 목적지 경로가 반영된 뒤 해당 화면의 `main`에 포커스를 준다. 이미 같은 경로라면 현재 본문에 포커스를 준다. `main`에 필요한 경우 설정하는 `tabIndex=-1`은 일반 Tab 순서에 본문 자체를 추가하지 않는다.

출처는 사용자 제보와 `src/context/ShopShell.tsx` 작업 트리다. Codex가 2026-12-10 PC Chromium 1420px에서 로그인 상태의 마이페이지·장바구니, 비로그인 상태의 로그인 텍스트·계정 아이콘·장바구니, 현재 장바구니 링크의 재실행을 마우스와 키보드로 확인했다. 실행 후 펼쳐진 메뉴는 0개였고 각 화면의 `main`에 포커스가 잡혔다. 로그인 화면에서 이어서 누른 Tab은 아이디 입력란으로 이동했다.

## PC GNB 카테고리 호버 밑줄 (HKIT-3879)

PC GNB의 주요 메뉴 밑줄은 각 버튼 양 끝에서 6px씩 안쪽에 배치한다. 높이 4px의 파란 선은 호버·키보드 포커스·활성 상태에 공통으로 적용한다. 출처는 [HKIT-3879 첨부 화면](https://hokakorea.atlassian.net/jira/browse/HKIT-3879)과 `src/context/ShopShell.recipe.tsx` 작업 트리다.

2026-12-16 Codex는 Chrome 1440px에서 남성·여성·신발 밑줄 약 54.41px, 스토리 밑줄 약 69.59px와 각 버튼의 좌우 여백 6px을 실측했다. 키보드 포커스로 밑줄이 표시되고 Escape로 메뉴가 닫히는 동작과 390px에서 모바일 전체 메뉴가 열리는 동작을 확인했다.

## PC GNB 카테고리 행 정렬 (2026-12-11)

PC 메가메뉴의 카테고리 제목과 하위 항목에 각각 최소 높이 24px을 적용하고 행 안에서 내용을 수직 중앙에 정렬한다. 제목의 글꼴·크기·굵기를 유지하고 줄높이를 24px로 통일해 하위 목록의 시작을 맞춘다. 제목 아래와 하위 항목 사이는 기존 20px 간격을 사용한다. 줄바꿈되는 하위 항목은 내용에 맞춰 늘어난다.

출처는 사용자 브라우저 코멘트와 첨부 화면, `src/context/ShopShell.tsx` 및 `src/context/ShopShell.recipe.tsx` 작업 트리다.

Chromium 1440px에서 남성·여성·신발·스토리의 제목 높이와 첫 하위 항목의 시작선을 확인했다. 남성·여성·신발의 한 줄 항목은 모두 24px이고, 스토리의 두 줄 항목은 48px로 표시됐다. 390px에서 모바일 메뉴가 열리고 PC 패널이 렌더링되지 않음을 확인했다.

## PC GNB 카테고리 세로 간격 (2026-12-09)

PC 메가메뉴에서 카테고리 제목과 첫 링크 사이, 각 하위 링크 사이의 세로 간격은 20px이다. `ShopShell.tsx`의 `MegaMenuList`에 Panda 간격 토큰 `5`를 적용한다. 출처는 [HKIT-3771 첨부 화면](https://hokakorea.atlassian.net/jira/browse/HKIT-3771)과 `src/context/ShopShell.tsx` 작업 트리다.

Codex가 2026-12-09 Chromium 1440px에서 Men·Women·Shoes·Story의 두 세로 간격을 20px로 실측했다. 390px에서 모바일 전체메뉴가 열리고 PC 패널이 렌더링되지 않는 것도 확인했다.

## PC GNB 회원과 장바구니 아이콘 간격 (2026-12-08)

`ShopShell.tsx`의 `HeaderTools`에서 회원과 장바구니 아이콘을 내부 `HStack`으로 묶는다. 바깥 그룹의 `headerUtilityLinks` 레시피는 첫 번째 자식인 아이콘 그룹에 가로 간격 4px과 모바일 6px을 적용한다. PC 비로그인 장바구니와 로그인·회원가입 링크 사이는 바깥 `HStack`의 16px 간격을 따른다. 메가메뉴를 연 상태에서 회원·장바구니 링크를 선택하면 기존 이동 콜백으로 메뉴를 닫고 목적지의 본문으로 포커스를 이동한다.

2026-12-10 Chromium에서 1440px·1025px의 아이콘 간격 4px, 1024px·390px의 간격 6px을 확인했다. 바깥 그룹 간격은 네 화면 폭에서 모두 16px로 계산됐다.

전달 브랜치의 충돌 해소 후 같은 네 화면 폭에서 간격을 재확인했다. PC 1440px에서 Men 메뉴를 열어 장바구니로 이동하면 메뉴가 닫히고 `/cart`의 `main`으로 포커스가 이동했다.

출처는 [HKIT-3761 첨부 화면](https://hokakorea.atlassian.net/browse/HKIT-3761)과 `src/context/ShopShell.tsx` 작업 트리다. Codex가 2026-12-08 Chromium에서 PC 1440px의 로그인·비로그인 상태와 모바일 390px의 로그인 상태를 확인했다. 두 아이콘 링크의 클릭 영역은 34×36px이었다. 뷰포트 1025px와 1024px에서도 각각 4px와 6px를 확인했다.

## PC 메가메뉴 썸네일 클릭 영역 (2026-12-08)

PC 메가메뉴 그리드의 광고 링크는 행의 시작에 맞춰 썸네일과 동일한 358×358px의 클릭 영역을 사용한다. 메뉴 항목 열이 더 길어도 광고 링크가 행 높이만큼 늘어나지 않는다.

첨부 화면과 `src/context/ShopShell.recipe.tsx` 작업 트리를 근거로 기록했다. Chromium PC 1440px에서 Men·Women·Shoes·Story의 링크와 썸네일 크기 일치, 썸네일 아래 여백에서 링크가 잡히지 않음, Tab 포커스 테두리와 Story 광고 링크 이동을 확인했다. 모바일 390px에서는 광고 링크와 썸네일이 같은 정사각형 영역을 사용함을 확인했다.

## GNB 신발과 액티비티 활성 표시 (2026-12-01)

PC 메가메뉴의 현재 링크는 경로와 정렬한 쿼리 키를 비교하며 `aria-current="page"`로 표시한다. 신발 활동 링크는 `menu=footwear`를 포함하고 액티비티 링크는 기존 주소를 쓴다. 활성 상태는 굵기 700만 적용해 기본 16px·24px 행간을 유지한다. Chromium PC 1440px에서 Women의 두 로드 러닝 링크를 왕복해 한 링크씩 활성화되는지, 상품 상세 링크 목록과 글자 크기·행간이 유지되는지 확인했다. 쿼리 순서를 바꾼 직접 진입도 확인했다.

출처는 사용자 첨부 화면과 작업 트리의 `ShopShell.tsx`, `ShopShell.recipe.tsx`, `megaMenu.ts`다. 기록은 Codex, 2026-12-01T05:58:15+00:00.

## 러닝 가이드의 스토리 GNB 활성 표시 (2026-12-11)

PC GNB는 `/explore/guides/` 아래에서 기존 메뉴 데이터와 현재 경로를 대조한다. 로드·트레일 러닝 가이드 경로가 일치하면 스토리 트리거와 해당 링크의 현재 상태를 표시한다. [가이드 경로와 IA 연결](routing.md#로드트레일-러닝-가이드-2026-12-11)

## Featured 목록의 GNB 활성 표시 (2026-12-01)

PC 헤더는 현재 경로가 GNB에 등록된 MEN·WOMEN Featured Best·New 주소와 일치할 때 해당 메뉴를 현재 위치로 표시한다. 열린 메가메뉴가 있으면 그 메뉴의 밑줄을 표시하고 닫으면 현재 경로의 밑줄이 돌아온다. `aria-current`는 현재 경로를, `aria-expanded`는 메뉴 패널의 열림을 표시한다. 출처는 `ShopShell.tsx` 작업 트리다.

## 공통 Back to Top의 표시 상태 (2026-11-16)

`ShopShell`은 모든 공통 셸 화면에 공통 Back to Top을 렌더링하고, `BackToTop` atom이 표시 상태를 로컬로 소유한다. 문서 높이가 뷰포트의 1.5배 이상이고, 현재 위치가 반 뷰포트보다 아래이면서 사용자가 위로 스크롤할 때만 표시한다. 아래로 이동하거나 상단 복귀를 시작하면 숨긴다. 클릭은 reduced-motion 환경을 존중해 최상단으로 이동하며, API·인증·저장·표시 데이터 계약을 만들거나 바꾸지 않는다.

Figma Back To Top 컴포넌트의 56px 흰색 원형, 4px/16px 그림자, 12px `Top` 레이블 및 18px 위쪽 화살표를 적용한다. 모바일에서는 기존 플랫폼 조건으로 하단·우측 여백을 16px으로 조정한다. 출처: [HOKA design system v1.0](https://www.figma.com/design/0dCBZJvU7aacxImQTV843M/HOKA-design-system-v1.0), `src/components/common/atoms/BackToTop.tsx`, `src/context/ShopShell.tsx` 작업 트리, Codex, 2026-11-16T01:01:50Z.

## 헤더 메뉴 항목 강조 (2026-11-13)

데스크탑 메뉴 항목은 마우스를 올리거나 누르는 동안, 키보드 포커스 또는 현재 경로에 해당할 때 글자 굵기 700을 사용한다. 메뉴의 기존 링크와 경로 판정은 유지한다. 링크 상태에 따른 굵기는 메뉴 레이블의 Typography에서 지정하고 현재 경로 강조와 합친다. 출처: `src/context/ShopShell.tsx` 작업 트리, Codex, 2026-11-13. 브라우저에서 일반 항목의 hover 굵기 700과 검정색을 확인했다.

## Typography variant 정리의 상태 경계 (2026-10-27)

Typography의 화면 전용 variant를 표준 heading/body scale로 바꾼 변경은 표시 계층에 한정된다. 선택·필터·문의·상품·세션·장바구니 데이터와 상태 흐름은 변경하지 않았다. 관련 컴포넌트 사용처는 UI 아키텍처 문서의 Typography 전용 variant 표준화 항목에 기록했다.

2026-11-13: `body3/body4`의 반복 Medium·Semibold 호출을 고정 variant로 치환했지만, conditional weight 다섯 곳과 화면별 상태 판정은 유지했다. `ShopShell`을 포함한 호출부의 메뉴·장바구니·주문 상태와 데이터 흐름은 변경하지 않는다. 출처: `src/components/common/atoms/Typography.tsx`, 관련 호출부 작업 트리, Codex.

# 공통 상태와 데모 데이터

## 상단 메뉴 한영 글꼴 (2027-01-01)

`HeaderMegaMenuNavigation`은 한글 `b3S`(600)와 영문 `b3M`(500)을 사용한다. `MenuDrawerShoppingLinks`는 모두 `h8`로 표시하고 한글에만 기존 800 굵기를 적용한다. HOKA에 600·800 파일이 없어 영문은 각각 Medium 500·Bold 700을 사용한다. 하위 메뉴 타이포그래피는 유지한다. Chromium PC 1440px와 모바일 375px에서 BONDI 10 예시와 한글 메뉴의 크기·굵기 및 글꼴 적용을 확인했다.

## 상단 메뉴 강조색 (2027-01-01)

공통 셸 연결 소유자가 BO의 강조 여부를 `ShopShell`의 `state.highlightedMenuIds`로 전달한다. 기존 카테고리 ID와 모바일 바로가기 ID를 비교하며 값이 없거나 빈 배열이면 강조하지 않는다. 외부 조회와 오류 처리는 연결 소유자에게 있다. Chromium에서 PC 1440px·모바일 375px의 임시 데이터로 목록 교체, 미등록 ID 무시, 강조 해제를 확인했다.

## 스토리 Partnerships 메뉴 (2026-12-11)

GNB의 PC 메가메뉴와 모바일 드로어는 `src/data/megaMenu.ts`의 항목을 공유한다. `to`가 있는 HOKA x Collaborations는 기본 라우트를 열고, 목적지가 없는 UTMB 항목은 메뉴 안에 이름을 표시한다. 캠페인 탭은 섹션 해시를 따르며 상품·Archive 이동은 공통 Carousel의 화면 상태로 처리한다. [라우팅과 IA 상태](routing.md#hoka-x-collaborations-2026-12-11)

## 검색 패널의 긴 검색어 말줄임 (2026-12-16)

PC·모바일 공통 검색 패널에서 최근·추천·인기 검색어는 각 항목의 가용 너비를 넘으면 한 줄로 말줄임한다. 검색어의 전체 문자열은 검색과 삭제 동작에 전달한다. 최근 검색어의 삭제 버튼과 인기 검색어의 두 열은 긴 문자열에도 해당 영역 안에 배치한다. 출처는 사용자 첨부 화면과 `ShopShell.tsx`, `ShopShell.recipe.tsx` 작업 트리다.

Chromium 1440px·1025px·1024px·375px·320px에서 긴 한글 검색어를 표시해 말줄임, 삭제 버튼 위치, 인기 검색어 두 열과 패널의 가로 스크롤 여부를 확인했다. 1440px·375px에서는 최근 검색어 삭제와 검색 결과 이동도 확인했다. PC에서 최근 검색어와 추천·인기 검색어 열 사이 간격은 16px이며 1440px·1025px에서 실측했다. 모바일은 1024px·375px에서 영역 사이 세로 간격 32px을 확인했다.

## PC 검색 패널 닫기 버튼 위치 (2026-12-16)

PC 검색 패널의 기본 검색어 화면은 높이 76px인 닫기 행 직후에 시작한다. `xmark-large` 아이콘의 18×18px 프레임은 패널 상단에서 49px, 오른쪽에서 32px 떨어진다. 클릭 영역은 36×36px이다. 출처는 Figma `Desktop / Search_최근검색어`의 닫기 행과 `SearchHeader.tsx`, `ShopShell.tsx` 작업 트리다. [HOKA 디자인](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design)

## 공통 검색 패널의 입력 강조 (2026-12-07)

`ShopShell`은 기존 검색어·자동완성·닫기 상태를 사용하며 자동완성의 일치 문자열을 굵게 표시한다. Chromium PC 1920px와 모바일 375px에서 `러닝`을 입력해 일치 글자의 계산 굵기 700을 확인했다. 출처는 `src/context/ShopShell.tsx`다.

닫기 행의 하단선을 PC·모바일 모두 제거했다. 모바일 검색 입력에 포커스가 있을 때 테두리는 2px이며 포커스가 닫기 버튼으로 이동하면 1px이다. Chromium PC 1920px·모바일 375px에서 하단선 0px, 일치 문자열 700과 패널 닫기 동작을 확인했다. 출처는 `SearchHeader.tsx`, `ShopShell.recipe.tsx`와 Figma 검색 공통 피드백이다. [HOKA 디자인 파일](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql)

## 배송지 수정·추가 팝업의 preview seed (2026-11-12)

CheckoutStatePreview의 address-edit/address-new는 기존 CheckoutContent→CheckoutShipping에 initialAddressEditor seed를 전달한다. edit는 공유 fixture의 직장 배송지를 채우고 new는 빈 draft로 시작한다. shippingDraftFromAddress를 클릭 전환과 초기 seed에서 공유하며 폼 JSX를 복제하지 않는다. seed는 최초 마운트용이고 서비스 저장·조회·성공 전환을 실행하지 않는다. [IA와 고정 URL](routing.md#배송지-팝업의-기존-ia-연결과-직접-확인-2026-11-12). 출처: 관련 작업 트리, Codex, 2026-11-12T04:34:19Z.

## 주문서 배송지 목록의 표시 상태 (2026-11-12)

`CheckoutContext.addresses`는 기존 Address 모델의 현재 표시 목록이다. 연결된 context는 매 렌더에서 현재 값을 읽고 preview fixture로 대체하지 않는다. context가 없는 미리보기만 공유 `initialAddresses`를 표시한다. 목록/수정/추가 전환과 입력 draft는 CheckoutShipping에서 소유하고 수정 클릭 때 선택한 항목을 draft로 복사한다. 이후 목록 교체가 편집 중 draft를 덮어쓰는 effect는 없다. 닫으면 목록 상태와 빈 draft로 초기화한다. inline 입력은 기존 initialEditing 표시 seed 또는 savedAddress 부재로 결정하며 기존 배송지 사용 버튼의 별도 editing state와 예시 배송지 복귀 동작은 제거했다. 이 목록은 조회 요청 상태나 저장 계약을 새로 구현한 것이 아니다. 외부 목록 교체·비예시 ID의 실행 검증은 수행하지 않았다. 출처: 해당 작업 트리 소스 검토, Codex, 2026-11-12T04:25:50Z.

## GNB 드롭다운의 마우스 이탈 닫기 (2026-11-12)

PC GNB와 펼쳐진 메뉴 내부에서는 기존 hover 상태를 유지한다. 화면 전체를 덮는 메뉴 배경 overlay도 헤더의 자식이라 헤더 onMouseLeave만으로 아래 본문 이탈을 감지하지 못하므로, MegaMenuPanel의 배경 onMouseEnter에서 기존 onClose를 호출한다. 배경 클릭·헤더 이탈·메뉴 전환·Escape와 모바일 메뉴의 기존 상태 소유권은 유지한다. 1440px 브라우저에서 메뉴 내부 이동 유지, 아래 배경/헤더 위쪽 이동 시 닫기, Men→Women 전환과 Escape 닫기를 실제 포인터/키보드로 확인했다. 출처: src/context/ShopShell.tsx 작업 트리, Codex, 2026-11-12.

## GNB Story와 런칭캘린더 (2026-11-11)

`ShopShell.tsx`의 PC 주요 메뉴는 Men·Women·Shoes·Story 다음에 `/launch-calendar`로 이동하는 Next Link를 표시한다. Story 메가메뉴의 마지막 링크에서 Tab을 누르면 런칭캘린더로 이동하고, 검색창에서 Shift+Tab을 누르면 같은 링크로 돌아온다. 링크에 hover·focus하면 열린 메가메뉴를 닫는다. 모바일 전체메뉴는 기존 런칭캘린더 링크를 재사용하며 공통 메뉴 데이터의 Story 이름을 표시한다.

기존 메뉴와 같은 `body4` 14px, 검정 글자, 높이 58px와 좌우 패딩 18px를 사용한다. PC·모바일에서 메뉴 표시와 런칭캘린더 이동, PC Story 펼침과 키보드 이동을 확인했다. 디자인 원본은 요청 제한으로 수치 대조를 완료하지 못했다. [GNB 디자인 파일](https://www.figma.com/design/soQFEF6eeDjnQP7wY9Q96M/Main---PLP---PDP).

Site Header의 장바구니 개수는 기존 `ShopShell.state.cartCount`에서 읽는다. `ShopShell.tsx`의 `HeaderCartLink`가 개수 배지에 검정 텍스트를 지정하며, 아이콘과 배지의 표시 여부는 기존 개수 계약을 따른다.

`/wh`는 공통 쇼핑 셸을 사용하지 않는다. 다른 경로의 플랫폼 및 쇼핑 상태 소유자는 그대로 유지한다.

## 주문서 저장 배송지 연락처 표시값 (2026-11-02)

당시 `CheckoutContext.savedAddress`에 선택적 `otherPhone` 표시 필드를 추가했고 저장 배송지 FormData 전달용 hidden input을 사용했다. 현재 퍼블리싱 정리에서 주문 submit/FormData 전달을 제거했으며 `otherPhone`은 주소 카드의 표시 데이터로만 남는다. 주문서의 현재 범위는 아래 [주문서 퍼블리싱 상태 경량화](#주문서-퍼블리싱-상태-경량화-2026-11-02)를 따른다.

출처: 작업 트리의 `src/context/CheckoutContext.ts`, `src/app/checkout/_components/CheckoutShipping.tsx`, `src/stories/features/binding/Binding.stories.tsx`, `src/stories/features/binding/DesignBinding.stories.tsx`. API 계약이나 결제 처리 변경은 없다.

## 주문서 금액 표시 데이터 전달 (2026-11-02)

CheckoutContent에는 상품 행만 표시 데이터로 전달한다. 금액 요약은 CheckoutDiscountSummary의 고정 화면 fixture이며 CheckoutContext는 저장 배송지 표시만 선택적으로 제공한다. 쿠폰 선택지는 화면 fixture, 선택값은 로컬 상태다. 주문 총액 산출이나 Context 금액 fallback은 없다.

출처: 작업 트리의 `src/app/checkout/page.tsx`, `src/app/checkout/_components/CheckoutForm.tsx`, `CheckoutDiscountSummary.tsx`, `CheckoutStatePreview.tsx`, `src/context/CheckoutContext.ts`.

## 러닝세션 신청내역 Figma 실측 보정 (2026-10-30)

RunningSessionEntriesContent와 eventEntries.data.ts를 검토했다. fixture 사진 3종을 지정 시안의 마스크 크롭으로 교체하고 세 번째 제목의 문장부호를 시안에 맞췄다. 3건·총 62건·1/10은 준비된 표시 데이터이며 운영 응답·조회 조건·취소 ID·pending/실패/재시도·갱신 책임은 기존 RunningSessionDataContext 계약을 유지한다. Context·서비스 구현은 변경하지 않았다. 비연결 취소 확인은 창만 닫고 목록 3건을 유지한다. 이번 변경은 바인딩 경계를 바꾸지 않으므로 비동기 서비스 시나리오를 다시 검증한 것으로 기록하지 않는다.

출처: [Figma 신청내역 섹션](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design)의 PC·MO·모달, 위 두 작업 트리 파일과 `public/images/mypage/event-entries/`. 작성: Codex, 2026-10-30T08:21:19.889Z; 조사 기준 HEAD `44faf1e5aa491c2506db28d0741e3f27f782ad58`. 기존 개념의 source_revision은 이전 출처로 보존한다.

## ShopShell 타이포 이름 변경 검토 (2026-10-30)

`src/context/ShopShell.tsx`의 기존 16px `heading9` 세 사용처를 `heading10`으로 옮겼다. 표시 크기·기존 타이포 옵션을 보존하고 상태·컨텍스트·요청·탐색·fixture 계약은 변경하지 않았다. 폰트 변수 연결과 크기 매핑은 [공통 UI 기록](ui.md#영문-폰트-연결과-타이포plp-필터-규격-2026-10-30)에 설명한다. 작업 트리 출처: `src/context/ShopShell.tsx`.

## 러닝세션 신청내역의 표시와 정렬 계약 (2026-10-30)

`RunClubEntry`에 선택 필드 `appliedAt`(신청일 표시값)·`canCancel`(서버가 결정한 취소 가능 여부)을 추가했다. 미제공한 기존 호출자는 날짜를 생략하고 `status === '신청완료'`일 때 취소 링크를 표시한다. `entries.onQueryChange`는 기존 category와 선택적인 `sort: 'latest' | 'oldest'`를 받는다. 세션 목록과 상세·신청 계약은 변경하지 않았다.

신청내역 UI는 현재 `items/totalCount/hasMore/pageInfo/pending/error/onRetry`를 직접 읽는다. 연결 소유자가 신청일 기준 정렬·상태 필터·조건 변경 시 페이지 초기화·10건씩 누적·늦은 응답 폐기를 처리한다. 서버 결과를 UI에서 다시 필터하지 않는다. `cancelEntry(entryId)`는 신청 ID를 받아 목록·건수 갱신 후 resolve하며 UI는 그 뒤 모달을 닫는다. 실패는 모달에 유지하고 같은 확인 버튼으로 재시도한다. 더보기와 취소는 서로 다른 요청 상태를 사용한다.

미연결 fixture는 초깃값용 복제 상태가 아닌 명시적 표시 데이터다. 취소 확인은 모달만 닫고 상태를 변경하지 않으며 더보기는 비활성이다. 초기/실패 조회가 빈 목록으로 오인되지 않는 것, 교체된 props 반영과 nonfixture 신청 ID 전달, 취소 pending 중 중복/닫기 방지·실패/재시도/성공과 추가 목록/조회 재시도를 임시 Provider에서 브라우저로 검증했다. 임시 검증 route는 제거했으며 실제 API를 구현하거나 호출하지 않았다.

출처: `src/context/RunClubDataContext.ts`, `src/app/mypage/event-entries/_components/RunClubEntriesContent.tsx`, `src/app/mypage/event-entries/eventEntries.data.ts` 작업 트리. 작성: Codex, 2026-10-30 (Asia/Seoul).

## 장바구니·로그인 서비스 상태 제거 (2026-10-30)

이번 사용자 요청은 아래 과거 기록의 장바구니 계산/저장 및 로그인 인증 흐름을 대체한다. `/cart`는 `useShop`을 구독하지 않고 고정 `cartPreviewRows`와 합계를 사용한다. 체크/수량/관심/옵션 초안은 화면 로컬 상태만 변경하며 삭제·주문·옵션 저장으로 ShopShell을 변경하지 않는다. 옵션 확인은 닫기만 수행한다.

`/login`은 인증 호출·정규식/비밀번호 검증·요청 상태·계정 잠금/성공 이동·저장소 연동을 제거했다. 입력과 아이디 저장 체크는 로컬 확인용이고 폼 제출은 기본 동작만 차단한다. `/login/preview-error`의 오류는 고정 표시다. 당시 ShopShell의 로그인·장바구니 계약은 유지했으나 2026-11-02 [전체 화면 퍼블리싱 인계](#전체-화면-퍼블리싱-인계-2026-11-02)에서 `ShopShell.state`는 읽기 전용 표시값으로 바뀌었다.

## 장바구니 금액 fixture와 로컬 화면 상태 (2026-11-02)

현재 `/cart`는 상품 행 fixture만 화면 컴포넌트에 전달한다. 상품금액·배송비·전체 합계·모바일 선택 상태 금액은 `cartPreviewAmounts`에서 독립적으로 고정 표시하며 선택된 상품이나 수량으로 계산하지 않는다. 체크 선택은 화면 내부 로컬 상태로 동작하고 금액은 갱신하지 않는다. 옵션 dialog 열기 상태는 기본 페이지에 없으며 별도 preview URL의 옵션 draft는 화면 확인용 로컬 상태다. 주문·삭제·옵션 저장 및 장바구니 목록 갱신 상태는 구현하지 않는다. 출처: `src/app/cart/cart-preview.ts`, `src/app/cart/_components/CartProductSection.tsx`, `CartOrderActions.tsx`, `CartModalPreview.tsx`.

## 장바구니 옵션 표시 변경의 상태 영향 없음 (2026-10-27)

`ProductOptionList` 장바구니 배치의 선택 밑줄만 4px로 수정했다. `selectedId`, `aria-pressed`, `onSelect`와 상위 장바구니 선택 상태에는 변경이 없다. 세부 스타일은 [UI 기록](ui.md#장바구니-컬러-선택-밑줄-두께-2026-10-27)에 기록했다.

장바구니 발볼 선택 라벨을 14px로 바꾼 조정도 표시만 변경하며 Radio의 value, disabled 상태와 onValueChange 계약에는 영향이 없다. 상세 범위는 [UI 기록](ui.md#장바구니-발볼-옵션-글자-크기-2026-10-27)에 기록했다.

장바구니 옵션 영역 간격, 발볼 라벨 굵기, 사이즈 칩 크기 조정도 표시만 변경한다. CartOptionsDialog의 초안·저장/취소와 사이즈 선택·품절 판정은 그대로 유지한다. 세부 값은 [UI 기록](ui.md#장바구니-옵션-선택-영역-간격과-크기-2026-10-27)에 기록했다.

## 장바구니 하단 여백 검토 (2026-10-23)

CartOrderActions의 금액/버튼 간격과 CartSupportContact·CartSupportHours·CartSupportInfo의 표현 변경도 검토했다. 선택된 상품 합계·주문 가능 여부·checkoutHref 계산과 문의 링크는 기존과 같고, 안내문·타이포그래피·간격만 보정한다. 수량 선택기는 기존 Base UI NumberField와 onValueChange 계약을 유지하며 공통 아이콘 표시만 변경했다.

작업 트리 CartContent.tsx의 상품이 있는 분기에 모바일 하단 패딩 48px만 추가해 고정 주문 영역과 운영시간 안내의 겹침을 보정했다. 선택·수량·합계·주문 링크·관심상품·옵션 편집 상태의 계산과 수명은 변경하지 않았다. Panda 생성·변경 파일 ESLint/Prettier·타입 검사와 375px 브라우저의 안내 문구 가시 영역을 확인했다. 상세 치수와 출처는 [UI 기록](ui.md#모바일-장바구니-운영시간-가림-보정-2026-10-23)을 참고한다.

## 재사용 적용 후 상태 소유권 (2026-10-21)

CartContent의 금액 표시와 LoginActions의 소셜 버튼만 공용 UI로 대체했다. 합계·선택·로그인·미연결 안내 처리 및 ShopShell/Context의 수명은 변경하지 않았다. OrderRecommendations의 준비된 데이터는 mock fixture가 공급하며 공용 UI는 선택/계산/라우팅 정책을 소유하지 않는다.

마이페이지 배송지의 draft·validation·기본 배송지 지정·삭제와 회원정보의 필드 오류·저장·취소·탈퇴 상태는 기존 페이지에 유지했다. feature 내부 view/editor는 준비된 값과 콜백을 받는다. FormActionGroup은 취소를 제출하지 않으며 실제 제출은 기존 form에 위임한다. compact TextInput의 native name/defaultValue/controlled value/readOnly/disabled 계약을 보존한다.

## 더보기 버튼의 상태 소유권 검토 (2026-10-20)

CouponManager·MyPageReviewLoadMore·FAQ·공지와 PageActionButton/LoadMoreButton을 검토했다. 공통 버튼은 표시와 클릭 전달만 담당한다. 쿠폰의 5개 증가·분류 변경 시 초기화, 리뷰·FAQ·공지의 10개 단위 계산과 기존 노출 조건은 각 화면에 유지하며 상태 모델 변경은 없다. 출처: working_tree_sources의 CouponManager·MyPageReviewLoadMore·LoadMoreButton·PageActionButton과 src/components/features/faq/FaqPage.tsx, src/components/features/notices/NoticesPage.tsx.

## ContentSection footer 이관의 상태 경계 (2026-10-20)

쿠폰 내역 더보기, 프로필 조회/편집, 매장 지도 토글과 고객센터 목록 더보기의 상태·콜백·표시 조건을 유지하고 마무리 액션 노드의 배치 API만 footer로 이전했다. 폼 내부의 인증/저장·회원탈퇴·취소/확인 및 주문/구매 고정 바는 기존 소유권을 유지한다. 업무 상태·Context·타이머·검증 정책은 추가하지 않았다. 공용 스토리의 form id 연결·필수 검증·Enter 제출은 footer 소비 방법을 확인하는 예시이며 실제 폼을 모두 이동했다는 뜻이 아니다. 적용/유지 범위와 실제 검증은 [footer 기록](footer-actions.md)을 참고한다.

## 제목·본문 공통화의 상태 유지 (2026-10-20)

AccountFormLayout·로그인/계정 찾기·가입·회원정보/배송지·쿠폰·주문·런클럽·검색·고객센터의 제목과 후속 그룹을 검토했다. ContentHeader와 ContentSection은 props를 표시하는 조합이며 새 상태·context·정규화·검증을 소유하지 않는다. 기존 form/onSubmit, 쿠폰 필터/등록/선택, 임직원 쿠폰의 ref와 높이 측정, 배송지 draft, 주문의 FormData/요청값 수명, 인증 타이머/약관, 런클럽 필터와 신청 콜백은 기존 소유자에 유지한다.

기존 기능 어댑터와 단일 child/Fragment 본문의 경계를 보존해 새 부모 gap이 폼 내부 간격이나 조건부 값 초기화를 바꾸지 않도록 했다. 포털과 모달은 현재 프레임/부모의 outsideContent 또는 dialogs 슬롯에 유지한다. title/headerProps와 custom header의 구분은 렌더링 API이며 상태 모델 변경은 없다. 검증 결과는 [이관 기록](content-sections.md)을 참고한다.

## 공통 폼 필드의 상태 소유권 (2026-10-20)

LoginForm과 가입·계정 찾기·휴대폰 인증·회원정보·문의·쿠폰·마이페이지의 필드 조합을 검토했다. TextFormField/의미별 필드는 기존 값·onChange·error를 받아 표시하며 검증·정규화·오류 초기화·로그인 저장·제출·라우팅의 소유권을 바꾸지 않는다. VerificationCountdown은 남은 초의 표시만 맡고 기존 카운트다운 생성·만료·재요청·인증 무효화는 부모와 기존 훅에 남긴다. split 이메일은 표시와 도메인 선택 콜백을 공유하고 중복확인 결과/정책은 RegistrationPage에 남긴다.

MyPageAddresses는 AddressFields에 draft 값·오류·모달 열림 상태를 전달한다. 입력/주소 반영 콜백을 통해 기존 draft를 갱신하며 기본배송지·추가·저장·삭제 로직은 그대로 유지한다. 결제는 기존 name/FormData·비제어 상세주소를 유지한다. disabled와 readOnly, 수동 필수 표시와 native required의 차이를 공통 필드에서 통일하지 않았다.

기존 폼·계정·주문 테스트 40개와 로그인·가입·계정 찾기·휴대폰 인증·재설정·결제의 Storybook 흐름, 마이페이지 배송지 저장·프로필 저장·문의 취소 값 유지 등을 확인했다. 검증 범위와 실제 API는 [이관 기록](form-fields.md#공통-필드-이관-결과-2026-10-20)을 참고한다. 세션·장바구니 공통 상태의 계약 변경은 없다.

## 장바구니 팝업과 배송지 구성의 상태 유지 (2026-10-20)

팝업 표시를 CartDialogs·CartLimitDialog로 분리했지만 CartPage가 편집 키·수량 제한·선택 상태를 소유한다. 저장 콜백은 기존 onOptionsChange/수량 변경 분기와 선택 키 치환 후 닫기를 유지한다. CheckoutShipping은 배송지 전환·주소 모달·우편번호·주소 상태를 소유하고, CheckoutDeliveryRequest가 배송 요청과 직접 입력 문구를 소유한다. 배송지 편집 모드 전환으로 이 요청 컴포넌트가 언마운트되지 않아 기존 요청값이 유지된다. CheckoutPage의 결제 수단·완료 상태와 CheckoutContent의 폼 검증·쿠폰·동의 상태는 변경하지 않았다.

출처는 위 cart/checkout 작업 트리 파일이다. 타입 검사·주문 합계 3개·Next/Storybook 빌드와 1600px/375px 브라우저의 옵션 저장/선택 유지/취소, 주소 모달 적용/배송지 전환 후 값 유지, 직접 요청사항·결제 수단·주문 완료를 확인했다. 실제 주소·결제 API 검증은 아니다. 구성과 재사용 판단은 [UI 기록](ui.md#장바구니-팝업과-결제-구성-분리-2026-10-20)을 참고한다.

## 장바구니 표현 분리와 상태 유지 (2026-10-20)

CartPage는 기존 선택·관심상품·옵션 편집 상태, 상품 조회와 합계 계산, 삭제·수량·옵션 저장 콜백을 계속 소유한다. CartContent와 CartItemRow에는 준비된 값과 명시적 콜백만 전달한다. 기존 4개 시안 상품의 초기 2개 선택, 품절 옵션 제한과 선택 상품 주문 URL은 유지한다. itemKey를 feature의 cart-item.ts로 이동했으며 상품 ID·색상·너비·사이즈 계약과 수량 변경 시 선택 유지 동작은 바뀌지 않는다.

쿠폰 선택/적용/취소, 로그인 상태와 저장소, ShopShell의 장바구니 수명은 변경하지 않았다. 로그인에 필요한 API 또는 라우트 변경도 없다.

## 계정 찾기 디자인과 데모 결과 연결 (2026-10-19)

`FindAccountPage`는 이름·휴대폰·인증번호와 3분 카운트다운을 소유한다. 휴대폰은 시안처럼 숫자로 표시하며 정보 변경 시 요청과 코드 오류를 초기화한다. 요청 안내에 예시 인증번호 `900668`과 실제 문자 미발송·예시 아이디 표시를 명시한다. 만료·자리수 오류·예시 코드 불일치를 구분하고, 일치하면 입력한 이름과 `honggildong`을 보여주는 기존 IdConfirmationModal을 연다. 실제 인증이나 계정 조회는 수행하지 않는다. 확인은 로그인, 비밀번호 재설정은 기존 `/login/find-account/password-reset`으로 이동한다.

`RememberIdHelp`는 로그인 내부의 Base UI Popover로 공용 장소에서 아이디 저장 시 주의사항을 보여준다. 로그인 상태·비밀번호 정책·아이디 저장 체크 처리·소셜 로그인 데모 계약은 유지한다. 작업 트리 출처는 `src/components/features/login/LoginForm.tsx`, `src/components/features/login/RememberIdHelp.tsx`, `src/components/features/find-account/FindAccountPage.tsx`다.

## 장바구니 버튼 크기 명시 검토 (2026-10-19)

작업 트리 출처 `src/components/features/cart/CartPage.tsx`의 삭제·주문하기 버튼에 short 크기를 명시했다. 삭제 콜백과 주문 이동 경로, 상품 선택·수량·금액 계산 및 장바구니 Context 상태 처리는 변경하지 않았다. 이번 검토는 버튼 크기 지정 범위이며 결제 서버 연동 검증을 의미하지 않는다.

## 로그인 헤더 관심상품 아이콘 제거 (2026-11-06)

`src/context/ShopShell.tsx`의 `HeaderAccount`는 로그인 상태에서 마이페이지 링크만 표시한다. 관심상품 개수와 가방 아이콘을 표시하던 `/mypage/wishlist` 링크를 제거했다. `HeaderCartLink`는 기존 장바구니 표시를 담당하며, `wishlistCount` 표시 데이터와 호출부 타입은 유지한다.

## 매장 찾기 공통 메뉴 숨김 (2026-12-18)

PC·모바일 푸터의 Shop 그룹과 모바일 전체 메뉴 하단에서 매장 찾기 항목을 주석 처리한다. 출처는 사용자 요청과 `src/data/footerData.ts`, `src/context/ShopShell.tsx` 작업 트리다. [고객센터 메뉴와 직접 주소](routing.md#매장-찾기-메뉴-숨김-2026-12-18)

## 모바일 메뉴 로그인 헤더 링크 (2026-11-10)

`src/context/ShopShell.tsx`의 `MenuDrawerHeader`는 로그인 상태 예시에서 계정 아이콘 뒤에 `김호카님 마이페이지`를 표시한다. `/mypage` 링크는 `마이페이지` 글자에만 적용하고, 메뉴 닫기는 기본형 `xmark-regular` SVG를 18px로 표시한다. 로그인 여부를 전달하는 기존 표시 상태와 닫기 동작은 그대로 사용한다. 출처: 작업 트리의 `src/context/ShopShell.tsx`, Figma `Main / PLP / PDP`의 `Mobile / Top Nav - 로그인`.

## ShopShell

`src/context/ShopShell.tsx`는 `PlatformProvider`·`ShopFrame`(`.app platform-*`)·`AppLayout`(헤더·본문·푸터)을 구성한다. 상태를 공유하는 `ShopContext`·`useShop()`은 없다(2026-11-02 [전체 화면 퍼블리싱 인계](#전체-화면-퍼블리싱-인계-2026-11-02)에서 제거). `/wh`는 셸 없이 렌더한다.

| 상태                    | 보관 위치                                                        | 수명                                              |
| ----------------------- | ---------------------------------------------------------------- | ------------------------------------------------- |
| 로그인 여부             | `ShopShell` `state.isLoggedIn` 표시값(생략 시 `false`)           | props로만 바뀐다. 저장소·인증 연동 없음           |
| 장바구니·관심·최근 개수 | `state.cartCount`·`wishlistCount`·`recentCount`(생략 시 12·3·7)  | 헤더 표시값. 장바구니 항목 상태는 셸에 없다       |
| 플랫폼                  | `PlatformProvider`가 화면 폭 1024px로 선택, 명시 `platform` 우선 | 서버·최초 hydration은 `initialPlatform`, 창 크기 변경 시 갱신 |

2026-12-14: 루트 레이아웃이 전달한 서버 스냅샷을 첫 hydration까지 사용한다. 초기 스냅샷을 받는 자동 모드의 `PlatformProvider`는 실제 `matchMedia` 결과를 `hoka-viewport-platform` 세션 쿠키에 기록한다. 실제 뷰포트와 스냅샷이 다르면 미디어 쿼리로 공통 셸을 숨기고, 실제 모드가 적용되면 표시한다. 화면 폭에 맞는 스냅샷은 바로 표시된다. 명시적 미리보기는 지정된 플랫폼을 사용한다. 출처는 `src/context/platform.tsx`, `src/context/platform-config.ts`, `src/context/ShopShell.tsx` 작업 트리다.

`/cart`는 `cart-preview.ts` fixture와 로컬 UI 상태만, `/login`은 로컬 입력과 고정 오류 표시만 사용한다. 아래 로그인 구조 설명의 `onLogin`·데모 검증·홈 이동과 `src/components/features/*` 경로는 2026-10-30 [장바구니·로그인 서비스 상태 제거](#장바구니로그인-서비스-상태-제거-2026-10-30) 전 기록이다.

로그인 UI의 구조를 분리해도 `LoginPage`가 아이디·비밀번호·아이디 저장 체크·안내 상태, 데모 검증, `onLogin` 호출과 홈 이동을 계속 소유한다. `LoginContent`는 기능 내부 `LoginLayout`·`LoginForm`·`LoginMembership`를 조합하며, 폼의 `LoginActions`는 제출 버튼과 소셜 로그인 안내 콜백을 표시한다. 신규 상태 저장이나 실제 인증 연동은 추가하지 않았다. 제목 `login-title`, 입력 id/name/autocomplete, 필수 입력 검증, 안내 live region과 가입·계정 찾기 이동 계약을 보존한다.

로그인 액션과 회원가입 이동 버튼은 공통 `Button`·`ButtonLink`의 기본 `tall` 크기를 사용한다. 명시적 크기 속성만 정리했으며 `LoginPage`의 상태, 제출 및 이동 콜백은 변경하지 않았다. 출처는 작업 트리의 `src/components/common/atoms/Button/Button.tsx`, `src/components/features/login/LoginActions.tsx`, `src/components/features/login/LoginMembership.tsx`다.

## 로그인 필드 오류

2026-10-19 전수 점검에서 로그인 오류 안내에 id를 주고 실제 오류 필드의 aria-describedby로 연결했다. 다른 페이지의 필드 상태는 각 부모가 소유하며 공통 컨트롤은 검증 규칙을 새로 만들지 않고 invalid/error를 표현한다. 휴대폰 인증은 noticeTone과 codeError를 분리하고 코드 입력·재요청·인증 정보 변경 시 코드 오류를 초기화한다. 전체 범위와 검증은 [전수 점검 보고서](../development/form-state-audit.md)에 기록한다.

첨부 디자인의 필드별 형식 안내가 빠져 있어 2026-10-19 후속 수정으로 `LoginNotice.invalidFields`를 `LoginForm.errors`로 대체했다. LoginPage는 최초 제출 후 현재 입력값에서 오류를 계산한다. 2026-10-20 일반 아이디 전환 이후 빈 아이디에는 “아이디를 입력해 주세요”, 형식 오류에는 “영문, 숫자 조합으로 4자 이상 입력해 주세요.”, 비밀번호 규칙 위반에는 “영문, 숫자, 특수문자를 모두 포함하여 10~12자로 입력해 주세요”를 전달한다. 값이 규칙에 맞아야 해당 오류가 해제되고 다시 잘못된 값으로 수정하면 재표시된다.

LoginForm은 `FormField.error`로 문구를 표시하고 TextInput은 Context를 통해 invalid와 해당 오류의 aria-describedby를 상속한다. `LoginNotice`는 성공·기능 미연결 안내만 담당한다. 폼의 noValidate와 required는 유지하고 형식 오류가 있으면 onLogin·홈 이동을 차단한다. Error·MobileError는 두 문구의 정적 예시이고, LoginFlow와 InvalidFormats는 실제 제출·수정 흐름을 검사한다. 후속 검증 결과와 작업 트리의 다른 화면 문법 오류로 인한 전체 검사 제한은 [UI 문서](ui.md#로그인-형식-오류-안내-보완-2026-10-19)에 기록한다.

## 회원가입·휴대폰 인증 오류 상태 보완 (2026-10-19)

일반 가입은 아이디 placeholder의 영문·숫자 4자 이상 조건을 실제 제출 검사에 연결한다. 빈 아이디에는 기존 필수 입력 문구를 유지하고 4자 미만·공백·특수문자가 포함된 아이디에는 “영문, 숫자 조합으로 4자 이상 입력해 주세요.”를 필드 오류로 표시한다. 소셜 가입에는 이 로컬 계정 조건을 적용하지 않는다.

이메일은 src/lib/emailValidation.ts를 통해 일반 가입·회원정보 가입이 같은 형식과 오류 문구를 사용한다. 로그인은 2026-10-20부터 이메일 검사를 제거하고 일반 아이디를 검사한다. 회원정보의 분리된 이메일/도메인 입력도 동일한 부분 검사를 사용한다. 이메일 앞뒤 공백은 기존대로 제거하며 로컬 부분의 선행·후행·연속 점, 64자 초과 및 잘못된 도메인은 거부한다. 기존 일반 가입에서 통과하고 로그인에서 거부되던 점 없는 도메인 차이도 제거했다.

RegistrationPage의 checkedEmail은 이메일·도메인 변경이나 실패한 이메일 확인에서만 초기화한다. 다른 필드의 오류로 이를 취소하면서 기존 형식 확인 안내는 남아 있던 상태 불일치를 수정했다. 이메일을 바꾸면 안내와 확인 상태가 함께 해제된다. 중복확인은 여전히 형식 확인 데모이며 실제 사용 가능 판정을 추가하지 않는다.

휴대폰 인증의 필수 약관 누락은 개별 invalid 외에 “필수 약관에 모두 동의해 주세요.”를 표시한다. 모두 동의하면 해제되고, 인증번호 요청 후 동의를 취소해 확인을 누르면 다시 표시된다. 실제 문자 발송·인증 성공/실패·가입 여부 확인은 외부 서비스 미연결 범위로 남긴다.

## 가입·로그인·재설정 비밀번호 정책 (2026-10-19)

사용자가 제공한 로그인 오류 화면의 “영문, 숫자, 특수문자를 모두 포함하여 10~12자로 입력해 주세요”와 기존 회원정보 가입 규칙을 기준으로, 일반 가입·회원정보 가입·로그인·비밀번호 재설정이 `src/lib/passwordValidation.ts`의 isValidPassword와 passwordRequirementsMessage를 공유한다. 공백 없는 10~12자에 영문·숫자·특수문자가 모두 있어야 한다. 기존 일반 가입의 8자 이상, 재설정의 12자 이상, 회원정보 가입의 공백 허용 차이를 제거해 생성·변경 가능한 비밀번호가 로그인에서 거부되는 충돌을 해소했다. 실제 인증이나 저장을 추가하지 않는다.

재설정의 validatePasswordReset도 공통 모듈에서 제공하며 기존 기능 경로는 재수출로 호환한다. 빈 비밀번호는 공통 규칙 문구, 빈 확인란은 “비밀번호를 다시 입력해 주세요.”, 불일치는 기존 “동일한 비밀번호가 입력되었는지 확인해주세요.”를 반환한다. required라는 내부 표식을 반환해 화면에서 설명을 숨기던 경로는 제거했다.

Figma 제공 링크의은 재인증 오류로 원문을 읽지 못했다. 이 정책 통일은 사용자가 확인한 로그인 스크린샷과 코드의 충돌을 보완한 것이며 두 Figma 영역 전체와 일치한다는 판정은 아니다. 이메일 중복·인증번호의 실제 서버 검증은 계속 데모 안내로 표시한다.

## 장바구니 항목

장바구니 담기·수량 합산·삭제 로직은 없다. `/cart`는 `cart-preview.ts`의 고정 행·금액을 표시하고 체크·수량·옵션 초안은 화면 로컬 상태다(2026-10-30·11-02 제거). 이전의 `id`·`color`·`width`·`size` 합산 규칙은 제거 전 기록이다.

## 데이터 변경

상품 필터와 카드·상세·장바구니는 `src/mocks/products.ts`의 상품 타입과 데이터에 의존한다. 데이터를 바꿀 때 관련 화면과 옵션·품절 상태, 해당 고정 상태 URL을 함께 확인한다. 실제 API를 연결할 경우 인증과 영속 상태의 계약을 먼저 정하고 이 문서의 데모 설명을 갱신한다.

## JSX 스타일 이전 검토 (2026-10-15)

LoginLayout·LoginForm·LoginActions·LoginMembership와 CartPage의 단일 사용 배치 스타일을 Panda JSX props로 이전했다. 검토 범위는 로그인 화면의 페이지/콘텐츠 여백·옵션/링크/구분선·액션/혜택 배치와 장바구니의 상품 정보·빈 상태·추천 그리드다. LoginPage의 입력/체크/안내 상태·데모 검증·onLogin·라우팅, CartPage의 행 조회·합계·수량 변경/삭제 콜백과 ShopShell 상태 수명은 변경하지 않았다. 구조 이전 결과와 검증 범위는 [UI 아키텍처](ui.md#componentsfeatures-jsx-스타일-점검-2026-10-15)에 기록한다.

## 로그인 화면 완료 기록 (2026-10-19)

PC·모바일 로그인 폼의 아이디/비밀번호 찾기 진입 링크를 하나의 버튼으로 합쳤다. 목적지는 기존 `/login/find-account`를 유지하며 로그인 상태와 데모 인증 동작은 변경하지 않았다. 관련 화면 구성은 [UI 아키텍처](ui.md)에 기록한다.

소셜 로그인 버튼은 카카오·네이버 표시를 공통 `Icon` 자산으로 전환했다. 클릭 시 기존 미제공 안내 콜백을 호출하는 데모 상태는 그대로 유지한다.

[프로젝트 범위](../project.md), [라우팅](routing.md), [변경 검증](../development/verification.md)을 참고한다.

## Features 표현 정리 후 상태 계약 검토 (2026-10-19)

작업 트리 `src/components/features/cart/CartPage.tsx`의 텍스트·단일 사용 스타일을 Typography와 Panda JSX로 옮겼다. cart props, 수량 변경/제거 콜백, 상품 조회, rows와 total 계산은 유지했다. 체크박스·수량 입력·결제 경로와 상태 소유자도 변경하지 않았다. 전체 Features의 적용 범위와 검사 한계는 [UI 기록](ui.md#features-재사용성과-jsx-표현-점검-2026-10-19)을 참고한다. 이번 검토는 실제 주문·결제나 장바구니 전체 브라우저 회귀를 검증한 기록이 아니다.

## 공통 계정 프레임 적용 이후 로그인 상태 계약 (2026-10-19)

LoginLayout의 main·500px 중앙 폭 제한은 AccountPageLayout에 위임한다. LoginLayout은 기존 login-title 제목과 children 조합을 유지하며 새 Context·hook·client 경계를 추가하지 않는다. LoginPage의 아이디/비밀번호·아이디 저장·제출 여부·오류/성공 안내 상태, 입력 시 안내 초기화, 검증 성공 후 onLogin 호출과 홈 이동은 기존 책임을 유지한다. LoginForm·LoginContent·LoginPage의 상태 코드는 수정하지 않았다.

검증은 실제 LoginPage 코드와 기존 상태 설명을 대조했고, 웹/모바일 login-flow·invalid-formats Storybook play 4개와 default/mobile DOM·좌표 비교를 통과했다. 전체 타입 검사와 Next/Storybook 빌드도 통과했다. 이번 변경으로 데모 로그인 저장 방식이나 실제 인증 연동 범위는 달라지지 않는다. 출처는 frontmatter의 LoginPage·LoginContent·LoginLayout·AccountPageLayout과 기존 로그인 스토리다.

## 주문 프레임 공통화와 상태 유지 (2026-10-19)

주문 프레임 공통화에서는 CartPage의 main/header/StepIndicator를 OrderPageLayout에 위임했다. 수량·삭제 콜백·행 구성·총액 계산은 수정하지 않았다. CheckoutLayout은 completed에 따라 단계 2/3과 기존 제목을 전달하고 CheckoutPage의 입력·검증·완료·onComplete 상태 코드는 수정하지 않았다. 주문 합계 테스트 3개, 결제 완료 웹/모바일 play 2개, 장바구니 실제 경로와 주문 상태의 DOM·좌표 비교 6건으로 기존 계약을 확인했다.

## 장바구니·결제 모바일 시안 (2026-10-19)

`ShopShell`은 퍼블리싱 미리보기에 4개 장바구니 목 항목을 초기화한다. 장바구니의 선택 상태는 `CartPage`가 소유하며 선택 키를 `/checkout?selected=...`에 전달한다. `CheckoutPage`는 URL 키에 맞는 항목만 합산하고 완료 시 기존 `onComplete`로 장바구니를 비운다. 화면의 결제 수단과 완료 상태는 데모이며 실제 결제 승인·주소 변경·쿠폰 조회와 연동하지 않는다. 출처는 작업 트리의 `src/context/ShopShell.tsx`, `src/components/features/cart/CartPage.tsx`, `src/components/features/checkout/CheckoutPage.tsx`다.

## 장바구니 옵션과 결제 쿠폰 미리보기 (2026-10-19)

CartOptionsDialog는 발볼·컬러·사이즈·수량 초안을 관리한다. 저장 시 ShopShell.updateOptions가 동일 옵션을 합치며 선택 키도 새 옵션으로 교체한다. 기존 수량 변경 콜백은 유지한다. 관심상품 버튼은 화면 내부 토글 상태다. 품절 옵션 변경 시 단일 확인 안내를 표시한다.

CheckoutContent의 쿠폰 할인액은 요약과 결제 버튼에 함께 반영한다. CouponDialog는 상품별 10%/7%와 장바구니 정액 쿠폰을 선택하는 퍼블리싱 데모이며 닫기는 미적용 변경을 되돌린다. 배송지는 기존 정보/직접 입력으로 전환하며 주소 찾기는 기존 AddressSearchModal의 수동 미리보기를 사용한다. 배송 요청 직접 입력은 250자로 제한한다. CheckoutPage.onComplete는 실제 선택한 CartItem 목록을 전달하고 라우트가 해당 상품만 제거한다. 쿠폰 발급·저장 배송지·관심상품·결제 승인 서버 연동은 포함하지 않는다.

출처는 작업 트리의 ShopShell.tsx, CartPage.tsx, CartOptionsDialog.tsx, CheckoutPage.tsx, CheckoutContent.tsx, CouponDialog.tsx 및 src/app/checkout/page.tsx다. 타입 검사·주문 합계 테스트 3개·Next production build를 확인했고 브라우저에서 사이즈 저장과 선택 상품 주문 이동, 528,000원에서 상품 28,800원+장바구니 5,000원 할인 후 494,200원 표시를 확인했다.

## 장바구니 옵션 확인 상태 유지 (2026-10-20)

CartOptionsDialog가 기존 draft와 발볼/색상별 사이즈·품절 상태에서 valid를 계산한다. ConfirmDialog는 confirmDisabled=!valid를 받아 확인 버튼만 비활성화하며 검증·옵션 변경·저장은 상위 기능에 남는다. 확인은 onSave(draft), 취소/닫기는 onClose를 호출한다. 공용 다이얼로그는 임의로 저장하거나 확인 후 닫지 않는다. 출처는 frontmatter의 CartOptionsDialog/ConfirmDialog 작업 트리 파일이다. 타입 검사·변경 ESLint를 확인했으며 브라우저 동작은 재검증하지 않았다.

## 일반 아이디 로그인 전환 (2026-10-20)

LoginPage가 `^[a-zA-Z0-9]{4,}$`로 아이디를 검사한다. 영문만·숫자만·혼합을 허용하고 4자 미만·공백·한글·특수문자·이메일 주소를 거부한다. 공백을 자동 제거하지 않으며 비밀번호 정책은 유지한다. 빈 값과 형식 오류를 구분하고 최초 제출 이후 수정 시 오류를 갱신한다. 기존 onLogin·홈 이동·데모 안내와 아이디 저장 체크 상태는 유지한다. IdConfirmationModal은 첨부 설계서의 예시 `honggildong`을 표시하며 실제 인증·계정 조회를 추가하지 않는다.

## 주문 화면 시각 보정의 상태 보존 (2026-10-21)

CartItemRow·CartOptionsDialog의 변경은 모바일 배치·이미지 크기·본문 패딩 보정과 표시 줄바꿈에 한정한다. 선택·수량·옵션 draft·valid·onSave·onClose와 상위 CartPage/ShopShell 상태 코드는 변경하지 않았다. 금액과 선택 수, 품절 상품 주문 제외, 수량 제한, 주문 상태별 행동과 조회 기간의 설계 변경은 사용자 요청에 따라 적용하지 않는다. CouponProductItem도 Collapsible 기본 버튼을 사용하지만 기존 open/onOpenChange와 쿠폰 선택 상태를 유지한다. 관련 UI 기록은 [시각 오차 보정](ui.md#주문-화면-시각-오차-보정-2026-10-21)을 참고한다.

작업 트리 출처는 CartItemRow.tsx·CartOptionsDialog.tsx와 ui.md의 결제 표시 컴포넌트다. 타입 검사·변경 TSX ESLint를 통과했고 모바일 기존 쿠폰 선택의 적용 금액을 브라우저에서 확인했다. 실제 주문·결제 서버 연결을 추가하거나 검증하지 않았다.

## 주문 화면 공통 프리미티브 보완의 상태 유지 (2026-10-21)

CartItemRow 삭제 버튼을 IconButton·Icon으로 바꿨으며 기존 aria-label·onRemove를 전달한다. 이미지 square 패턴·Circle·Stack 간격 이전은 표시 책임만 바꾸고 상품 선택·옵션 draft·수량·쿠폰 계산·완료 상태 소유권을 유지한다. 모바일 Storybook에서 삭제 클릭 후 해당 행 제거, 선택상품 2→1개, 합계 528,000→288,000원 갱신을 확인했다. 신규 상태나 실제 주문/결제 연동은 추가하지 않았다. 관련 출처와 DOM 유지 근거는 [UI 기록](ui.md#주문-화면-공통-프리미티브-보완-2026-10-21)을 참고한다.

## 주문 화면 구성 분리 후 상태 소유권 (2026-10-21)

CartPage의 selected/favorites/editingKey/limited와 ShopShell 콜백은 유지한다. CartSelectionBar·CartProductList·CartSupportInfo·OrderProductSummary는 준비된 값과 기존 콜백만 받는다. CartOptionsDialog가 기존 draft·valid와 저장/취소를 소유하고 CartOptionsContent는 값·옵션·변경 콜백만 받는다. Wishlist는 기존 favorites를 BaseToggle의 controlled pressed에 연결한다. ProductOptionList도 기존 색상값과 onSelect를 받아 옵션 정책을 계산하지 않는다.

CheckoutPage는 URL selected·payment/completed·onComplete 책임을 유지하고, 이전 CheckoutContent의 errors/couponOpen/discount/agreed/agreementError와 FormData 검증은 동일 수명 위치의 CheckoutForm으로 옮겼다. CheckoutContent는 상태 없는 구성 컴포넌트다. form noValidate·onInput 오류 해제·onSubmit의 빈 값/동의 확인·실제 onSubmit 호출 조건과 완료/빈 상품의 form 외부 분기를 보존한다. CouponDialog의 초안/적용/닫기 복원은 바꾸지 않았고 AmountRow/OrderProductSummary는 계산값을 표시한다. CheckoutPayment는 공통 Radio를 사용하되 기존 paymentMethod 이름·값과 상위 payment setter를 보존한다. 정책·가격·조회 기간·품절 처리를 변경하지 않았다.

## 결제 요약 쿠폰 선택 상태 (2026-10-27)

쿠폰 선택·최대 혜택 체크 상태는 CheckoutForm이 소유한다. 쿠폰 선택은 할인액을 즉시 계산하고, 수동 쿠폰 변경 시 최대 혜택 체크를 해제한다. 체크 시 현재 주문 합계에서 할인액이 가장 큰 기존 데모 쿠폰을 선택한다. 할인 산정과 배송비 0원 상수는 기능 내부에 있으며 쿠폰 서버 조회·적용/취소 API는 연결하지 않는다. 쿠폰 UI는 기존 Dropdown과 Checkbox의 controlled 상태를 사용한다.

## 주문서 쿠폰 요약의 Figma 갱신 (2026-11-02)

최신 금액 요약에서 최대 혜택 체크 UI를 제거했다. 이 기록 당시 쿠폰 선택은 외부 callback/request로 전달되었으나 현재는 로컬 선택 표시만 수행하며 견적이나 할인 표시를 갱신하지 않는다. 주문서의 최신 submit 경계는 [주문서 퍼블리싱 상태 경량화](#주문서-퍼블리싱-상태-경량화-2026-11-02)를 따른다. 출처: `CheckoutDiscountSummary`, `CheckoutContext`와 Figma PC/MO 금액 요약.

## 주문서 퍼블리싱 상태 경량화 (2026-11-02)

주문서 기본 경로는 선택한 장바구니 상품을 배치하고 결제수단을 로컬로 선택하는 화면이다. CheckoutForm의 요청·검증·FormData/payload 작성·pending/error·완료 전환과 장바구니 삭제 연결을 제거했다. CheckoutContext는 선택적 표시 데이터만 제공하며 쿠폰 선택은 화면 로컬 상태로 바뀌고 할인 견적을 갱신하지 않는다. 고정 오류 preview만 오류 모양을 보여주며 동의 필수 검증은 실행하지 않는다. 서비스 제출·주문 저장과 갱신은 이 경로에서 구현하지 않는다. 이전 제출/재시도 binding 스토리는 제거하고 기본 화면의 로컬 선택 상호작용을 스토리로 확인한다.

## 결제 동의와 주소 검색 비활성 상태 (2026-10-27)

CheckoutForm이 주문 확인 동의와 개인정보 동의를 별도 boolean으로 소유하고, 두 항목 모두 선택되어야 기존 제출을 진행한다. 오류 표시는 기존 제출 시점과 같은 방식으로 유지한다. CheckoutAddressFields에서는 주소 찾기 버튼을 활성화하고 우편번호·주소 입력을 비활성화한다. 상세주소는 controlled 우편번호와 주소가 모두 채워질 때 활성화된다. disabled 필드가 FormData에서 제외되므로 controlled 우편번호·주소 값은 hidden input으로 폼 데이터에 보존한다. 주소 검색 모달의 입력과 선택 상태는 기존 수명 및 콜백을 유지한다.

검증과 관련 출처는 [구성 분리 UI 기록](ui.md#주문-화면-구성-분리와-재사용-2026-10-21)을 참고한다. 모바일 기존 Selection과 옵션 저장의 목록 반영을 브라우저에서 확인했다.

후속 검증: 모바일/PC 기존 CompleteOrder와 CouponSelection 결과, ProductOptionList Cart·Wishlist Labelled play의 최종 선택 상태를 확인했다. CheckoutForm의 완료/쿠폰 흐름과 공통 Radio의 결제수단 선택 상태를 유지한다. 주문 합계 테스트 3개를 통과했다.

## 모바일 장바구니 품절 선택과 옵션 상태 (2026-10-23)

CartPage는 기존 선택·관심상품·옵션 편집 상태와 저장 콜백을 계속 소유한다. `isCartItemSoldOut`은 일치하는 색상·발볼의 soldOut을 우선하고 해당 옵션이 없으면 상품 soldOut으로 판정한다. 동일 판정을 카드의 비활성 체크박스·전체 선택 대상·품절 삭제·기존 변경 제한 안내에 적용한다. 품절 행은 전체 행 수에 포함하지만 선택 키와 합계 및 주문 링크에는 포함하지 않는다. 모든 행이 품절이면 전체 선택 체크박스는 체크되지 않는다.

금액은 실제 카탈로그 가격×수량 계산을 유지하며 첨부의 예시 가격을 데이터에 덮어쓰지 않는다. 옵션 draft·valid·확인 저장·취소 복원·선택 키 교체와 ShopShell의 병합 콜백도 유지한다. 수량 선택기의 boxed 타입은 표시만 바꾸며 새 구매 수량 제한이나 서버 검증을 도입하지 않는다. 기존 품절 옵션의 안내 팝업을 디자인에 맞춰 표시한다.

작업 트리 출처는 CartPage.tsx, cart-item.ts, CartItemRow.tsx, CartOptionsDialog.tsx와 CartPage.scenarios.tsx다. 모바일 SoldOut 시나리오에서 품절 체크박스의 aria-disabled와 전체 선택 후 3/4 표시를 확인했고, OptionSave 시나리오에서 사이즈 저장 후 2/4 선택 유지와 재편집 취소를 확인했다. 수량 1→2→1과 최솟값에서 감소 비활성도 브라우저로 확인했다. [UI 기록](ui.md#모바일-장바구니-시안-적용-2026-10-23)은 표시와 공통 컴포넌트의 변경을 설명한다.

## 장바구니 표시 데이터 준비 경계 보완 (2026-10-23)

CartPage가 선택 가능한 키로 allSelected와 선택 상품 주문 checkoutHref를 계산한다. CartContent에는 allKeys 대신 준비된 boolean·URL을 전달하며, 기능 내부 CartOrderActions는 total과 checkoutHref의 존재에 따라 금액 및 링크/비활성 버튼만 표시한다. 선택·합계·품절 판정·옵션 draft·저장/취소의 수명이나 계산 방식은 바꾸지 않는다. 브라우저의 기존 MobileSelection·MobileOptionSave에서 선택 해제 시 주문 비활성과 옵션 저장/취소 후 2/4 선택 및 사이즈 유지가 확인됐다. 출처는 CartPage.tsx, CartContent.tsx와 CartOrderActions.tsx의 작업 트리다. UI 경계는 [재사용 적용](ui.md#장바구니-재사용-점검-후-적용-2026-10-23)을 참고한다.

## 장바구니 삭제 액션의 활성 조건 검토 (2026-10-27)

선택 삭제 버튼은 기존 selectedCount가 0이면 비활성화하고, 품절 삭제 버튼은 기존 `isCartItemSoldOut` 판정으로 준비한 품절 행이 없으면 비활성화한다. 선택 상태, 전체 선택 대상, 선택 상품 계산과 삭제 콜백의 소유권 및 수명은 변경하지 않았다. 해당 상태 경계 검토는 [UI 기록](ui.md#장바구니-체크와-상품-액션-간격-보정-2026-10-27)을 참고한다. 브라우저 동작은 아직 확인하지 않았다.

선택 바 문구의 모바일 숫자 표기 웨이트만 분리했다. selectedCount·totalCount 계산과 전체 선택/삭제 상태에는 영향이 없다.

CartItemRow의 체크박스/X 레이아웃은 상태 및 선택·삭제 이벤트 계약에 영향이 없다. 모바일 화면 구조만 시각 확인했으며 선택·삭제 상호작용은 별도로 시험하지 않았다.

AmountRow 강조 금액의 숫자/단위 타이포 분리는 표시 전용이며 amount와 discount 계산, 입력, 상태 수명에 영향이 없다. 관련 UI 설명은 [금액 표시](ui.md#장바구니-체크와-상품-액션-간격-보정-2026-10-27)를 참고한다.

## src 폴더 구조 승격 (2026-10-28)

shared 내부를 src로 승격했다. 공통 UI는 src/components/common, 기능별 UI는 src/components/features, ShopShell과 플랫폼 상태는 src/context에 둔다. icons·lib·styles·types는 src 바로 아래에서 관리한다. app·data·mocks·stories의 역할과 라우트는 유지한다. 별칭과 Storybook 스타일 참조, Panda 생성 경로, OKF 동기화 규칙을 새 경로에 맞췄다. 작업 트리 출처: tsconfig.json, package.json, scripts/okf-sync.mjs, src/context/ShopShell.tsx, src/components/, .storybook/preview.ts.

## 페이지 상태 연결과 Storybook 주입 (2026-10-28)

장바구니·주문서·로그인·마이페이지·상품 상세는 각 라우트의 기본 페이지가 useShop을 직접 사용한다. 장바구니 선택·옵션·품절 처리, 선택 상품 주문과 완료 후 항목 제거, 로그인/로그아웃 및 상품 담기 동작은 기존 상태 소유권을 유지한다. 기존 feature 페이지 props 경계는 제거했다.

ShopShell은 기존 상태와 액션을 계속 소유하고 `ShopStateProvider`가 타입이 지정된 값을 제공한다. `src/stories/features`의 어댑터는 실제 라우트 페이지에 데이터·콜백을 연결한다. 주문 완료 어댑터는 동기적으로 제거되는 항목을 한 배치로 모아 기존 스토리 완료 콜백에 전달한다. 문의 예시와 런클럽 세션 예시는 각각 feature 컨텍스트로 주입하며 운영 기본값은 기존 빈 문의와 URL 기반 세션 조회다. 생산 코드에서 Storybook을 import하지 않는다.

원격 25d1c880의 회원정보 수신 동의 변경을 현재 경로에 반영했다. 이메일·문자(LMS/SMS)·카카오톡 알림톡 상태와 타입, 조회·편집·저장·취소가 같은 필드를 사용한다. 기존 쿠폰북 상태는 문자, 통합 메시지 상태는 카카오톡 상태로 이어진다. 작업 트리 출처: `src/context/ShopShell.tsx`, `src/app/cart/page.tsx`, `src/app/checkout/page.tsx`, `src/components/features/mypage/`, `src/stories/features/`.

마이페이지의 배송지·리뷰 페이지는 `MyPageInitialStateContext`로 스토리 초기 상태만 주입받고, 기본값과 상태 갱신은 실제 페이지가 소유한다. 회원정보 수신 항목 변경도 `src/app/mypage/profile/page.tsx`에 통합했다. 기존 MyPageStatusPage는 삭제하고 실제 페이지 선택은 Storybook 전용 어댑터로 옮겼다.

검증 (2026-10-28): 이동한 37개 구현의 JSX가 공백 정규화 후 이전 구현과 일치함을 확인했다. 기존 자동 테스트 62개, 타입 검사, 변경 파일 ESLint, Panda 생성, Next production build와 Storybook build를 통과했다. 브라우저에서 장바구니 옵션·수량·선택·삭제와 선택 주문 완료/상품 제거, 로그인, 모바일 회원정보 수신 동의 저장·취소, PC 주문 날짜/검색 필터와 배송조회 모달, 모바일 배송조회 시트를 확인했다. Storybook의 WEB/Mobile 주문 완료·로그인, 모바일 옵션 저장과 회원정보 취소 시나리오는 실제 페이지 연결 후 기대 상태를 확인했다. 모든 라우트·모든 스토리의 전수 브라우저 검증은 하지 않았다.

## 휴대폰 인증 상태와 경로별 완료 책임 (2026-10-28)

휴대폰 인증은 usePhoneVerification(onVerified)에서 기존 입력·약관 검증, 재요청 초기화, 인증번호 숫자 제한, 시간 만료 처리와 예시 인증 상태를 유지한다. 인증 조건을 충족하면 페이지가 전달한 onVerified를 호출한다. 가입은 페이지가 기존 가입 안내 모달 상태를 소유하고 잠금 해제는 페이지가 완료 경로 이동을 소유한다. 실제 SMS 전송이나 서버 인증은 추가하지 않았다. 이전 PhoneVerificationPage의 상태 책임 설명은 이 경계로 대체한다.

작업 트리 출처: `src/components/features/phone-verification/usePhoneVerification.ts`, `src/app/signup/verify/phone/page.tsx`, `src/app/login/account-locked/verification/page.tsx`.

3Depth 변경 검증 (2026-10-28): 타입 검사·변경 파일 ESLint/Prettier·Panda 생성·Next production build·Storybook build, 계정 복구 및 라우트 테스트 6개를 통과했다. 실제 페이지의 필수 약관 피드백·가입 인증 안내·모바일 잠금 해제 완료 이동, 아이디 확인의 PC 확인/닫기와 모바일 비밀번호 재설정 이동을 브라우저에서 확인했다. 추가한 WEB/Mobile 인증 완료 스토리는 가입 안내와 잠금 해제 코드 입력 후 기대 화면 상태를 확인했다. 스킬 validator·OKF 검사와 삭제된 화면 import 제거도 확인했다. 전체 기존 스토리 play 함수의 전수 실행은 하지 않았다.

## 미사용 UI 제거와 현재 상태 경계 (2026-10-28)

참조가 없던 구 CouponDialog와 전용 하위 UI, 구 고객센터 안내 및 상태 화면을 삭제했다. 과거 CouponDialog의 초안·적용·닫기 동작 설명은 삭제 이전 이력이다. 현재 결제 할인 상태와 UI는 CheckoutForm·CheckoutDiscountSummary 및 checkout-coupons.ts를 기준으로 한다. 현재 장바구니·주문·고객센터의 상태와 동작은 변경하지 않았다.

작업 트리 출처: `src/components/features/checkout/CheckoutForm.tsx`, `src/components/features/checkout/CheckoutDiscountSummary.tsx`, `src/components/features/checkout/checkout-coupons.ts`.

미사용 파일 정리 검증 (2026-10-28): 삭제 후 남은 모듈 참조가 없음을 확인했다. 타입 검사·Panda 생성·Next production build·Storybook build와 주문 합계/앱 라우트 테스트 5개를 통과했다. OKF·포맷·diff 공백 검사를 수행했으며, 복구된 UI 문서의 기존 제목 246개와 고정 출처 13개 및 유효한 YAML 메타데이터를 확인했다. 미사용 구현 삭제 작업이므로 브라우저 회귀는 추가 실행하지 않았다.

## 단일 부모 통합과 도메인 폴더 승격 (2026-10-28)

ShopShell의 상태와 액션은 기존 소유권을 유지하고, 단일 부모 AppLayout·헤더·푸터·메뉴 구현을 같은 모듈의 로컬 함수로 옮겼다. 장바구니·주문서·계정의 UI 함수는 실제 페이지가 소유하며 Hooks를 렌더 함수 내부에 중첩하지 않았다. RoutePreview 컨텍스트는 기본값 null이고 기존 스토리 props·콜백을 페이지 내부 구성에 전달한다. 운영 상태의 데이터 흐름은 변경하지 않았다. [단일 부모 통합 기록](https://github.com/nalpari/hoka-fo-pub/blob/5db7492d7013d077712245026ece97b1f39a130d/okf/architecture/single-parent-consolidation-2026-10-28.md) 참고.

검증: 폴더 승격 후 타입·Panda·Next/Storybook 빌드와 기존 테스트 62개를 통과했다. 이동 함수 409개·초기화 표현식 211개의 구조 비교, PC·모바일 주요 동작 및 스토리 확인 범위는 [통합 검증 기록](https://github.com/nalpari/hoka-fo-pub/blob/5db7492d7013d077712245026ece97b1f39a130d/okf/architecture/single-parent-consolidation-2026-10-28.md#검증)에 명시했다.

## Import 자동 정렬 (2026-10-28)

ShopShell·플랫폼·미리보기 컨텍스트와 계정·장바구니 모듈의 import 순서 및 named binding 순서만 정리한다. 컨텍스트 값·상태 수명·업데이트·주문 및 로그인 동작은 변경하지 않는다.

## 공용 훅·컨텍스트 import 순서 적용 (2026-10-28)

`src/context`와 상태 소비처의 import 순서만 새 2번 그룹 기준으로 정렬했다. Provider 구성·상태 수명·로그인·장바구니·미리보기 계약과 콜백은 유지한다.

## 반응형 플랫폼과 상태 수명 (2026-10-28)

Platform 타입은 src/context/platform.tsx로 이전했다. platform 미지정 Provider는 matchMedia를 구독하며 명시적 Storybook 값은 고정된다. ShopFrame의 클래스와 body/포털을 동기화하되 장바구니·로그인 상태 소유자는 유지한다. 로그인 입력과 장바구니 선택, 열린 모달·검색어의 리사이즈 유지 검증은 [현재 플랫폼 기록](https://github.com/nalpari/hoka-fo-pub/blob/5db7492d7013d077712245026ece97b1f39a130d/okf/architecture/responsive-platform-2026-10-28.md)에 명시했다. 이 절이 기존 UA 기반 플랫폼 설명을 대체한다. 작업 트리 출처: src/context/platform.tsx, src/context/ShopShell.tsx.

## 콘텐츠 이미지 렌더러 전환의 상태 영향 (2026-10-29)

ShopShell의 로고·푸터 브랜드·소셜/국가 아이콘과 메가메뉴 이미지를 `next/image`로 렌더링한다. 기존 메뉴·검색·장바구니 상태, 콜백, 링크와 수명은 변경하지 않았다. 이미지 렌더링 외의 Context 동작 변경은 없다.

## 버튼 통합의 공통 상태 영향 검토 (2026-10-28)

ShopShell의 검색·메뉴·닫기 등 기존 IconButton 호출을 Button variant="icon"으로 바꾸고 import를 평탄화했다. 로그인·장바구니·검색 상태, 이벤트 핸들러와 상태 수명은 변경하지 않았다. type="submit"과 aria-label·크기·className·기존 자식 아이콘을 보존한다.

작성: codex/gpt-6, 2026-10-28T10:35:32.418Z. 출처는 위 working_tree_sources의 이번 작업 트리 변경이며 기존 source_revision의 검증 기록과 구분한다.

## 보조 TS 모듈의 사용처별 배치 (2026-10-28)

ShopShell의 헤더·푸터·메뉴·검색 데이터는 src/data, 최근 검색 훅은 src/hooks로 옮겼다. 문의·런클럽의 상태 주입 컨텍스트는 src/context, 주소 초기값 계약은 src/types로 옮겼다. Provider와 훅의 구현·초기값·저장 키·상태 수명은 유지하며 모든 소비자는 동일한 새 모듈을 참조한다. [이동 목록과 검증](https://github.com/nalpari/hoka-fo-pub/blob/5db7492d7013d077712245026ece97b1f39a130d/okf/architecture/ts-module-ownership-2026-10-28.md).

작성: codex/gpt-6, 2026-10-28T10:52:23.370Z. 이번 작업 트리 출처는 위 working_tree_sources이며 고정 source_revision의 과거 이력과 구분한다.

## 화면 바인딩 계약 보완 (2026-10-29)

ShopShell.state와 도메인별 Context로 실제 데이터·서비스 함수를 연결한다. 로그인은 입력값을 전달하고 비동기 성공 이후 이동한다. 배송지·주문·리뷰의 서비스 모드는 현재 Provider 목록을 직접 표시하며 편집 초안을 유지한다. 데모 초기값 주입은 별도 유지한다. [연결 계약과 적용 범위](data-binding.md).

작성: codex/gpt-6, 2026-10-29T00:06:17Z. 출처는 위 working_tree_sources의 현재 작업 트리이며 API 연동 완료를 의미하지 않는다.

## PC 전환 시 모바일 전체메뉴 닫기 (2026-10-29)

AppLayout은 usePlatform()이 web인 렌더에서 열린 menuOpen을 false로 초기화하고, 모바일이면서 열린 경우에만 MenuDrawer를 렌더링한다. PC 전환으로 Drawer가 제거되어 스크롤 잠금과 포커스 제한이 해제되며 모바일 복귀 시 자동으로 재개방하지 않는다. 별도 matchMedia 구독이나 플랫폼 key를 추가하지 않아 명시적 플랫폼과 기존 상태 소유권을 유지한다.

검증: 실제 개발 페이지에서 1024→1025→1024px 전환, 하위 Men 메뉴에서 같은 전환, 모바일 재개방, 닫기 버튼과 Escape를 확인했다. PC 전환 후 body/html overflow가 visible이고 inert 요소가 0개임을 확인했으며 검색 입력·본문 휠 스크롤·홈 링크 클릭도 동작했다. Storybook의 고정 mobile AppLayout에서 1440px로 확대해도 메뉴 열림을 유지하고 Escape로 닫히며, 고정 web SiteHeader가 375px에서도 PC 헤더를 유지함을 확인했다. npm run typecheck와 ShopShell.tsx 대상 ESLint·Prettier 검사를 통과했다.

작성: codex/gpt-6, 2026-10-29T01:20:16Z. 출처: working_tree_sources의 src/context/ShopShell.tsx. 이 절은 모바일 전체메뉴의 플랫폼 전환 동작만 보완한다.

## 메가 메뉴 버튼 표현 정리 (2026-10-29)

ShopShell의 메가 메뉴 텍스트 항목은 `ghost`에서 `plain`으로 바꿨고, 메뉴 바깥 클릭 영역은 네이티브 버튼으로 바꿨다. 메뉴 열기·닫기 상태, 포커스 이동, 마우스 이벤트 및 표시 수명은 변경하지 않았다. 상태/라우팅 동작 대신 버튼 표현만 바뀐 점을 확인했다.

출처: working_tree_sources의 `src/context/ShopShell.tsx`. 상호작용 검증은 아직 수행하지 않았다.

## 아이콘 버튼 hover 배경 제거 (2026-10-29)

ShopShell의 닫기·뒤로가기 버튼에서 hover 배경을 별도로 설정하던 CSS 변수를 제거했다. 공통 `Button`의 `variant="icon"`이 hover 배경 없이 동작하도록 바뀌며, 메뉴 상태·클릭 처리·키보드 포커스 표시는 유지한다. 출처는 `src/context/ShopShell.tsx`와 `src/components/common/atoms/Button.tsx`다. 동작 검증은 수행하지 않았다.

## 계정 흐름과 현재 조회 상태 확장 (2026-10-29)

AccountFlowProvider는 인증 proof/신규·기존 분기/약관 버전별 동의/복구 참조를 라우트 사이 메모리에 유지한다. 비밀번호/proof는 브라우저 저장소에 저장하지 않는다. 서비스는 AccountServicesContext와 PhoneVerificationContext로 제공한다. 프로필은 최신 읽기값과 활성 편집 초안을 분리한다.

MyPageDataContext에 프로필·상품내역·쿠폰·요약/추천·결제수단·활동을 추가했다. SupportContent/Inquiry/RunClub/Home 컨텍스트는 실제 결과와 요청 상태를 직접 공급한다. 조회/재조회/DTO 변환·응답 순서는 연결 소유자 책임이고 UI는 성공 후에만 완료 처리한다. 미리보기 컨텍스트에 운영 데이터가 전달된다고 가정하지 않는다. 각 타입의 [개발팀 바인딩] 주석과 [상세 계약](data-binding.md)을 참고한다.

작성: codex/gpt-6, 2026-10-29T01:12:53Z. 이번 작업 트리의 출처는 working_tree_sources에 추가했으며 기존 고정 커밋 출처/검증 이력을 보존했다.

## 디자인에 필요한 선택·제출 상태 (2026-10-29)

쿠폰 초안/확정 선택, 기본배송지 저장 의도, 신청 취소, 인증 약관 본문과 등급 진행률을 기존 컨텍스트 계약에 추가했다. 실제 서비스 성공을 기다린 뒤 모달을 닫고 실패 시 초안과 오류를 유지한다. 서버 목록 재필터와 실제 금액 재계산은 하지 않는다. [구현 범위·출처·검증](https://github.com/nalpari/hoka-fo-pub/blob/5db7492d7013d077712245026ece97b1f39a130d/okf/architecture/design-implementation-2026-10-29.md).

## 러닝 세션 명칭과 IA 연결 정정 (2026-10-30)

러닝 세션 목록·상세·Empty의 현재 URL은 `/running/running-session` 아래이며 관련 RunClub 심볼·폴더를 RunningSession으로 변경했다. `/mypage/event-entries`는 유지한다. GNB Featured > Running Session과 IA 155가 목록을 연결한다. IA 158은 원본 Partnerships > UTMB의 메뉴만 유지하며 페이지·스토리·파일 연결 없이 디자인 미수급·퍼블리싱 대기다. IA 258·259는 기존 상태 확인 행으로 유지한다. 이전 run-club URL의 redirect는 추가하지 않는다. 앞선 IA 158 러닝 세션 연결 설명은 이 결정으로 대체하며 원본 계보·과거 검증 기록은 보존한다. 현재 출처는 src/data/megaMenu.ts, src/data/screenRegistry.ts, src/app/screen-index/screenConnections.ts 및 running-session 구현·Context다.

출처: 사용자 확정 결정과 현재 작업 트리. 생성 시점은 frontmatter를 따른다.

## 비대상 마이페이지 세 화면 삭제 (2026-10-30)

사용자 확정으로 /mypage/member-activity(멤버십 활동), /mypage/payment-methods(결제수단 관리), /mypage/referral(친구추천) 화면을 삭제했다. 친구추천 전용 ReferralContent·MetricGrid 스토리·route-preview 어댑터·타입 선언과 마이페이지 스토리 등록, 결제수단 전용 바인딩 스토리, route manifest 기대값을 정리했다. MetricGrid는 삭제 대상 화면과 전용 스토리 외 사용처가 없음을 확인했다. 실제 주문서 결제수단 선택·주문/환불 계약·대시보드·등급 화면은 유지한다. MyPageDataContext의 기존 외부 타입 필드는 호환을 위해 유지하되 삭제된 화면에 연결하라는 주석을 정정했다. 국가선택은 공통 D2 인계 대상으로 유지하며 이에 따라 앞선 결제수단·멤버십 활동·친구추천 IA/범위 미확정 항목은 모두 삭제 결정으로 종결한다. 출처: 삭제한 세 page.tsx와 친구추천 전용 구현/스토리/타입, src/stories/features/mypage/MyPageRoutePreview.tsx, MyPageRouteStory.tsx, src/stories/features/binding/RemainingBinding.stories.tsx, src/context/MyPageDataContext.ts와 tests/app-router.test.mjs. 그래프는 정식 screen-files 명령으로 재생성한다.

출처: 사용자 확정 결정과 현재 작업 트리. 생성 시점은 frontmatter를 따른다.

## 회원등급 표시 데이터 (2026-10-30)

`OverviewView.tierProgress`에 선택적 표시 문자열 `currentAmount`·`targetAmount`를 추가했다. 기존 `percent`·`label`과 overview.item 계약은 유지한다. rewards page는 현재 Context를 직접 읽으며 Provider가 있을 때 null/미공급 값을 기본 fixture로 채우지 않는다. Provider가 없을 때만 명시적 PC/MO fixture를 쓴다. 진행률을 금액에서 계산하지 않으며 조회·실패·재시도·갱신·오래된 응답 배제는 기존 연결 어댑터 책임이다. [UI 기록](ui.md#회원등급-시안-적용-2026-10-30)을 참고한다.

## 재입고 표시 상태 (2026-10-30)

`HistoryItem.status?: 'waiting' | 'sent'`를 추가했다. 연결된 재입고 목록은 현재 Provider의 product.name/gender/primaryImage·requestedAt·status를 읽고, `sent`는 발송완료 텍스트를 표시한다. 기존 호출자의 status 생략은 알림대기를 유지한다. PC/MO 미연결 시안의 상태·상품명 차이는 `MyPageProductHistory.restockPreview`에만 둔다. `cancelRestock`에는 상품 ID와 구분되는 신청 행 ID를 전달하며 기존 요청 훅의 pending/실패 유지·성공 후 닫기를 보존한다. 목록 갱신·오래된 응답 배제는 연결 소유자의 책임이고 API는 구현하지 않았다. 작업 트리 출처: `src/context/MyPageDataContext.ts`, `src/app/mypage/_components/MyPageProductHistory.tsx`, `src/stories/features/mypage/MyPage.RestockAlerts.Web.stories.tsx`.

## 전체 검색 표시 상태 검토 (2026-11-02)

검색 공통 Figma 섹션에 맞춰 src/context/ShopShell.tsx의 검색 표현과 src/components/common/organisms/Search/SearchHeader.tsx를 보정했다. 검색어·오류는 기존 SiteHeader/SearchOverlay의 제어/비제어 소유권, 최근 검색어는 useRecentSearches, 제출·검색 결과 URL은 기존 콜백을 유지한다. 추천/인기/자동완성은 기존 고정 예시이며 실제 검색 API나 금칙어 정책을 구현하지 않았다. 새 provider·인증·요청·저장 흐름은 추가하지 않았다.

PC 오류일 때 추천 영역을 숨기고 544px 패널에 오류만 표시하며 모바일은 기존 섹션을 유지한다. recentTopPadding은 기본 24px 또는 자동완성/오류 32px인 표시 옵션이다. 열린 상태에서 PC/MO 전환 시 입력값이 유지되는 것을 확인했다. 전체 수치와 검증 한계는 [전체 검색 Figma 적용](ui.md#전체-검색-figma-적용-2026-11-02)을 따른다. 기존 상태·서비스 계약은 이 표시 변경의 영향을 받지 않는다. 검토: codex/gpt-6, 2026-11-02T02:35:01.795Z; 위 두 파일은 미커밋 작업 트리 출처다.

## 헤더 검색어 미입력 오류와 닫기 (HKIT-3890)

헤더 돋보기로 검색창을 열고 빈 값이나 공백을 제출하면 현재 페이지에 머물며 입력 영역 아래에 `검색어를 입력해주세요.`를 표시한다. 오류 중에는 2px 빨간 테두리를 표시하고 PC는 544px 오류 패널, 모바일은 최근·추천·인기 검색어 섹션을 사용한다. 닫기·Escape·바깥 클릭과 PC 메뉴 전환은 공통 검색 숨김 경로에서 오류를 지운다. 다시 열면 새 제출까지 오류가 없다. 검색어 입력 시 기존 표시 오류를 지우며 정상 검색은 기존 결과 URL로 이동한다. 첨부의 금칙어 문구는 금칙어 시안에서 사용한 값이며 해당 판정은 서비스 연결 범위다.

시크릿 Chrome PC 창에서 검색 열기, 빈 값 제출, 닫기 후 초기화를 확인했다. Chrome의 새 브라우저 컨텍스트에서 PC 1920px·모바일 375px의 돋보기 빈 값 제출, 공백 Enter, 닫기·Escape와 재진입, 정상 검색 URL을 확인했다. 출처는 `src/context/ShopShell.tsx`·`ShopShell.recipe.tsx` 작업 트리와 [테스트 케이스 HKIT-504](https://hokakorea.atlassian.net/browse/HKIT-504), [결함 HKIT-3890](https://hokakorea.atlassian.net/jira/browse/HKIT-3890)이다.

## GNB 표시와 상태 경계 검토 (2026-11-02)

Navigation 시안 적용 범위의 ShopShell 메뉴·헤더·프로모션 표시를 검토했다. SiteHeader의 activeMenu/search 배타적 열림과 URL 활성 항목, MenuDrawer의 activeMenu·기본 Featured 열림·다른 그룹 전환·뒤로가기/닫기 포커스 소유권은 유지했다. 현재 앱의 로그인 상태도 바꾸지 않았다. 새 요청·인증·저장·서비스 콜백을 추가하지 않았다. MegaMenu.columns.activeItemEmphasis는 제목형 활성 강조를 고르는 표시 옵션이며 서버 카테고리 선택 정책이 아니다. [수치와 실제 확인](ui.md#gnb-figma-적용-2026-11-02)을 참고한다. 작업 트리 출처: src/context/ShopShell.tsx, src/data/megaMenu.ts. 검토: codex/gpt-6, 2026-11-02T03:53:14.763Z.

## 러닝세션 신청 pending 표시 보정 (2026-11-02)

기존 Context·요청 훅을 유지하고 pending을 두 신청 버튼에 전달했다. 운영 apply 완료 전 성공 안내를 표시하지 않으며 실패 시 상세를 유지한다. 신청 시작 문구와 보조 이미지 placeholder는 명시적 표시 데이터다. [디자인 수치·출처·연결 책임·실제 검증](running-session-design.md)을 참고한다. 작업 트리 출처: src/components/running-session/RunningSessionPage.tsx, src/components/running-session/runningSession.data.ts, src/app/running/running-session/[sessionId]/page.tsx, src/app/running/running-session/[sessionId]/_components/RunningSessionSessionContent.tsx, src/components/common/atoms/Badge.tsx. 검토: codex/gpt-6, 2026-11-02T04:21:59.926Z.

## 대형 PC 헤더 너비 정렬 (2026-11-02)

SiteHeaderInner의 최대 너비를 `max(1776px, var(--layout-web-content-max-width))`로 변경했다. 1920px 이하의 기존 헤더 여백·모바일 배치는 유지하며 본문이 더 넓어지는 대형 PC에서는 같은 콘텐츠 토큰까지 확장한다. ShopShell의 로그인·검색·메뉴·장바구니 상태와 이벤트 소유권은 변경하지 않았다. 작업 트리 출처: `src/context/ShopShell.tsx`; 너비 토큰 출처: `src/styles/global.scss`.

검증: codex/gpt-6, 2026-11-02T06:56:38Z. `/products` 브라우저에서 2560px/clientWidth 2545px의 헤더 내부와 본문이 모두 left 252.5px·right 2292.5px·width 2040px로 일치했다. 1920px의 헤더 1761px, 1200px의 가로 넘침 없음, 1199/1025px의 기존 1200px 캔버스, 1024/375px의 모바일 전환과 가로 넘침 없음을 확인했다. ESLint 대상 파일·Prettier·Panda 생성·typecheck가 통과했다. 명시적 Storybook 플랫폼과 메뉴를 연 상태의 resize는 이번 변경에서 확인하지 않았다.

## 표시 공통 재사용과 상태 소유권 유지 (2026-11-02)

ShopShell의 검색 입력은 기존 외부 form 안에서 SearchField(as=div)를 사용한다. 검색 value·submit·오류·portal·메뉴 이동과 복귀는 ShopShell 소유이며 중첩 form을 만들지 않는다. Button.unstyled는 메뉴/숨김 제출/백드롭의 원래 자식 구조와 이벤트를 유지한다. 조회·재입고 취소·쿠폰·리뷰 저장의 prop/context와 pending/error/retry 소유자를 이동하지 않았고, BindingFeedback.errorFirst는 리뷰의 기존 오류 우선 순서를 표시한다. [변경 소스·옵션·검증](common-reuse-audit.md)을 참고한다. 작업 트리 출처: src/context/ShopShell.tsx, src/components/common/molecules/SearchField.tsx, src/components/common/molecules/BindingFeedback.tsx, src/app/mypage/reviews/_components/MyPageReviewsContent.tsx.

전수 대조 검토: codex/gpt-6, 2026-11-02T05:57:28Z. 미커밋 변경 출처는 [조사표](common-reuse-audit.md)의 working_tree_sources에 기록한다.

## 디자인 상태 링크 지침 검토 (2026-11-02)

`src/context/platform.tsx`의 자동/고정 플랫폼 책임과 `src/app/support/inquiries/inquiryPreviews.ts`의 상태 fixture 대응을 검토했다. 이번 작업에서 context·fixture·상태 수명·서비스 연결을 변경하지 않았으며 기존 상태 설명에 영향은 없다.

출처: 사용자 확정 작업 범위와 위에 명시한 현재 저장소 파일. 검토 기준 HEAD: `14adcf0032c01a50ced619fb565e46a1d262f925`. 검토·기록 시점: 2026-11-02T09:21:14Z. 기존 출처·신뢰 상태는 유지하며 전체 작업 트리 재검증을 의미하지 않는다.

## 고정 상태 초기값 조사 (2026-11-02)

배송/세탁 탭의 기본 선택, checkout 배송지/요청사항, 쿠폰 employee 옵션, 마이페이지 로그아웃, 주소 삭제, 가입 약관과 잠금 해제 detail 초기값을 검토했다. 만료 preview는 secondsLeft=0과 인라인 notice를 설정하지만 모달을 여는 expired prop은 전달하지 않는다. 이전 약관은 시행일 선택 팝업을 제공하지 않는다. 이 구성을 [직접 링크 누락 조사](routing.md#디자인-상태별-ia-링크-조사-2026-11-02)와 구별해 기록하며 상태 owner·fixture·서비스 연결은 수정하지 않았다. 출처: 대응 route/preview, `src/components/phone-verification/PhoneVerificationStatePreview.tsx`, `PhoneVerificationContent.tsx`, `src/app/signup/terms/_components/SignupTermsStatePreview.tsx`. 검토·기록: codex/gpt-6, 2026-11-02T09:31:43Z.

## 전체 화면 퍼블리싱 인계 (2026-11-02)

전체 퍼블리싱 범위의 인증·조회·저장·삭제·견적·가격 합계·성공 이동과 이를 흉내 내는 요청/타이머/브라우저 저장소를 제거했다. AccountFlow/PhoneVerification/Orders/MyPage/Inquiry/ProductListing/Home/SupportContent/RunningSession 서비스 context와 요청 hooks를 제거하고 사용 타입은 소유 도메인으로 옮겼다. ShopShell.state는 로그인 여부와 헤더 카운트의 읽기 전용 표시값만 받는다. PlatformProvider·RoutePreview·준비된 Storybook 표시 context와 로컬 입력·탭·체크·아코디언·갤러리·모달 조작은 유지한다. 고정 오류는 편집해도 사라지지 않고 loading/error는 자동 완료로 바뀌지 않는다. 서버 연결은 향후 통합 소유자가 표시 DTO/실제 ID·입력 payload·pending/실패/재시도·성공 후 갱신을 별도로 구현해야 한다. 이전 절의 서비스 계약 설명은 역사적 기록이며 이 인계 범위에서는 더 이상 현재 구현을 설명하지 않는다.

[전체 화면 인계표](../development/markup-handoff.md)는 기본/상태 URL, IA, 기존 표현 근거와 실제 검사 범위를 연결한다.

출처: 현재 작업 트리의 위 구현과 대응 stories. 기준 HEAD: `eee69f7b80ddde079e0b634997df7f047f8e1809`; 검토·기록: codex/gpt-6, 2026-11-02T09:44:32.550Z. 기존 출처와 draft 신뢰 상태는 유지한다.

## 디자인 상태 직접 링크 구현 (2026-11-02)

추가된 상태는 최초 표시 fixture다. `initialDeliveryRequest`, `initialEditing`, `previewLogout`, `initialDetail`, `initialPreviousPickerOpen`은 각 기존 owner에서 로컬 draft/open 상태를 초기화하며 API 응답처럼 동기화하지 않는다. 실제 인증·저장·삭제·쿠폰 발급·결제·완료 이동을 새로 연결하지 않는다. 로그아웃 preview의 확인은 인증 상태를 바꾸지 않고 확인창만 닫는다.

잠금 해제의 expired preview는 로컬 expiredOpen을 true로 시작해 기존 ModalDialog에 전달하고 확인/닫기 시 false로 바꾼다. inline 만료 안내는 유지하며 타이머나 요청으로 완료시키지 않는다. 가입 인증의 기존 만료 표현과 기본 소비자의 서비스 계약은 유지한다. 신규 약관 preview의 designTerms 분기와 기존 연결 약관 분기를 구분해 범위 밖 body/이전 버전 데이터 소유권을 이동하지 않는다. 이전 약관 선택은 fixture 날짜만 선택하며 버전 전문은 등록 준비 중으로 표시한다.

[URL과 IA 대응](routing.md#디자인-상태-직접-링크-구현-2026-11-02)을 참고한다. 실제 연결 소유자와 fixture 경계는 변경한 owner의 `[ 개발팀 바인딩 ]` 주석에 기록했다.

출처: 사용자 확정 14개 상태와 앞선 디자인 조사 노드, 현재 변경 소스·고정 fixture. 작업 기준 HEAD: `eee69f7b80ddde079e0b634997df7f047f8e1809`. 기록: codex/gpt-6, 2026-11-02T09:59:35Z.

## Storybook 제거 (2026-11-03)

Storybook만 사용하던 RoutePreviewProvider/useRoutePreview와 routePreviewComponents registry를 제거했다. 도메인 Context와 화면 내부 상태 및 고정 상태 preview 소유권은 유지한다. 스토리 전용 IdConfirmationModal 중복 구현을 제거했으며 실제 아이디 안내 상태 화면과 외부에서 사용하는 component-contracts 타입은 보존한다.

출처: 사용자 요청과 위 파일의 현재 작업 트리. 기록: codex/gpt-6, 2026-11-03T04:36:24.907Z. 기존 generated·source_revision·draft 상태와 과거 출처는 보존한다.

## 상품 카드 호버 상태 검토 (2026-11-03)

ProductCard의 Quick View 제거와 하단 색상 캐러셀 교체를 검토했다. 선택 ID는 카드 로컬 상태이며 현재 product 옵션에서 찾아 미리보기만 변경한다. ShopShell·공유 context·관심상품 콜백·실제 조회/저장 상태 계약은 변경하지 않았다. 출처: ProductCard.tsx·ProductOptionList.tsx의 이번 작업 트리 변경.

## ShopShell 아이콘 통합 (2026-11-04)

헤더·푸터·알림 아이콘을 atoms/Icon name API로 옮겼다. 알림 수·색상 판정과 메뉴·검색 상태 소유권은 변경하지 않는다. HeaderIcon의 기존 desktopSrc/mobileSrc 필드는 경로 대신 IconAssetName을 받으며 내부 호출은 name을 사용한다. 소셜 파일명은 기존 세 제공자 키를 등록 이름으로 대응한다. 출처: src/context/ShopShell.tsx, src/types/component-contracts/context-ShopShell.d.ts.

## 아이콘 디렉터리 평탄화 (2026-11-04)

ShopShell의 멤버십·알림·소셜 아이콘 등록 이름을 평탄화했다. 상태 로직과 표시 크기는 유지한다. 출처: src/context/ShopShell.tsx.

## Font Awesome 공식 이름 적용 (2026-11-04)

아이콘의 공식 이름 전환에 맞춰 관련 호출부를 갱신했다. 상태·라우트·이벤트 소유권은 유지한다. 상세 대응표는 public/images/icon/README.md와 UI 문서를 따른다.

## 아이콘 색상 토큰 사용 (2026-11-04)

Icon 호출부와 가이드 복사 코드의 HEX 색상을 동일 값의 Panda 토큰으로 교체했다: #B3B3B3 → black.40, #F7F7F9 → black.10, #009DFF → blue.100. 색상 값과 상태 전환은 유지한다. 출처: panda.config.ts, IconGuide.tsx, LaunchCalendarContent.tsx, LaunchCalendarDetail.tsx, ShopShell.tsx.

## 기본 mask prop 생략 (2026-11-04)

레지스트리의 기본 mode가 mask인 돋보기·하트·장바구니·바구니·sort-down 호출에서 중복 mask prop을 제거했다. IconGuide/ButtonGuide의 미리보기·복사 코드에도 적용했다. mask={false}인 원본색 예외와 Icon 내부의 기본 모드 판정은 유지한다. 출처: Icon.assets.ts, Wishlist.tsx, Dropdown.tsx, ShopShell.tsx, IconGuide.tsx, ButtonGuide.tsx.

## Icon mask 재정의 옵션 제거 (2026-11-04)

푸터 국가 선택 화살표를 color="black.10"으로 전환하고 마지막 mask={false} 호출을 제거했다. IconProps의 mask와 호출부 재정의 분기를 삭제했다. 단색/원본색 렌더링은 Icon.assets.ts의 mode로만 결정하며 실제 CSS mask 렌더러는 유지한다. 가이드의 개별 mask 지정 안내도 제거했다. 출처: Icon.tsx, ShopShell.tsx, IconGuide.tsx. 이전 기록의 mask 재정의 계약은 이 변경으로 대체한다.

## Icon 속성 표기 순서 (2026-11-04)

Icon 사용처와 가이드 복사 코드는 name → size → color 순서로 적고 나머지 속성을 뒤에 둔다. 생략된 기본값은 추가하지 않으며 spread 경계의 덮어쓰기 순서는 보존한다. 표시 값·동작은 변경하지 않는다. 출처: src의 Icon 사용처 및 src/app/publishing-guide/_components/IconGuide.tsx.

ShopShell 알림 아이콘은 hoka- 이름의 쇼핑백·장바구니·계정 SVG를 사용한다. 알림 건수는 기존 파란 배지로 표시하며 건수의 소유권과 갱신 방식은 동일하다. 출처: src/context/ShopShell.tsx.

닫기·삭제의 기존 Solid xmark 호출 9곳을 디자인팀 hoka-action-xmark-regular로 통일했다. 각 호출의 14·16·18·24px 크기는 유지하고 Solid SVG·등록·가이드 항목을 제거했다. 출처: IconGuide.tsx와 관련 화면 호출부.

## Context 바인딩 주석 정리 (2026-11-05)

`InquiryPreviewContext.ts`·`RunningSessionSessionContext.ts`의 주석이 제거된 `InquiryDataContext`·`RunningSessionDataContext`로 연결하라고 안내하던 문장을 통합 소유자 연결·현재 연결 없음으로 고쳤다. Context 값과 타입은 바꾸지 않았다.

## 모바일 헤더 아이콘 규격 (2026-11-06)

출처: `src/context/ShopShell.tsx`, Figma `qyXJp4bnoeYSQxQULV8Wql`의 시안 Right Nav Panel. 모바일 검색·장바구니·메뉴는 22px 아이콘, 34×36px 클릭 영역, 6px 간격을 사용한다. 데스크탑·모바일 장바구니는 검정 아이콘과 12px 파란 배지, 흰 숫자로 표시하며 배지는 클릭 영역 기준 left 19px/top 0이다. 데스크탑 검색은 18px이며, 장바구니 아이콘 22px·배지 12px·흰색 숫자 8px은 모바일과 공통이다. NotificationCount의 지정된 8px 글자가 Typography body5에 덮이지 않도록 스타일 우선순위를 명시했다. 카운트 데이터와 메뉴·검색 동작의 소유권은 변경하지 않았다.

검증: Ego에서 모바일 아이콘 22px, 배지 12px·숫자 8px/흰색과 데스크탑 검색 16px·장바구니 22px를 실측했다. 버튼 최소 너비 36px이 34px 지정을 막는 것을 확인하고 minW도 34px로 수정했다. 후속 Ego 검증에서 모바일 검색·메뉴 클릭 영역 34×36px를 확인했다. 대상 ESLint 및 OKF 검사 통과.

추가 확인: 데스크탑 Figma 시안에서도 배지 숫자는 흰색이다. HeaderCartLink의 플랫폼별 색상 분기와 배지 위치 오버라이드를 제거하고 NotificationCount의 공통 위치(-7px/-3px)·흰색 기본값을 사용한다. iconLink의 동일한 모바일 너비·높이 재선언도 제거했다.

후속 Ego 검증: 데스크탑과 모바일 모두 장바구니 아이콘 22×22px, 배지 12×12px, 숫자 8px·rgb(255, 255, 255)로 실측했다. 대상 ESLint와 OKF 검사가 통과했다.

- 2026-11-06: 헤더 계정 링크는 두 플랫폼에서 NotificationIcon의 기본 크기 22px를 사용한다. 계정 알림 수가 제공될 때의 모습은 가이드 예시에서 확인한다.

- 2026-11-06: 헤더 NotificationIcon은 bag·user만 지원하며 두 variant를 같은 Icon 마크업으로 표시한다.

- 2026-11-06: 공통 헤더에서 #site-search-panel로 진입하면 검색 패널을 연다.

- 2026-11-06: NotificationCount의 기본 숫자 색상을 primary(검정)로 갱신했다. countTone이 생략된 헤더 알림 배지에 적용된다.

- 2026-11-06: SearchOverlay의 showRecentSearches 기본값은 true이며, false이면 목록과 해당 영역의 레이아웃을 숨긴다. 개별·전체 삭제는 패널이 열려 있는 동안만 적용된다.

- 2026-11-06: RecentSearchItem의 개별 삭제 X는 모바일 18px, 데스크탑 14px이며 왼쪽 시계 아이콘은 두 환경 모두 18px이다.

- 2026-11-06: 헤더 검색 패널은 SearchField의 기본 돋보기를 사용한다.

- 2026-11-06: MenuDrawerUtilityLinks는 다섯 메뉴 아이콘 모두에 16px와 black.10을 적용한다.

모바일 메뉴의 마이페이지 링크는 flex 가운데 정렬로 내부 Typography를 배치하여 링크의 별도 인라인 줄 상자로 생기는 높이 차이를 없앤다. 출처: `src/context/ShopShell.tsx` 작업 트리(2026-11-10).

2026-11-10: MenuDrawerHeader의 계정 아이콘에만 `translateY(-1px)`를 적용한다. 최종 소스에서는 비로그인 헤더에 적용하며 공통 Icon 및 다른 계정 아이콘은 변경하지 않는다. 출처: `src/context/ShopShell.tsx` 작업 트리.

2026-11-10: 메뉴 헤더의 마이페이지는 `ButtonLink variant="link"`로 밑줄을 표시하고 `/mypage` 탐색 시 메뉴를 닫는다. 기존 일반 Link의 정렬 스타일은 제거하고 공통 버튼 링크를 사용한다. 출처: `src/context/ShopShell.tsx` 작업 트리.

## 배송지 팝업 입력과 표시 경계 보완 (2026-11-13)

CheckoutShipping의 dialog 폼은 기존 ShippingDraft에 addressName을 추가하고 Address.name으로 초기화한다. inline 폼의 이메일·필드 구성은 유지한다. 시안의 목록 네 행과 1/10은 checkoutAddressPreview·checkoutAddressPagePreview에 명시하며, 연결된 context가 있으면 현재 addresses를 그대로 읽는다. 편집 중 들어온 데이터로 draft를 덮어쓰는 effect는 추가하지 않는다.

추가·수정·취소·입력·체크·닫기는 기존 로컬 UI다. 저장·삭제·더보기 버튼은 시안의 활성 외형만 표시하며 미연결 handler는 만들지 않는다. 저장·삭제·추가 조회·완료 이동은 실행하지 않는다. 브라우저에서 저장 클릭 후 팝업·초안 유지, 취소 시 목록 복귀, 추가 시 빈 배송지명, Escape 후 포커스 복귀를 확인했다. 실제 API와 submission payload는 주문서 연결 소유자가 구현할 경계이며 이번 디자인 변경을 서비스 구현으로 보지 않는다. 출처: CheckoutShipping.tsx·checkout-address-preview.ts 작업 트리 및 localhost, Codex, 2026-11-13.

배송지 빈 화면은 셸의 화면 높이 영역과 MyPageFrame의 fillAvailable 배치를 통해 모바일 남은 공간을 채운다. 기존 플랫폼 및 화면 상태 소유권은 유지한다.

## 모바일 전체 검색 결과 페이지 통일 (2026-11-17)

모바일 `/search?q=...`는 PC와 같은 일반 상품 검색 결과 레이아웃을 사용한다. 검색 전용 fixed 전체 화면·입력창·닫기 버튼을 제거하고 공통 헤더와 푸터를 표시한다. 재검색은 공통 헤더 검색 팝업에서 수행한다. 모바일 결과 제목 옆 필터 버튼과 필터 시트의 정렬·적용, PC 정렬 및 준비된 표시 데이터 경계는 유지한다. 이전 검색 결과 닫기 복귀 설명은 이 변경으로 대체하며 일반 검색 팝업의 로컬 닫기는 유지한다.

출처: `src/components/catalog/ProductListingPage.tsx`, `src/context/ShopShell.tsx` 작업 트리; Codex 작성, 2026-11-17. TypeScript와 대상 ESLint·Prettier를 통과했다. 브라우저에서 PC Clifton 결과 2건과 정렬, 390px 모바일 일반 결과·필터 버튼 및 검색 패널 미표시를 확인했다. 실제 검색 API는 연결하지 않았다.

- 머지 충돌 해결 후 회원정보 편집 화면과 모바일 검색 화면의 셸 분기를 복구했다.

## PC 헤더 로그인 표시 (2026-11-18)

`김호카 님`을 표시하던 이전 규칙은 2026-11-19 사용자 요청으로 대체했다. `ShopShell`의 `HeaderTools`는 PC(`web`)에서 account 아이콘 바로 오른쪽에 기존 `isLoggedIn`이 true이면 `/mypage`의 `마이페이지`, false이면 기존 `로그인 | 회원가입` 링크를 body3로 표시한다. 장바구니는 이 묶음 오른쪽에 위치한다. 모바일 상태·메뉴와 인증 소유권은 유지한다.

출처: `src/context/ShopShell.tsx` 작업 트리. 대상 ESLint와 전체 TypeScript 검사를 통과했다. 브라우저 시각 검증은 수행하지 않았다.

후속 검증(2026-11-19, Codex): localhost PC1572px의 로그인 링크 위치와 `/mypage` href, MO390px의 텍스트 미표시·기존 아이콘을 확인했다. 비로그인 분기는 코드로 검토했으며 브라우저에서 상태를 바꾸어 검증하지 않았다. 대상 ESLint와 전체 TypeScript 검사 통과. 출처: `src/context/ShopShell.tsx` 작업 트리.

## 로그아웃 확인의 로컬 헤더 전환 (2026-11-19)

마이페이지 로그아웃 확인은 `ShopPreviewContext`로 `ShopShell`의 로컬 `previewLoggedOut`만 true로 변경한다. PC 헤더는 `로그인 | 회원가입`으로 전환하고 모바일 account도 비로그인 표시를 따른다. 확인창 닫기는 상태를 유지한다. 새로고침·셸 재마운트 시 초기 로그인 fixture로 복귀한다. 실제 인증·요청·저장·완료 이동은 없으며 이전 확인창만 닫는 규칙을 이 사용자 요청 범위에서 대체한다. Context가 없는 단독 화면에서는 확인창만 닫는다.

출처: `src/context/ShopShell.tsx`, `src/context/ShopPreviewContext.ts`, `src/app/mypage/_components/MyPageContent.tsx` 작업 트리; Codex 작성, 2026-11-19.

검증(2026-11-19, Codex): 브라우저 PC에서 확인창 닫기 후 마이페이지 표시 유지, 확인 후 로그인·회원가입 링크(`/login`·`/signup`) 전환과 현재 경로 유지, 새로고침 후 초기 표시 복구를 확인했다. MO390px 확인 후 account 마이페이지 아이콘 제거도 확인했다. 대상 ESLint·Prettier 및 전체 TypeScript 검사 통과.

## 온라인 회원등급 안내와 공유 본문 (2026-11-19)

셸의 `ShopPreviewContext`는 기존 로그아웃 콜백과 현재 isLoggedIn 표시 상태를 공유한다. `useShopPreviewLogout`의 기존 호출 계약은 유지하며 `useShopPreviewLoggedIn`으로 고객센터 개인 요약 표시를 제어한다. 실제 인증은 없고 로컬 로그아웃 확인 후 클라이언트 탐색한 고객센터도 개인 요약을 숨긴다. 새로고침 시 기존 로그인 예시를 다시 사용한다. 개인 요약과 혜택 데이터는 `MembershipRewards`의 현재 summary/benefits props를 읽으며 로컬 draft나 일회성 데이터 복사를 만들지 않는다.

출처: [온라인 회원등급 안내 PC·모바일 시안](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design), 현재 사용자 화면 코멘트, 위 working_tree_sources의 작업 트리. Codex 작성·검토, 2026-11-19.

로그인 전후 고정 상태: `/support/member-benefits?preview=logged-out`과 `?preview=logged-in`을 IA213의 별도 STATE 링크로 노출한다. 기본 경로는 셸의 현재 표시 상태를 따르고, 두 preview는 인증 상태를 바꾸지 않은 채 개인 요약 노출만 고정한다. 쿼리는 `useSearchParams`로 읽으며 기존 루트 Suspense 경계를 유지한다.

검증(2026-11-19, Codex): PC1920·MO375에서 두 로그인 경로의 공통 본문이 텍스트·크기·상대 위치·글자/행간/간격 계산값까지 동일함을 확인했다. 로그인 전후 query 4개 조합의 개인 요약 유무·RUNNER 확정 문구·가로 overflow 없음, IA213의 기본 및 로그인 전/후 링크를 확인했다. PC·MO에서 로컬 로그아웃 확인 후 클라이언트 탐색한 기본 고객센터의 개인 요약 숨김과 혜택 유지를 확인했다. 기존 마이페이지 로딩·오류 안내도 확인했다. Pretendard Black 실제 글리프 폰트를 확인했고 영문은 로드된 HOKA 자산을 사용한다(브라우저 내부 폰트명은 점으로 보고됨). 대상 ESLint·Prettier·전체 TypeScript·Panda·소스 그래프·프로덕션 빌드(164개 정적 페이지 생성)를 통과했다. 전체 lint는 실행하지 않았다. 실제 인증/등급 조회 API는 미연결이다.

## 스테이징 굵기 반영 (2026-11-19)

ShopShell의 스테이징 변경은 헤더 메뉴·푸터 제목/사업자명 Medium 표시이며 인증·플랫폼·전환 상태는 유지한다. 출처는 src/context/ShopShell.tsx의 스테이징 내용이다.

## 반응형 굵기와 탭 고정 정책 반영 (2026-11-20)

ShopShell의 스테이징 변경은 푸터 개인정보처리방침·사업자정보 링크 Medium, 사업자명 Bold 표시이며 플랫폼·인증·상태 수명은 유지한다. 출처: src/context/ShopShell.tsx 인덱스.

## GNB 런칭캘린더 숨김 (2026-11-20)

- 작업 트리 출처: `src/context/ShopShell.tsx`. PC 주요 메뉴와 모바일 쇼핑 메뉴에서 런칭캘린더 진입 항목을 제거했다. 기존 런칭캘린더 페이지와 별도 화면 안내 링크는 유지한다.
- 마지막 메가메뉴의 Tab 경계는 헤더 도구의 첫 포커스 대상으로, 헤더 도구의 Shift+Tab은 마지막 메가메뉴의 마지막 항목으로 연결한다.
- 검증: 대상 ESLint와 전체 TypeScript 검사를 통과했다. 브라우저 실행 검증은 수행하지 않았다.


## 모바일 검색결과 헤더와 검색 초안 (2026-11-20)

AppLayout은 모바일 /search에서도 SiteHeader를 표시한다. /search와 /search/preview-no-results의 모바일 푸터는 숨긴다. PC와 다른 경로의 헤더·푸터 조건은 유지한다. 검색결과 입력 초안은 SearchListingLayout에 두고 q가 바뀌면 기존 query key 경계에서 초기화한다. Enter 제출은 기존 쿼리를 보존하고 q를 교체하며 page를 제거해 /search로 이동한다. 조회·요청 상태·실패/재시도 및 최신 응답 교체는 기존 통합 소유자의 data 계약으로 남는다.

375px 검색 제출·필터 열기·빈 결과와1440px PC를 브라우저로 확인했다. 작업 트리 출처: src/context/ShopShell.tsx, src/components/catalog/ProductListingPage.tsx.

## PC 헤더 로그인 전후 표시 복구 (2026-11-23)

사용자 브라우저 코멘트에 따라 `src/context/ShopShell.tsx`의 HeaderTools에서 PC 로그인 후 마이페이지 텍스트를 제거했다. 로그인 전은 사람 아이콘 → 장바구니 아이콘 → 로그인 | 회원가입, 로그인 후는 사람 아이콘 → 장바구니 아이콘 순서다. 2026-11-19의 로그인 후 텍스트 규칙을 이 지시로 대체한다. 아이콘의 접근성 이름과 링크는 유지하며 기존 state.isLoggedIn과 로컬 로그아웃 표시 소유권, 모바일 비로그인 사람 아이콘 숨김은 변경하지 않았다.

검증: codex/gpt-6, 2026-11-23 KST. PC1440px에서 로그인 후 도구 텍스트는 장바구니 숫자만 남고, 로컬 로그아웃 확인 후 로그인·장바구니·로그인 텍스트·회원가입 링크의 x좌표가 순서대로 증가하는 것을 확인했다. 새로고침 후 로그인 fixture 복귀와 모바일 비로그인 사람 아이콘 display:none을 확인했다. 대상 ESLint·Prettier, 전체 TypeScript, Panda 생성 통과. 실제 인증 서비스는 연결하지 않았다. 출처는 사용자 코멘트와 해당 작업 트리다.

## 폼 placeholder 제거 상태 검토 (2026-11-24)

`src/context/ShopShell.tsx`의 검색 입력 안내 문구를 제거했다. 검색어 값·제출 콜백·검색 패널 상태와 자동/고정 플랫폼 판별은 변경하지 않았다. 다른 폼의 입력·선택 상태 소유권도 그대로다. 출처: 해당 context와 변경된 폼 호출부의 작업 트리. 기록: codex/gpt-6, 2026-11-24.

## 타이포그래피 플랫폼 연결 (2026-11-25)

Typography의 `web`·`mo`는 기존 `usePlatform()`으로 선택하고 Body는 공통 조합을 사용한다. 플랫폼 판별 기준 또는 overlay 상태 소유권은 기존 구현을 따른다. ShopShell의 내비게이션·검색·푸터 제목과 본문은 화면 역할별 신규 스타일로 연결한다. 디자인 가이드의 Wide·Compact 예시는 명시적 플랫폼을 사용한다. [폰트 체계](ui.md#displayheadingbody-타이포그래피-이관-2026-11-25).

### GNB·푸터 Figma 타이포그래피 (2026-11-30)

ShopShell의 PC 메가메뉴 Featured 제목은 24px·900·23.04px, 하위 링크는 16px·400·20.8px을 사용한다. 모바일 고객 지원 메뉴 라벨 행간은 18.2px이다. PC와 모바일 GNB 카테고리 라벨은 기존 영문 데이터를 표시하며, 시안 굵기를 지원하는 Pretendard SemiBold(PC 17px·600)와 ExtraBold(모바일 22px·800)를 사용한다. 공통 Button 내부 텍스트의 기본 행간 정책을 적용해 카테고리 라벨의 계산 행간은 PC 25.5px, 모바일 22px이다.

푸터 그룹 제목은 PC 18px·900·26px, 모바일 16px·900·20.8px이다. 사업자명은 PC 17px·900·25.5px, 모바일 15px·900·22.5px이다. 제목 굵기는 Figma에 기록된 Black 모드를 적용한다. PC 영문 탐색 링크와 모바일 해외 사이트 링크의 행간은 각각 18.2px, 15.6px이다. 개인정보처리방침의 Medium 500과 기존 약관 크기·행간을 유지한다. 메뉴 데이터, 탐색 대상, 플랫폼 선택 및 열기·닫기 상태의 소유권은 동일하다.

출처는 `src/context/ShopShell.tsx` 작업 트리와 [Figma Main / PLP / PDP](https://www.figma.com/design/soQFEF6eeDjnQP7wY9Q96M/Main---PLP---PDP)다. Codex가 2026-11-30에 PC 1920px·모바일 375px로 열린 메뉴와 푸터의 계산 스타일, 카테고리 글꼴 face, 가로 오버플로가 없음을 확인했다.

### ShopShell 스타일 소유권 (2026-11-30)

`src/context/ShopShell.recipe.tsx`에서 모바일 메뉴, 푸터, 검색, 홍보 배너, PC 메가메뉴와 헤더 도구의 Panda 스타일을 관리한다. `ShopShell.tsx`는 기존 레이아웃 컴포넌트, 메뉴·검색 상태와 접근성 동작을 담당한다. 실측한 홍보 문구 너비와 알림 아이콘 입력으로 결정되는 CSS 값은 해당 컴포넌트에서 계산한다. 출처는 두 파일의 작업 트리다. Codex, 2026-11-30.

PC 1920px·모바일 375px에서 GNB와 푸터의 분리 전후 계산 스타일 및 크기를 대조했다. 두 화면의 검색 패널을 열고 빈 검색어를 제출했을 때 오류 문구와 입력 테두리색 변경을 확인했다.

## 검색어 입력 오류 표시

검색어가 비어 있으면 PC 헤더와 모바일 검색 입력의 테두리에 red.80, 오류 안내 글자에 accent를 적용한다.

PC와 모바일 검색 패널에서 최근 검색어를 한꺼번에 지우는 버튼은 ‘전체삭제’로 표시한다.

## IA 검수 목록의 공통 셸 2026-11-27

ShopShell의 AppLayout은 /screen-index와 /screen-review에서 공통 쇼핑 헤더·푸터를 생략하고 독립 IA 목록을 표시한다. 두 경로 모두 기존 플랫폼 컨텍스트로 반응형 스타일을 적용한다. 출처는 src/context/ShopShell.tsx 작업 트리다.

### 독립 시스템 상태 화면 (2026-12-22)

`ShopShell`은 시스템 점검의 전체 화면 경로에서 플랫폼 컨텍스트와 안내 본문을 렌더링하고 공통 헤더·띠배너·푸터를 생략한다. 404와 서비스 이용 불가의 전체 화면 경로는 공통 헤더를 표시하고 띠배너와 푸터를 생략한다. 기본 경로와 등록되지 않은 주소의 404에서는 일반 사이트 셸을 표시한다. 출처는 사용자 요청과 `src/context/ShopShell.tsx` 작업 트리다.

헤더 알림 개수 라벨은 ShopShell 레시피에서 body.10 크기와 줄높이 1을 적용한다.

공통 푸터의 통신판매 신고번호는 `src/context/ShopShell.tsx`에서 정적 사업자 정보로 표시한다. 표기값은 `2026-서울금천-2470`이다.

2026-12-30 황병기 기획자 요청으로 [공통 푸터](../../src/context/ShopShell.tsx)의 `FooterLegalLinks`에서 대표이메일 행과 `mailto:` 링크를 삭제했다. Chrome에서 상품 상세의 PC(1249px)와 모바일(390px) 푸터를 확인했다. 사업자정보확인 다음에 호스팅 서비스 제공자 행이 각각 10px, 12px 간격으로 이어진다.

- 공통 셸의 PC GNB 메뉴는 b3S 기본 크기(18px)를 따르고, PC 푸터 사업자명은 16px로 표시한다.

공통 셸의 PC 푸터는 HOKA Fly Human Fly 로고를 144.455 × 28px로 표시한다.

PC 푸터의 네 메뉴 그룹 제목과 회사명은 굵기 700으로 표시한다. [모바일 푸터 카테고리 제목](#모바일-푸터-카테고리-제목-2026-12-14)에도 굵기 700을 적용한다.

푸터의 PC 열과 모바일 아코디언은 같은 메뉴 데이터를 사용한다. GORE-TEX® 링크는 사용자 지정 주소 `/story/gore-tex`를 사용하며 해당 화면은 구현 대기 상태다. 출처는 사용자 브라우저 코멘트와 `src/context/ShopShell.tsx`, `src/data/footerData.ts` 작업 트리다. [푸터 ABOUT US 메뉴](../project.md#푸터-about-us-메뉴-2026-12-18)

GNB에서 새 UTMB 주소 `/story/utmb`로 진입하면 스토리 메뉴가 현재 위치로 표시된다. [UTMB 진입 경로](routing.md#hoka-x-utmb-2026-12-11)

PC 푸터의 고객센터 연락처·운영시간·휴무일은 서비스이용약관과 같은 14px 본문 서식을 사용하며 각 행 사이 간격은 PC 10px·모바일 12px이다.

PC 회사명은 메뉴 제목과 같은 b3B 스타일과 20px 본문 간격을 사용한다.

푸터 해외 사이트 링크의 화살표는 12×12px로 표시한다.

## 모바일 푸터 카테고리 제목 (2026-12-14)

HKIT-3829에 따라 Company·Customer Care·Resources·Shop의 모바일 아코디언 제목은 The Future HOKA Bold(700)로 표시한다. `src/context/ShopShell.recipe.tsx`의 Black 굵기 재정의를 제거해 `FooterAccordionNavigation`의 `b4B`가 굵기를 결정한다. 출처는 이슈에 첨부된 비교 화면, [Main / PLP / PDP](https://www.figma.com/design/soQFEF6eeDjnQP7wY9Q96M/Main---PLP---PDP)의 Mobile / Footer / Active 및 코드 작업 트리다.

Codex가 Chromium에서 모바일 375px의 네 제목이 900에서 700으로 바뀌고 16px 크기와 20.8px 행간을 유지하는 것을 확인했다. Company 메뉴를 열고 닫았으며 PC 1440px의 네 제목은 기존 700이었다.

## 모바일 내비게이션 1차 메뉴 높이 (2026-12-14)

HKIT-3834의 Mobile / Top Nav 시안에서 첫 카테고리 행 높이는 49px, Mobile / Men Category의 아코디언 트리거는 50px이다. `src/context/ShopShell.recipe.tsx`의 모바일 1차 메뉴 행에 최소 높이 49px과 상하 패딩 12px을 적용해 24px 높이의 기존 텍스트 줄 상자에서 시안의 행 높이를 맞췄다. 출처는 이슈에 첨부된 비교 화면, [Main / PLP / PDP](https://www.figma.com/design/soQFEF6eeDjnQP7wY9Q96M/Main---PLP---PDP) 속성 패널과 작업 트리다.

Codex가 Chromium 320px과 375px에서 1차 메뉴 49px, 상세 메뉴 아코디언 50px과 상세 진입·아코디언 열기·뒤로 가기·메뉴 닫기를 확인했다.

## 모바일 내비게이션 하위 카테고리 간격 (2026-12-14)

HKIT-3835의 모바일 상세 메뉴에서 펼친 하위 카테고리 항목 사이는 16px이다. `src/context/ShopShell.tsx`의 `MenuDrawerGroups`가 목록의 세로 간격을 관리한다. 출처는 이슈에 첨부된 16px 규격과 [Main / PLP / PDP](https://www.figma.com/design/soQFEF6eeDjnQP7wY9Q96M/Main---PLP---PDP)의 Mobile / Men Category다.

Codex가 Chromium 320px·375px에서 남성·여성 상세 메뉴의 액티비티를 열고 항목 사이 간격 16px과 뒤로 가기를 확인했다.

## 모바일 푸터 하위 링크 정렬 (2026-12-14)

HKIT-3828에 따라 모바일 푸터 하위 링크를 상위 제목과 같은 왼쪽 선에 정렬한다. `src/context/ShopShell.recipe.tsx`의 아코디언 패널에서 왼쪽 28px 패딩을 제거했고, `SiteFooter`의 공통 좌우 16px을 사용한다. 출처는 이슈에 첨부된 비교 스크린샷과 작업 트리다.

Codex가 Chromium 320px·375px에서 Customer Care를 열어 제목과 Membership 시작점이 각각 왼쪽 16px이고 푸터 좌우 패딩이 16px임을 측정했다. 닫기 동작과 1440px PC 푸터 탐색 표시도 확인했다.

[Main / PLP / PDP](https://www.figma.com/design/soQFEF6eeDjnQP7wY9Q96M/Main---PLP---PDP)의 Footer - Mobile과 Mobile / Footer / Active를 대조했다. 두 상태에서 모바일 카테고리 제목은 16px Bold(700), 제목 행은 56px이다. 링크에는 14px Regular(400), 세로 트림과 22px 세로 간격을 적용한다. 세로 트림을 지원하지 않는 브라우저는 일반 줄 상자가 커지는 만큼 11px 간격을 사용한다. 펼친 목록의 가로 간격은 0이고 제목과 화살표는 행 양 끝에 정렬한다.

375px에서 접힌 메뉴는 224px, 열린 목록은 약 189.4px로 측정됐다. 320px에서도 같은 높이와 좌우 여백을 확인했고, PC 1440px 제목은 18px Bold(700)였다.

모바일 메뉴 하위 화면의 뒤로 가기에는 공통 hoka-nav-chevron-left-regular 아이콘을 24px 프레임으로 사용한다.

모바일 메뉴 아코디언은 접힌 상태에서 plus-regular 18px, 펼친 상태에서 minus-regular 18px 아이콘을 표시한다.

모바일 메뉴 1차 카테고리의 오른쪽 화살표는 공통 chevron-right 아이콘을 18px로 표시한다.
