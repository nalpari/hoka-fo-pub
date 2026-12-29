---
type: Project
title: '프로젝트 개요'
description: '서비스 목적, 기술 버전과 구현 범위를 설명한다.'
tags: [hoka, frontend, overview]
status: draft
updated: '2026-12-28T04:09:00Z'
generated:
  by: codex/gpt-6
  at: '2026-11-02T09:59:35Z'
source_revision: c9e8b1a75bdd4a2d52308410b8ce77773464a9e6
working_tree_sources:
  - src/data/footerData.ts
  - src/data/legal/TermsOfUse.tsx
  - src/data/legal/PrivacyPolicy.tsx
  - src/app/products/featured/[gender]/[listing]/featuredProductFixture.ts
  - src/app/cart/cart-preview.ts
  - src/app/checkout/checkout-summary.ts
  - src/components/orders/orders.data.ts
  - src/data/addressPreview.ts
  - src/app/launch-calendar/_components/LaunchCalendarContent.tsx
  - src/app/launch-calendar/_components/LaunchCalendarDetail.tsx
  - src/app/launch-calendar/launchCalendar.data.ts
  - src/data/megaMenu.ts
  - src/app/publishing-guide/_components/IconGuide.tsx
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
  - src/components/phone-verification/PhoneVerificationStatePreview.tsx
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
  - src/app/screen-index/sourceGraph.generated.json
  - src/app/cart/preview-limit/page.tsx
  - src/app/cart/preview-empty/page.tsx
  - src/app/cart/_components/CartModalPreview.tsx
  - src/app/_components/HomeContent.tsx
  - src/app/screen-index/screenConnections.ts
  - src/data/supportContacts.ts
  - public/images/navigation/clifton-utl.webp
  - src/hooks/useBindingQuery.ts
  - src/hooks/useRequestAction.ts
  - src/hooks/useRecentSearches.ts
  - src/hooks/usePhoneVerification.ts
  - src/types/cart.ts
  - src/app/mypage/reviews/reviewFixtures.ts
  - src/data/headerPromotionData.ts
  - src/data/footerData.ts
  - src/data/searchOverlayData.ts
  - src/data/screenIaSource.json
  - src/mocks/
  - src/data/
  - eslint.config.js
  - src/mocks/cartDisplay.ts
  - src/app/products/[id]/productInquiries.ts
  - src/app/products/[id]/page.tsx
  - src/mocks/orderRecommendations.ts
  - src/components/common/organisms/OrderRecommendations/OrderRecommendations.tsx
  - src/app/cart/page.tsx
  - src/app/checkout/page.tsx
  - src/data/megaMenu.ts
  - src/mocks/products.ts
  - src/data/screenRegistry.ts
  - README.md
  - src/components/checkout/CheckoutPage.tsx
  - src/components/size-guide/SizeGuidePage.tsx
  - src/shared/Mockup/teamwear/TeamwearPage.tsx
  - src/app/support/support.navigation.ts
sources:
  - id: orders-design-review
    resource: https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql
    title: 장바구니·주문·취소·반품 최신 화면 시안
  - id: package-json
    resource: https://github.com/nalpari/hoka-fo-pub/blob/b3f7243062b500eb4909961667ad142cc368ff91/package.json
    title: 'package.json'
  - id: readme-md
    resource: https://github.com/nalpari/hoka-fo-pub/blob/b3f7243062b500eb4909961667ad142cc368ff91/README.md
    title: 'README.md'
  - id: src-mocks-products-ts
    resource: https://github.com/nalpari/hoka-fo-pub/blob/b3f7243062b500eb4909961667ad142cc368ff91/src/mocks/products.ts
    title: 'src/mocks/products.ts'
  - id: src-data-screenregistry-ts
    resource: https://github.com/nalpari/hoka-fo-pub/blob/b3f7243062b500eb4909961667ad142cc368ff91/src/data/screenRegistry.ts
    title: 'src/data/screenRegistry.ts'
---

## 공통 GNB 메뉴 한글 표기 (2026-12-09)

HKIT-3760에서 PC GNB와 모바일 전체 메뉴의 상위 항목을 `남성`, `여성`, `신발`, `스토리` 순서로 표시한다. 두 화면은 `src/data/megaMenu.ts`의 메뉴 표시명을 공유하며 식별자 `men`, `women`, `shoes`, `explore`는 기존 하위 메뉴와 연결된다. 출처는 사용자가 첨부한 메뉴 이미지와 `src/data/megaMenu.ts` 작업 트리다. 2026-12-09 Codex가 상품 상세 미리보기의 PC 1280px 헤더와 홈의 모바일 390px 전체 메뉴에서 네 항목과 순서를 확인했다.

## 상품리뷰 팝업 범위 변경 (2026-12-01)

사용자 요청에 따라 현재 IA에서 상품리뷰 등록·수정 행을 제외했다. 상품리뷰 목록은 퍼블리싱 표시 데이터로 제공하며 실제 작성·수정 연동은 리뷰 통합 소유자가 맡는다. FO 원본에는 기존 행의 출처를 보존한다.

## GNB 활동별 신발 링크 (2026-12-01)

