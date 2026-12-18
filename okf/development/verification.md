---
type: Playbook
title: '변경 검증'
description: '변경 범위에 맞는 정적 검사, 빌드와 수동 검증을 안내한다.'
tags: [verification, testing, build]
status: draft
updated: '2026-12-14'
generated:
  by: codex/gpt-6
  at: '2026-11-02T09:59:35Z'
source_revision: b3f7243062b500eb4909961667ad142cc368ff91
working_tree_sources:
  - tests/wh-file-summary.test.mjs
  - src/components/membership/MembershipRewards.recipe.tsx
  - src/components/membership/MembershipRewards.tsx
  - src/components/membership/rewards-data.ts
  - src/components/common/molecules/CautionSection.tsx
  - src/components/support/InquiryCautions.tsx
  - src/app/checkout/_components/CheckoutDiscountSummary.tsx

  - .agents/skills/hoka-markup-handoff/references/component-quality.md
  - tests/empty-state-types.test.mjs
  - src/app/cart/_components/CartProductSection.tsx
  - src/app/checkout/_components/CheckoutCouponDialog.tsx
  - src/app/checkout/checkout-summary.ts
  - src/app/mypage/orders/_components/OrderTrackingDialog.tsx
  - src/app/cart/_components/CartDialogs.tsx
  - src/app/launch-calendar/_components/LaunchCalendarDetail.tsx
  - src/app/mypage/orders/_components/OrderClaimRequest.tsx
  - src/app/mypage/coupons/_components/CouponManagement.tsx
  - src/app/publishing-guide/_components/ModalGuide.tsx
  - src/components/common/layouts/ModalDialog.recipe.tsx
  - tests/modal-dialog-types.test.mjs
  - src/app/screen-index/page.tsx
  - src/app/screen-index/screenChangeHistory.ts
  - src/app/screen-index/screenChangeHistory.generated.json
  - tests/main-change-history.test.mjs
  - src/app/screen-index/screenDevelopers.ts
  - src/app/wh/_components/work-history-animations.css
  - src/app/wh/_components/WorkHistoryLoading.tsx
  - src/app/wh/_components/FileSummary.tsx
  - panda.config.ts
  - src/components/common/molecules/ProductCard/ProductCard.tsx
  - src/components/common/molecules/ProductOptionList.tsx
  - src/types/component-contracts/components-common-molecules-ProductCard-ProductCard.d.ts
  - src/components/common/molecules/SupportTabs.tsx
  - src/app/support/after-sales/page.tsx
  - src/app/support/care/page.tsx
  - src/components/common/molecules/HelpTips.tsx
  - src/app/login/_components/LoginContent.tsx
  - src/app/checkout/_components/CheckoutForm.tsx
  - src/app/checkout/_components/CheckoutShipping.tsx
  - src/app/checkout/_components/CheckoutStatePreview.tsx
  - src/app/mypage/_components/MyPageContent.tsx
  - src/app/mypage/addresses/_components/AddressStatePreview.tsx
  - src/components/common/molecules/PreviousTermsPicker.tsx
  - src/app/signup/terms/_components/SignupTermsContent.tsx
  - src/app/signup/terms/_components/SignupTermsStatePreview.tsx
  - src/components/phone-verification/phone-verification.types.ts
  - src/components/phone-verification/PhoneVerificationContent.tsx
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
  - src/stories/features/binding/DesignBinding.stories.tsx
  - src/stories/components/common/organisms/Search/SearchOverlay.stories.tsx
  - src/stories/components/common/molecules/ProductPrice/ProductPrice.stories.tsx
  - src/components/phone-verification/PhoneVerificationStatePreview.tsx
  - tests/form-controls.test.mjs
  - tests/preview-links.test.mjs
  - tests/app-router.test.mjs
  - src/stories/features/login/LoginPage.scenarios.tsx
  - src/stories/features/cart/CartPage.scenarios.tsx
  - src/app/login/preview-error/page.tsx
  - src/app/cart/preview-empty/page.tsx
  - src/app/screen-index/storybookLinks.ts
  - src/stories/features/screen-index/IaStructurePage.stories.tsx
  - tests/screen-progress.test.mjs
  - scripts/screen-files.mjs
  - src/app/screen-index/screenConnections.ts
  - src/app/screen-index/_components/IaStructurePage.tsx
  - src/app/screen-index/sourceGraph.generated.json
  - tests/screen-files.test.mjs
  - src/components/orders/OrdersRoute.tsx
  - src/components/orders/order-policy.ts
  - src/context/OrdersContext.ts
  - src/context/AccountFlowContext.tsx
  - src/types/binding.ts
  - tests/inquiry-binding.test.mjs
  - src/stories/features/binding/RemainingBinding.stories.tsx
  - tests/cart-display.test.mjs
  - src/stories/features/binding/Binding.stories.tsx
  - .codex/skills/component-reusability/references/data-binding.md
  - .codex/skills/component-reusability/references/page-ownership.md
  - .codex/skills/component-reusability/references/form-fields.md
  - src/stories/components/common/atoms/Button/Button.Social.stories.tsx
  - src/stories/components/common/atoms/Button/Button.LoadMore.stories.tsx
  - src/types/type-tests/Button.type-test.tsx
  - tests/import-order.test.mjs
  - AGENTS.md
  - .codex/skills/component-reusability/SKILL.md
  - tests/order-policy.test.mjs
  - src/stories/features/orders/OrdersPage.mobile.stories.tsx
  - tests/product-detail-presentation.test.mjs
  - src/app/products/[id]/productDetailPresentation.ts
  - okf/architecture/storefront-design.md
  - tests/app-router.test.mjs
  - tests/form-controls.test.mjs
  - src/components/common/atoms/RatingStars/RatingStars.tsx
  - src/stories/components/common/atoms/RatingStars/RatingStarsSelection.stories.tsx
  - src/stories/features/forms/form-state-audit/account.scenarios.tsx
  - src/stories/features/forms/form-state-audit/controls.scenarios.tsx
  - src/stories/features/forms/form-state-audit/enterAddress.ts
  - src/stories/features/forms/form-state-audit/MO.Expired.stories.tsx
  - src/stories/features/forms/form-state-audit/MO.Inheritance.stories.tsx
  - src/stories/features/forms/form-state-audit/MO.Validation.stories.tsx
  - src/stories/features/forms/form-state-audit/mypage.scenarios.tsx
  - src/stories/features/forms/form-state-audit/PC.Expired.stories.tsx
  - src/stories/features/forms/form-state-audit/PC.Inheritance.stories.tsx
  - src/stories/features/forms/form-state-audit/PC.Validation.stories.tsx
  - src/stories/features/forms/form-state-audit/product.scenarios.tsx
  - src/stories/features/forms/form-state-audit/shared.tsx
  - src/stories/features/forms/form-state-audit/support.scenarios.tsx
  - .storybook/preview.ts
  - tests/email-validation.test.mjs
  - src/lib/emailValidation.ts
  - src/stories/features/phone-verification/PhoneVerificationPage.stories.tsx
  - src/lib/passwordValidation.ts
  - src/stories/features/find-account/PasswordResetPage.stories.tsx
  - src/stories/features/signup/SignupPage.stories.tsx
  - src/stories/features/signup-registration/RegistrationPage.stories.tsx
  - tests/account-recovery.test.mjs
  - tests/checkout-summary.test.mjs
  - eslint.config.js
  - tests/okf-sync.test.mjs
  - scripts/okf-sync.mjs
  - scripts/okf.ps1
  - src/stories/features/support/SupportPages.stories.tsx
  - src/app/support/inquiries/new/order-products/page.tsx
  - src/components/support/InquiryOrderLookupPage.tsx
  - src/components/support/InquiryNewPage.tsx
  - src/app/support/inquiries/new/inquiryOrderSelection.storage.ts
  - src/stories/features/Mockup/teamwear/TeamwearPage.stories.tsx
sources:
  - id: package-json
    resource: https://github.com/nalpari/hoka-fo-pub/blob/b3f7243062b500eb4909961667ad142cc368ff91/package.json
    title: 'package.json'
  - id: tests-app-router-test-mjs
    resource: https://github.com/nalpari/hoka-fo-pub/blob/b3f7243062b500eb4909961667ad142cc368ff91/tests/app-router.test.mjs
    title: 'tests/app-router.test.mjs'
  - id: -storybook-preview-ts
    resource: https://github.com/nalpari/hoka-fo-pub/blob/b3f7243062b500eb4909961667ad142cc368ff91/.storybook/preview.ts
    title: '.storybook/preview.ts'
---

# 변경 검증

## 모바일 새로고침의 서버 초기 화면 (2026-12-14)

`tests/form-controls.test.mjs`는 서버의 기본 PC 스냅샷, 요청의 모바일 스냅샷, 반대 초기값에 대한 명시 PC·모바일 미리보기 우선순위를 검증한다. 브라우저에서는 모바일 홈에 접속한 뒤 같은 세션에서 새로고침한다. hydration 스크립트를 지연시킨 상태에서 모바일 헤더와 대표 배너가 표시되는지 확인하고, 스크립트를 재개한 뒤 메뉴를 열고 닫는다. 1024/1025px 리사이즈 후 서버 응답의 `body` 클래스가 바뀌는지도 확인한다.

## 로드·트레일 러닝 가이드 (2026-12-11)