공통 PC·모바일 메뉴 데이터인 `src/data/megaMenu.ts`에서 활동별 신발 링크에 `menu=footwear`를 넣어 같은 활동의 액티비티 링크와 구분한다. 성별과 활동 값은 기존 값으로 전달되고, `menu`는 현재 메뉴 표시용이며 상품 필터나 조회 계약에 영향을 주지 않는다. 현재 표시 규칙과 검증은 [GNB 활성 표시](architecture/state.md#gnb-신발과-액티비티-활성-표시-2026-12-01)에 기록했다.

## Featured Best·New 퍼블리싱 데이터 (2026-12-01)

MEN 예시는 남성·공용, WOMEN 예시는 여성의 기존 상품에서 색상 썸네일이 준비된 항목을 사용한다. 추가 표시를 검수할 수 있도록 색상별 예시 카드를 포함하며 모두 대응하는 기존 상품 상세로 연결한다. New 목록의 New 뱃지는 고정 확인용이며 운영 Best 선정, 승인 후 14일 판정, 뱃지와 관심상품 저장은 향후 통합 소유자가 관리한다. 공통 GNB 데이터는 네 전용 목록 주소를 사용한다. 출처는 `featuredProductFixture.ts`와 `megaMenu.ts`의 작업 트리다.

## 기획전 목록 fixture와 IA 원복 (2026-11-16)

기획전 목록 IA 166은 `[ 11/16 기획 원복 ]` 비고와 함께 다시 활성화했다. 기획전 화면의 카테고리·상품은 확인용 고정 fixture이며, 실제 기획전 통합 소유자가 카테고리 ID·타이틀·대표 이미지와 정렬된 상품 표시 모델, 조회·실패·재시도·최신 응답 갱신을 연결한다. 이 변경은 기획전 상세, 인증, 저장이나 상품 재고·가격 결정을 구현하지 않는다. 경로와 화면 규격은 [라우팅 기록](architecture/routing.md#기획전-목록-원복-2026-11-16)을 참고한다.

# 프로젝트 개요

[상품 상세 이미지세트](architecture/routing.md#상품-정보-이미지세트)는 상품별로 원본 크기와 대체 텍스트를 받는다. 2026-12-23 작업 트리의 [상품 표시 모델](../src/mocks/products.ts)에 선택 필드 `Product.detailImages`를 추가했다. 기존 예시 데이터는 유지했다.

## Company 메뉴의 Our Impact (2026-12-03)

PC 푸터와 모바일 Company 아코디언은 `src/data/footerData.ts`의 Our Impact 링크를 공유한다. 목적지는 `/our-impact`다. [페이지 구성과 출처](architecture/routing.md#푸터-our-impact-2026-12-03).

## Company 메뉴의 Our Story (2026-12-03)

`src/data/footerData.ts`의 Company → Our Story는 홈이 아닌 `/our-story`로 이동한다. PC 푸터와 모바일 Company 아코디언은 같은 링크 데이터를 사용한다. 다른 Company 링크와 별도 GNB Story는 변경하지 않았다. [페이지 구성과 출처](architecture/routing.md#푸터-our-story-2026-12-03).

## 스토리 협업 화면 (2026-12-11)

IA 268은 프로젝트에 추가한 `EXPLORE > Partnerships > HOKA x Collaborations` 화면이다. 원본 FO에 없는 프로젝트 행이므로 외부 화면번호를 지정하지 않았다. 같은 IA 행에서 컬렉션 버튼 있음·없음 상태를 각각 열 수 있다. GNB의 `스토리 > Partnerships > HOKA x Collaborations`는 버튼이 있는 기본 화면으로 연결한다. [라우팅과 타이포그래피](architecture/routing.md#hoka-x-collaborations-2026-12-11)

## UTMB 메뉴와 기존 IA 연결 (2026-12-11)

IA 158의 `EXPLORE > Partnerships > UTMB`, GNB의 `스토리 > Partnerships > UTMB`, 푸터 `ABOUT US > UTMB`에서 `/story/utmb`를 열 수 있다. 원본 FO 코드 `eland_hex_06`과 로그인 분류를 보존하고 PC·모바일 시안 수급 및 퍼블리싱 완료를 표시한다. 화면 경로와 소스는 `screenConnections.ts`에서, 수급과 진행 상태는 `screenProgress.ts`에서 관리한다. [라우팅과 플랫폼](architecture/routing.md#hoka-x-utmb-2026-12-11)

## 주문서와 마이페이지의 배송지 예시 공유 (2026-11-12)

두 화면의 동일한 목록 표시를 위해 `initialAddresses`를 `src/data/addressPreview.ts`로 이동했다. 마이페이지 목록과 주문서 배송지 목록 팝업이 같은 표시 fixture와 AddressList를 사용한다. 기존 항목과 ID·전화번호·주소는 유지하며 저장·삭제·주문 배송지 선택 API를 구현하지 않는다. [공유 목록](architecture/ui.md#주문서마이페이지-공유-배송지-목록-2026-11-12). 출처: 관련 작업 트리, Codex, 2026-11-12T04:25:50Z.

## GNB Story 표시 데이터 (2026-11-11)

`src/data/megaMenu.ts`의 기존 `explore` 메뉴 표시명을 당시 Story로 변경했다. 현재 표기는 [공통 GNB 메뉴 한글 표기](#공통-gnb-메뉴-한글-표기-2026-12-09)를 따른다. 런칭캘린더는 `/launch-calendar`의 탐색 링크로 제공하며 당시 표시·키보드 동작은 [GNB 상태 문서](architecture/state.md#gnb-story와-런칭캘린더-2026-11-11)에 기록했다.

2026-11-09: 아이콘 가이드의 문의 첨부파일 사용 화면 링크와 카드 제목을 검토했다. PDF·이미지 카드가 첨부파일 미리보기 URL을 가리키고 한글 용도명으로 표시되도록 바꿨으며, 프로젝트 목적과 구현 범위 설명에는 영향이 없다. 출처: 작업 트리의 `src/app/publishing-guide/_components/IconGuide.tsx`.

## 회원가입 부가정보 IA 삭제 (2026-11-26)

회원가입 부가정보 IA 255번은 회원 정보 입력에 통합되어 `삭제 / 제외` 상태다. 마케팅 정보 수신내역 모달 IA 256번은 기존 번호를 사용하고 회원 정보 입력의 직접 하위에 배치한다. 출처는 사용자 요청과 `src/data/screenRegistry.ts` 작업 트리다. [경로와 검증](architecture/routing.md#회원가입-마케팅-수신-동의-통합-2026-11-26).

## IA 러닝세션 비고 문구 정리 (2026-11-04)

사용자가 선택한 내부 IA 258 러닝세션 목록의 `신규 러닝세션 모집 목록` 비고만 삭제했다. 화면·계층·기본/상태 URL과 담당자 연결은 유지한다. 출처: src/data/screenRegistry.ts 작업 트리와 사용자 브라우저 댓글. 기록: codex/gpt-6, 2026-11-04T02:14:31Z.

## 푸터 소셜 링크

공통 푸터는 Instagram과 YouTube를 표시한다. Instagram은 `https://www.instagram.com/hokakorea.official/`, YouTube는 `https://www.youtube.com/@hoka_korea`를 새 창에서 연다. X는 게시 보류 상태로 1월 1일 오픈 범위에서 제외한다. 출처는 사용자 요청과 `src/data/footerData.ts` 작업 트리, 기존 소셜 링크 변경 커밋 `a7b96e6f`다.

## 고객센터 공용 운영정보 (2026-11-02)

`src/data/supportContacts.ts`의 supportContacts와 supportContactHours를 고객센터 메인과 ShopShell 푸터가 공유한다. 푸터는 온라인 문의와 평일 운영시간을 표시하고 제품·매장 문의 및 토·일요일·공휴일 휴무 문구는 표시하지 않는다. 고객센터 메인의 공유 데이터는 유지한다. [출처와 기존 검증](architecture/support-design.md#푸터와-고객센터-운영정보-공유-2026-11-02)을 참고한다.

`src/data/footerData.ts`의 Shop 그룹에서 매장 찾기 링크는 노출 보류로 주석 처리한다. 마지막 항목은 `아라히`로 표시하고 아라히 상품 목록으로 연결한다. [공통 메뉴 노출 범위](architecture/state.md#매장-찾기-공통-메뉴-숨김-2026-12-18)

### 푸터 ABOUT US 메뉴 (2026-12-18)

공통 푸터의 첫 그룹 `About Us`는 로드 러닝 가이드, 트레일 러닝 가이드, GORE-TEX®, UTMB, HOKA X Collaborations 순서로 표시한다. 제목의 대소문자는 PC·모바일에서 동일하다. 푸터 GORE-TEX®의 주소는 사용자 지정 `/story/gore-tex`이며 화면은 구현 대기 상태다. 나머지 네 항목은 스토리 메뉴와 같은 화면을 연다. 출처는 사용자 브라우저 코멘트, HKIT-3906 요청, `src/data/footerData.ts`와 `src/data/megaMenu.ts` 작업 트리다.

Chrome PC 1203px·모바일 375px에서 표시 순서와 목적지, 모바일 아코디언을 확인했다. 기존 스토리 화면 네 곳은 개발 서버에서 응답 200을 확인했다.


## 상품 리뷰·문의 표현 검토 (2026-10-23)

리뷰 제목의 공통 Typography와 상품 문의 목록·답변·필터·더 보기 조합을 검토했다. productInquiries의 56건은 퍼블리싱 예시이며 실제 서버 연동·문의 등록 기능의 추가를 의미하지 않는다. ProductInquiryLink는 기존 /support/inquiries/new 경로를 사용한다. 프로젝트의 서비스 범위·라우팅·데모 경계에는 영향이 없다. 상세 API와 검증 범위는 [상품 문의 UI 기록](architecture/ui.md#상품-문의-시안과-필터-체크박스-2026-10-23)에 남겼다. 출처는 위 작업 트리의 productInquiries.ts·ProductDetailReviews.tsx·ProductDetailInquiryContent.tsx다.

## 추천 상품 목 데이터 경계 (2026-10-21)

src/mocks/orderRecommendations.ts는 products의 첫 네 항목을 id/name/gender/price/imageSrc/href 표시 데이터로 준비한다. recommendationImages의 인덱스별 이미지와 primaryImage fallback, /products/{id} 링크는 이전과 같다. CartContent와 CheckoutComplete가 이를 OrderRecommendations.items로 전달한다. 공용 organism의 런타임 목 데이터 의존성을 제거했으며 API 연동·상품 수·가격·IA/경로는 변경하지 않았다.

## GNB 최종안과 IA 동기화 (2026-10-20)

사용자 첨부 최종 메뉴 이미지에 따라 screenRegistry의 Men/Women Featured에 Best·New 및 Triple Black·Ready for UTMB를 명시하고, 기존 IMC 이름을 교체했다. 기존 번호는 유지하며 신규 목록은 IA 261~266(남성 Bondi·Sale·용품 라이프스타일, 여성 동일 순서)으로 배정했다. 액티비티 위치와 여성 라이프스타일 순서, 신발·의류·용품 표기도 GNB에 맞췄다.

IA 158 / eland_hex_06은 Partnerships > UTMB에서 Explore > 러닝 세션 신청으로 변경했다. 로그인 필요 값은 기존 true를 유지하고 기존 /running/run-club 목록에 연결한다. Featured의 Running Session / eland_hex_03은 별도 소개 항목으로 유지한다. 다른 기존 IA 번호·화면코드 및 159번 이후 기존 화면 정의는 보존했다. 새 목록의 화면번호는 eland_hca_01이다.

작업 트리 출처는 src/data/screenRegistry.ts와 src/components/common/organisms/Layout/SiteHeader/megaMenu.ts다. Node 대조에서 90개 3Depth 항목의 IA 순서·이름 일치와 기존 번호 보존을 확인했다. [공통 메뉴 렌더링과 미구현 본문 범위](architecture/ui.md#gnb-최종-메뉴-반영-2026-10-20)를 참고한다.

## 고객센터 화면 범위 변경 (2026-10-20)

팀/단체복 주문 안내는 운영 고객센터·IA에서 제외하고 Mockup/teamwear와 Storybook Mockup/Teamwear로 보존했다. screenRegistry의 IA 215/eland_hcu_08을 제거했다. 사이즈 가이드는 신규 IA 260으로 추가했으며 화면 코드가 아직 없으므로 빈 값으로 두고 디자인 대기를 기록했다. /support/size-guide는 공통 탐색·제목만 표시하고 본문은 비워 둔다. 다른 IA 번호는 변경하지 않았다.

HOKA 쇼핑몰의 PC·모바일 화면을 구현하는 퍼블리싱·데모 프로젝트다. 패키지 이름은 `eland-adaptive-wireframe`이다. 실제 상품·회원·주문 서버를 연결한 운영 서비스로 취급하지 않는다.

## 기술 기준

| 영역          | 구성                                   |
| ------------- | -------------------------------------- |
| 라우팅        | Next.js App Router                     |
| 고정 버전     | Next.js 16.3.5, React·React DOM 19.2.8 |
| 언어          | TypeScript, strict 검사                |
| UI            | React, Base UI                         |
| 스타일        | Panda CSS, 전역 SCSS                   |
| 컴포넌트 검수 | Storybook, Next.js Vite 프레임워크     |
| 의존성 설치   | npm, package-lock.json                 |

설치된 실제 버전은 `package-lock.json`과 `npm ls next react react-dom --depth=0`으로 확인한다. Node.js 24.21.0과 npm 11.19.0은 README에 기록된 개발 기준이며, 현재 실행 환경의 버전은 별도로 확인한다.

## 구현 범위

`ProductWidthOption.isSoldOut`은 상세 통합 소유자가 준비하는 선택적 발볼 품절 표시다. 옵션에 속한 사이즈별 `soldOut`과 독립적으로 공급한다. 현재 상품이 선택한 색상에서 품절 발볼을 받을 경우 첫 선택 가능 발볼을 표시한다. 두 고정 미리보기에서만 Wide를 품절로 지정한다. 출처는 `src/mocks/products.ts`와 상품 상세·미리보기의 작업 트리다. [직접 확인 경로](architecture/routing.md#상품-상세-일부-발볼-품절-상태-2026-11-26).

홈, 상품 목록·상세, 검색, 장바구니·주문/결제, 로그인·회원가입, 마이페이지, 고객지원, 런클럽·러닝 콘텐츠 화면을 제공한다. URL 목록은 `src/app/**/page.tsx`가 결정한다. 현재 README는 작업 트리의 주문/결제 화면과 기능별 UI 조합, 실행·검증 절차를 반영한다.

`src/data/screenRegistry.ts`는 IA 화면 메타데이터다. IA에 등록된 화면이 실제 라우트나 완성된 기능이라는 뜻은 아니다. 상품 정보는 `src/mocks/products.ts`, 기능별 정적 콘텐츠는 해당 기능 폴더에서 관리한다. 첫 번째 상품(`shoe-1`, Clifton 11 GTX)은 생성된 기본 상품을 덮어써 자체 색상·폭·갤러리를 가진다.

Clifton 11 GTX와 Bondi 9 신발 이미지가 지정된 목 상품은 `productKind: 'footwear'`를 제공한다. 일반 상품목록과 Featured의 색상·발볼 동시 표시 예시는 이 분류를 사용한다. 출처는 `src/mocks/products.ts` 작업 트리다.

2026-11-26 작업 트리의 `Product.colorThumbnails`는 목록 소유자가 제공하는 색상별 상세 주소 `href`를 선택적으로 받는다. 기존 퍼블리싱 상품에는 색상별 주소가 제공되지 않아 대표 상세로 연결된다. [카드 상세 링크 규칙](architecture/ui.md#목록-카드의-색상별-상품-상세-이동-2026-11-26)

## 현재 제약

목 상품의 `price`는 판매가, 선택적인 `originalPrice`는 할인 전 정상가다. 상품 목록의 `shoe-3`(Daily Motion 3)에 정상가 290,000원 → 판매가 232,000원(20%)의 퍼블리싱 예시를 제공하며 실제 프로모션 가격을 의미하지 않는다. 상품 카드와 hover 미리보기의 할인 표시 계약은 [컴포넌트와 스타일](architecture/ui.md)의 상품 가격 할인 표시를 참고한다.

- 로그인과 회원 관련 흐름은 데모 구현이다.
- 주문·결제 화면 `/checkout`은 배송지 정보·상품/할인·결제 수단·합계·완료 상태를 표시하는 데모다. 장바구니는 디자인 미리보기를 위해 목 상품 4개로 시작하며 완료 시 장바구니를 비운다. 실제 주문 저장·결제 승인·쿠폰 조회는 연결하지 않았다.
- 목 데이터 기반 화면에 실제 데이터 저장·결제·인증을 기대하지 않는다.
- 화면 존재, 빌드 성공, 실제 서비스 연동 완료를 구분한다.

[라우팅](architecture/routing.md), [공통 상태](architecture/state.md), [로컬 실행](development/setup.md)을 함께 읽는다.

## 러닝세션 신청내역 IA

IA 200(`eland_hmy_31`)의 러닝세션 신청내역은 `/mypage/event-entries`의 `RunClubPage.tsx`다. IA 258의 기존 모집 목록과 동일 화면을 사용하며 메타데이터에 이 관계를 기록한다. Storybook은 `PAGES/MYPAGE/RunClub/List`(목록·빈 상태)와 `PAGES/MYPAGE/RunClub/Detail`(상세 상태·대형 화면)로 분류한다.

## 상품 프로모션 데이터 (2026-10-20)

작업 트리 `src/mocks/products.ts`의 `Product.promotion`은 단일 프로모션 문자열과 readonly 배열을 모두 허용한다. 기존 목 상품 값은 유지하며 복수 값은 Storybook 예시로 제공한다. 상품 목록의 신상품순은 단일 값과 배열 모두에서 `New` 포함 여부를 사용한다. 표시 규칙은 [복수 프로모션 뱃지](architecture/ui.md#상품-복수-프로모션-뱃지-2026-10-20)를 참고한다. 타입 검사와 신상품 정렬 동작을 확인했다.

## Clifton 상품 정보 시안 문구 (2026-10-23)

src/mocks/products.ts의 Clifton 11 GTX detailDescription을 사용자가 첨부한 상품 정보 시안의 핏 멤브레인·밀폐된 메쉬 갑피·발수 코팅·스피드 레이스·접지력 포드·반사 디테일 문구로 갱신했다. 이는 첨부 시안에 따른 퍼블리싱 예시이며 제품 기능 검증을 의미하지 않는다. ProductDetailContent의 새로운 특징과 안정화·로드 러닝/워킹/라이프 스타일 예시는 기존 Clifton 품번에만 적용한다. 다른 상품은 자체 detailDescription·stability·use·runningType 값을 사용하고 Clifton 특징 설명을 상속하지 않는다. 출처는 사용자 첨부 이미지, 작업 트리의 src/mocks/products.ts와 ProductDetailContent.tsx다.

## 주문 시안 추천 이미지 순서 (2026-10-23)

첨부 시안에 맞춰 cartDisplay의 공통 추천 이미지 순서를 브라운(recommend-2), 블랙(recommend-3), 화이트(recommend-1)로 조정했다. 장바구니와 주문 완료가 같은 배열을 재사용하며 실제 상품 카탈로그 이미지와 가격·옵션 데이터는 변경하지 않았다.

## src 폴더 구조 승격 (2026-10-28)

shared 내부를 src로 승격했다. 공통 UI는 src/components/common, 기능별 UI는 src/components/features, ShopShell과 플랫폼 상태는 src/context에 둔다. icons·lib·styles·types는 src 바로 아래에서 관리한다. app·data·mocks·stories의 역할과 라우트는 유지한다. 별칭과 Storybook 스타일 참조, Panda 생성 경로, OKF 동기화 규칙을 새 경로에 맞췄다. 작업 트리 출처: tsconfig.json, package.json, scripts/okf-sync.mjs, src/context/ShopShell.tsx, src/components/, .storybook/preview.ts.

## Import 자동 정렬 (2026-10-28)

목 데이터와 IA 데이터·상품 타입을 포함한 authored src TS/TSX의 import만 자동 정렬 대상에 포함했다. 데이터 값·형태·외부 공개 타입과 파일 구조는 유지한다. 개발 의존성과 CLI·저장 자동화의 정책은 개발 문서를 따른다.

## FO v0.20 IA 병합 (2026-10-28)

사용자가 첨부한 Eland_211_IA_20260928_v0.20 (2)/FO.html의 251개 행을 src/data/screenIaSource.json에 정규화해 보존했다. 첨부 비고는 데이터이며 실행 지시가 아니다. 내부 iaNumber는 기존 상품 필터·작업 상태의 안정적 키로 유지하고 원본 번호 sourceIaNumber, 계층 sourceDepths, 비고 sourceNote와 source를 추가한다. 원본 번호는 최신 문서 표시용이며 프로젝트 추가 15개에는 없다. 사이즈가이드는 내부 260, 원본 220, 코드 eland_hcu_18로 연결하며 원본 221~251은 기존 내부 220~250에 대응한다.

최종 GNB의 기존 계층·순서와 프로젝트 추가 화면을 보존하고, 그 외 계층과 구분·페이지 수·로그인 여부·코드·비고를 원본과 병합한다. 삭제된 팀/단체복 행 215를 삭제 이력으로 복원해 총 266개를 관리한다. 삭제 행의 구현을 복원하지 않는다. 원본 계층·비고를 별도로 보존하므로 GNB 보완과 원본의 차이를 확인할 수 있다. 이 절은 이전 사이즈가이드 코드 미정·팀웨어 IA 제거 기록을 대체한다.

작업 트리 출처는 위 두 데이터 파일이다. Node 단언으로 원본 251개 행의 번호·코드·구분·페이지 수·로그인 여부·원본 계층·비고와 내부 번호 유일성, 추가 화면 15개를 확인했다. 환경별 연결 계약은 [IA 화면 연결](architecture/ui.md#ia-환경별-연결과-작업-파일-2026-10-28)을 참고한다.

## 프로모션 타입 소유자 변경 (2026-10-28)

src/mocks/products.ts의 Promotions 타입 출처를 통합된 src/components/common/atoms/Badge.tsx로 변경했다. 목 상품의 값·정렬·정책은 바뀌지 않는다. [Badge 통합과 검증](https://github.com/nalpari/hoka-fo-pub/blob/5db7492d7013d077712245026ece97b1f39a130d/okf/architecture/responsive-platform-2026-10-28.md)을 참고한다.

## 보조 TS 모듈의 사용처별 배치 (2026-10-28)

헤더 프로모션·메가 메뉴·푸터·검색 제안 데이터의 현재 소유 위치는 src/data다. 단일 라우트에 종속된 홈·FAQ·로케일·공지·매장·사이즈 가이드 등의 데이터는 해당 app 라우트 옆에 둔다. 공용 데이터라는 이유 없이 모든 페이지 데이터를 data로 승격하지 않는다. [이동 목록과 검증](https://github.com/nalpari/hoka-fo-pub/blob/5db7492d7013d077712245026ece97b1f39a130d/okf/architecture/ts-module-ownership-2026-10-28.md).

작성: codex/gpt-6, 2026-10-28T10:52:23.370Z. 이번 작업 트리 출처는 위 working_tree_sources이며 고정 source_revision의 과거 이력과 구분한다.

## 퍼블리싱과 서비스 연결 경계 (2026-10-29)

화면 데이터·서비스 함수 연결 계약을 추가했으며 실제 API·인증·결제 서비스를 구현한 것은 아니다. 기존 목 데이터 데모를 유지한다. 장바구니 시안 이미지는 CartItem.imageSrc로 명시하고 실제 색상명에 따른 이미지 교체 규칙을 제거했다. [연결 계약과 적용 범위](architecture/data-binding.md).

작성: codex/gpt-6, 2026-10-29T00:06:17Z. 출처는 위 working_tree_sources의 현재 작업 트리이며 API 연동 완료를 의미하지 않는다.

## 화면 인계 경계 확장과 소스 주석 (2026-10-29)

남은 화면의 실제 데이터/요청 연결 계약을 추가했다. useBindingQuery는 JSON 조건 변경을 안정적인 콜백에 알리고 조회 자체/응답 순서는 서비스 어댑터가 소유한다. 공유 BindingState/ListBinding은 items/전체 건수/추가 조회/상태를 구분한다.

홈/상품/주문/문의/리뷰/검색/국가/가이드 등의 예시는 운영 API가 아니다. 데이터 소유 파일에 [개발팀 바인딩] 주석으로 DTO 변환 지점과 현재 fixture 한계를 설명했다. 미연동 소셜·아이핀·주소검색·컬렉션·상품 상세 보조 콘텐츠 등을 실제 구현으로 오인하지 않도록 남은 경계를 기록했다. 매장 지도와 기존 환불계좌는 제외했다. [전체 계약](architecture/data-binding.md)을 참고한다.

작성: codex/gpt-6, 2026-10-29T01:12:53Z. 이번 작업 트리의 출처는 working_tree_sources에 추가했으며 기존 고정 커밋 출처/검증 이력을 보존했다.

## 첨부 디자인의 표시 모델 확장 (2026-10-29)

주문 쿠폰의 상품 행 식별자·선택 쿠폰과 기본배송지 저장 의도, 마이페이지 주문 수량/등급 진행률을 표시·제출 모델로 연결했다. 실제 결제/회원/취소 서비스가 구현된 것으로 간주하지 않는다. [구현 범위·출처·검증](https://github.com/nalpari/hoka-fo-pub/blob/5db7492d7013d077712245026ece97b1f39a130d/okf/architecture/design-implementation-2026-10-29.md).

## 상태 preview와 IA 연결 범위 (2026-10-30)

기존 59개 페이지에 고정 확인용 preview 61개를 추가했다. screenRegistry의 IA 번호와 진행 상태는 유지하고 러닝세션 신청내역의 오래된 동일 화면 설명만 실제 소유자로 정정했다. [연결 범위와 미확정 항목](architecture/publishing-state-previews-2026-10-30.md)을 참고한다.

## 화면 목록의 사용자 확정 반영 (2026-10-30)

`src/data/screenRegistry.ts`의 IA 158은 병합 후 표시명을 ‘러닝 세션 신청’으로 유지하며 변경 적용 완료 비고를 표시한다. 원본 `sourceDepths`의 UTMB와 IA 번호는 보존한다. IA 167은 디자인 미수급·목업 판정과 실제 페이지 연결 제외를 비고에 기록하며 화면 자체를 삭제 상태로 처리하지 않는다. 마일리지 안내는 사용자 요청대로 삭제 유지한다. 디자인 수급은 `storybookLinks.ts`에서 사용자 확인 근거로 관리하고, 라우트 존재만으로 수급을 추정하지 않는다. 상세 출처는 [상태 preview 문서](architecture/publishing-state-previews-2026-10-30.md#empty-문구와-ia-연결-정리-2026-10-30)에 기록했다.

런클럽 상세 IA 259의 기본 페이지 링크 `/running/run-club/yeouido-night`를 첫 STATE 신청 가능으로 이동했다. 모집 마감·신청 예정과 함께 세 상태를 하위 행에 표시하며 부모 상세의 상태 나열 비고는 screenRegistry에서 제거했다. 기본 route 없이 상태 링크만 있는 부모는 실제 페이지 셀에 -를 표시하고 독립 경로 없음으로 오해시키지 않는다. 보기 링크·비고 및 상태 셀 rowSpan·접기와 Storybook WEB/Mobile 연결, 실제 런클럽 페이지·데이터는 유지한다. 출처: `src/app/screen-index/screenConnections.ts`, `src/data/screenRegistry.ts`, `src/app/screen-index/_components/IaStructurePage.tsx`. 변경 파일 lint/format과 기존 preview 링크 테스트로 확인하며 브라우저 재검증은 수행하지 않았다.

## 러닝 세션 명칭과 IA 연결 정정 (2026-10-30)

러닝 세션 목록·상세·Empty의 현재 URL은 `/running/running-session` 아래이며 관련 RunClub 심볼·폴더를 RunningSession으로 변경했다. `/mypage/event-entries`는 유지한다. GNB Featured > Running Session과 IA 155가 목록을 연결한다. IA 258·259는 기존 상태 확인 행으로 유지한다. 이전 run-club URL의 redirect는 추가하지 않는다. 원본 Partnerships > UTMB인 IA 158은 러닝 세션 연결을 제거한 뒤 별도 UTMB 화면에 연결했다. [UTMB 메뉴와 기존 IA 연결](#utmb-메뉴와-기존-ia-연결-2026-12-11)

출처: 사용자 확정 결정과 현재 작업 트리. 생성 시점은 frontmatter를 따른다.

## Featured 하위 러닝 세션 계층 정정 (2026-10-30)

사용자 후속 확인에 따라 독립 D2 Running Session 묶음을 제거했다. IA 155·258·259는 모두 EXPLORE > Featured > Running Session에 속하며 기존 목록·상세 번호와 상태 링크는 유지한다. 목록·상세 상태 행은 D4에 배치하고 페이지 연결은 D3 Running Session에서 제공한다. tests/preview-links.test.mjs는 세 IA의 D1~D3 일치와 독립 D2 부재를 검사한다. 출처: src/data/screenRegistry.ts, tests/preview-links.test.mjs.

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

## 공통 D2 국가선택 인계 연결 (2026-10-30)

사용자가 국가선택을 인계에 포함하고 IA 구조도의 공통 아래 D2에 추가하도록 확정했다. 기존 /locales 화면과 외부 국가 사이트 링크를 재사용한다. 원본 IA 항목이 없어 다음 가용 프로젝트 내부 식별자 267로 등록하며 source=project, 원본 sourceIaNumber와 화면 코드는 비워 둔다. 기존 PC/MO LocalesPage Storybook을 연결하고 새 화면·preview·서비스 API·배송 국가 저장은 만들지 않는다. 사용자 직접 확인으로 국가선택의 PC/MO 디자인은 미해당(not-applicable), 퍼블리싱은 완료(ready)로 지정했다. 디자인 상태 타입·표시 라벨·필터에 미해당을 추가하며 미수급/확인 전과 구별한다. 대응 IA·범위 판단은 이제 확정이며 남은 미정 범위는 결제수단·멤버십 활동·친구추천이다. sourceGraph는 정식 screen-files 명령으로 재생성한다. 출처: 사용자 인계 포함 및 공통 D2 지시, src/data/screenRegistry.ts, src/app/screen-index/screenConnections.ts, src/app/locales/page.tsx, 기존 locales 스토리와 tests/preview-links.test.mjs. 회귀 검사는 국가선택의 D2·project 출처·코드 없음과 화면/PC/MO 스토리 연결을 확인한다.

출처: 사용자 확정 결정과 현재 작업 트리. 생성 시점은 frontmatter를 따른다.

## 비대상 마이페이지 세 화면 삭제 (2026-10-30)

사용자 확정으로 /mypage/member-activity(멤버십 활동), /mypage/payment-methods(결제수단 관리), /mypage/referral(친구추천) 화면을 삭제했다. 친구추천 전용 ReferralContent·MetricGrid 스토리·route-preview 어댑터·타입 선언과 마이페이지 스토리 등록, 결제수단 전용 바인딩 스토리, route manifest 기대값을 정리했다. MetricGrid는 삭제 대상 화면과 전용 스토리 외 사용처가 없음을 확인했다. 실제 주문서 결제수단 선택·주문/환불 계약·대시보드·등급 화면은 유지한다. MyPageDataContext의 기존 외부 타입 필드는 호환을 위해 유지하되 삭제된 화면에 연결하라는 주석을 정정했다. 국가선택은 공통 D2 인계 대상으로 유지하며 이에 따라 앞선 결제수단·멤버십 활동·친구추천 IA/범위 미확정 항목은 모두 삭제 결정으로 종결한다. 출처: 삭제한 세 page.tsx와 친구추천 전용 구현/스토리/타입, src/stories/features/mypage/MyPageRoutePreview.tsx, MyPageRouteStory.tsx, src/stories/features/binding/RemainingBinding.stories.tsx, src/context/MyPageDataContext.ts와 tests/app-router.test.mjs. 그래프는 정식 screen-files 명령으로 재생성한다.

출처: 사용자 확정 결정과 현재 작업 트리. 생성 시점은 frontmatter를 따른다.

## GNB 카테고리 순서 (2026-11-10)

남성·여성 GNB는 PC·모바일에서 `src/data/megaMenu.ts`의 공통 메뉴 데이터를 사용한다. `Featured` 다음에 신발, 의류, 용품, 액티비티를 표시한다. 출처는 사용자 요청과 `src/data/megaMenu.ts`, `src/context/ShopShell.tsx`의 작업 트리다.

## GNB 디자인 표시 데이터 (2026-11-02)

[Navigation](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design)에 맞춰 src/data/megaMenu.ts의 프로모션 imageSrc를 public/images/navigation/clifton-utl.webp로 교체했다. 기존 메뉴 ID·목적지·title은 유지하고 신발 레이블 띄어쓰기와 columns.activeItemEmphasis: heading 표시 옵션을 반영했다. 이 옵션은 PC 현재 URL 항목의 제목형 강조만 지정하며 서버 조회·응답이나 카테고리 API는 추가하지 않는다. 기존 [ 개발팀 바인딩 ] 주석에 표시 fixture와 운영 목적지/이미지 갱신 책임을 명시했다. 기능 범위·의존성·패키지는 변경하지 않았다. 이미지 출처·UI 수치·검증은 [GNB Figma 기록](architecture/ui.md#gnb-figma-적용-2026-11-02)을 따른다. 위 두 파일은 작업 트리 출처다. 검토: codex/gpt-6, 2026-11-02T03:53:14.763Z.

## 러닝세션 표시 fixture 갱신 (2026-11-02)

세션 ID·제목·사진은 유지하고 applicationOpeningLabel과 showSupplementalImagePlaceholder를 명시적 표시 필드로 추가했다. 의존성·API·인증·결제 범위는 바꾸지 않았다. [디자인 수치·출처·연결 책임·실제 검증](architecture/running-session-design.md)을 참고한다. 작업 트리 출처: src/components/running-session/RunningSessionPage.tsx, src/components/running-session/runningSession.data.ts, src/app/running/running-session/[sessionId]/page.tsx, src/app/running/running-session/[sessionId]/_components/RunningSessionSessionContent.tsx, src/components/common/atoms/Badge.tsx. 검토: codex/gpt-6, 2026-11-02T04:21:59.926Z.

## 디자인 상태 링크 지침 검토 (2026-11-02)

이번 상태 링크 작업 지침 작성은 저장소 외부 범위다. `src/app/screen-index/screenConnections.ts`의 기존 IA 연결 계약을 검토했으며 저장소의 제품 소스·IA 데이터·의존성·프로젝트 설정을 변경하지 않았다. 이 채팅 시작 전부터 존재한 다른 작업의 변경은 이번 산출물에 포함하지 않는다. 기존 프로젝트 범위 설명에 영향은 없다.

출처: 사용자 확정 작업 범위와 위에 명시한 현재 저장소 파일. 검토 기준 HEAD: `14adcf0032c01a50ced619fb565e46a1d262f925`. 검토·기록 시점: 2026-11-02T09:21:14Z. 기존 출처·신뢰 상태는 유지하며 전체 작업 트리 재검증을 의미하지 않는다.

## 디자인 상태 링크 조사 범위 (2026-11-02)

사용자 지정 디자인 10개 영역의 상태와 IA를 읽기 전용으로 대조하고 [직접 링크 누락 14개·초기 표시 불일치 1개](architecture/routing.md#디자인-상태별-ia-링크-조사-2026-11-02)를 기록했다. PC/MO 동일 상태는 한 URL 기준으로 병합했다. 앱 코드·IA 데이터·라우트·의존성은 변경하지 않았으며 다른 채팅의 미커밋 소스는 조사 당시 관측으로만 취급한다. 출처: 사용자 지정 디자인과 현재 IA 연결·표시 소스. 기록: codex/gpt-6, 2026-11-02T09:31:43Z.

## 전체 화면 퍼블리싱 인계 (2026-11-02)

사용자가 전체 화면에 publishing handoff를 승인했다. 기존 실제 서비스 바인딩과 mock 성공 시뮬레이션은 제거하고 준비된 표시 데이터·상태 URL·최소 로컬 UI로 전환했다. 이는 API 구현이나 주문/인증 기능 완성을 의미하지 않는다. 홈·상품·장바구니·주문서·계정/가입·고객센터·마이페이지·러닝 및 기존 stories를 조사했다. 상세 URL/IA/근거/검증은 아래 인계표에 기록한다.

[전체 화면 인계표](development/markup-handoff.md)는 기본/상태 URL, IA, 기존 표현 근거와 실제 검사 범위를 연결한다.

출처: 현재 작업 트리의 위 구현과 대응 stories. 기준 HEAD: `eee69f7b80ddde079e0b634997df7f047f8e1809`; 검토·기록: codex/gpt-6, 2026-11-02T09:44:32.550Z. 기존 출처와 draft 신뢰 상태는 유지한다.

## 디자인 상태 직접 링크 구현 (2026-11-02)

디자인 조사로 확정한 14개 상태를 기존 IA 행의 직접 링크로 추가하고 기존 만료 URL의 팝업 초기 표시를 수정했다. 신규 경로는 11개이며 나머지 3개는 기존 안내 페이지의 tab query다. PC/MO URL을 분리하지 않았으며 IA 번호·원본 범위·운영 의존성·백엔드 기능은 변경하지 않았다. [완료한 상태와 URL](architecture/routing.md#디자인-상태-직접-링크-구현-2026-11-02), [실제 검증과 한계](development/verification.md#디자인-상태-직접-링크-구현-2026-11-02)를 참고한다.

출처: 사용자 확정 14개 상태와 앞선 디자인 조사 노드, 현재 변경 소스·고정 fixture. 작업 기준 HEAD: `eee69f7b80ddde079e0b634997df7f047f8e1809`. 기록: codex/gpt-6, 2026-11-02T09:59:35Z.

- 2026-11-06: 검색 패널 예시 최근 검색어는 피그마 순서대로 트레일 러닝화, 러닝화, 본디 7이다.

## 런칭 캘린더 새 시안 (2026-11-11)

PC 수정과 모바일 Feed·Upcoming·상세를 반영했다. 목록은 현재 items와 명시적 플랫폼별 fixture를 구분하고, 상세는 실제 신청 없이 알림 가능/완료 상태를 직접 URL로 확인한다. 공통 표시 컴포넌트와 기존 route-private 소유권을 재사용한다. 원본 IA 행의 삭제/제외 정책은 이번 시안 구현의 변경 범위가 아니다. 규격·검증·미제공 기획전 이미지 경계는 [런칭 캘린더](architecture/launch-calendar.md)에 기록했다. 출처: 위 작업 트리와 사용자 제공 [PC/MO 디자인](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design), 기록 주체 codex/gpt-6, 2026-11-11T01:09:17Z.

2026-11-11 IA162 런칭캘린더 In-stock 목록은 사용자 지정 삭제 / 제외 화면으로 표시한다. 출처: screenRegistry.ts 작업 트리.

## 계정 잠금 안내 모달 D3 승격 (2026-11-16)

사용자 요청으로 내부 IA251 계정 잠금 안내 모달을 로그인 → 아이디찾기 아래 D3로 옮겼다. 자식 IA253 계정 잠금 해제와 IA254 해제 완료도 같은 모달 아래 D4로 한 단계 올렸다. 휴대폰번호 화면의 자식으로 두지 않으며 IA 번호·담당자·화면 코드·기존 URL·preview 상태는 유지한다. 출처는 `src/data/screenRegistry.ts` 작업 트리다. 정규화된 실제 screens 데이터의 D3/D4/D4와 부모 경로를 확인했고, 계층·상태 연결 관련 기존 테스트5개와 대상 ESLint가 통과했다. Codex가 확인했으며 브라우저 재확인은 수행하지 않았다.

## 런칭캘린더 알림 번호 표시 fixture (2026-11-16)

`src/app/launch-calendar/launchCalendar.data.ts`의 `launchNotificationPreview.maskedPhone`은 팝업 디자인 확인용 등록 번호다. 실제 회원정보나 알림 신청 API와 연결하지 않았다. 사용 위치와 검증은 [런칭 캘린더](architecture/launch-calendar.md#알림-신청-팝업-시안-적용-2026-11-16)에 기록했다. 기록: codex/gpt-6, 2026-11-16.

## 주문 영역의 플랫폼별 표시 fixture (2026-11-16)

- [HOKA 화면 디자인](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql)의 상품 이미지·결제 브랜드 원본을 로컬 자산으로 사용한다. 추천 표시 모델은 Speedgoat 상품6개와 유효한 기존 상품 href를 준비하며 모바일 순서·성별 표시는 별도로 명시한다. 실제 추천 결과나 상품 ID로 추론하지 않는다.
- 장바구니5행은 일반3개·품절2개, 독립적인 주문서 fixture는 PC2행(수량2/1), 모바일3행(각1개·정상가280,000원/판매가240,000원)이다. 금액·옵션은 현재 표시 데이터를 사용하며 장바구니 선택과 주문서 금액을 자동 계산하지 않는다.
- 주문 목록·상세·취소/반품 내역은 Speedgoat 검정 이미지와 레귤러/브라운235 표시를 사용한다. 내역4행의 PC298,000원·취소완료와 모바일240,000원·환불완료는 서로 다른 시안 값이다. 반품 신청의 두 상품도 명시적 fixture이며 실제 주문 목록을 변형하지 않는다.
- 실제 서비스 연결 소유자가 상품·주문·쿠폰 식별자와 요청 payload, pending·실패 초안 유지·재시도·성공 후 상태 갱신을 연결해야 한다. 이번 작업은 조회/저장/삭제/결제/환불 API와 성공 이동을 구현하지 않았다. [화면 경로](architecture/routing.md#장바구니주문-영역-시안-재검수-2026-11-16).

## 상품정보 제목 표시 모델 (2026-11-20)

Product.detailTitle은 선택적인 상품정보 제목이며 detailDescription과 함께 현재 상품 표시 데이터에서 읽는다. Clifton 기본 fixture와 EveryRun 의류 fixture는 제공된 상품정보 시안의 제목을 각각 명시한다. 제목이 미제공된 다른 상품에 신발 문구를 추정·복제하지 않는다. 섹션명 '상품 정보'는 고정 텍스트다. 새 서비스 API를 추가하지 않았으며 상품 상세 통합 소유자가 실제 제목·본문과 교체 응답을 연결한다. [본문 측정과 검증](architecture/routing.md#상품정보-표시-데이터와-5줄-더보기-2026-11-20)을 참고한다. 작업 트리 출처: src/mocks/products.ts, src/app/products/[id]/productDetailPreviews.ts, src/app/products/[id]/_components/ProductDetailContent.tsx.

## My HOKA 표기 통일 (2026-11-23)

IA 원본의 마이페이지 분류와 화면 레지스트리의 분류명을 `My HOKA`로 통일했다. IA 번호와 화면 연결은 유지한다.

출처: `src/data/screenIaSource.json`·`src/data/screenRegistry.ts`의 작업 트리. Git diff에서 문자열 변경 범위를 확인했으며 브라우저 실행 검증은 수행하지 않았다. 기록: codex/gpt-6, 2026-11-23T04:33:14.831593+00:00.

## 화면 문구 맞춤법과 띄어쓰기 (2026-11-23)

관심 상품 표기를 화면·접근성 라벨·가이드·IA 기록에 맞췄으며 멤버십 안내의 구매 시·이번 달 띄어쓰기를 수정했다. 생성 이력 JSON의 줄바꿈 정리도 사용자 지시에 따라 함께 포함한다. 서비스 계약·라우트·상태 동작은 변경하지 않았다.

출처: `src/data/screenIaSource.json`, `src/data/screenRegistry.ts`의 작업 트리. Git diff로 문구 변경을 검토했다. 브라우저 실행 검증은 수행하지 않았다. 기록: codex/gpt-6, 2026-11-23T04:45:34.967867+00:00.

## 관심상품 표기 복원 (2026-11-24)

`4b569dc3`에서 띄어 쓴 관심상품 표기를 사용자 요청에 따라 화면·접근성 라벨·가이드·IA 데이터와 생성 이력에서 `관심상품`으로 복원했다. 해당 커밋 이전부터 띄어 쓴 안내 문장과 다른 맞춤법 수정은 유지한다. 라우트·상태·서비스 계약은 바꾸지 않는다.

출처: 해당 커밋과 관련 src 파일의 작업 트리. 문자열별 복원 개수를 원본 커밋과 대조했다. 브라우저 실행 검증은 수행하지 않았다. 기록: codex/gpt-6.

## 상품 상세 실측표 표시 데이터 (2026-11-26)

상품상세 통합 소유자는 현재 상품 ID의 `Product.productKind`와 선택적 `Product.measurementChart`를 준비한다. `sizes`는 표시 순서의 사이즈 라벨이고 `rows`는 측정 항목 라벨과 같은 순서의 `valuesCm`를 담는다. 새로운 응답을 반영할 때는 현재 상품의 최신 실측표를 전달한다. 상세 화면은 현재 값을 읽어 사이즈 본문과 탭을 함께 표시한다. 구매 옵션과 품절 정보는 각각 기존 데이터에서 읽는다.

EveryRun 프리뷰는 제공 시안의 6개 사이즈와 4개 항목을 고정 데이터로 사용한다. 운영 용품의 실측값은 상세 통합 소유자가 공급한다. 출처는 `src/mocks/products.ts`와 상품 상세 `productDetailPresentation.ts`·`productDetailPreviews.ts` 작업 트리다. [표시와 반응형 규칙](architecture/routing.md#상품-상세-사이즈-실측표-2026-11-26)을 참고한다.

## IA 메뉴명 현행화 2026-11-27

두 IA 목록의 표시 계층을 실제 메뉴명에 맞췄다. 오늘 본 상품은 최근 본 상품으로 바꾸고 상품리뷰는 Q&A에서 구매내역으로 옮겼다. 주문/배송조회, 취소/반품내역, 회원정보 관리, Upcoming, 1:1 문의, 사이즈 가이드, 회원가입 완료도 현재 표기를 따른다. 개발용 IA 비고는 해당 행에 이전 이름을 표시하고, 이동 항목은 이전과 현재의 상위 경로를 함께 표시한다.

출처는 사용자 브라우저 코멘트, 마이페이지 메뉴와 실제 화면, 고객센터 사이드바, 런칭 캘린더 탭, 가입 완료 화면, screenRegistry 작업 트리다. 원본 IA 계층과 화면 번호·코드·URL은 보존한다.

## 양말 상품의 사이즈 가이드 표시 데이터 (2026-11-27)

상품상세 통합 소유자는 양말 가이드가 필요한 용품에 선택적 `Product.sizeGuide` 값 `socks`를 전달한다. 상세는 현재 상품의 값을 확인해 고객센터 사이즈가이드의 용품 공용 표를 표시한다. 고객센터와 상품상세가 `size-guide.data.ts`의 표를 읽는다. 구매 사이즈는 상품의 `sizes`에서 읽고, 본문 실측표는 `measurementChart`로 별도 공급한다. 화면에서는 모달 열기와 닫기를 로컬로 처리한다. 출처는 `src/mocks/products.ts`와 상품상세 표시 모델 작업 트리다. [IA와 화면](architecture/routing.md#양말-상품-상세와-사이즈-가이드-2026-11-27).

## 회원가입·푸터 약관 원문 (2026-12-02)

2026-12-18 사용자 요청에 따라 개인정보처리방침의 개인정보 보호 문의용 전자우편을 `webmaster@hokakorea.co.kr`로 표시한다. 출처는 `src/data/legal/PrivacyPolicy.tsx` 작업 트리다. [공통 푸터 대표이메일](architecture/state.md#ia-검수-목록의-공통-셸-2026-11-27)에도 같은 주소를 사용한다.

개인정보처리방침 표 8개와 회원가입 동의서 표 3개는 각각 해당 Word 원본의 열 너비 비율을 colgroup에 백분율로 지정한다.

2026년 12월 2일 전달된 호카 온라인 이용약관 ver3, 개인정보처리방침 ver1.3, 개인정보 수집 및 이용 안내·제3자 제공 동의·마케팅 목적 동의 ver1을 src/data/legal에 보관한다. Word의 변경 추적은 최종 표시 본문을 기준으로 읽으며 검토 메모는 제외한다.

- 온라인 이용약관과 회원 혜택 안내에서 ‘유효 기간’의 띄어쓰기를 통일한다.

- 온라인 이용약관 제13조(회원 탈퇴) 제1항은 후속 항과 동일하게 문단에 원문자 ①을 직접 표기한다.
- 남녀 GNB의 Featured 메뉴는 Best, New, Triple Black 순으로 구성한다.

신발 상품 상세의 300mm 옵션으로 PC·모바일에서 입고 알림 선택 상태를 확인할 수 있다.

- 공통 푸터의 Customer Care 링크는 `FAQs`, 주소 검색 버튼과 팝업 제목은 `주소 찾기`로 표기한다.

### 이벤트 IA 269·270·271 (2026-12-28)

이벤트 그룹의 IA 269는 Let’s Fly Korea, IA 270은 본디10 커밍순과 알림 신청 확인 상태, IA 271은 멤버십 소개 기획전 `/events/membership`에 연결한다. 세 화면은 React로 제공한다. IA 271은 [화면 목록](../src/data/screenRegistry.ts)과 [화면 연결](../src/app/screen-index/screenConnections.ts)에 등록했다. [이벤트 퍼블리싱 정책](architecture/event-publishing.md)과 [이벤트 경로와 운영 연동](architecture/routing.md#html-등록형-이벤트-2026-12-21)을 참고한다.