IA 경로 회귀 검사는 153·154의 원본 Featured 계층, 각각의 경로 및 진입 파일을 확인한다. 기존 미리보기 링크·진척도·소스 그래프 검사와 함께 32개가 통과했다. 변경 파일의 ESLint와 TypeScript 검사도 통과했다. [가이드 경로와 폰트 비교](../architecture/routing.md#로드트레일-러닝-가이드-2026-12-11)

Chromium 1920px·375px에서 로드 8개·트레일 4개 상품, 상품별 비교 항목 4개, 플랫폼별 히어로 자산, 주요 글꼴의 계산값과 전체 문서에 가로 넘침이 없는 것을 확인했다. 모바일에서 첫 상품 그룹의 카드와 비교표가 함께 가로로 이동하고, PC에서 스토리 메뉴의 현재 상태 및 IA 양쪽 링크가 표시되는 것을 확인했다.

## UTMB 메뉴·IA와 코스 탭 검증 (2026-12-11)

`tests/preview-links.test.mjs`는 기존 IA 158의 Partnerships 계층, 새 UTMB 경로와 페이지 소스를 확인하며 Featured의 러닝 세션 계층과 링크 검사도 유지한다. preview 링크·진행 상태·소스 그래프 검사 31개, TypeScript와 프로덕션 빌드가 통과했다. 빌드는 UTMB 경로를 정적으로 생성했다. PC·모바일 Chromium에서 GNB 링크로 진입했고 IA 구조도의 연결 경로와 페이지 소스를 확인했다.

2026-12-18 IA 158의 기대 주소를 `/story/utmb`로 갱신했다. 소스 연결은 기존 `src/app/explore/partnerships/utmb/page.tsx`를 사용한다. 관련 Node 테스트 22개를 통과했다. Chrome PC 1203px·모바일 375px에서 푸터 진입과 스토리 메뉴 링크를 확인했다. 새 주소에 쿼리를 붙여 직접 열면 주소가 유지되며 기존 URL도 HTTP 200으로 열렸다.

1920px·375px에서 배너 자산 선택과 세 코스 패널을 클릭·키보드로 확인했다. 1309px·375px·320px에서 캡슐 안에 세 탭이 들어가는지, 탭 배경이 투명한지, 선택 탭 밑줄이 파란색인지 확인했다. 320px 전체 문서의 가로 넘침은 기존 공통 푸터 사업자정보확인 링크에서도 같은 값으로 발생하며 Collaborations에서도 재현된다. 검증 출처는 Codex 브라우저와 코드 실행 결과다.

## 파일 요약 테스트의 Node API 참조 (2026-12-01)

`tests/wh-file-summary.test.mjs`는 `URL`을 `node:url`에서 가져오고 `Request`와 `Response`를 Node의 `globalThis`에서 읽어 테스트용 VM에 전달한다. 이 참조를 명시해 ESLint의 `no-undef` 오류 8건을 해소했다.

`node --test tests/wh-file-summary.test.mjs`의 3건과 전체 `npm run lint`가 통과했다. 출처는 해당 테스트의 작업 트리와 2026-12-01 실행 결과다.

## 상품리뷰 팝업 제거 검증 (2026-12-01)

PC 1440px과 모바일 375px에서 작성·수정 버튼 클릭 후 목록 URL과 탭을 유지하고 dialog가 없는 것을 확인했다. 제거한 작성·수정·오류 주소는 HTTP 404를 반환했다. IA 구조도에서 상품리뷰 목록의 보기 링크가 표시되고 세 팝업의 링크가 없는 것을 확인했다. 회귀 테스트는 IA 192·193의 제외, IA 191의 목록·빈 상태 링크와 팝업 등록 제거를 검증한다.

## Featured Best·New 상단 시안 검증 (2026-12-01)

PC 1920px과 모바일 375px에서 MEN·WOMEN의 Best·New 네 화면을 검증했다. Breadcrumb은 14px·500·21px과 두 열 간격 4px, 현재 항목의 aria-current와 성별 링크를 확인했다. Heading은 PC Pretendard 32px·700·38.4px과 행 간격 8px, 모바일 The Future HOKA 22px·700·22px과 행 간격 10px을 확인했다. 상품 목록은 PC 5열·16px, 모바일 2열·8px이었다. 일반 상품 목록의 기본 Breadcrumb과 Collection 제목도 기존 계산값을 확인했다. Next 빌드에서 TypeScript와 Panda 생성을 통과했다.

## IA Case 폴더와 Featured·홈 제목 검증 (2026-12-01)

`/screen-index`에서 상품 목록 진입점 이름 6개, Case 폴더 행 37개, 발볼 상태 5개의 접기·펼치기와 표시 이름 검색을 확인했다. 공통 분류표의 상태 링크 88개가 활성 IA에 연결되고 서로 중복되지 않는지도 확인했다.

1440px과 375px에서 Featured 네 화면의 제목과 Breadcrumb이 Best·New로 일치했다. Best 화면 시안 반영 전에는 Collection과 같은 계산 글꼴·900 굵기, PC 32px·41.6px 및 모바일 24px·28.8px을 확인했다. PC GNB 밑줄은 네 경로를 구분하고 다른 메뉴에 마우스를 올렸다가 벗어나면 현재 위치 표시가 돌아왔다. 홈 Find my HOKA는 PC 44px, 모바일 28px로 확인했다. Next 빌드와 변경 파일 lint·Prettier를 통과했다.

## Featured Best·New 진입점과 목록 검증 (2026-12-01)

PC 1440px·모바일 375px에서 네 전용 목록의 Breadcrumb·Heading, 5열·2열, 첫 상품 20개·12개와 추가 표시를 확인했다. 1024/1025px·1199/1200px의 기존 플랫폼 전환과 PC 최소 캔버스 동작도 확인했다. HTTP 요청으로 기존 네 주소의 307 및 잘못된 전용 경로의 404를 확인했다. PC·모바일 GNB와 IA의 신규 링크, 일반 목록·검색·Collection 진입을 확인했다. Featured 첫 카드에서 PC 호버 시 상품명·가격·활동·대표 이미지를 유지하며 6 Colors 영역만 컬러칩으로 전환되는 것을 확인했다. 모바일은 컬러칩을 처음부터 표시했고 두 플랫폼 모두 칩 선택으로 대표 이미지가 바뀌었다. PC 키보드 포커스로 칩을 열고 Escape로 닫아 대표 이미지 링크로 포커스가 돌아오는 것도 확인했다. 기존 상품 목록·검색·Collection에는 보조 이미지가 렌더링된다.

별도 컴포넌트 검증에서 준비 목록 외 상품 ID와 뒤늦은 응답 교체, 모바일 12개를 초과하는 실제 응답 전체 표시, 중복 호출 방지와 요청 중·실패·재시도·완료 표시를 확인했다. 운영 API는 미연결이다. IA·GNB·리다이렉트 경로 일치는 `tests/preview-links.test.mjs`에서 검사한다.

## main 변경 보고와 IA 이력 검증 (2026-11-04)

- origin/main을 fetch하고 T=bf29bd25로 고정했다. 시작72ae26eb의 첫 부모5db7492d부터 원본260파일을 수집하고 B/T 그래프와 에셋 문자열을 외부 스냅샷에서 확인했다. Markdown28·가이드10·IA 자체6·작성자 제외8파일과 혼합 ShopShell의 작성자 제외1영역을 빼고208파일을 보고한다. Button의 너비 제한 적용/원복은 상쇄되고 SVG 소셜 이름 변경만 남는 것을 확인했다.
- main-change-history·preview-links·screen-files·screen-progress 테스트34개를 통과했다. 제외 후 파일 목록 일치·작성자 제외 파일의 실제 Git 이력·혼합 파일 영역 유지·동일 요약 묶음·rowspan 행 수·query/hash 담당자·공통 이력 상위 소유권과 필터 복원·원복된 Button 기여 제외를 검사했다.
- 저장 보고 날짜 선택·없는 날짜의 빈 결과와 보고서 담당자별 정확한 이름/공동 담당/미지정 분류를 검사했다. 화면별 버튼은 제거하고 상단 날짜·보고서 담당자 조건으로만 모달을 연다. 전체 보고는208파일이다.
- URL 직접 진입/새로고침에서 날짜만 지정하면208행·전체 담당자이며, developer=김진영은171행이다. 모달 제목26-11-04, 닫을 때 다른 query/hash 보존, 뒤로/앞으로 닫기·재열기, 모바일390px 및 트리거 포커스와 선택값 유지를 확인했다.
- PC1382px에서 보고서 버튼→모달208행·4열을 확인하고 rowspan을 펼친 논리 그리드의 모든 행이4열임을 검사했다. SVG all-terrain의 Before 경로는 B, After 경로는 T를 가리킨다. Markdown/가이드/IA/wh 제외 경로·작성자/기여 목록·collapse가 없음을 확인했다. Escape 닫기 후 트리거 포커스와 김진영 필터가 유지된다.
- 모바일390px에서 native Select의 반자은 선택, fullscreen 모달390px·표 내부1040px 스크롤·208행·문서 폭390/390, 닫기 후 트리거 포커스를 확인했다. 앞선 확인에서 주문 목록만 검색할 때 D3 공통 이력4개가 D4로 복원되고 계정 잠금 해제 완료의 기본 STATE에 page 이력1개가 연결되는 것도 확인했다. 전체 제품 시각 회귀는 수행하지 않았다.
- 검증 중 발견한 기존 main의 미등록 hoka-action-xmark-solid 참조는 사용자 요청으로 실제 등록된 regular 이름으로 수정했다. 수정 후 전체 타입 검사를 통과했다. 이 후속 소스 변경은 고정한 B/T 보고에 포함하지 않는다. 외부 서비스 요청·production build·커밋·푸시·배포는 수행하지 않았다.

출처: tests/main-change-history.test.mjs, screenChangeHistory.ts·screenChangeHistory.generated.json·IaStructurePage.tsx·BottomSheet.tsx 작업 트리, B/T Git 스냅샷과 PC/MO 브라우저 검사. 기록: codex/gpt-6, 2026-11-04.

## STATE 공통 파일 정리 검증 (2026-11-04)

화면 없는 분류 행의 형제 파일 수집 검사를 추가해 Node 검사 24개·타입·변경 소스 ESLint/Prettier를 통과했다. 주문배송 조회와 취소/반품의 파일은 각각 D3에 모이고 D2로 합쳐지지 않으며, page 제외·단일 자식의 복원을 확인한다. 브라우저에서 주문배송 조회 D3의 공통 파일 11개, 목록/상세 D4의 중복 파일 없음과 목록 단독 검색 시 파일·기본/상태 링크 유지를 확인했다. 390px 모바일 document 가로 넘침 없음도 확인했다. 출처: tests/preview-links.test.mjs와 screenConnections.ts·IaStructurePage.tsx 작업 트리. 이전 23개 결과는 분류 소유자 추가 전 검증이다. 기록: codex/gpt-6, 2026-11-04T03:56:26Z.

후속 계층 중복 제거에서 Node 검사 23개·타입·변경 소스 ESLint/Prettier를 통과했다. 추가 검사는 D3 상위 파일 상속·D4/D5 중복 제거, 상위가 필터에서 빠진 경우의 복원과 형제 화면의 비상속을 확인한다. 브라우저에서 RegistrationStatePreview.tsx가 전체 표에 한 번만 표시되고 D3에는 두 공통 컴포넌트, D4·D5에는 중복 컴포넌트가 없음을 확인했다. 마케팅 수신내역 URL로 검색해 D3가 사라지면 D5에 두 컴포넌트와 해당 page가 표시되는 것을 확인했다. 390px 모바일에서 document 가로 넘침이 없음을 재확인했다. 출처는 같은 screen-index 소스와 preview-links 검사이며, 아래 22개 결과는 계층 중복 제거 전 상태다. 기록: codex/gpt-6, 2026-11-04T03:47:45Z.

기존 preview-links 검사에 상품 상세의 공통 데이터 3개 수집, 동일 연결·URL 중복 집계 방지, 단일 상태의 비공통 판정과 동적 page 진입 파일 유지 검사를 추가했다. Node 검사 22개·타입 검사·변경 소스 ESLint/Prettier를 통과했다. 출처: tests/preview-links.test.mjs, src/app/screen-index/screenConnections.ts, _components/IaStructurePage.tsx 작업 트리.

로컬 브라우저 1506px PC에서 상품 상세의 productDetailPresentation.ts·productInquiries.ts·care.data.ts가 상위 행에 한 번만 표시되고 기본/입고 알림/문의 없음/옵션 안내 네 STATE 행에는 각 page만 남는 것을 확인했다. 390px 모바일은 1300px 표의 내부 스크롤을 유지하며 document 가로 넘침이 없다. 전체 표시 상태의 STATE 198개 모두에 page 진입 파일이 남고 상품 공통 비고 두 묶음도 유지됨을 DOM으로 확인했다. 전체 제품 화면의 시각 회귀·플랫폼 경계·프로덕션 빌드는 재실행하지 않았다. 기록: codex/gpt-6, 2026-11-04T03:44:25Z.

## IA 기본 STATE와 담당자 필터 검증 (2026-11-04)

최종 후속 변경에서 Node 검사 21개·타입 검사·변경 소스 ESLint/Prettier·Panda·diff 검사를 통과했다. PC 브라우저에서 상태 필터와 전체 접기 버튼 없음, 상품 공통 D1 행에 `상품 목록 비고 5건`·`상품 상세 비고 1건` 표시 및 각 화면 행의 비고 묶음 제거를 확인했다. 상품 목록 상태는 page 진입 파일만 표시하고 상품 상세 데이터 파일 위치는 유지한다. 담당자 단독·공동 담당자 화면 포함, 미지정·검색 조합의 Empty와 전체 초기화 후 검색어/담당자 해제를 확인했다. 390px 모바일의 담당자 필터 표시와 document 가로 넘침 없음·198개 상태 행 유지를 확인했다. 최종 도구 모음에는 검색·개발담당자 필터만 남으며 아래 상태 필터 조합 검사 이력은 제거 전 확인이다. 기록: codex/gpt-6, 2026-11-04T02:19:52Z.

기본 링크의 STATE 이동·중복 URL 방지, 독립 기본 경로만 있는 화면, 상위 `_components/` 수집과 상품 목록에 한정한 공용 파일 수집, 공동 담당자의 개별 선택 및 미지정/삭제 구분을 기존 preview-links 검사에 추가했다. 소스 출처는 src/app/screen-index/_components/IaStructurePage.tsx, screenConnections.ts, screenDevelopers.ts, tests/preview-links.test.mjs 작업 트리다. 화면과 선택 기능을 새 API나 서비스 요청으로 연결하지 않았다.

후속 배치의 브라우저 검사에서 기본 STATE 66개·상태 행 총 198개, 본문 밖 기본 페이지 링크 없음, 상태 행에 `_components/` 반복 없음과 헤더/본문 7열 rowspan/colspan 유효성을 확인했다. 마이페이지 index의 상위 비고에 MyPageContent.tsx, 하위 기본 행에 app/mypage/page.tsx가 표시되는 것을 확인했다. 담당자 링크는 PC에서 359.5px 셀 안의 81.02px 폭으로 축소됐으며 390px 모바일은 표 내부 스크롤을 유지했다. 이 수치는 후속 필터 추가 전 전체 표시 상태 측정이며 담당자 선택 시 행 수는 달라진다. 전체 제품 화면 시각 회귀·프로덕션 빌드는 수행하지 않았다. 기록: codex/gpt-6, 2026-11-04T02:14:31Z.

## IA 개발담당자와 상태별 파일 검증 (2026-11-04)

`preview-links.test.mjs`에 상태 파일 분리·정적 우선·동적 문의 URL·query/hash 경로 공유·전체 활성 preview의 파일 존재 검사와 WBS 상품/검색·주문서 배송지·미지정/삭제 담당자 검사를 추가했다. 기존 screen-files·screen-progress와 함께 Node 테스트 19개, TypeScript 검사, 변경 TS/TSX ESLint·Prettier, Panda 생성과 diff 공백 검사를 통과했다. WBS Schedule의 직접 조회 결과와 48개 코드 내 WBS 참조의 담당자 이름·행 번호를 별도 AST 검사로 대조해 일치를 확인했다.

로컬 `/screen-index` 브라우저에서 138개 상태 행에 파일이 표시되고 헤더·본문 8열 rowspan/colspan 그리드가 유효함을 확인했다. 1506px PC·390px 모바일 화면과 담당자 이름 검색을 확인했다. 플랫폼 전환 완료를 기다린 뒤 1024/1025·1199/1200px를 재측정했으며 모바일과 1200px 이상은 document 가로 넘침이 없고 1025~1199px는 기존 1200px canvas를 유지한다. 모바일의 넓은 표는 기존 컨테이너 내부에서 가로 스크롤한다. 명시 플랫폼 preview·열린 overlay·전체 상품 화면 시각 회귀·프로덕션 빌드·배포 검증은 이번 범위에서 재실행하지 않았다.

출처: tests/preview-links.test.mjs, src/app/screen-index/screenConnections.ts, screenDevelopers.ts, _components/IaStructurePage.tsx 작업 트리와 WBS 직접 조회 및 로컬 브라우저 실행. 기록: codex/gpt-6, 2026-11-04T01:55:40Z.

## 장바구니·로그인 마크업 단순화 검증 (2026-10-30)

- `npm run typecheck`와 변경한 TS/TSX의 ESLint를 통과했다. `npm run lint:fix` 실행 중 생긴 범위 밖 import 정렬 수정은 되돌렸다. 전체 `npm run lint`는 기존 publishing-guide 4개 파일의 import 순서/그룹 오류 9건으로 실패한다.
- `node --test tests/cart-display.test.mjs tests/form-controls.test.mjs tests/screen-files.test.mjs tests/screen-progress.test.mjs` 59개를 통과했다.
- 실제 브라우저에서 PC/MO Storybook 14개 시나리오의 `storyFinished`와 play 예외를 함께 확인했다. 기본 입력/Enter/버튼, 고정 오류 유지, 도움말 Escape/포커스, 수량 변경과 금액 고정, 선택/삭제 무동작, 품절, 옵션 선택 후 미저장 닫기와 재열기, 제한 안내, 빈 목록, 로그인 서비스 미호출을 확인했다. 전역 a11y `todo` 설정의 경고는 남아 있으며 접근성 전체 통과를 뜻하지 않는다.
- 실제 `/login`에서 입력·체크 후 제출/Enter/소셜 버튼을 눌러 URL·입력 유지, alert 없음, fetch/XHR 추가 0건과 local/session storage 변경 없음을 확인했다. `/login/preview-error`는 입력/제출 후 두 오류와 aria-invalid를 유지했다.
- `/cart`에서 수량 증가 후 행 금액 유지, 주문·삭제 후 이동/행 제거 없음, checkout 링크 없음, `/cart/preview-empty`의 직접 빈 상태와 `/screen-index`의 상태별 링크를 확인했다.
- 모달을 연 상태로 1024/1025px, 1199/1200px를 전환해 플랫폼 변경과 모달 유지, 1200px 이상 가로 넘침 없음을 확인했다. 1025~1199px의 1200px 캔버스는 기존 정책대로 유지한다. 브라우저 스크린샷 캡처가 시간 초과되어 픽셀 대조는 수행하지 못했으며 DOM·계산된 크기와 상호작용으로 검증했다.
- 라우트 manifest 테스트에 새 확인 URL과 기존 누락 `/publishing-guide`를 반영했다. `npm run build`를 통과했고 새 URL 2개를 포함한 정적 페이지 생성과 TypeScript 검사를 완료했다. 이후 `node --test tests/app-router.test.mjs` 2개도 통과했다(관련 Node 테스트 합계 61개).

## IA 설명 제거 확인 (2026-10-29)

`screen-progress.test.mjs`의 기존 비고 단언을 제거된 데이터에 맞춰 갱신했다. 상태·플랫폼별 override 검증은 유지한다. 시안 반영·연동 대기 비고의 제거는 퍼블리싱 상태를 바꾸지 않는다.

## IA 디자인 조사와 수정 상태 검증 (2026-10-29)

`tests/screen-progress.test.mjs` 5개는 레거시 퍼블리싱 초기값과 디자인 수급 독립성, PC/MO별 override와 교체 데이터, 명시적 null, 수정예정/수정 구분, 상품 공통 템플릿 수급을 검증한다. 타입 검사·변경 파일 ESLint/Prettier·Panda 생성과 앱 브라우저에서 수급 수치·가입완료 플랫폼 차이·수정 필터를 확인했다. 디자인 PC 200/49, MO 210/39의 수급/미수급은 삭제 제외 249개 IA 행 기준이며 고유 프레임 수와 다르다.

Figma 프레임 목록은 데스크탑 UI로 읽었으나 캡처 실패와 연결 도구 재인증 요구로 구현 화면과의 시각 비교를 수행하지 못했다. 기존 퍼블리싱 값을 이번 검수 완료로 해석하지 않는다. 전체 프로덕션/Storybook 빌드·play는 이번 상태 추가 후 재실행하지 않았다. [조사 근거와 한계](../architecture/ia-design-audit.md).

작업 트리 출처: tests/screen-progress.test.mjs, src/app/screen-index/storybookLinks.ts, src/app/screen-index/_components/IaStructurePage.tsx, src/stories/features/screen-index/IaStructurePage.stories.tsx.

## 부모 옵션 통합 검증 (2026-10-28)

Codex가 CustomerCenterLayout.footerAction·AccountPageLayout 제목/액션·Checkbox.consent·Radio.label을 확인했다. 작업 트리 출처는 네 기반 컴포넌트·전환 소비처·스토리와 tests/form-controls.test.mjs다. 기존 생성·신뢰 메타데이터는 보존한다.

- 타입 검사, 전체 ESLint, Panda 생성, Next·Storybook 빌드와 기존 Node 테스트 72개가 통과했다. 가상 TypeScript fixture로 footer/footerAction 배타성, link.href·loadMore.counter 필수, consent props·Radio 제네릭 계약을 확인했다. fixture는 저장소 파일로 남기지 않았다.
- form-controls의 Terms fixture를 Checkbox.consent로 전환해 동일한 필드 오류·설명 상속 검사를 유지했다. 계정 레이아웃 도우미는 내부 ContentSection 대신 main의 실제 첫 콘텐츠 프레임을 검사하도록 수정했다. 기존 maxWidth·간격·버튼 폭·폼 연결 기대값은 유지한다.
- 수정 전 production 응답과 새 production 서버의 7개 화면을 1440px·390px에서 비교해 기록한 제목·체크박스·액션 스타일 14상태가 일치했다. 두 폭의 캡처는 데스크톱 User-Agent였으므로 모바일 플랫폼 검증으로 과장하지 않는다. 별도로 실제 mobile 플랫폼 스토리에서 h1 22px, 계정 간격·액션을 검증하고 mobile User-Agent로 문의 footer의 64px 하단 여백·폭을 확인했다.
- 동일 CDP 세션에서 포커스 에뮬레이션을 활성화해 15개 스토리를 확인했다. 휴대폰 인증·가입 약관·회원 정보의 WEB/Mobile 기본 스토리 6개, consent 오류·비활성·제어형, Radio 레이블, 고객센터 loadMore·footer 없음·custom footer·모바일·compact 모바일 스토리에서 오류가 없었다. 동의 오류 해제·링크 클릭 유지, 라디오 클릭·방향키, 더보기 콜백까지 play 검사를 수행했다.
- 실제 공지 더보기를 눌러 목록 증가와 버튼 제거를 확인했고 consent의 aria-describedby→alert 연결·비활성 레이블의 미토글, 라디오 가로 배치·24px 간격·pre-line 줄바꿈을 별도로 확인했다. 폼·정책 로직을 공통 컴포넌트로 옮기지 않았다.

Storybook은 의존성의 module-level directive·번들 경고를 출력했으나 빌드는 성공했다. 임시 검증 서버·브라우저는 종료하고 기존 사용자 서버는 유지한다.

## Storybook 자동 입력과 브라우저 포커스 (2026-10-28)

Codex가 정적 Storybook `Molecules/FormFields/Controlled`의 자동 play 실패 원인을 Ego 브라우저에서 확정했다. 대상은 래퍼 전환 검증에서 만든 `storybook-static`과 `src/stories/components/common/molecules/FormFields/FormFields.stories.tsx`이며 이번 분석에서 앱·스토리 소스는 수정하지 않았다. 기존 생성·출처·신뢰 메타데이터는 보존한다.

문서는 `visibilityState === 'visible'`이지만 `document.hasFocus() === false`였다. 이 환경에서는 `userEvent.type`의 focus 호출이 activeElement를 바꿔도 focus 이벤트가 발생하지 않았다. Storybook에 포함된 userEvent는 `prepareDocument`의 focus 리스너에서 `prepareElement`를 호출해 입력값 interceptor를 설치한다. 이벤트가 빠지면서 이 준비도 누락됐다. userEvent가 DOM value를 설정할 때 React의 value setter를 그대로 호출해 `_valueTracker`까지 새 값으로 갱신했고, React는 뒤따르는 input 이벤트를 변경 없음으로 처리했다. onChange는 호출되지 않고 React name 상태는 빈 값, DOM 값은 홍길동, aria-invalid는 true로 남았다.

이벤트·속성 추적에서 포커스가 없을 때에는 focus 이벤트와 interceptor가 없고 첫 input의 DOM과 tracker가 모두 홍이었다. 포커스가 있을 때에는 focus 이벤트와 interceptor가 존재했고 첫 input의 DOM은 홍, tracker는 이전 빈 값이어서 React 상태가 갱신됐다. userEvent의 `patchFocus`는 hidden 문서에 보완 이벤트를 보내므로 이번 visible·unfocused 조건에는 적용되지 않는다.

| 폭     | 포커스 에뮬레이션 | document.hasFocus() | 자동 play 결과                           |
| ------ | ----------------- | ------------------- | ---------------------------------------- |
| 390px  | 비활성            | false               | 이름 오류 해제 검사 실패, 제출 0회       |
| 390px  | 활성              | true                | 전체 play 통과, 예상 FormData로 제출 1회 |
| 1440px | 비활성            | false               | 동일 실패, 제출 0회                      |
| 1440px | 활성              | true                | 전체 play 통과, 예상 FormData로 제출 1회 |

네 실험 모두 문서 visibility는 visible이었다. 같은 번들·시나리오에서 포커스 조건만 바꿔 실패와 성공이 전환됐으므로 이 실패는 브라우저 검증 환경의 포커스 조건에 기인한다. 래퍼 제거·검증 로직·렌더 대기 시간 문제로 분류하지 않는다. 성공한 전체 play에는 오류 표시·해제, 전화번호 입력, 비밀번호 보기, 인증번호 6자리 제한, 카운트다운·textarea 카운터와 최종 FormData 검사가 포함된다.

Ego Page에서 검증할 때에는 탐색·자동 play 시작 전에 `await page.cdp('Emulation.setFocusEmulationEnabled', { enabled: true })`를 실행하고 동일한 CDP 세션 안에서 검증한다. 별도 ego-browser 호출에도 설정이 유지된다고 가정하지 않는다. 이 현상을 모든 Storybook 실행기·브라우저로 일반화하지 않는다.

근거 구현은 설치된 `node_modules/storybook/dist/test/index.js`의 `prepareDocument`, `prepareElement`, `prepareValueInterceptor`, `patchFocus`와 React DOM의 `trackValueOnNode`, `updateValueIfChanged`다. 원시 이벤트·대조 실험 로그는 세션 임시 `hoka-play-analysis-20261028/results.json`에 기록했으며 영구 저장소 산출물로 의존하지 않는다.

## 문의 주문상품 페이지 라우트 회귀 (2026-10-26)

주문상품 조회를 문의 폼 내부 모달에서 별도 App Router 페이지로 전환하면서 `tests/app-router.test.mjs`의 기대 경로에 `/support/inquiries/new/order-products`를 추가했다. manifest 경로 검사는 페이지 URL의 존재를 확인하며 주문 fixture 조회나 선택 상태 보존 동작을 검증하지 않는다. 선택 상호작용은 지원 페이지 Storybook의 Mobile·Web 사례에서 확인한다.

## 고객센터 라우트 범위 갱신 (2026-10-20)

App Router manifest 검사에서 /support/teamwear를 제외하고 /support/size-guide를 포함하도록 expectedRoutes를 갱신했다. 삭제한 화면은 Mockup Storybook으로 이동했으며 사이즈 가이드는 PC/MO 빈 본문 스토리를 제공한다. 이 변경은 라우트 범위·화면 구성 분리의 검증이며 실제 인증·주소 검색·문의 저장·결제 API를 검증하지 않는다.

기존 테스트가 누락한 현재 /support/care 경로도 expectedRoutes에 반영했다. 최종 Next build 후 manifest 검사 2개가 통과했고 실제 서버의 사이즈 가이드 200·팀/단체복 404를 확인했다. 폼·계정 복구·주문 합계 테스트 40개, 변경 파일 린트/포맷, Storybook build와 관련 브라우저 32개 사례를 확인했다.

## RatingStars 선택 모드 통합 검사 (2026-10-19)

커밋 전 스테이징된 파일만 임시 디렉터리에 복원하고 설치된 의존성·Panda 런타임을 연결한 별도 스냅샷에서도 타입 검사와 form-controls 테스트 33개가 통과했다. ReviewManager의 미스테이징 버튼 크기 수정 등 다른 작업 트리 변경을 포함하지 않은 검증이다.

form-controls.test.mjs의 기존 RatingInput 오류/정상 fixture를 RatingStars 선택 모드로 이전했다. 표시 모드의 role img·4.5점 반별점·radio 부재와 선택 모드의 5개 radio·단일 선택·Icon 사용 검사를 추가했으며 총 33개가 통과했다. 실제 브라우저 클릭·방향키·disabled 검사는 Atoms/RatingStars/Selection의 기존 이전 스토리로 확인하며 SSR 검사와 구분한다.

정적 Storybook을 임시 로컬 HTTP 서버로 열고 Edge/Playwright에서 1280px·375px의 클릭·좌우 방향키·포커스·아이콘 수, disabled, 기존 반별점 표시를 확인했다. Default 스토리에 모바일 화면 폭과 platform-mobile 클래스를 적용하는 방식이며 Mobile 스토리 play 완료를 판정한 결과는 아니다. 타입·변경 파일 ESLint/Prettier·Next/Storybook build도 통과했다.

## 회원가입·휴대폰 인증 문구 회귀 검사 (2026-10-19)

email-validation.test.mjs는 분리/통합 이메일 규칙의 일치, 정상 부분 주소, 잘못된 점·도메인·구분자 및 길이 경계를 검사한다. signup-phone-feedback 태그는 일반 가입·회원정보 가입·휴대폰 인증의 PC·모바일 6개 스토리를 선택한다. 로그인 검사도 연속 점이 있는 이메일을 거부하도록 보완했고 기존 비밀번호 회귀와 함께 실행한다. 성공 문구는 실제 가입 완료/다음 단계 표시로 확인하고 외부 중복·인증 결과를 모의 성공으로 판정하지 않는다.

2026-10-19 이번 추가 검사 결과: Node 전체 51개, 정적 Chromium의 login-validation/password-policy/signup-phone-feedback 태그 총 27개가 통과했다. 전체 타입 검사·변경 파일 ESLint·Storybook 빌드도 통과했다. 휴대폰 약관 설명은 region의 접근 가능한 설명과 실제 빨간 색상까지 검사했다.

## 비밀번호 정책 회귀 검사 (2026-10-19)

account-recovery.test.mjs는 공통 passwordValidation 모듈의 10·11·12자 허용, 8·9·13자 및 문자 조합 누락·공백·탭·개행 거부, 빈 값·재입력 불일치 오류를 확인한다. 각 화면이 같은 함수를 사용하는지와 실제 메시지 전달은 로그인·재설정·가입·회원정보 가입 스토리로 함께 확인한다. `password-policy` 태그는 재설정과 신규 가입 정책 스토리, `login-validation`은 기존 로그인 스토리를 선택한다. 정적 Storybook을 대상으로 두 태그를 함께 실행한다. Figma 재인증 오류로 두 원본 영역의 문구 전수 대조는 미실행이다.

2026-10-19 실행 결과: 전체 타입 검사·변경 파일 ESLint·Node 검사 48개·전체 Storybook 빌드와 두 태그의 최종 Chromium 검사 21개가 통과했다. 신규 가입 PC·모바일 스토리에는 태그를 각각 명시해 spread로 태그가 탐지되지 않아 모바일 검사가 빠지는 일을 방지했다.

## Form 전수 점검 회귀 검사

2026-10-19 [전수 점검 보고서](form-state-audit.md)는 63개 라우트의 소스 분류와 PC·모바일 HTTP 응답을 구분해서 기록한다. `node --test tests/form-controls.test.mjs`는 Node 24의 registerHooks와 설치된 TypeScript로 실제 TSX/Panda 런타임을 로드해 14개 입력 조합의 오류·정상 상태 및 3개 안내 tone을 서버 렌더링한다. CSS만 제외하므로 계산된 색상·포커스·브라우저 상호작용 검사를 대신하지 않는다. `node --test tests/*.test.mjs`로 기존 검사와 함께 실행한다.

`Development/FormStateAudit/{PC|MO}/{Validation|Expired|Inheritance}`의 play는 실제 오류 색상, 설명 연결, 필수값 제출·수정 후 오류 해제·완료와 모달 닫힘을 확인한다. 기존 Login/Checkout/PasswordReset과 함께 form-audit 태그로 선택한다. 임시 설치한 Storybook test-runner/Chromium으로 정적 Storybook(127.0.0.1:6007)을 검사했으며 프로젝트 의존성에는 추가하지 않았다. 이 runner는 공식 지원 종료 안내가 있으므로 상시 CI 도입은 별도 결정이 필요하다. 개발 서버 HMR 중 테스트 실패와 모달 종료 애니메이션 대기를 구분하고, 최종 실행은 정적 빌드에서 한다.

검증 결과는 실행한 명령과 관찰한 동작으로 보고한다. 이 문서는 검증 절차이며, 명령이 최근에 실행되거나 통과했다는 기록은 아니다.

## 코드 변경

```sh
npm run typecheck
npm run lint
npm run build
```

`npm run lint`는 로컬 graft 연동 스크립트인 `.claude/helpers/**`를 검사 대상에서 제외한다. 이 파일들은 Git에서도 제외되며, 앱 소스와 OKF 검사 스크립트는 계속 검사한다. 제외 규칙은 `eslint.config.js`에서 관리한다.

라우팅·의존성 변경은 빌드 후 아래 테스트도 실행한다.

```sh
node --test tests/app-router.test.mjs
```

이 테스트는 `.next/server/app-paths-manifest.json`을 읽으므로 빌드가 먼저 필요하다. 기대하는 63개 경로가 실제 빌드 결과에 있는지, Next.js·React·React DOM 버전이 고정되어 있는지, React Router 의존성이 제거되어 있는지 검사한다. 브라우저 인터랙션을 대신하지 않는다.

스타일이나 토큰을 바꾼 경우 Panda 생성 결과를 사용해 PC·모바일 화면을 확인한다.

## 수동 확인

계정 복구 규칙·국가 선택 메타데이터는 `node --test tests/account-recovery.test.mjs`로 비밀번호 강도/일치/필수 입력, 전화번호 부분 입력/접두어/절단, 지역 ID와 언어별 링크를 확인한다. UI는 PasswordResetPage의 필수·불일치·완료·MobileError, AccountLockedModal의 확인·닫기·Escape 이동과 Locales의 PC/모바일 스토리로 확인한다. 포털 모달은 `findByRole`로 실제 렌더링을 기다린 뒤 상호작용을 검증한다.

주문/결제의 순수 계산 모듈을 바꾼 경우 `node --test tests/checkout-summary.test.mjs`로 옵션별 행·수량 합계, 누락 상품 제외, 빈 장바구니와 입력 불변성을 확인한다. UI 조합은 `PAGES/Checkout`의 PC·모바일·빈 상태·완료 흐름 스토리, 헤더 조합은 `Organisms/Layout/SiteHeader`의 PC·모바일·메뉴 조합 스토리로 확인한다. 스토리 추가만으로 play 테스트 실행 완료를 의미하지 않는다.

- 변경한 URL의 직접 진입과 내부 링크 이동을 확인한다.
- URL 필터·정렬은 새로고침, 뒤로 가기와 모바일 적용 버튼을 확인한다.
- 공통 셸 표시값은 `ShopShell` `state`(로그인 여부·장바구니/관심/최근 개수)를 생략한 기본 데모와 값을 넘긴 경우를 확인한다. 장바구니·로그인 변경 흐름은 없다.
- 플랫폼 분기는 User-Agent가 아니라 화면 폭으로 확인한다. 1024/1025px, 1199/1200px 경계와 오버레이를 연 채 창 크기 변경, 명시한 preview 플랫폼을 각각 확인한다.
- 미등록 URL의 404와 알려진 미구현 기능을 구분한다.

## OKF 동시 갱신 검사

`npm run okf:check`는 스테이징된 소스·설정 변경에 관련 OKF 개념과 `okf/log.md`가 포함되어 있는지 검사한다. 작업 트리에서 문서를 수정했더라도 스테이징하지 않았다면 통과하지 않는다. 필요한 문서는 [유지보수 매핑](../maintenance.md)에 있다.

`npm run test:okf`는 별도의 임시 Git 저장소에서 코드만 스테이징한 경우의 차단, 관련 문서를 포함한 경우의 통과, 에이전트 안내와 기존 훅 보존을 검증한다. 실제 저장소에 커밋을 만들지 않는다. 작성 당시 작업 트리에서 확인한 테스트 출처는 `tests/okf-sync.test.mjs`다.

Windows에서는 Git 자체의 커밋 실행을 통해 sh pre-commit의 차단을 확인하고, Windows PowerShell 진입점을 임시 저장소 밖에서 호출해 종료 코드와 문서 동시 스테이징을 검증한다. 테스트 프로세스에만 `-ExecutionPolicy Bypass`를 지정하며 시스템 실행 정책은 변경하지 않는다. 테스트의 글로벌 Git 설정은 운영체제 전용 `/dev/null` 대신 빈 임시 파일로 격리한다. PowerShell 실행 예시는 [유지보수](../maintenance.md#powershell)를 참고한다.

## 문서만 변경

YAML 메타데이터, 인덱스 연결, 문서 내부 링크와 코드 출처를 확인하고 `git diff --check`를 실행한다. 앱 코드나 빌드 설정을 바꾸지 않은 문서 작업에는 앱 빌드를 요구하지 않는다.

[OKF 유지보수](../maintenance.md), [워크트리 절차](worktrees.md)를 참고한다.

## FormStateAudit 분류별 선택 (2026-10-19)

PC/MO는 각 15개이며 Validation 13개·Expired 1개·Inheritance 1개로 나눈다. 전체 선택은 기존 `form-audit`·`form-audit-new`, 플랫폼별 선택은 `form-audit-pc`·`form-audit-mo`, 상태별 선택은 `form-audit-validation`·`form-audit-expired`·`form-audit-inheritance` 태그를 사용한다. PC/MO의 story export 이름은 동일하며 Mobile 접두사는 경로의 MO 분류로 대체한다. render/play 선언은 5개 도메인별 scenarios 모듈에 한 번만 둔다. 플랫폼은 meta.parameters에, 상품/가입 경로는 scenario.parameters에 두어 Storybook의 계층 병합을 사용한다.

이번 분리 후 타입·변경 파일 ESLint/Prettier·Storybook 빌드와 정적 Storybook의 Edge headless play 30개가 통과했다. 원본 15개 시나리오 선언이 변경 없이 이동했으며 정적 인덱스에도 누락 없이 30개가 등록됨을 확인했다. 검증용 브라우저 패키지와 실행 스크립트는 임시 디렉터리만 사용했고 프로젝트 의존성은 추가하지 않았다.

## Mockup 제거 후 라우트 검사 (2026-10-20)

`tests/app-router.test.mjs`의 expectedRoutes에서 Mockup 구현 전용 라우트 12개를 제외했다. `npm run build`로 manifest를 갱신한 뒤 `node --test tests/app-router.test.mjs`를 실행해 실제 페이지 목록 일치 및 의존성 버전 검사 2개가 통과했다. Storybook 재분류는 production index의 페이지 스토리 179개 ID·IA 링크 유효성·Mockup 분류 부재를 별도로 확인했다. 브라우저 play는 재실행하지 않았다.

## 스토어프런트 시안 반영 검증 (2026-10-20)

라우트 manifest 검사의 예상 목록에 `/maintenance`와 `/service-unavailable`를 추가했다. 기존 등록 경로와 Next/React 버전 검사를 함께 유지한다. 검색 필드 스토리는 Enter와 아이콘 submit이 같은 onSearch를 호출하는 시나리오를 포함한다. 검색결과/0개, 시스템 점검/접속 불가의 PC·모바일 스토리를 추가했다.

이번 실행에서 Panda 생성, TypeScript, 변경 TS/TSX/MJS ESLint, 변경 파일 Prettier, Next.js production build, Storybook production build, `node --test tests/app-router.test.mjs` 2개를 확인했다. 전체 저장소 `npm run lint`는 오래 종료되지 않아 중단하고 변경 파일 ESLint를 완료했다. Storybook의 의존성 use-client/bundle 경고는 빌드 실패가 아니다.

브라우저에서 모바일 375px의 메인·상품 2열·필터 시트·검색 0개·상세 고정 구매 버튼을 확인했다. 상세의 사이즈 미선택 오류와 250mm 선택 상태를 확인했다. 메뉴 글꼴은 최종 정적 빌드에서 24px/900 계산값을 확인했다. 개발 Storybook이 생성 CSS를 갱신하지 않은 상태가 관찰돼 정적 빌드로 재확인했다. 전체검색의 오류 테두리/안내도 정적 빌드에서 확인했다. 각 화면의 모든 필터 조합이나 실제 결제·서버 장애 유발을 검증한 것은 아니다.

추가로 PC 목록의 3열 계산값, 검색 패널의 배경 dim·최근 검색어 없는 배치·자동완성 축소/강조·Escape 닫기, 키보드 Tab으로 진입하는 PC 5열 메뉴를 확인했다. 마지막 대조에서 Button 기본 변수와 메뉴 변수의 원자 클래스 충돌이 발견되어 `&&` 범위에 패딩 변수 재정의를 두었다. 점검 dl의 간격은 columnGap/rowGap으로 명시했다. 최종 정적 빌드에서 메뉴 내부 패딩 0px과 Men 버튼 폭 65px, 모바일 점검·접속 불가 화면을 확인했다. 이후 Next/Storybook 빌드와 변경 파일 ESLint, 라우트 2개 검사를 다시 통과했다. OKF 작업 트리 매핑 검사에서 누락 문서는 없었고 diff 공백 검사도 통과했다.

## 고객센터 시안 반영 검증 (2026-10-20)

고객센터 UI 변경 후 Panda 생성·타입·변경 TS/TSX ESLint·Next/Storybook production build를 통과했다. 기존 App Router manifest 테스트 2개와 diff 공백 검사, 미스테이징 변경을 포함한 pendingDocs(false) 매핑도 확인했다. production Storybook의 PC FAQ와 375px 모바일 화면에서 필터 간격·지도 비율·문의 첨부 목록/팝업을 확인했고 모바일 공지 링크, 팝업 닫기/포커스 복원, 약관 시행일 선택 시나리오를 실행했다. 문의 빈 제출 오류·입력 후 해제·글자 수, 배송/반품 세 탭과 의류/용품 탭은 수동 UI로 확인했다. 실제 서버 업로드/저장·지도 API·운영 약관 데이터는 추가/검증하지 않았다. [전체 범위와 출처](../architecture/support-design.md)를 참고한다.

## 상품 상세 표시 데이터 분기 검사 (2026-10-23)

node --test tests/product-detail-presentation.test.mjs는 실제 getProductDetailPresentation을 불러 Clifton 샘플 사양과 로컬 사진 파일 존재, 다른 상품의 Clifton 사양·척도·이미지 미상속, 품번 누락 고시 fallback을 검사한다. 2026-10-23 Codex 실행 결과 3개가 통과했다. 수치의 제품 정확성이나 브라우저 렌더링·ScrollSpy 상호작용을 검증하는 테스트는 아니다. 출처는 작업 트리의 tests/product-detail-presentation.test.mjs와 productDetailPresentation.ts다.

## 상품 고시 표 데이터 분기 검사 (2026-10-23)

기존 tests/product-detail-presentation.test.mjs의 3개 테스트를 보강해 Clifton의 고시 항목 8개·예시 제조국과 다른 상품의 소재 fallback을 검사했다. 기존 스타일코드 누락 fallback 검사도 유지한다. Codex가 node --test tests/product-detail-presentation.test.mjs로 3개 통과를 확인했으며, Next.js 빌드의 타입 검사와 Storybook 빌드·변경 파일 ESLint·Prettier도 통과했다. 출처는 해당 테스트와 작업 트리의 productDetailPresentation.ts다. UI 실측은 architecture/ui.md의 상품 상세 지원 아코디언 시안 보정·상품 고시 정보 신규 표 기록을 참고한다.

## 주문 조회·신청 계산 검증 (2026-10-23)

`node --test tests/order-policy.test.mjs tests/checkout-summary.test.mjs`는 9개 테스트를 통과했다. 부분 신청의 잔여 수량·원본 비변경·재신청 한도, 빈 선택/사유·알 수 없는 키·음수/소수/NaN 거부, 주문 상태별 허용 액션, 반품비 한도와 불량 면제, 날짜/상품 검색, 윤년/월말 기간을 검사한다. 신청 스토리는 오류 표시→상품/사유 선택→접수→상세 링크 반영을 확인하는 play를 포함한다.

초기 타입 검사·변경 범위 ESLint, Next.js와 Storybook 정적 빌드는 통과했다. 개발 Storybook에서 기존 스토리의 acorn 인덱스 오류가 발생해 정적 빌드를 별도 로컬 포트로 제공하여 시각 검증한다. Figma 픽셀 대조 및 실제 서버 주문/결제/환불 검증은 수행하지 않았다.

브라우저 정적 빌드에서 375px 주문 목록/직접 기간 입력·반품 신청 시트·반품 상세를 시각 확인했다. 부분 취소 play는 오류 표시 후 접수 상태와 취소상세 링크를 확인했고, 배송조회 play는 단계/송장/추적 표를 표시했다. 기존 주문 완료 play(감사 안내), 쿠폰 선택 play(432,000원 결제 금액), 장바구니 옵션 저장·취소 play를 실행했으며 콘솔 오류가 없었다. 최종 변경의 타입 검사·범위 ESLint·Next.js/Storybook 빌드도 통과했다.

추가로 개발 서버에서 배송지 변경→주소 검색 모달 입력→이름/휴대폰 입력→동의→완료를 확인했다. boxed 주소의 disabled/name 누락을 주문서 어댑터에서 수정했으며 최신 타입 검사/해당 파일 ESLint가 통과했다. 반품 신청도 상품 선택·불량 사유로 접수 메시지까지 확인했고, PC 스토리는 단일 헤더와 MY HOKA 사이드바를 유지한다. 개발 Storybook은 재시작 후 정상화했다.

## IA 구조도 경로 (2026-10-28)

작업 트리 `tests/app-router.test.mjs`의 기대 라우트에 `/screen-index`를 추가했다. 이 검사는 Next 빌드 manifest가 필요하다.

## src 폴더 구조 승격 (2026-10-28)

shared 내부를 src로 승격했다. 공통 UI는 src/components/common, 기능별 UI는 src/components/features, ShopShell과 플랫폼 상태는 src/context에 둔다. icons·lib·styles·types는 src 바로 아래에서 관리한다. app·data·mocks·stories의 역할과 라우트는 유지한다. 별칭과 Storybook 스타일 참조, Panda 생성 경로, OKF 동기화 규칙을 새 경로에 맞췄다. 작업 트리 출처: tsconfig.json, package.json, scripts/okf-sync.mjs, src/context/ShopShell.tsx, src/components/, .storybook/preview.ts.

## 단일 부모 통합과 도메인 폴더 승격 (2026-10-28)

단일 부모 통합 후 form-controls 회귀 테스트의 RangeInput 소비처를 src/components/catalog/ProductListingPage.tsx로 변경했다. 테스트 TS 로더가 transpileModule에 실제 fileName을 전달해 .ts의 제네릭 함수를 JSX로 오인하지 않도록 했다. 기존 62개 테스트의 검증 내용은 유지한다. 상세 검증 기록은 ../architecture/single-parent-consolidation-2026-10-28.md를 참고한다.

검증: 폴더 승격 후 타입·Panda·Next/Storybook 빌드와 기존 테스트 62개를 통과했다. 이동 함수 409개·초기화 표현식 211개의 구조 비교, PC·모바일 주요 동작 및 스토리 확인 범위는 [통합 검증 기록](https://github.com/nalpari/hoka-fo-pub/blob/5db7492d7013d077712245026ece97b1f39a130d/okf/architecture/single-parent-consolidation-2026-10-28.md#검증)에 명시했다.

## Import 자동 정렬 (2026-10-28)

import 그룹은 Next.js → 외부 패키지·공용 훅·컨텍스트(React·Node 내장 포함) → Panda → common atoms → molecules → organisms → layouts → 나머지 내부 모듈 → 상대 경로 순이다. 모듈 경로와 named binding을 알파벳순으로 정렬하고 그룹 간 빈 줄은 하나다. 호환 별칭도 같은 계층으로 분류하며 타입 전용 import는 경로 그룹에 속하고 기존 타입 표기는 유지한다.

Perfectionist 기본 sortSideEffects:false는 부수 효과 import의 위치만 고정하고 일반 import가 이를 건너뛰는 것은 막지 않는다. eslint.config.js의 얇은 래퍼가 구간마다 기존 정렬 규칙을 호출해 CSS/SCSS·부수 효과 import 및 비-import 문장을 경계로 유지한다. export 정렬 규칙은 추가하지 않는다. tests/import-order.test.mjs에서 그룹·별칭·타입·named binding·주석·지시문·경계·멱등성을 검증한다. 전체 소스 적용 전후에는 import 대상과 코드 본문 보존도 별도 비교한다.

검증 결과 (2026-10-28): 533개 TS/TSX 중 453개를 정렬했다. 수정 전후 TypeScript AST에서 import 순서와 named binding 순서를 제외한 본문·import 대상·타입 표기와 주석이 보존되었고 부수 효과 import 7개 및 비-import 경계를 넘는 이동이 없었다. 반복 자동 수정 두 번에서 소스 바이트 변경이 0개였으며, 생성물 제외를 포함한 규칙 회귀 9개와 전체 테스트 71개·타입 검사·Next/Storybook 빌드가 통과했다. 스킬 validator도 통과했다.

사용자 승인에 따라 기존 AccountLockedPage 스토리 끝의 의미 없는 숫자 표현식 `1`을 삭제했다. import 정리 외의 본문 변경은 이 무효 문장 제거 한 건이며, 컴포넌트·스토리 동작에는 영향이 없다. 전체 ESLint 및 정상 종료하는 lint:fix 반복 검증 결과는 아래에 기록한다.

승인 후 재검증: 전체 `npm run lint`가 오류 없이 통과했고 전체 테스트 71개가 다시 통과했다. `npm run lint:fix`도 정상 종료한다.

## 공용 훅·컨텍스트 import 우선순위 (2026-10-28)

외부 패키지 다음에 공용 훅·컨텍스트(`@/context/*`, `@/hooks/*`, `@/lib/use[A-Z]*`)를 빈 줄 없이 두고 Panda 앞에서 그룹을 구분한다. `tests/import-order.test.mjs`에 이 순서와 일반 데이터·타입·유틸리티의 내부 그룹 유지, 두 번째 수정의 멱등성을 검사하는 회귀 사례를 추가했다. 존재하지 않는 훅 경로는 정렬기 입력 문자열로만 사용하며 모듈을 새로 만들지 않는다. Codex 검증: 규칙 테스트 10개·전체 테스트 72개, 전체 ESLint와 타입 검사를 통과했다. 재사용 스킬 validator도 통과했다. 기존 소스 적용의 본문 보존·멱등성은 적용 커밋에 별도로 기록한다.

## 반응형·공통 폴더·Badge 회귀 검증 (2026-10-28)

공통 폴더 이동에 따라 form-controls의 직접 import와 동적 fixture 경로, import-order의 샘플 경로를 갱신했다. 자동 플랫폼의 SSR web 및 명시 web/mobile, Badge 기본/출시 상태와 프로모션 순서·구분선·weight·빈 배열 검사를 추가했다. 전체 Node 테스트 77개와 타입·lint·Panda·Next/Storybook 빌드가 통과했다. 실제 경계 폭과 상태 수명 검증 범위는 [구현 기록](https://github.com/nalpari/hoka-fo-pub/blob/5db7492d7013d077712245026ece97b1f39a130d/okf/architecture/responsive-platform-2026-10-28.md#검증-codex-2026-10-28)에 명시했다. 작업 트리 출처: tests/form-controls.test.mjs, tests/import-order.test.mjs.

커밋 전 재검사에서 다른 작업의 next/image 적용으로 Node ESM 해석 오류가 확인되어 form-controls 테스트 로더의 Next 모듈 해석 목록에 next/image를 추가했다. 실제 컴포넌트를 유지한 채 전체 77개 테스트가 다시 통과했다.

## 버튼 아이콘 모드·타입 검증 위치 (2026-10-28)

Button.type-test.tsx는 src/types/type-tests/에서 npm run typecheck에 포함된다. 일반 버튼의 variant/size 오류 사례를 유지하고 아이콘 모드의 치수·shape·tone·loading 정상 사례와 텍스트/아이콘 옵션 혼용 오류를 추가했다. form-controls 테스트는 새 Button 경로를 사용하며 직접 자식 SVG, 기본·숫자·CSS 길이 치수, type/form 전달, 옵션의 DOM 누출 방지, loading의 aria-busy·비활성화와 disabled tone의 표현 전용 계약을 검사한다. import-order 및 OKF 매핑 테스트의 버튼 예시 경로도 평탄화했다.

작성: codex/gpt-6, 2026-10-28T10:35:32.419Z. 출처는 위 working_tree_sources의 이번 작업 트리 변경이며 기존 source_revision의 검증 기록과 구분한다.

검증: npm run typecheck·npm run lint·Panda 생성·Next production build·Storybook production build가 통과했다. form-controls·import-order·OKF 회귀 테스트 60개와 빌드 후 App Router 테스트 2개가 통과했다. 변경 파일의 Prettier 검사도 통과했다. 새 정적 Storybook을 별도 6028 포트에서 Ego로 실행해 기본 36px·원형 24px 치수, 직접 SVG 자식, 실제 disabled·loading/aria-busy, 375px 키보드 포커스와 모바일 바텀시트 클릭·Enter 닫기/다시 열기를 확인했다. 기존 일반 ButtonLink의 /support/faq 링크를 확인했고 두 문서의 렌더링과 코드 복사 결과를 페이지 내 Clipboard API 테스트 대역으로 검사했다. 아이콘 예제 코드는 평탄화된 Button import와 variant="icon"을 포함한다. 전체 화면의 픽셀 비교나 전체 접근성 인증을 수행했다는 뜻은 아니다. 기존 Storybook 번들 지시문·성능 경고는 빌드 실패가 아니었다.

## 보조 TS 모듈의 사용처별 배치 (2026-10-28)

계정 복구·주문 합계·상품 상세 표시의 기존 테스트 import를 새 소유 경로로 갱신했다. 테스트의 검증 로직과 시나리오는 유지한다. 이번 검증 결과와 전체 이동 목록은 아래 기록을 참고한다. [이동 목록과 검증](https://github.com/nalpari/hoka-fo-pub/blob/5db7492d7013d077712245026ece97b1f39a130d/okf/architecture/ts-module-ownership-2026-10-28.md).

작성: codex/gpt-6, 2026-10-28T10:52:23.370Z. 이번 작업 트리 출처는 위 working_tree_sources이며 고정 source_revision의 과거 이력과 구분한다.

## 더보기·소셜 버튼 부모 옵션 검증 (2026-10-28)

Button.loadMore·Button.social·ButtonLink.loadMore의 배타적 타입 사례를 src/types/type-tests/Button.type-test.tsx에서 검사한다. Prettier로 여러 줄이 된 JSX의 @ts-expect-error 위치를 맞춰 실제 진단을 소비하도록 수정했으며 후속 타입 검사와 Next 빌드가 통과했다. tests/form-controls.test.mjs에 남은 수량 0·커스텀 라벨·type/form 유지, 수량 링크의 실제 anchor/href·role, loading 비활성화와 카카오/네이버 아이콘·DOM 옵션 누출 검사를 추가했다. 기존 일반·아이콘 버튼 검증을 유지했고 폼·import 순서 테스트 56개 및 빌드 후 App Router 테스트 2개가 통과했다.

이전 래퍼 스토리와 새 부모 옵션 스토리의 PC 1600px·375px 사례 18개에서 DOM 구조, 위치·치수, 색상·배경·글꼴·굵기·행간·간격·패딩·그림자와 아이콘 경로를 비교해 모두 일치했다. 래퍼 제거로 Typography의 한글 탐지 대상이 바뀌던 부분은 기존 바깥 스케일을 명시해 보존했다. Storybook은 다른 작업의 출력과 분리한 .tmp-button-options-storybook에 빌드했고 비교 전후 페이지는 별도 6018/6019 포트에서 확인했다. 스크린샷 픽셀 비교나 전체 접근성 인증을 수행했다는 의미는 아니다.

작성: codex/gpt-6, 2026-10-28T10:54:54.282Z. 출처는 위 working_tree_sources의 이번 작업 트리 변경이며 전체 작업 트리의 다른 작업 검증과 구분한다.

브라우저 상호작용에서는 제어형 수량 1→2→3 이후 비활성화, 두 모드의 loading/aria-busy, 수량 링크의 href와 링크 의미, 로그인 소셜 미지원 안내, 가입의 두 제공자 안내 모달 열기·확인 닫기, 쿠폰 5→10개 확장, 리뷰 페이지 수 1/7→2/7과 고객센터 일반 링크를 확인했다.

## 화면 바인딩 계약 보완 (2026-10-29)

도메인별 현재 데이터·비동기 요청 계약, 실제 상품 ID의 장바구니/결제 표시, 리뷰 데이터와 데모 이미지 경계를 보완했다. AGENTS.md와 component-reusability 스킬에 같은 기준과 상세 워크플로를 추가하고 페이지 소유권·폼 가이드에 연결했다. [계약과 적용 범위](../architecture/data-binding.md).

- 변경 파일 ESLint --fix·Prettier를 적용했고 최종 전체 lint와 typecheck를 통과했다.
- `node --test tests/*.test.mjs`의 87개 테스트가 통과했다. cart-display 회귀 테스트 2개는 실제 색상명을 가진 상품 이미지 보존과 명시적 fixture override를 검사한다.
- Panda 생성, Next production build, 별도 임시 폴더 Storybook production build가 통과했다. Storybook 의존 패키지의 module directive·번들 시간 경고는 빌드 실패가 아니다.
- Ego 브라우저에서 Integration/Binding 8개 스토리의 play 검증을 통과했다. 비목 상품 ID·서버 견적·완전한 주문 payload(저장 배송지 ID 포함), 결제/로그인/인증/배송지 삭제/구매 확정/리뷰 저장 실패와 재시도, 늦게 도착한 목록, 리뷰의 문자열 ID와 상품 정보를 확인했다. 결제 pending 시 제출 버튼 비활성화와 성공 전 장바구니 유지도 확인했다.
- 기존 장바구니 기본·선택, 결제 기본·완료·쿠폰의 PC/모바일 10개 스토리를 확인했다. 위 18개 사례 모두 play/render 예외가 없고 main은 하나이며 가로 overflow가 없었다. 단순한 Storybook finished 상태 대신 playFunctionThrewException·storyThrewException·storyErrored 이벤트도 확인했다. 1440px PC와 375px 모바일 결제 스크린샷을 시각 검토했다. 이전 버전과의 픽셀 비교는 수행하지 않았다.
- 정책·스킬 참조 문서의 로컬 링크와 SKILL.md의 단순 scalar frontmatter, 이름/설명 제한, 미완성 placeholder 부재를 검사했다. 기본 Python에 PyYAML이 없어 skill-creator quick_validate.py는 실행되지 않았으며, 현재 두 필드 형식에 맞는 별도 검사로 검증했다.
- 실제 API/인증/결제 서버는 연결하지 않았다. 실제 DTO 변환, 조회 취소/응답 순서 보장, 저장 성공 이후 재조회는 개발팀의 서비스 연결 책임이다.

출처: 위 working_tree_sources와 현재 작업 트리. 작성: codex/gpt-6, 2026-10-29T00:15:42Z. Git index는 변경하지 않았으며 커밋·푸시하지 않았다.

## 남은 화면 바인딩·환불 논리·전체 소스 주석 검증 (2026-10-29)

[연결 계약과 인계 주석](../architecture/data-binding.md#나머지-화면의-연결과-상세-주석-2026-10-29)을 적용했다. 매장 지도와 기존 refund-account 경로의 diff는 없으며 기존 스타일을 복제/교체하는 작업은 하지 않았다.

- 전체 ESLint, TypeScript 검사, Panda 생성과 Next.js production build, 별도 임시 폴더 Storybook production build를 통과했다. 기존 MainContentCard의 Next/React import 그룹 간격도 수정했다.
- `node --test tests/*.test.mjs`의 90개 테스트를 통과했다. 새 문의 테스트는 비목 ID 복원, 실패/중단 시 저장 선택 유지, 최신 선택이 도착했을 때 오래된 복원 무시를 검사한다. 주문 정책은 취소 비용 없음, 고객 귀책 반품비 차감, 회사 귀책/무료반품/쿠폰, 기타 비용 미확정을 검사한다.
- Integration/RemainingBinding의 16개 play 사례에서 예외가 없었다. 서버 FAQ 검색/동일 제목의 서로 다른 ID/지연 응답, 실제 공지 ID 링크와 BO 본문, 문의 질문/답변, Strict Mode의 실제 주문 선택 복원, File[] 포함 문의 payload와 등록 실패/재시도, 쿠폰 실패 후 코드 유지/성공 후 초기화, 결제수단 취소/실패/성공, 실제 찜 ID와 오류 후 행 유지, 런클럽 정원/예약금/접수 실패/재시도를 확인했다.
- 같은 16개 사례에서 PC/모바일 반품 견적 전 제출 차단, 사유 변경 후 새 견적 대기, 견적 ID/선택 수량을 포함한 접수 payload, 실패 후 시트 유지와 재시도도 확인했다. 비밀번호 변경의 resetProof, 늦게 도착하고 교체된 프로필의 편집 원본, BO 가입 약관, 서버 인증 proof/약관 버전/회원정보를 포함한 실제 가입 요청 실패/재시도를 확인했다.
- 기본 가입 입력/약관·프로필·쿠폰·FAQ·공지·런클럽·홈의 PC/모바일 대표 화면 14개와 기존 Integration/Binding 8개, 총 22개를 회귀 확인했다. 각 화면의 main은 하나였고 가로 overflow가 없으며 play/render 예외가 없었다. PC 1440px 가입 입력과 모바일 375px 프로필 스크린샷도 시각 검토했다. 이전 소스와 픽셀 비교를 수행한 것은 아니다.
- 서버 페이지 크기를 임의로 추정하지 않도록 더보기 카운터는 실제 pageInfo 또는 읽은 항목 수/전체 건수를 사용한다. 이 최종 보완 뒤 FAQ PC/모바일·쿠폰 3개 play 사례와 타입/lint/Next/Storybook 빌드를 다시 통과했다.
- Storybook의 finished 상태만 보지 않고 playFunctionThrewException/storyThrewException/storyErrored 이벤트도 확인했다. 임시 정적 서버의 모듈 로드 실패는 캐시/서버 로깅을 정리하고 별도 포트의 최종 빌드에서 검증했다. 실제 앱 예외와 구분한다.
- 소스 111개 파일의 [개발팀 바인딩] 주석에 연결 소유자·입출력·요청/오류·갱신 책임과 현재 미연동 지점을 적었다. 운영 API·인증·결제사·BO·지도 SDK를 실제로 연결한 것은 아니며 댓글만 있는 미연동 영역도 구현 완료로 표시하지 않았다.
- `npm run okf:check`와 diff 공백 검사를 통과했다. index를 변경하지 않았고 커밋·푸시하지 않았다.

작성: codex/gpt-6, 2026-10-29T01:27:30Z. 출처는 위 working_tree_sources와 이번 작업 트리이며 기존 검증 이력은 보존했다.

## IA 파일 자동 갱신 검증 (2026-10-29)

작업 트리 출처는 tests/screen-files.test.mjs, scripts/screen-files.mjs, src/app/screen-index/의 화면·연결 코드다. node --test tests/screen-files.test.mjs로 별칭, 재수출, 순환 import, 리터럴 동적 import, 타입 전용/스토리 제외와 파일 이동·삭제를 확인한다. 같은 테스트에서 구형/현재 바인딩 표기 인식과 공통 UI·범용 훅·Preview 제외를 검증했다. 실제 watch 실행 중 임시 바인딩 파일의 추가·이름 변경·삭제가 생성 결과에 반영되는 것을 확인하고 임시 파일을 제거했다.

브라우저에서 작업자 열 없는 8열 전체 행 정렬, 관련 파일 펼치기, RunClubDataContext 경로 검색 결과, Button 파일 검색의 빈 결과와 공통 UI 경로 미노출을 확인했다. 375px에서는 표 내부 가로 스크롤과 펼침 상태 유지를 확인했다. 실제 외부 API 연결은 변경하거나 검증하지 않았다.

정적 검증: 전체 lint, 타입 검사, 변경 코드/생성 JSON의 Prettier, 생성기 테스트와 npm run okf:check를 통과했다. Panda 생성과 Next.js 프로덕션 빌드를 통과했다. Storybook 기본 출력 폴더 빌드는 정적 파일 복사 EEXIST로 실패해 별도 .tmp-ia-storybook-20261029 출력 폴더에서 재실행했고 프로덕션 빌드를 통과했다. 이 검증은 Storybook play 실행을 포함하지 않는다.

## IA 플랫폼별 상태 검증 (2026-10-29)

작업 트리 출처: tests/screen-progress.test.mjs, src/app/screen-index/storybookLinks.ts, src/app/screen-index/_components/IaStructurePage.tsx, src/stories/features/screen-index/IaStructurePage.stories.tsx. 신규 Node 테스트 2개는 기존 완료/진행/대기 이관 우선순위, 디자인 미추정, 비fixture IA 번호의 PC/MO 독립값과 값 교체 후 기본값 복귀를 확인한다. 기존 screen-files 테스트와 함께 3개를 통과했다. 전체 lint·타입 검사·Panda 생성·Next 프로덕션 빌드를 통과했다.

브라우저 앱에서 NAV 16개와 진행 막대·상태 집계 문구·긴급 이슈 제거, 266개 화면 모두 10열과 rowSpan=2/colSpan=9가 맞음을 확인했다. 수급 필터에 미확인 디자인이 노출되지 않고, 확인 전 필터에는 삭제 제외 249개가 나타난다. 회원가입 NAV는 13개로 필터링한다. Storybook의 검증용 PlatformProgress에서 회원가입 안내는 수급/미수급/완료/대기, 휴대폰 인증은 미수급/수급/진행중/완료로 표시되며 MO 미수급 필터와 WEB/Mobile 링크를 확인했다. 스토리 fixture는 실제 수급·퍼블리싱 진척 데이터가 아니다. 전체 Storybook play와 작은 모바일 레이아웃 재검증은 하지 않았다.

Storybook 프로덕션 빌드도 별도 출력 폴더 .tmp-ia-progress-storybook-20261029에서 통과했다. 이는 전체 Storybook play 실행과 구분한다.

IA 헤더·본문의 최신 배치는 7열·두 행이며 이전 10열/파일 colSpan=9 검증을 대체한다. 전체 tbody와 thead의 rowspan/colspan 그리드 누락·겹침 없음, 1535px 화면, 375px platform-mobile 내부 가로 스크롤, 전체 접기 뒤 파일 미잔존, Storybook fixture의 디자인 윗줄·퍼블리싱 아랫줄과 WEB/Mobile 링크를 확인했다. 타입·변경 파일 lint/포맷·Panda·diff 검사를 통과했으며 이 배치 변경의 프로덕션 빌드는 다시 실행하지 않았다. 작업 트리 출처: src/app/screen-index/_components/IaStructurePage.tsx.

## 첨부 디자인·소스 대조 상태 검증 (2026-10-29)

변경 TS/TSX·테스트의 ESLint/Prettier, 타입 검사, Panda 생성과 diff 공백 검사를 통과했다. 작업 트리 기준 OKF 매핑 누락은 없다. 마지막 IA 검색/필터 재검사에서는 localhost:3000 연결이 거절되어 검사를 마치지 못했으며, 앞서 확인한 IA 비고 노출과 구분한다.

`node --test tests/screen-progress.test.mjs` 10개를 통과했다. 디자인 수급과 퍼블리싱 완료의 독립성, 플랫폼별 수정, 주문 PC 수정예정·MO 팝업 미수급, 사용자 확인 장바구니 MO 완료 보존 및 외부 override 우선순위를 확인했다. 브라우저 DOM에서 약관 상세 빈 본문, 이전 약관 데모 선택 제한, 홈으로 링크, 고객센터 본문 및 IA 비고 노출을 확인했다. 창 최소화로 스크린샷을 확보하지 못해 전체 픽셀/반응형 시각 검증은 수행하지 않았다. 작업 트리 출처는 `tests/screen-progress.test.mjs`, `src/app/screen-index/storybookLinks.ts`, `src/app/screen-index/_components/IaStructurePage.tsx`다. [대조 결과](https://github.com/nalpari/hoka-fo-pub/blob/5db7492d7013d077712245026ece97b1f39a130d/okf/architecture/design-source-comparison-2026-10-29.md)를 참고한다.

## 첨부 디자인 반영 검증 (2026-10-29)

최종 프로덕션 빌드에서 컴파일·타입 검사·58개 정적 페이지 생성이 성공했다. Panda 생성과 변경 소스 ESLint/Prettier·diff 검사·작업 트리 OKF 매핑 검사도 통과했다. UI/서비스 연결 범위는 아래 구현 기록을 따른다.

기존 표시·주문 요약·IA 테스트 15개와 변경 소스 타입/ESLint/Prettier를 통과했다. 1440px PC/390px MO 6개 경로 렌더·알럿/문서 가로 넘침과 스크린샷을 확인했다. 외부 쿠폰 응답·실패/재시도 스토리는 추가했으며 실행 결과는 별도 기록한다. [구현 범위·출처·검증](https://github.com/nalpari/hoka-fo-pub/blob/5db7492d7013d077712245026ece97b1f39a130d/okf/architecture/design-implementation-2026-10-29.md).

후속 검증: 계정/장바구니/주문 요약/IA 모델 19개 및 새 DesignBinding의 PC/MO 쿠폰·취소 4개 play를 통과했다. 쿠폰 실패 후 선택 유지·재시도·제출 payload와 서버 신청 ID 취소를 확인했다. 17개 경로의 PC/MO 렌더와 1024/1025·1199/1200 경계 및 열린 모달 왕복 전환을 확인했다. [기록](https://github.com/nalpari/hoka-fo-pub/blob/5db7492d7013d077712245026ece97b1f39a130d/okf/architecture/design-implementation-2026-10-29.md).

## 첨부 디자인 재검수 (2026-10-29)

회원가입·로그인·고객센터·마이페이지·장바구니·주문의 첨부 확대본, 현재 소스와 PC 1440px/MO 390px 앱을 대조했다. 주요 경로의 본문 DOM·비어 있지 않은 알럿·문서 가로 넘침을 확인하고 홈·프로필·등급·쿠폰·배송지·신청내역·FAQ·공지·장바구니·주문 등을 스크린샷으로 읽었다. 경로 렌더만으로 모든 상태의 시각 일치를 추정하지 않는다. 명확한 차이와 이전 판정 정정은 [재검수 기록](../architecture/design-reaudit-2026-10-29.md)에 있다.

`tests/screen-progress.test.mjs`의 기존 10개 테스트를 갱신해 통과했다. PC/MO 독립 상태, 디자인 수정예정 보존, 미수급과 대기, 범위 밖 기존 초기값과 명시적 override 우선순위를 확인한다. 실제 서비스 요청·모든 모달·경계 해상도 회귀와 프로덕션 빌드는 이번 데이터 변경에서 다시 실행하지 않았다.

추가로 타입 검사, 변경 TS·테스트 ESLint/Prettier, `git diff --check`, 작업 트리 OKF 매핑 검사를 통과했다. IA 검색으로 쿠폰 174 양쪽 완료·아이핀 235 양쪽 대기·FAQ 공유 화면 185/207 양쪽 완료·회원등급 195 양쪽 수정 및 상세 비고를 확인했다. 회원등급 검색에서 MO 완료 필터는 빈 결과, MO 수정 필터는 해당 화면을 표시했다. 소스 그래프는 바뀌지 않았다.

## 퍼블리싱 고정 상태 preview 검증 (2026-10-30)

[상태 URL·소유권·미확정 목록](../architecture/publishing-state-previews-2026-10-30.md)의 새 preview 61개를 검증했다. 기존 2개를 포함해 모든 preview가 활성 IA에서 도달 가능하고 진입 파일이 생성 그래프에 포함되는지 검사한다. preview 링크의 행별 중복·미구현 URL과 삭제된 198/활성 200 매핑 회귀도 검사한다.

- 전체 TypeScript 검사, 변경 TS/TSX·테스트의 ESLint 및 Prettier, Panda 생성, 최종 Next production build와 Storybook production build 통과.
- `node --test`에 tests의 모든 `*.test.mjs`를 전달해 105개 통과. 명시적인 App Router 기대 목록도 새 라우트로 갱신했다.
- Ego 브라우저에서 production 서버의 새 preview 61개를 1280px PC와 375px 모바일로 각각 직접 열었다. 122건에서 예상 플랫폼 클래스가 적용되고 수집한 window error·서비스 오류 fallback이 없었다. 모바일 61건은 문서의 수평 overflow가 없었다. 이것은 전체 픽셀 비교나 실제 API 검증을 뜻하지 않는다.
- 기본 화면 13개(장바구니·로그인·주문서·마이페이지·쿠폰·회원정보·신청내역·문의 목록/등록/주문선택·가입정보/약관·런클럽)의 PC/MO 26건 직접 진입에서 런타임 오류가 없었다. 기존 전체 서비스 상호작용을 재검사한 것은 아니다.
- screen-index의 상태명/URL 검색, 신청내역 200번의 기본·빈 목록 링크, 새 창으로 주문서 오류 preview 열기와 모바일 첨부 오류 링크 노출을 확인했다. 중복된 문의 IA 189·211에는 같은 preview가 각각 표시되는 것이 의도다.
- 주문서에 입력해도 필드 오류가 유지되고 제출/완료 이동이 발생하지 않으며, 리뷰의 입력·별점·저장 이후 고정 오류와 입력값이 유지됨을 확인했다. 리뷰 모달은 Escape로 닫히고 다시 연 뒤 닫으면 '리뷰 작성' 버튼으로 포커스가 돌아왔다. 약관 전체동의 후에도 고정 오류를 유지하며 가입정보 오류 페이지 새로고침에서도 9개 필드 오류가 바로 표시됐다. 모바일 리뷰 오류 화면 캡처를 확인했다.
- 리뷰 모달을 연 상태로 1024/1025·1199/1200px를 순서대로 바꿔 단일 모달과 platform 전환을 확인했다. 1025px에서는 1200px PC canvas에 따른 175px, 1199px에서는 1px 차이가 있었고 1200px에서는 추가 수평 overflow가 없었다. 플랫폼 구현 자체는 변경하지 않았다.
- 전체 `npm run lint`는 이번에 수정하지 않은 publishing-guide의 ButtonGuide/FormGuide/TypographyGuide/page import 정렬 오류 9건으로 실패했다. 해당 파일은 작업 범위와 커밋에서 제외한다. Storybook은 기존 번들/플러그인 타이밍 경고와 함께 빌드됐다.

마지막 보완에서는 FAQ의 조건 변경 후에도 빈 결과/페이지 수가 유지되도록 하고, 휴대폰 약관의 체크값과 고정 오류 표시를 분리했다. 실제 PhoneVerificationContent를 서버 렌더링해 모든 약관이 체크된 경우에도 preview에서만 4개 invalid가 유지되고 일반 폼에는 invalid가 생기지 않는 회귀 검사를 추가했다. 최종 소스의 타입·Next/Storybook 빌드와 관련 검사도 다시 수행했다.

preview는 고정 표시만 검증한다. 기존 화면의 서비스 계약, 실제 요청 실패·재시도, 인증·결제·외부 PG는 이번 검증 대상이 아니다. 미확정 디자인을 구현 완료로 바꾸거나 IA 진행 상태를 변경하지 않았다.

## 문의 대기·완료 목록 통합 검증 (2026-10-30)

`/support/inquiries/preview-list`에서 대기·완료 각 1건을 함께 표시한다. 기존 두 상태 route를 제거하고 IA 187·210과 PC/MO Storybook의 List 사례를 같은 목록으로 연결했다.

- 타입 검사, 변경 파일 ESLint/Prettier, Next production build와 Storybook production build 통과.
- App Router·preview 링크·소스 그래프 관련 Node 테스트 6개 통과. 현재 route manifest에 통합 경로가 있고 제거한 두 route가 없으며 모든 preview가 활성 IA에 연결됨을 확인했다.
- localhost:3000의 개발 화면을 브라우저로 열어 1280px PC와 375px MO 모두 두 질문·접수완료/답변완료 상태가 함께 보이고 수평 overflow가 없음을 확인했다. 완료 답변을 접어도 두 질문은 유지되고 다시 펼칠 수 있다.
- screen-index에서 새 URL로 검색하면 두 원본 IA의 통합 목록 링크가 표시되고 옛 두 상태 링크는 없었다. 서비스 등록·답변 변경은 구현하거나 검증하지 않았다.

## Empty 문구와 화면 목록 정리 검증 (2026-10-30)

사용자 확정 문구·IA 정리 범위를 검증했다. 타입 검사, Next production build와 preview 링크·그래프·화면 진행 상태 테스트 14개가 통과했다. 새 URL 2개를 기존 라우트 manifest 검사에 추가한 뒤 관련 테스트 16개가 통과했다. 변경 파일 ESLint도 통과했다. 실제 컴포넌트의 서버 렌더링으로 쿠폰·공지 각각 완료 Empty 표시, pending·실패 시 Empty 미표시 6건을 확인했다. 브라우저에서는 1280/375px에서 세 Empty와 세 기본 목록의 문구를 확인했으며 리뷰 Empty의 탭 전환 후 기존 ‘작성한 리뷰가 없습니다.’를 유지했다. 최종 모바일 재확인에서 리뷰 기본 목록의 가로 넘침이 없었다. 변경된 IA 158의 이름·PC/MO 수급·비고, 회원가입 전용 IA 링크 유지와 상위 중복 제거를 DOM에서 확인했다. 기획전 IA 167의 미수급·대기·링크 없음과 새 Empty URL 검색 결과도 확인했다. 스크린샷 캡처는 CDP timeout으로 완료하지 못했으며 시각 검수 완료로 기록하지 않는다. 외부 API 요청·실제 쿠폰 등록·운영 디자인 승인 검증은 수행하지 않았다.

## 상품문의 Empty 전체 상세 검증 (2026-10-30)

타입 검사와 변경 소스 ESLint, Next production build를 통과했다. preview 링크·IA 진행 상태·파일 그래프·route manifest 테스트 16개가 통과했다. 생성 명령 실행 후 import 그래프의 추가 변경은 없었다.

브라우저 DOM으로 1280px PC·375px 모바일에서 기존 Clifton 11 GTX 상품명·갤러리·사이즈 선택과 문의 0건·빈 안내가 전체 상세에 함께 표시되는 것을 확인했다. 기본 `/products/shoe-1`은 문의 목록을 유지한다. 모바일 Empty 아코디언은 초기 열림이며 접기/펼치기 소유자는 유지했다. 최종 모바일에서 fragment 대상의 상단 76px 여백과 가로 넘침 없음, PC에서 문의 영역으로 이동을 확인했다. screen-index의 ‘상품문의 없음’ 링크를 실제 클릭해 새 창의 전체 상품 상세·Empty·fragment URL을 확인했다. 픽셀 대조나 실제 상품 조회/장바구니 요청은 검증하지 않았다. 출처는 `ProductDetailContent.tsx`, `screenConnections.ts`, `preview-empty-inquiries/page.tsx`, `tests/preview-links.test.mjs` 및 이 채팅의 브라우저 확인이다.

## 러닝 세션 경로 이전 정적 검사 (2026-10-30)

preview 링크·IA 진행 상태·소스 그래프 Node 테스트 14개를 통과했다. 기존 Next 생성 타입이 이전 run-club 경로를 참조하여 첫 타입 검사는 실패했으며 라우트 타입 재생성 후 재검사한다. 브라우저·빌드 결과는 후속 검증에서 별도 기록한다. 출처: tests/preview-links.test.mjs, tests/screen-progress.test.mjs, tests/screen-files.test.mjs.

출처: 사용자 확정 결정과 현재 작업 트리. 생성 시점은 frontmatter를 따른다.

## Featured 하위 러닝 세션 계층 정정 (2026-10-30)

사용자 후속 확인에 따라 독립 D2 Running Session 묶음을 제거했다. IA 155·258·259는 모두 EXPLORE > Featured > Running Session에 속하며 기존 목록·상세 번호와 상태 링크는 유지한다. 목록·상세 상태 행은 D4에 배치하고 페이지 연결은 D3 Running Session에서 제공한다. tests/preview-links.test.mjs는 세 IA의 D1~D3 일치와 독립 D2 부재를 검사한다. 출처: src/data/screenRegistry.ts, tests/preview-links.test.mjs.

출처: 사용자 확정 결정과 현재 작업 트리. 생성 시점은 frontmatter를 따른다.

## 매장 찾기 정보 목록 정리 (2026-10-30)

매장 목록 변경 후 TypeScript 검사를 통과했다. 탭·지도·길 찾기를 제거하고 네 매장 예시와 누락된 영업시간의 조건부 표시를 유지한다. 브라우저 PC/MO 확인 결과는 후속 검증으로 별도 기록한다. 출처: src/app/support/store와 관련 표시 타입.

출처: 사용자 확정 결정과 현재 작업 트리. 생성 시점은 frontmatter를 따른다.

## 상품 목록 품절 표시 예시 (2026-10-30)

`/products/preview-sold-out`은 정상·품절이 섞인 고정 목록을 표시한다. ProductCard.soldOut은 기본 false인 표시 옵션이며 Product.listingSoldOut을 목록 소유자가 전달한다. 사이즈 재고나 ID에서 판정하지 않는다. 검정 50% dim과 중앙 흰색 Sold Out은 변경 가능한 예시 디자인이다. 상품명·가격·상세 링크와 기본 카드 사용처는 유지한다. 상품 목록 원본 IA의 공통 preview 링크와 진입 파일을 등록한다. 상세 전체 품절·리뷰 Empty·요청 오류 preview는 추가하지 않는다. 출처: src/components/common/molecules/ProductCard/ProductCard.tsx, src/components/catalog/ProductListingPage.tsx, src/mocks/products.ts, src/app/products/preview-sold-out 및 screenConnections.ts. 최종 디자인 승인은 추후 별도다.

출처: 사용자 확정 결정과 현재 작업 트리. 생성 시점은 frontmatter를 따른다.

## 러닝 세션 하위 행 표시 순서 보완 (2026-10-30)

사용자 브라우저 확인에 따라 목록(258)·상세(259)의 원본 배열 순서도 D3 Featured > Running Session(155) 바로 뒤로 이동했다. 계층 값뿐 아니라 실제 렌더 순서를 맞추며 독립 D2와 D3 앞쪽의 하위 행을 남기지 않는다. UTMB 비고의 러닝 세션 연결 설명 문장은 삭제했다. preview 링크 테스트는 155 바로 다음 행이 258·259인지 함께 검사한다. 출처: src/data/screenRegistry.ts와 tests/preview-links.test.mjs.

출처: 사용자 확정 결정과 현재 작업 트리. 생성 시점은 frontmatter를 따른다.

## 환불계좌와 기획전 목업 제거 (2026-10-30)

환불계좌 기능이 없다는 사용자 확인에 따라 /mypage/refund-account와 Storybook 경로 등록·import 및 문의의 환불계좌 등록 안내를 삭제했다. 원 결제수단 환불 계약은 유지한다. 기획·디자인 미수급인 /collection/[id] 목업과 제목 매핑을 삭제하고 전용 진입 예시·라우트 검사 기대값을 정리했다. IA 167은 삭제하지 않고 디자인 미수급·대기·연결 없음으로 유지한다. 상품 목록 collection 필터는 보존한다. 상품 상세 리뷰 영역은 외부 리뷰 API 연결 대기이며 별도 Empty를 만들지 않는다. 신규 접근·요청 오류 화면은 범위 제외다. 최종 PC/MO 시각 승인은 후속 작업이다. 출처: 삭제한 두 page.tsx, MyPageRoutePreview.tsx, MyPageRouteStory.tsx, InquiryCautions.tsx, tests/app-router.test.mjs와 screenRegistry.ts. UTMB 비고에서 러닝 세션 연결 설명 문장도 사용자 요청대로 제거했다.

출처: 사용자 확정 결정과 현재 작업 트리. 생성 시점은 frontmatter를 따른다.

## IA 탐색 도구 반응형과 고정 배치 (2026-10-30)

사용자 후속 브라우저 지시에 따라 screen-index의 현황 카드·NAV·검색/필터를 단일 sticky 영역(top 0)으로 묶었다. NAV는 auto-fit으로 가용 폭에 따라 열 수가 변한다. 도구 영역은 최대 60dvh와 내부 세로 스크롤로 작은 화면에서 검색/필터 접근을 보존한다. 대분류의 화면 코드 셀은 실제 페이지 열까지 colSpan=2로 합치며 대분류에는 페이지 링크를 표시하지 않는다. 상품 공통 대분류에도 같은 규칙을 적용한다. D3 Running Session(155)의 페이지 버튼은 사용자 요청으로 제거하고 하위 목록·상세 상태 링크와 GNB는 유지한다. screenReviewNotes는 화면 비고와 검색에서 제외하고 원본 IA note는 보존한다. 기존 검수 데이터와 진행 상태 자체는 변경하지 않는다. 출처: src/app/screen-index/_components/IaStructurePage.tsx, screenConnections.ts, storybookLinks.ts, tests/preview-links.test.mjs. 브라우저 1782/1280/768/375px에서 sticky top=0·문서 가로 넘침 없음과 가변 열을 확인했고 최종 모바일 최소 열 폭은 120px로 보완했다. 최종 디자인 대조·승인은 수행하지 않는다.

출처: 사용자 확정 결정과 현재 작업 트리. 생성 시점은 frontmatter를 따른다.

## 기존 상태 preview 라우트 검사 동기화 (2026-10-30)

전체 route manifest 검사에서 기존 신청 취소·작성 가능/작성 리뷰 목록 세 URL이 기대 목록에서 빠져 있음을 확인하여 tests/app-router.test.mjs의 기대 목록만 보완했다. 기존 화면은 재생성하거나 변경하지 않았다. 전체 Node 테스트 106개를 통과했다. 출처: 기존 /mypage/event-entries/preview-cancel, /mypage/reviews/preview-ready, /mypage/reviews/preview-written과 tests/app-router.test.mjs.

출처: 사용자 확정 결정과 현재 작업 트리. 생성 시점은 frontmatter를 따른다.

## 러닝 세션 정적 이미지 경로 수정 (2026-10-30)

경로·심볼 이전 시 코드의 /images/running-session 주소와 실제 public/images/run-club 폴더가 어긋나 이미지가 로드되지 않는 누락을 사용자 브라우저 지적으로 확인했다. 카드 8개·상세 2개 원본 이미지를 public/images/running-session으로 이동하여 주소와 일치시켰다. 이미지 내용은 수정하지 않았다. 표시 텍스트·런타임 오류 검사만으로 이미지 로딩 성공을 판단하지 않으며 이미지 파일 존재와 브라우저 naturalWidth를 별도로 검증한다. 출처: public/images/running-session, src/components/running-session/runningSession.data.ts, tests/running-session-assets.test.mjs.

출처: 사용자 확정 결정과 현재 작업 트리. 생성 시점은 frontmatter를 따른다.

## 상태 preview 후속 정리 최종 검증 (2026-10-30)

전체 Node 테스트 108개와 TypeScript 검사, 변경 TS/TSX·테스트의 ESLint/Prettier 검사를 통과했다. 최종 Next production build는 컴파일·타입·122개 정적 페이지 생성을 통과했고 Storybook production build도 별도 .tmp-preview-followup-storybook-final-20261030에서 통과했다. Storybook의 기존 번들·플러그인 타이밍 경고는 남아 있으며 전체 play 실행은 하지 않았다. 후속 정적 이미지 폴더 이동은 내용 변경 없는 10개 파일 이동으로 별도 파일 존재·PNG 검사 2개와 production 서버 이미지 로드로 확인했다.

브라우저에서 1280px PC·375px MO의 매장 목록, 정상·품절 혼합 목록, 러닝 세션 목록·Empty·모집 마감·신청 예정 상세를 직접 열었다. 플랫폼 hydration 뒤 문서 가로 넘침이 없었고 매장 탭·지도·길 찾기가 없었다. 품절 overlay 2개의 검정 50% 배경·흰색 문구·상세 링크와 기본 목록의 품절 overlay 미표시를 확인했다. 모바일 상세와 품절 preview의 새로고침을 확인했다. 이미지 경로 누락 보완 후 PC/MO 카드·상세 이미지 naturalWidth가 0보다 큼을 확인했고 모바일 목록 8개 모두 로드됐다. PC 목록의 화면 밖 이미지는 기존 lazy loading을 유지한다.

production 서버에서 GNB Featured의 Running Session을 실제 클릭하여 /running/running-session 이동을 확인했다. /running/run-club, /collection/8386, /mypage/refund-account는 404다. screen-index는 1782/1280/768/375px의 가변 NAV 열·스크롤 후 sticky top=0·문서 가로 넘침 없음을 확인했다. 최종 375px NAV는 2열이고 내부 스크롤로 검색 필드에 접근할 수 있다. 14개 대분류 행의 코드 colSpan=2와 링크 없음, Featured > Running Session 아래 목록·상세 순서, 상위 페이지 링크 제거, 검수 설명 비노출과 UTMB 비고 문장 제거를 확인했다. UTMB 자체의 연결 없음은 Node 검사로도 검증한다.

이번 결과는 전체 픽셀 비교·최종 디자인 승인·실제 API·외부 인증·결제 검증이 아니다. 최종 시각 승인은 사용자 결정대로 후속으로 남긴다. 출처: tests/*.test.mjs, 최종 build 출력과 이 채팅의 Ego 브라우저 검사. 기준 명령·실행 로그는 저장소 밖 작업 스냅샷에 보관했다.

출처: 사용자 확정 결정과 현재 작업 트리. 생성 시점은 frontmatter를 따른다.

## 공통 D2 국가선택 인계 연결 (2026-10-30)

사용자가 국가선택을 인계에 포함하고 IA 구조도의 공통 아래 D2에 추가하도록 확정했다. 기존 /locales 화면과 외부 국가 사이트 링크를 재사용한다. 원본 IA 항목이 없어 다음 가용 프로젝트 내부 식별자 267로 등록하며 source=project, 원본 sourceIaNumber와 화면 코드는 비워 둔다. 기존 PC/MO LocalesPage Storybook을 연결하고 새 화면·preview·서비스 API·배송 국가 저장은 만들지 않는다. 사용자 직접 확인으로 국가선택의 PC/MO 디자인은 미해당(not-applicable), 퍼블리싱은 완료(ready)로 지정했다. 디자인 상태 타입·표시 라벨·필터에 미해당을 추가하며 미수급/확인 전과 구별한다. 대응 IA·범위 판단은 이제 확정이며 남은 미정 범위는 결제수단·멤버십 활동·친구추천이다. sourceGraph는 정식 screen-files 명령으로 재생성한다. 출처: 사용자 인계 포함 및 공통 D2 지시, src/data/screenRegistry.ts, src/app/screen-index/screenConnections.ts, src/app/locales/page.tsx, 기존 locales 스토리와 tests/preview-links.test.mjs. 회귀 검사는 국가선택의 D2·project 출처·코드 없음과 화면/PC/MO 스토리 연결을 확인한다.

출처: 사용자 확정 결정과 현재 작업 트리. 생성 시점은 frontmatter를 따른다.

## 비대상 마이페이지 세 화면 삭제 (2026-10-30)

사용자 확정으로 /mypage/member-activity(멤버십 활동), /mypage/payment-methods(결제수단 관리), /mypage/referral(친구추천) 화면을 삭제했다. 친구추천 전용 ReferralContent·MetricGrid 스토리·route-preview 어댑터·타입 선언과 마이페이지 스토리 등록, 결제수단 전용 바인딩 스토리, route manifest 기대값을 정리했다. MetricGrid는 삭제 대상 화면과 전용 스토리 외 사용처가 없음을 확인했다. 실제 주문서 결제수단 선택·주문/환불 계약·대시보드·등급 화면은 유지한다. MyPageDataContext의 기존 외부 타입 필드는 호환을 위해 유지하되 삭제된 화면에 연결하라는 주석을 정정했다. 국가선택은 공통 D2 인계 대상으로 유지하며 이에 따라 앞선 결제수단·멤버십 활동·친구추천 IA/범위 미확정 항목은 모두 삭제 결정으로 종결한다. 출처: 삭제한 세 page.tsx와 친구추천 전용 구현/스토리/타입, src/stories/features/mypage/MyPageRoutePreview.tsx, MyPageRouteStory.tsx, src/stories/features/binding/RemainingBinding.stories.tsx, src/context/MyPageDataContext.ts와 tests/app-router.test.mjs. 그래프는 정식 screen-files 명령으로 재생성했다.

전체 Node 테스트 109개·전체 lint·타입 검사와 최종 Next production build(119개 정적 페이지), Storybook production build를 통과했다. 첫 Next 빌드는 병행 타입 생성과 .next/types 정리의 ENOTEMPTY 경합으로 실패했고 타입 검사 종료 뒤 순차 재실행하여 통과했다. 브라우저에서 공통 D2 국가선택의 페이지 링크·PC/MO 디자인 미해당·퍼블리싱 완료 표시를 확인했다. 1280px PC와 375px MO에서 /locales의 제목·Australia 외부 링크·문서 가로 넘침 없음을 확인했다. 삭제한 세 URL은 각각 404였다. 실제 외부 국가 사이트 이동이나 서비스 API는 실행하지 않았다.

출처: 사용자 확정 결정과 현재 작업 트리. 생성 시점은 frontmatter를 따른다.

## 디자인 상태 링크 지침 검토 (2026-11-02)

`tests/preview-links.test.mjs`의 기존 IA/경로 검사와 `.agents/skills/hoka-markup-handoff/references/state-matrix.md`의 직접 상태 확인 기준을 검토했다. 이번 작업은 저장소 외부 지침의 형식·참조 경로·한국어 표시 정보 검사와 PC/MO 병합·기존 URL 재사용·오류/팝업 직접 표시·가이드 제외·IA 모호성 처리 지침 검토를 수행했다. 앱 소스를 변경하지 않아 앱 테스트·타입·빌드·브라우저 검증은 실행하지 않았다. 기존 앱 검증 절차에 영향은 없다.

출처: 사용자 확정 작업 범위와 위에 명시한 현재 저장소 파일. 검토 기준 HEAD: `14adcf0032c01a50ced619fb565e46a1d262f925`. 검토·기록 시점: 2026-11-02T09:21:14Z. 기존 출처·신뢰 상태는 유지하며 전체 작업 트리 재검증을 의미하지 않는다.

## 디자인 상태 링크 누락 조사 검증 (2026-11-02)

`node --test tests/preview-links.test.mjs` 5개가 통과했다. 실제 `/screen-index` DOM에서 조사 대상 IA의 등록 URL들이 표시되는지 소스의 연결 결과와 대조했다. PC 1440px·MO 375px에서 `/support/after-sales`, `/support/care`, `/login/account-locked/verification/preview-expired`, `/signup/terms`, `/mypage/coupons` 5개 URL을 각각 직접 열어 기본 탭·팝업 닫힘·일반 쿠폰 표시와 인라인 만료 안내를 확인했다. 그 외 로그인·주문서·주소·마이페이지의 대표 기본 진입도 확인했다. 새 URL·화면은 구현하지 않았고 전체 상태의 PC/MO 시각 일치·팝업 조작·타입·빌드를 검증한 것은 아니다. 기존 경로 검사는 디자인에만 존재하는 URL 누락을 검출하지 않으므로 [디자인 대응표](../architecture/routing.md#디자인-상태별-ia-링크-조사-2026-11-02)를 함께 확인한다. 출처: 사용자 지정 디자인, 현재 IA/화면 소스와 `tests/preview-links.test.mjs`, 실행 중인 로컬 앱. 검증·기록: codex/gpt-6, 2026-11-02T09:31:43Z.

## 전체 화면 퍼블리싱 인계 (2026-11-02)

요청 성공/실패를 모의하는 Storybook 사례를 고정 표시와 편집 후 오류 유지 확인으로 전환했다. 기존 story export 이름은 유지한다. 주문 계산 테스트는 준비된 금액/불변 display lookup 검증으로, 문의 바인딩 테스트는 직접 상태 연결과 제거한 서비스 API/storage AST 검사로 변경했다. App Router 검사는 소스 page 목록과 production manifest를 비교하여 새 상태 URL의 빌드 누락을 검출한다. 실행 결과와 범위는 인계표의 검증 절을 따른다.

[전체 화면 인계표](markup-handoff.md)는 기본/상태 URL, IA, 기존 표현 근거와 실제 검사 범위를 연결한다.

출처: 현재 작업 트리의 위 구현과 대응 stories. 기준 HEAD: `eee69f7b80ddde079e0b634997df7f047f8e1809`; 검토·기록: codex/gpt-6, 2026-11-02T09:44:32.550Z. 기존 출처와 draft 신뢰 상태는 유지한다.

## 디자인 상태 직접 링크 구현 (2026-11-02)

- `tests/preview-links.test.mjs` 6개 통과: 기존 경로·IA 연결 검사와 디자인 14개 링크의 owner/label/href 대응을 확인했다.
- PC 1440px·MO 375px에서 신규 상태 14개와 기존 만료 URL을 각각 직접 열어 30개 사례의 초기 표시·새로고침·가로 overflow 없음을 확인했다. 팝업은 Escape 닫기와 다시 진입 시 초기 열림을 확인했으며 modal의 Tab 포커스를 검사했다. 도움말 popover에는 modal focus trap을 요구하지 않았다.
- 기본 로그인·마이페이지·주문서·쿠폰·주소·가입 약관·잠금 해제와 기존 가입 만료 preview의 PC/MO 16개 사례에서 신규 팝업이 기본 진입에 섞이지 않음을 확인했다. 탭 history.back·빈 tab·다른 query 보존, 입력 draft resize 유지, 열린 만료 팝업 resize(568→343px)와 확인 닫기를 검사했다.
- 실제 `/screen-index` DOM에 새 링크 14개가 표시됨을 대조하고, 검색으로 만료 링크를 찾아 클릭해 새 창에서 팝업이 바로 열리는 것을 확인했다. 모든 링크의 클릭을 반복한 것은 아니다.
- 변경 파일 ESLint/Prettier, Panda 생성, 타입 검사와 Next/Storybook production build를 확인했다. 타입/빌드는 HEAD와 이 채팅 변경만 포함한 별도 검증 사본에서 수행했다. 공유 의존성 symlink가 Turbopack root 밖이라는 첫 빌드 실패는 설치 문서에 따라 검증 사본의 root만 조정해 재실행했고, 저장소 설정은 변경하지 않았다. Storybook에는 의존성 use-client directive와 build timing 경고가 있었지만 빌드는 통과했다. 전체 Storybook play 실행을 의미하지 않는다.
- 브라우저 viewport 캡처는 도구의 Page.captureScreenshot timeout으로 확보하지 못했다. 실제 DOM·계산 크기·표시/포커스/상호작용을 확인했으며 전체 픽셀 일치·운영 서비스·실제 약관 원문 조회는 검증하지 않았다.

출처: 사용자 확정 14개 상태와 앞선 디자인 조사 노드, 현재 변경 소스·고정 fixture. 작업 기준 HEAD: `eee69f7b80ddde079e0b634997df7f047f8e1809`. 기록: codex/gpt-6, 2026-11-02T09:59:35Z.

## Storybook 제거 (2026-11-03)

Storybook 빌드·play 검증을 제거했다. IA 경로·진행 상태·소스 그래프·import-order 테스트의 스토리 의존성을 정리하고 앱 route/고정 상태 검사는 유지한다. 아래 날짜별 Storybook 검증 내용은 과거 이력이다. 화면 확인은 앱의 기본·고정 상태 URL로 수행한다.

출처: 사용자 요청과 위 파일의 현재 작업 트리. 기록: codex/gpt-6, 2026-11-03T04:36:24.907Z. 기존 generated·source_revision·draft 상태와 과거 출처는 보존한다.

검증: 공유 작업 트리의 관련 Node 테스트 35개와 전체 lint가 통과했다. 선별 사본에서 변경 파일 36개의 lint는 오류·경고 없이 통과했고 기본 Turbopack production build는 정적 페이지 145개를 생성했다. 선별 사본의 전체 lint는 이번에 변경하지 않은 기존 주문 파일 14개 오류가 남아 있다. Webpack 보조 빌드는 기존 Panda CSS의 black.70 Sass 해석 오류로 실패했다. 브라우저·시각 검증은 수행하지 않았다.

최종 검증 (2026-11-03T04:47:39.853Z): HEAD와 현재 채팅의 선별 변경만 담은 사본에서 기본 npm run build(Turbopack, 정적 페이지 145개), npm run typecheck와 전체 Node 테스트 103개를 통과했다. 변경 소스·설정·테스트 36개 파일의 lint도 오류·경고 없이 통과했다. 공유 작업 트리의 다른 주문·상품 변경은 이 사본에 포함하지 않았다. 브라우저 검증은 수행하지 않았다.

## 쿠폰 등록 preview의 1차 범위 제외 (2026-11-03)

사용자 요청으로 `src/app/screen-index/screenConnections.ts`의 쿠폰 등록 오류/완료 링크를 주석 처리하고 기존 route 파일은 보관했다. `tests/preview-links.test.mjs`의 고정 preview 연결 검사에서 `/mypage/coupons/preview-error`와 `/mypage/coupons/preview-complete`만 범위 제외로 명시하며 두 URL의 활성 IA 연결이 없음을 검사한다. 다른 preview의 활성 연결·소스 그래프 검사는 유지한다. 구현 범위와 출처는 [쿠폰 1차 개발 범위](../architecture/routing.md#쿠폰-1차-개발-범위-조정-2026-11-03)를 따른다.

## 상품 카드 호버 변경 검증 (2026-11-03)

ProductCard.tsx·ProductOptionList.tsx·관련 타입 선언을 검토했다. 전체 npm run typecheck·npm run lint와 npm run panda, npx next build를 실제 통과했고, PC 호버/색상 선택/좌우 이동/Escape/Tab, 검색 결과·history/showcase 구분, 390px 모바일과 1024/1025·1199/1200px 경계를 실행 화면에서 확인했다. 검사 스크립트·ESLint 설정·테스트 정책은 변경하지 않았다. 최신 Figma 실측 검증은 API 호출 제한과 브라우저 로그인 필요로 미수행이다.

## 파일 diff 요약 로딩 표시 (2026-11-04)

`/wh` 파일 요약의 로딩 상태에만 Tripod Handoff 도트 애니메이션을 표시하며 분석 완료·실패 시에는 제거한다. 움직임 줄이기 설정에서는 정적으로 표시한다. 변경 파일 ESLint, 타입 검사와 Panda 생성을 확인했고 브라우저에서 콜아웃 분석 중 로더 표시를 확인했다. 출처: `src/app/wh/_components/FileSummary.tsx`, `panda.config.ts` 작업 트리. 기록: codex/gpt-6, 2026-11-04T01:01:23Z.

## 변경 이력 로더 키프레임 분리 검증 (2026-11-04)

`/wh` 전용 CSS로 로더 키프레임을 옮기고 Panda 설정의 해당 추가분을 제거했다. 출처: `src/app/wh/_components/work-history-animations.css`, `WorkHistoryLoading.tsx`, `FileSummary.tsx` 작업 트리. 기록: codex/gpt-6, 2026-11-04T01:20:43Z.

## 아이콘 디렉터리 평탄화 (2026-11-04)

아이콘 파일 평탄화에 맞춰 form-controls.test.mjs의 소셜 아이콘 경로 기대값을 /images/icon/{provider}.svg로 갱신했다. 실제 Button 렌더링과 폼 연결 검증은 유지한다. 출처: tests/form-controls.test.mjs.

별점 검사의 이전 data-icon 기대값을 실제 mask SVG의 채움 3개·윤곽 2개 검사로 전환했다. 폼 회귀 테스트 47개 통과.

## Font Awesome 공식 이름 적용 (2026-11-04)

별점 반 개의 공식 이름 star-half-stroke로 테스트 기대값을 갱신했다. 폼 회귀 테스트 47개 통과. 전체 typecheck는 기존 .next/types 삭제 라우트 참조 오류만 남으며 src 진단은 없다.

디자인팀 아이콘의 hoka- 이름에 맞춘 별점 회귀 검사 기대값을 갱신했다. 폼 회귀 테스트 47개 통과. 출처: tests/form-controls.test.mjs.

## 보고서 메뉴·화면 식별 (2026-11-05)

main-change-history 테스트11개와 전체 typecheck를 통과했다. 브라우저에서 날짜·전체 담당자 직접 URL의5열/208행, 장바구니 및 주문배송 조회·취소/반품 메뉴 경로와 문서 가로 넘침 없음을 확인했다. 시각 스크린샷 수집은 브라우저 CDP 시간 초과로 완료하지 못했다.

출처: src/app/screen-index/screenChangeHistory.ts, src/app/screen-index/_components/IaStructurePage.tsx, tests/main-change-history.test.mjs 및 hoka-main-change-report 스킬 작업 트리. 기록: codex, 2026-11-05T01:11:42.851Z.

## 보고서 전체 담당자 URL 대소문자 처리 (2026-11-05)

URL의 developer=ALL을 담당자 이름으로 해석하던 원인을 수정한다. 예약값 all/unassigned는 공백 제거 후 대소문자와 관계없이 정규화하고 실제 담당자 이름은 보존한다. URL 파싱과 전체 결과 필터 연결을 회귀 검사한다. 출처: screenChangeHistory.ts, tests/main-change-history.test.mjs 작업 트리, codex, 2026-11-05T01:25:12.647Z.

검증: 관련 테스트11개·전체 typecheck·변경 ESLint 통과. 브라우저에서 배포 URL의 ALL=0건을 재현하고, 수정된 로컬 URL의 ALL=전체208행을 확인했다. 배포 반영은 아직 수행하지 않았다.

## 11월 5일 변경 보고서 (2026-11-05)

관련 테스트 11개, 전체 타입 검사 및 변경 파일 ESLint를 통과했다. 로컬 브라우저에서 전체 55행·5열, 김진영 필터 27행을 확인했다. 제품 전체 회귀 검사와 배포 빌드는 수행하지 않았다. 회귀 검사는 보고서 자체 테스트 파일을 IA 제외 목록으로 분류하고 기존 및 새 보고서의 파일 목록을 비교한다.

출처: screenChangeHistory.ts, screenChangeHistory.generated.json, tests/main-change-history.test.mjs 작업 트리 및 ccd82db0 → 3719352b Git 비교. 기록: codex, 2026-11-05T07:47:55.730Z.

## WBS 실적을 반영한 퍼블 변경 보고 검증 (2026-11-06)

11월 6일 보고에서 실적 0%인 상품상세 전용 변경 18개를 제외했다. 로컬 모달에서 보고 대상 7개, 상품상세 항목 제외, 검색 결과 유지와 담당자 표시를 확인했다. main-change-history.test.mjs의 11개 검사를 통과했다. 출처: screenChangeHistory.ts, screenChangeHistory.generated.json 및 main-change-history.test.mjs 작업 트리.

## ModalDialog 유형 계약과 검증 (2026-11-16)

`node --test tests/modal-dialog-types.test.mjs`는 실제 TypeScript 설정과 공통 모달을 읽어 9개 variant, 정형 안내, 폼 submit/form/disabled 전달의 호환성을 검사한다. message와 children, 기본 actions와 custom footer의 혼용, message 없는 description, 도메인형의 message, 누락·폐기된 variant는 컴파일 오류여야 한다. 메모리상의 fixture를 사용하며 저장소에 임시 TSX를 쓰지 않는다.

계약 검사와 변경 소스 ESLint, Panda 생성은 통과했다. 기존 관련 검사 65개 중63개가 통과했고, 나머지는 변경하지 않은 wh의 fetch 사용 검사와 배송지 수동입력 IA 링크 검사다. 기존 명시적 web/mobile 플랫폼 SSR 검사도 이 검사에 포함된다. 전체 lint는 기존 wh-file-summary 테스트의 URL/Request/Response 전역 선언 오류8건, 전체 타입 검사와 Next build는 기존 LaunchCalendarDetail의 Button.icon 오류1건으로 미통과다. Next 최적화 컴파일은 성공했지만 최종 빌드 성공은 아니다.

브라우저 검증 범위와 classic scrollbar 예약 공간은 [UI 기록](../architecture/ui.md#modaldialog-9개-유형과-슬롯-recipe-2026-11-16)을 참고한다. 모든 모달의 모든 도메인 상태나 실제 모바일 기기 검증, 전체 Figma 픽셀 일치를 주장하지 않는다. 서비스 요청·성공·실패 흐름은 새로 구현하지 않았고 기존 소유자가 관리한다. 출처: 해당 작업 트리와 실제 실행 결과, Codex.

## STATE 모달 유형·검색 회귀 검사 (2026-11-16)

preview-links 검사에 URL별 실제 variant·복수 모달·모달이 없는 상태, 이름 및 속성 표기 검색 회귀2개를 추가했다. 관련 계층·URL 검사와 함께8개가 통과했다. modal-dialog-types는 정형 feedback 허용과 custom children과의 혼용 거부를 추가했고 공통 폼 검사와48개가 통과했다. 변경 소스 ESLint·Prettier와 Panda 생성은 통과했다. 전체 타입 검사는 변경 범위 밖 LaunchCalendarDetail의 기존 Button.icon 오류1건으로 미통과이며 전체 빌드는 다시 실행하지 않았다.

브라우저에서 등록된48개 모달 URL을 MO375에서 대조했고 비모달4개도 확인했다. IA 행 표시48개와 검색4건을 확인했다. 사용자 지적 스타일5개 화면은 PC1440/MO375로 별도 확인했다. 개별 요청·API 성공/실패를 모의 실행하지 않았으며, 초기 표시와 기존 입력/액션 계약 검증이다. 출처: 관련 검사·연결·모달 작업 트리와 실제 실행 결과, Codex.

## 임직원 쿠폰 등록 안내 검증 (2026-11-16)

STATE variant 계약 검사에 `/mypage/coupons/preview-complete`의 alert를 추가했다. 관련 STATE·검색·링크 검사5개, 변경 소스 ESLint/Prettier와 Panda 생성이 통과했다. 전체 타입 검사는 기존 LaunchCalendarDetail의 Button.icon 오류1건으로 미통과다. Next 전체 빌드는 다시 실행하지 않았다. PC1440/MO375에서 임직원 버튼2개, 준비된 완료 URL, 확인/닫기/Escape, 포커스 복귀와 일반 회원 비노출을 확인했다. IA의 직접 링크와 alert 표시도 확인했다. 실제 API 발급·등록이나 서비스 성공/실패는 연결하지 않았고 시험하지 않았다. 출처: 관련 작업 트리와 실제 확인, Codex.

## 공통 안내·확인 전수 점검과 런칭 안내 (2026-11-16)

조건부 variant·spread를 포함한 production21곳과 가이드1곳의 정형 본문/스타일 소유권을 검사했다. custom alert/confirm children의 타입 거부를 추가했고 모달 타입/폼 관련48개 검사가 통과했다. 고정 STATE25개×PC/MO의 계산 스타일 검사50건과 소셜2종·재입고 취소·가이드2종의 열기/닫기10건을 확인했다. 런칭 신규 STATE는 PC/MO 문구·메시지/버튼 규격·확인 후 포커스 복귀, PC Escape, IA 검색·variant 표시를 별도 확인했다.

변경 파일 ESLint/Prettier와 Panda415개 파일 생성이 통과했다. 전체 preview-links 포함63개 첫 실행은61개 통과,2개 실패였다. 새 임직원 쿠폰 안내를 과거 제외로 취급하던 조건은 수정했고 고정 preview/variant/검색 관련3개 재검사는 통과했다. 범위 밖 배송지 수동입력 IA171 기대값 실패는 그대로 구분한다. 최종 TypeScript 결과는 아래 후속 기록을 따른다. 프로덕션 빌드는 이번 점검에서 다시 실행하지 않았다. 출처: 작업 트리와 실제 검사 결과, Codex.

최종 TypeScript 재검사는 통과했다. 이전 점검에서 관측한 런칭 Button.icon 오류는 현재 작업 트리에 남아 있지 않다.

## 아이디 확인 result 계약 검증 (2026-11-16)

noticeLayout=result를 confirm과 필수 intro 조합에서만 허용하는 타입 검사, intro 누락·alert 결과형·일반 안내 intro 거부 검사가 통과했다. TypeScript·변경 ESLint·Panda414개 파일 생성이 통과했다. PC1224/MO496·375에서 헤더24/20px·700, intro16px·400, 아이디28/22px·700·행간1, 설명14px·#777777, intro→아이디24px·MO 아이디→설명52px·버튼간8px·버튼48/44px과 가로 넘침 없음을 확인했다. PC 아이디→설명32px은 기존 표현을 유지한다. 출처: 사용자 주석·관련 소스·브라우저 계산 스타일과 캡처, Codex. 전체 빌드는 다시 실행하지 않았다.

PC1224/MO496에서 확인→로그인, 재설정→비밀번호 재설정, 닫기/Escape→아이디 찾기 이동을 확인했다. 일반 alert/confirm의 모바일 본문20px·900도 유지됐다. 아이디 실제 글리프는 커스텀 웹폰트이며 내부 이름은 점으로 반환됐다. 기존 HOKA 등록과 로드된 face를 함께 확인했다. STATE/검색 검사2개도 통과했다.

후속 확인: 이름 span은 PC1224/MO496에서16px·500·행간24px, 나머지 안내문400으로 확인했다. PC 설명→버튼 간격은40px로 보정하고 모바일은 후속 지정32px로 정정하고 브라우저에서 실제32px을 확인했다.

## Terms 상세 스타일 검증 (2026-11-16)

PC1440/MO375에서 본인확인 필수·선택 약관과 가입 약관 상세를 확인했다. 제목24/20px·400, 문서14px·행간21px·테두리·24px 16px padding·문단간20px, 공고일14/13px, 확인180×48px/가용 폭×42px·label400과 가로 넘침 없음을 측정했다. 스크롤 끝에서 본문→확인40px/32px, 모바일 확인 아래24px을 확인했다. Windows classic scrollbar 예약 때문에 MO375의 실제 가용 폭은360px, 본문/버튼은328px로 나타날 수 있다.

실제 가입 상세 버튼의 열기→Escape 후 포커스 복귀, 이전 약관 selection의 Escape 후 terms 유지와 이전 약관 보기 포커스 복귀, 열린 약관의1024/1025·1199/1200 전환 및 가이드 Escape를 확인했다. 이 경계에서 terms 내부 가로 넘침은 없고 PC팝업640px을 유지한다. explicit platform 모드는 이번에 별도로 다시 검사하지 않았다. 변경 ESLint·Prettier·TypeScript·Panda414개 파일 생성과 기존 모달 타입 계약1개가 통과했다. 전체 빌드와 실제 약관 조회·동의 API는 실행하지 않았다. 출처: 위 작업 트리·디자인과 실제 브라우저 계산 스타일, Codex.

추가 확인: 제목·문서·확인 라벨의 실제 글리프는 Pretendard-Regular 커스텀 웹폰트다. MO375×812 가이드의 명시적 고정 footer는 본문 스크롤 전후 하단812px을 유지하고 Escape 후 열기 버튼으로 포커스가 돌아갔다. 자동 스크롤로 가이드 버튼이 보이지 않았던 검사1회는 큰 높이에서 연 뒤812px로 resize해 재검증했다. 마지막 인계 검토에서 공통 recipe·도메인 문서 책임·기존 상태와 콜백·모바일 스크롤 배치를 확인했다.

후속 주석 검증: 가이드 terms의 PC1440/MO375에서 제목700, header margin-bottom24px·실제 header→content24px, footer margin-top40px/32px·실제 content→footer40px/32px, content 세로 padding0·좌우32px/16px, 본문 항목간24px을 측정했다. 앞선 padding 기반 구획 간격 설명은 이 기록으로 대체한다.

알뜰폰 사업자 STATE의 terms 기대값을 기존 모달 유형 회귀 검사에 추가했다. 대상 ESLint 및 STATE 모달 유형 검사를 실행해 확인한다.

## 공통 shell·이전 약관·쿠폰 상세 후속 검증 (2026-11-16)

가이드 PC1440의 selection/form/tracking/detail4종에서 header margin24px·제목700·content세로padding0·footer margin40px을 확인했다. 실제 PC/MO의 이전 약관·주문 신청·배송조회·쿠폰 상세도 확인했고 초기 관측에서 남은 개별 padding/푸터 예외는 이후 제거했다. 이전 약관 직접 STATE는 양쪽에서 selection 하나만 표시하며 Escape로 모든 모달이 닫혔다. STATE/검색 회귀2개와 기존 모달 타입 계약1개, 변경 ESLint·Prettier·전체 TypeScript·Panda414개 파일 생성이 통과했다. 프로덕션 빌드는 이번에 다시 실행하지 않았다.

쿠폰 PC1440×1251에서 자연 높이696.5px, 본문행21px·공고19.5px, 수량/혜택/사용기간14px·700·21px과 색상/오른쪽 정렬, 가로 넘침 없음을 확인했다. scrollHeight/clientHeight차1px은 소수점 반올림으로 기록한다. 최종 PC 스크린샷은 브라우저 캡처 도중 navigation timeout이 반복돼 확보하지 못했으며 계산 스타일 검증과 구분한다. 마지막 인계 검토에서 슬롯 공유·구분선 form 예외·본문 데이터/콜백과 스크롤 owner 보존을 확인했다. 출처: 사용자 PC/MO 주석·디자인·현재 작업 트리와 실제 브라우저 확인, Codex.

최종 재확인: MO375 쿠폰 상세는 fullscreen812px이며 숫자3종 모두14px·700·21px과 사용기간#040404, 가로 넘침 없음을 확인했다. 주문 신청과 이전 약관 선택은PC/MO 모두content 세로padding0·header margin24px·footer margin40px/32px이며, 이전 약관은selection1개만 표시되고 확인 뒤0개가 된다.

## 런칭 알림 신청 IA 연결 검사 (2026-11-16)

preview-notification의 form 유형과 IA 직접 경로·생성 소스 그래프를 기존 STATE/고정 preview/링크 회귀 검사로 검증한다. 실제 신청 API나 성공 전환은 구현·시험하지 않는다.

런칭 신규 STATE 검증 결과: 대상 ESLint와 기존 STATE/고정 preview/링크3개 검사가 통과했다. 브라우저에서 직접 URL의 알림 신청 form과 IA 검색 결과의 입고 알림 신청 보기 링크·variant=form 행 표시를 확인했다.

## 상품 옵션 전용 모달 검증 (2026-11-16)

신발·의류 PC/MO 캡처, 선택 시 변경 버튼 활성화·품절 선택 불가, 열린 상태1024/1025·1199/1200px resize의 선택 유지·팝업 내부 가로 넘침 없음, 짧은 모바일 화면의 본문 스크롤·고정 푸터·Escape/닫기를 확인했다. 이미지 로드를 확인한 뒤 실제 캡처로 썸네일 비율과 순서를 보정했다. 모달 타입 계약·대상 ESLint/Prettier·TypeScript·Panda는 통과했다. preview-links는 15개 통과·기존 배송지 수동입력 링크 기대값1개 실패로 구분했다.

## 배송조회와 옵션 모달 최종 검증 (2026-11-16)

실제 PC/MO 캡처로 배송조회와 옵션 변경을 비교하고 모바일 정사각 썸네일·이미지 순서·배송조회 표와 고정 푸터를 보정했다. 배송조회 480×1251px에서 본문 잔여 공간0px(소수점 반올림)을 확인했고375×812에서는 긴 본문 스크롤과93px 푸터를 확인했다. user-owned 브라우저 탭의 임시 viewport override는 복원했다.

시안 보정 후 TypeScript·대상 ESLint/Prettier·Panda 및 Next 프로덕션 빌드(159 정적 페이지)가 통과했다. 이후 tracking recipe를 공통 파일로 그대로 이동하고 타입·lint·Panda를 다시 확인했다. 기존 모달 타입 계약은 열 번째 유형을 포함해 통과했다. IA 관련16검사 중15통과·기존 배송지 수동입력 기대값1실패를 유지한다. 명시적 고정 플랫폼 및 배송조회 전 단계의 시각 회귀는 별도로 실행하지 않았다.

## 이전 선별 커밋 사본 검증 기록 보존

잔여 변경 일괄 정리에서 런칭 번호 안내 alert 기대값을 복구하고 배송지 직접 상태의 오래된 기대 화면명을 현재 IA 표기로 갱신했다. `node --test tests/preview-links.test.mjs`의15개 검사가 모두 통과했다(2026-11-16). 위 과거 실패 기록은 당시 관측이며 이 재검사로 해소됐다. 브라우저·빌드는 재실행하지 않았다.

선별한 런칭 신규 안내까지의 스테이지 사본에서 Next route typegen 후 전체 TypeScript와 모달/검색/고정 preview 관련3개 검사가 통과했다. 쿠폰 등록 안내는 별도 커밋으로 검사한다.

최종 세 범위의 선별 스테이지 사본은 Next route typegen 후 전체 TypeScript, 쿠폰 변경 ESLint와 STATE/검색/고정 preview/링크4개 검사가 통과했다. 런칭 신규 소스2개의 Prettier도 Git blob과 동일한 내용에서 통과했다. 전체 빌드는 재실행하지 않았다.

최종 네 범위만 담은 인덱스 사본에서 Next route typegen·전체 TypeScript·변경12개 파일 ESLint가 통과했다. 기존 모달 타입 계약1개와 STATE/검색/고정 preview/링크4개 검사도 모두 통과했다. 공유 작업 트리의 비대상 IA 계층 변경과 이전 문서 잔여 diff는 포함하지 않은 검사다.

## 주문 영역 PC·모바일 재검수 (2026-11-16)

- Figma 원본 프레임·구조·스타일·이미지와 PC1920px/모바일375px 실행 캡처를 대조했다. 기본7화면과 옵션·쿠폰·주소·입력/오류·빈 상태·완료·신청·배송조회 등26개 상태, PC/MO52개 화면을 확보했다. 긴 쿠폰·신청 모달은 viewport 내부 스크롤과 전체 시안 대조용 긴 높이 캡처를 구분했다.
- 장바구니 PC720/360px·56px 간격·144px 이미지와 모바일96px 이미지를 확인했다. 주문서 수량 열158px·섹션48px, 쿠폰/신청 PC모달640px을 비교했다. 모바일 주문서3행·각1개·정상가와 PC2행·수량2/1을 별도 fixture로 확인했다. 의류M 선택의 변경 버튼 활성, 초기S의 비활성, 닫기를 확인했다.
- 장바구니 첫 수량2→3, 상품 체크 해제, 쿠폰 라디오 선택과 펼침/접기 후 선택 유지, 모달 닫기를 실제 조작했다. 조회·신청·금액 계산·저장은 실행하지 않았다. 변경한 바인딩 경계는 fixture/초안이며 서비스 pending·실패·재시도·성공 요청은 미구현이라 서비스 성공을 검증했다고 기록하지 않는다.
- 열린 쿠폰 모달과 일반 주문서에서1024/1025px 및1199/1200px resize를 확인했다. 모바일→PC 전환이1024/1025px에서 일어나며,1025~1199px의1200px canvas와1200px의 가로 넘침 없음(client1185/scroll1185)을 확인했다. PC1920 및 모바일375 기본 화면도 가로 넘침이 없었다. 플랫폼 공통 구현은 변경하지 않았다.
- 한국어 제목의 계산 글꼴 Pretendard와 크기·굵기, 본문 이미지/결제 브랜드 로드를 확인했다. 브라우저 도구가 글리프별 실제 폰트 정보를 제공하지 않아 그 부분은 미확인이다. 공통 홍보 배너·헤더/푸터와 Figma의 iOS 상태 바 차이는 대조 자료에 명시했다. 고정 하단 버튼은 전체 페이지 캡처에서도 실제 viewport 하단에 남으므로 문서 높이 전체와 혼동하지 않는다. 픽셀 일치율은 산출하지 않았다.
- `npm run build`: 성공,161개 정적 페이지 생성. `npm run typecheck`, `npx eslint src`, 변경한 TS/TSX의 Prettier와 `git diff --check`: 통과. Panda와 IA 소스 그래프를 다시 생성했다.
- 관련69개 검사(cart display·checkout summary·order policy·form controls·preview links·screen files·modal types)는 전부 통과했다. 전체127개 중126개 통과,1개는 기존 `inquiry-binding` 검사가 범위 밖 `src/app/wh`의 fetch5곳을 금지 대상으로 잡는 실패다. 전체 `npm run lint`도 변경하지 않은 `tests/wh-file-summary.test.mjs`의 URL/Request/Response 전역8건 때문에 실패한다. 해당 파일과 `/wh` 소스는 기준 HEAD 대비 변경 없음으로 구분했다. 초기 App Router manifest 불일치는 신규 페이지를 포함한 빌드 후 해소했다.
- 최종 hoka-markup-handoff 점검에서 route-private 소유권, 단일 반응형 상품 트리, 폼/모달 의미 구조, 준비된 데이터와 표시 전용 버튼, 명시적 fixture override, 기존 기본 props를 확인했다. 실제 요청을 흉내 내는 타이머·저장소·API를 추가하지 않았다.

## 주문 상품 조회 전용 variant 검증 (2026-11-17)

Codex가 PC1920×1509·모바일375×1243에서 orderLookup 캡처를 원본과 대조했다. PC 너비640px·제목24px, 모바일 전체화면·제목20px와24px/16px/64px 본문 여백을 확인했다. 날짜는 PC16px·모바일14px·700, 라디오 뒤 시작 위치는 모바일48px다. 썸네일의 실제 로드와64px 크기를 확인했고 제목 글리프는 Pretendard-Bold, 날짜는 기존 영문 커스텀 face로 렌더링됐다. 영문 face 내부 이름은 '.'이어서 이름만으로 별도 폰트라고 단정하지 않았다. PC 본문 clientHeight/scrollHeight1133/1133, 모바일1189/1236으로 긴 본문은 스크롤한다. 데스크톱 브라우저의 고정 스크롤바로 모바일 표시 canvas는360px이며 이 환경 차이와 기존 fixture 값 차이를 비교에서 구분했다.

PC1920·모바일375×812에서 체크박스 두 개 선택, 주문 접기/펼치기, 직접 기간과 시작일 변경, 문의 등록 시 선택 결과 전달·모달 닫힘을 확인했다. 빈 상태는 안내와 비활성 문의 등록을 확인했다. 타입 검사·변경 ESLint/Prettier·Panda·화면 그래프 생성, 모달11유형 계약/IA 그래프 기존 테스트2개를 통과했다. 기존 단순 selection과 서비스 계약을 바꾸지 않는지, Panda 컴포넌트·기존 폼·페이지 책임과 상단 스타일 소유권을 마지막 인계 점검에서 검토했다. 작업 트리 출처: tests/modal-dialog-types.test.mjs 및 관련 UI/IA 소스.

추가 PC 안내문 검수(Codex, 2026-11-17): 1764×1251에서 첫 문구 Pretendard16px/400/24px·검정·자간-0.32px, 보조 문구14px/400/21px·#777·자간-0.28px·normal을 실측했다. 모바일375px는 기존14px/21px와12px/18px를 유지한다. 두 슬롯에 굵기·자간·normal을 명시했다.

총 건수 숫자는 독립 countNumber 슬롯으로 분리했다. PC1764×1251에서 기존 영문 커스텀 face·16px·700·24px·검정을 실측했고 글리프2개가 커스텀 face로 렌더링됨을 확인했다. 총/건 한글과 모바일14px·400·21px 표기는 유지한다.

## 쿠폰 조회와 취소 반품 전용 유형 검증 (2026-11-17)

1764×1251·375×1251의 세 경로에서 변경 전후 모달 너비·높이·최대 높이·모서리·본문 여백·푸터 버튼 크기가 일치함을 실측했다. 대상 ESLint, TypeScript, Panda 생성과 12개 variant의 허용·금지 조합 타입 검사를 통과했다. 실제 API 제출·결제·환불 처리는 구현하거나 검증하지 않았다.

추가 확인: PC/MO 쿠폰 목록 접기, 취소·반품 상품 체크와 닫기를 통과했다. preview-links와 screen-files 통합16건 중15건이 통과했고, 첨부파일 선택 고정 상태의 소스 그래프 연결1건이 실패했다. 저장소 밖 검사 사본에서 변경 전 HEAD의 screenConnections.ts를 사용해도 같은 실패를 재현했다. 해당 비대상 IA 연결은 수정하지 않았다.

## ModalDialog 기본 alert 타입 검사 (2026-11-17)

`tests/modal-dialog-types.test.mjs`에 variant 생략과 명시적 undefined의 정형 alert 호출을 추가했다. 기본 alert에서도 custom children은 거부하며 기존12개 유형·본문/액션 배타 검사1개가 통과했다. 출처: 해당 테스트와 ModalDialog 작업 트리, Codex 실제 실행(2026-11-17). 브라우저·빌드는 이번 기본값 수정에서 재실행하지 않았다.

후속 children 호환(2026-11-17): 사용자의 추가 요청으로 앞선 custom children 금지 계약을 대체했다. 생략·undefined·명시적 alert/confirm의 children 호출을 허용하고 message와 children 동시 전달은 거부하는 타입 검사를 통과했다. 전체 TypeScript도 통과했다. 실제 ModalDialog/Panda recipe의 React 정적 렌더에서 web/mobile×popup/fullscreen/bottomSheet×생략/undefined의12조합이 명시적 alert children 마크업·클래스와 동일하고 자식 본문 및 data-modal-variant=alert가 유지됨을 확인했다. Dialog·포털·버튼·아이콘은 검사 대역이므로 브라우저 레이아웃·포커스 실측은 아니다. 출처: ModalDialog·모달 타입 테스트 작업 트리와 Codex 실제 실행, 브라우저·빌드는 재실행하지 않았다.

## FAQ 검색 영역 디자인 검증 (2026-11-17)

PC1571px에서 입력520×56px·버튼48px·간격12px, MO375/809px에서 입력56px·버튼42px·간격8px과 가로 넘침 없음을 확인했다. 375px의 classic scrollbar15px 예약 시 본문 가용 폭은328px이다. PC/MO 버튼 최종 라벨16px/15px·400·행간20.8px/19.5px, 실제 Pretendard-Regular 커스텀 글리프2개를 확인했다. 입력 placeholder#777777·16px/24px도 측정했다. PC/MO 캡처를 검토하고 검색 무결과·버튼/Enter 후 URL 유지·입력 초기화·배송 카테고리 결과를 확인했다. 변경 ESLint·전체 TypeScript·Panda421개 추출이 통과했다. 최종 인계 검토에서 기존 Panda 요소·공통 SearchField 기본값·상태 owner와 단일 form을 보존함을 확인했다. 공통 플랫폼은 수정하지 않았으며 경계 viewport·명시적 플랫폼·전체 빌드는 재실행하지 않았다. 출처: FAQ 작업 트리·지정 디자인 및 Codex 실제 실행, 2026-11-17.

## 주문내역 마일리지 안내 삭제 (2026-11-17)

CheckoutDiscountSummary의 마일리지 문구 삭제를 검토했다. 앞선 로컬 PC·모바일375 확인에서 마일리지 문구 부재를 확인했다. 검증 절차와 서비스 계약에는 영향이 없다. 전체 빌드는 수행하지 않았다.

출처: 사용자 첨부 Slack 화면과 src/app/checkout/_components/CheckoutDiscountSummary.tsx 작업 트리. 기록: codex/gpt-6, 2026-11-17T07:42:10.485Z. 기존 generated·source_revision·draft 이력은 보존한다.

## 주문서 피드백 반영 (2026-11-17)

대상 세 TSX의 ESLint·Prettier와 전체 npm run typecheck를 통과했다. 기존 localhost:3000에서 PC 기본 주문서의 동의 두 항목·체크 토글(true), 배송 요청 door, 마일리지 문구 부재를 확인했다. 조회하기로 쿠폰 모달을 연 뒤 상품 쿠폰을 접어도 총액3,200,000이 남고 장바구니 접기 버튼이0개임을 확인했다. 같은 창을375×812로 변경해 모바일 동의 두 항목 표시·door·쿠폰 총액과 접기 버튼 부재를 확인했다. 배송 선택지4개와 기존 안내 문구 제거를 확인하고 /checkout/preview-delivery-request에 직접 진입해 custom 값·textarea 유지를 확인했다. 이번 수정은 정적 표시·기본값 변경으로 서비스 요청·실패·재시도 계약은 변경하지 않았으며 전체 빌드와 설계서 픽셀 대조는 수행하지 않았다.

출처: 사용자 첨부 Slack 대화·화면과 위 working_tree_sources의 checkout 소스. 기록: codex/gpt-6, 2026-11-17T07:38:24Z. 기존 generated·source_revision·draft 및 과거 검증 이력은 보존한다.

## 선택적 variant 호환 검사 (2026-11-17)

공통 표시 옵션 리팩터링은 컴포넌트 기본값과 Panda defaultVariants를 일치시키고 생략·undefined·기본값·기존 명시 variant를 확인한다. tests/empty-state-types.test.mjs는 실제 TSX 호출을 TypeScript로 검사하여 기존5개 variant, title/description/layout override, named/compound exports와 잘못된 variant 거부를 확인한다. node --test tests/empty-state-types.test.mjs tests/modal-dialog-types.test.mjs의2개 검사와 npm run typecheck가 통과했다. 대상 ESLint·Prettier와 Panda 생성도 통과했다. 전체 lint는 기존 tests/wh-file-summary.test.mjs의 URL/Request/Response 미정의8건 때문에 실패했으며 해당 파일은 수정하지 않았다. 개발팀의 Modal lint 오류는 실제 진단이 없어 원인을 확정하거나 해결되었다고 보고하지 않는다. PC/MO 비교 범위와 결과는 [UI 문서](../architecture/ui.md#emptystate-recipe와-선택적-기본값-2026-11-17)를 따른다. 출처: 사용자 요청과 위 작업 트리, Codex 실제 검사.

2026-11-17 추가 검증: npm run build가 TypeScript와 정적 페이지164개 생성을 포함해 통과했다. 기존 서비스·라우팅·플랫폼 소유권과 화면별 override를 유지하는 인계 스킬 검토도 수행했다.

## EmptyState 공통 제목 크기 계약 (2026-11-27)

`tests/empty-state-types.test.mjs`는 공통·상품리뷰·최근 본 상품·배송지·장바구니·검색·런칭캘린더의 제목이 PC 20px·모바일 18px, Regular(400)를 따르는지 검사한다. 문의 본문 타이포, 명시적 타이포 override와 compound API 검사도 포함한다. 타입 fixture의 타이포 명칭은 현재 `b4`·`b6`로 갱신했다. [표시 규격](../architecture/ui.md#emptystate-고정-디자인-규칙-2026-11-18).

Codex는 2026-11-27 KST에 Chromium PC 1513px·모바일 375px에서 상품리뷰·배송지·장바구니·검색·런칭캘린더 빈 제목의 20px/18px, 400, 행간 120%를 확인했다. 공지사항 빈 안내는 16px/14px, 배송지와 검색 빈 설명은 16px/14px이다. 세 러닝세션 행의 구분선은 양쪽 플랫폼에서 1×10px이며 배송지 추가·수정 제목은 `#000000`, 실제 제목 아래 간격은 40px/32px이다. 로그아웃 confirm과 비밀번호 재설정·주문서 필수 입력 alert의 반경은 PC 10px, 모바일 375px·605px에서 8px이며 Escape로 닫힌다. EmptyState와 ModalDialog 계약 테스트 3개가 통과했다.

## EmptyState layout 타입과 화면 보존 (2026-11-17)

EmptyState 타입 계약 검사에 layout의 default/undefined·17개 선택값(기본값 포함) 및 잘못된 layout 거부를 추가했다. 기존 variant 생략·undefined·5개 명시값과 compound/named API·layoutProps 호환 검사도 유지한다. node --test tests/empty-state-types.test.mjs tests/modal-dialog-types.test.mjs의2개 검사, 전체 TypeScript와 대상 ESLint/Prettier, Panda 생성이 통과했다. 현재38개 기존 PC/MO 상태의 측정 결과가 변경 전과 같았다. 전체 lint의 기존 wh-file-summary no-undef8건은 남아 있다. 실제 검증 분기와 구조는 [UI 문서](../architecture/ui.md#emptystate-화면별-layout-통합-2026-11-17)에 기록한다. 출처: 사용자 요청, 해당 테스트·EmptyState/recipe 및 호출부 작업 트리, Codex 실제 검사.

2026-11-17 layout 통합 최종 빌드: npm run build의 컴파일·TypeScript·정적 페이지164개 생성이 통과했다. 마지막 구조 검토에서 기존 Panda primitives·시맨틱·상태/콜백·명시 variant와 기본값의 보존을 확인했다.

## EmptyState 언어와 layout 타이포 우선순위 검증 (2026-11-18)

EmptyState 계약 검사에 icon 슬롯과21개 layout 선택값(기본 default 포함)을 추가했다. 별도 runtime 검사는 실제 Panda recipe를 읽어 언어 기본값보다 화면 타이포가 우선하는지 확인한다. 리뷰의 모바일900·22px, 문의 body 줄높이·모바일400, 영문 HOKA 기본값과 기존 style override가 recipe 기본 스케일을 적용받지 않는 경로를 검사한다. 기존 variant 생략/undefined·명시5개·compound/named API·잘못된 layout 거부도 유지한다.

node --test tests/empty-state-types.test.mjs tests/modal-dialog-types.test.mjs의3개 검사와 전체 TypeScript, Panda, 대상 ESLint/Prettier·production build(164개 정적 페이지)가 통과했다. 실제22개 URL·PC/MO44개 비교와 임시 fixture7종·두 플랫폼14개 타이포/태그 비교를 수행했다. 임시 fixture는 삭제했다. 전체 lint의 기존 wh-file-summary no-undef8건은 미해결이다. 검증 범위/화면은 [UI 문서](../architecture/ui.md#emptystate-타이포-클래스와-빈-안내-통합-2026-11-18)를 따른다. 출처: 사용자 요청, 테스트 및 해당 작업 트리, Codex2026-11-18 실제 검사.


## 공용 기간 UI·취소 빈 표 검증 (2026-11-18)

추가 tests/date-range.test.mjs는 로컬 달력 월 차감, 월말·윤년·해 경계와4개 preset을 검사한다. 기존 EmptyState 계약2개와 함께3개 통과했다. TypeScript·대상 ESLint·Panda와 실제 PC/MO 상호작용/수치/캡처를 확인했다. 임시 검증 화면으로 교체 데이터·전체 payload·pending/실패/재시도·중복 방지·layout 기본값을 검사한 뒤 route 파일을 제거했다. 상세 조건/한계는 [기간 UI 기록](../architecture/ui.md#공용-기간날짜-조회-ui-2026-11-18)·[취소 빈 표 기록](../architecture/ui.md#취소반품-빈-목록-pc-표-헤더-2026-11-18)을 따른다. 전체 lint는 실행하지 않았다. 출처: 해당 테스트·공용 UI·소유자 작업 트리와 Codex 실제 검증.

최종 검증 추가(2026-11-18): 취소/반품 변경까지 포함한 전체 Next 빌드가163개 정적 페이지 생성으로 통과했다. 대상 ESLint·Prettier·TypeScript·Panda·기존/추가 검사3개와 작업 트리 OKF 누락 없음, diff 공백 검사를 확인했다. 기존 staged index의 변경 전후 해시는 동일하며 이번 변경을 스테이징·커밋하지 않았다.

## 빈 안내와 더보기 공통 규칙 검사 (2026-11-18)

EmptyState 모바일 제목 기대값을20px·bold로 갱신한 기존 타입·recipe 검사2개가 통과했다. notices table compound와 모바일200px 예외, 쿠폰0건 건수 숨김 및 더보기 미연결 disabled 제거는 해당 수정 시 파일 lint를 실행했다. 공지사항 PC220px/MO120px 실측은200px 예외 적용 전 기록이며 최신200px 예외는 recipe 검사와 lint로 확인했다. 러닝세션 탭 문구와 더보기 정상 상태·숫자 상속은 브라우저로 확인했다. 전체 빌드는 이번 커밋에서 실행하지 않았다. 출처: 현재 대화의 실제 검사 결과·tests/empty-state-types.test.mjs와 관련 작업 트리.

- Badge의 외형과 기본값, 반응형 글자 크기, 복수 라벨 구분선은 `node --test tests/form-controls.test.mjs`로 확인한다. 2026-11-19 배지 정리에서 전체 48개가 통과했다.

## 상품 상세 사이즈 실측표 검증 (2026-11-26)

상품상세 표시 테스트 6개에서 기존 Clifton 동작, 의류·용품 실측표 노출과 누락, 구매 옵션과 독립된 용품 1–6개 사이즈 데이터와 최신 응답 선택, EveryRun 시안의 6개 열과 4개 측정값 행을 검사했다. 출처는 `tests/product-detail-presentation.test.mjs`, 상품상세 표시 모델과 프리뷰 작업 트리다.

Codex는 프로덕션 빌드의 EveryRun 화면을 PC 1920px·모바일 375px에서 확인했다. PC 표는 1016px·52px 행, 모바일 표는 343px 안쪽에 462px·46px 행으로 표시됐다. 제목은 Pretendard Black 24px·20px이고 수치와 사이즈 라벨은 The Future HOKA로 표시됐다. 탭 이동 시 제목이 고정 내비게이션 아래 24px에 도달했고, 리뷰 쪽으로 스크롤하면 활성 탭이 갱신됐다. 모바일 표는 첫 열의 위치를 유지하면서 119px을 내부 스크롤했으며 페이지 가로 넘침이 없었다. PC·모바일 캡처에서 IMC와 리뷰 사이 순서, 단위, 줄무늬와 테두리를 확인했다.

임시 검증용 용품 데이터의 사이즈 1–6개로 모바일의 첫 열 85.75px·균등 배분·고정 열 스크롤을 각각 확인했다. 같은 화면에서 실측 데이터가 바뀌면 현재 열과 값이 표시됐고, 데이터 누락·신발·유형 미제공·실측 없는 의류에서는 탭과 본문이 함께 사라졌다. 기본 신발 상세에서도 두 요소가 없음을 확인했다. 변경 파일 ESLint·Prettier, TypeScript, Panda CSS 생성이 통과했다. 검증용 경로 제거 후 Next.js 빌드와 App Router·상품상세 테스트 8개가 통과했다.

## IA 관리 자료와 첨부 진입점 재검증 2026-11-27

preview-links의 공통 파일 기대를 현재 상품 상세의 관리 자료로 갱신하고 고객센터 자료가 상품 상세로 분류되지 않는지 확인했다. 고정 미리보기 연결 검사와 main-change-history를 다시 실행해 합계 26건이 모두 통과했다. 출처는 tests/preview-links.test.mjs 작업 트리와 Codex 실행 결과다. 프로덕션 빌드에서 /screen-review가 생성됐으며 App Router 검사를 포함한 관련 테스트 28건을 통과했다.

## 1:1 문의 IA 경로와 상태 검사 (2026-11-30)

`inquiry-binding.test.mjs`는 문의 미리보기의 상태 식별자·라벨·반응형 URL을 검증한다. 검증의 근거는 소스의 상태와 경로다. 문의 상태 검사와 IA 그래프 검사는 통과했다. 전체 바인딩 검사는 변경 범위 밖 `src/app/wh`의 기존 `fetch` 호출 5건을 보고했다. [IA 브라우저 확인 범위](../architecture/inquiry-design-2026-11-02.md#11-문의-ia-상태-재검수-2026-11-30).

## 회원등급 혜택과 공통 안내사항 검증 (2026-12-01)

Codex가 Chromium PC 1440px·모바일 390px에서 마이페이지 기본과 회원등급 프리뷰 6종, 고객센터 로그인 전·후를 확인했다. 두 너비에서 갱신 문구, 일반 혜택 2종, 쿠폰 PC 2열·모바일 1열, 안내사항 다섯 문장과 위치를 확인했다. 모바일 안내 본문은 하이픈 다음 시작선에 맞춰 줄바꿈됐으며 안내 영역에 가로 넘침이 없었다.

1:1 문의와 회원등급 안내의 구분선, 제목 굵기, 본문 크기와 색상, 위쪽 여백과 목록 간격의 계산값이 두 너비에서 일치했다. 상품 문의 프리뷰는 기본으로 펼쳐지고 Enter로 닫힌 뒤 Space로 다시 열렸다. 별도 렌더링 검사에서 사용자 지정 혜택의 선택 목록을 생략하거나 비웠을 때 같은 마크업을 출력했고, 값을 전달하면 그 값만 지정한 순서로 표시했다.

변경 파일 ESLint, TypeScript, Next.js 프로덕션 빌드 및 프리뷰·App Router 검사 22건이 통과했다. 전체 ESLint는 변경 범위 밖 `tests/wh-file-summary.test.mjs`의 `URL`, `Request`, `Response` 관련 `no-undef` 8건을 보고했다. 출처는 작업 트리와 2026-12-01 KST 실행 결과다.

## 마이페이지 일반 혜택 디자인 검증 (2026-12-01)

Chromium PC 1440px과 모바일 390px에서 마이페이지 회원등급 기본·유지 프리뷰와 고객센터 로그인 전 화면을 확인했다. 마이페이지에서 PC 내용 너비 844px, 2열 간격 40px, 1×60px 세로선, 모바일 내용 너비 343px, 행 여백 20px 및 1px 가로선을 측정했다. 회원·배송 아이콘은 양쪽에서 20×20px과 `#009DFF`이고, 실제 글리프는 PC Pretendard Medium 20px, 모바일 Pretendard Bold 20px로 렌더링됐다. 쿠폰 열 수와 고객센터 일반 혜택 배치도 확인했다. 변경 파일 ESLint·Prettier 및 TypeScript 검사를 통과했다.

마이페이지와 고객센터의 문의 첨부파일 미리보기가 각각의 경로에서 같은 IA 그룹에 포함되는지 확인했다. 병합 상태에서 미리보기 경로 테스트 20개가 모두 통과했다.
