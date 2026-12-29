---
type: Reference
title: '고객센터 첨부 시안 반영'
description: '고객센터 메인·FAQ·공지·문의·매장·안내·약관 화면의 시안 차이와 공통 컴포넌트 구성을 기록한다.'
tags: [support, design, components, responsive]
status: draft
updated: '2026-12-29T02:13:44Z'
generated:
  by: codex/gpt-6
  at: '2026-11-02T08:15:31Z'
source_revision: 23690be7426ae1a229ef9e6883bdc45053102a7e
working_tree_sources:
  - src/components/common/layouts/SidebarNavigationLayout.tsx
  - src/app/mypage/_components/MyPageContent.tsx
  - src/app/screen-index/screenConnections.ts
  - src/app/screen-index/screenProgress.ts
  - src/context/ShopPreviewContext.ts
  - src/app/support/member-benefits/_components/MemberBenefitsContent.tsx
  - src/app/support/member-benefits/page.tsx
  - src/app/mypage/rewards/_components/RewardsContent.tsx
  - src/components/membership/rewards-data.ts
  - src/components/membership/MembershipRewards.tsx
  - src/app/support/care/care.data.ts
  - src/app/support/inquiries/inquiryPreviews.ts
  - src/app/support/inquiries/_components/InquiryListLayout.tsx
  - src/app/support/inquiries/new/_components/InquiryFormLayout.tsx
  - src/app/support/inquiries/new/_components/InquiryFormContent.tsx
  - src/app/support/inquiries/new/_components/InquiryFormStatePreview.tsx
  - src/app/support/inquiries/new/order-products/_components/InquiryOrderLookup.tsx
  - src/data/supportContacts.ts
  - src/context/ShopShell.tsx
  - src/app/support/support.navigation.ts
  - src/components/common/atoms/Button.tsx
  - src/components/common/atoms/DataTable.tsx
  - src/app/support/size-guide/_components/SizeGuidePanel.tsx
  - src/app/support/faq/faq.data.ts
  - src/app/support/inquiries/_components/InquiryListContent.tsx
  - src/app/support/inquiries/_components/InquiryListLayout.tsx
  - src/app/support/inquiries/_components/InquiryListPreview.tsx
  - src/app/support/inquiries/new/_components/InquiryFormContent.tsx
  - src/components/support/InquiryCautions.tsx
  - src/components/common/molecules/SupportTabs.tsx
  - src/app/support/after-sales/_components/AfterSalesContent.tsx
  - src/app/support/after-sales/page.tsx
  - src/app/support/care/page.tsx
  - src/app/support/care/_components/CareContent.tsx
  - src/components/care-guide/care.data.ts
  - src/components/common/molecules/SupportTabs.tsx
  - src/app/support/notices/_components/NoticesContent.tsx
  - src/app/support/notices/_components/NoticesList.tsx
  - src/app/support/notices/[id]/page.tsx
  - src/app/support/faq/_components/FaqContent.tsx
  - src/app/support/_components/SupportQuickLinks.tsx
  - src/app/support/_components/SupportContacts.tsx
  - src/app/support/terms/page.tsx
  - src/app/support/terms/_components/TermsDocument.tsx
  - src/components/common/molecules/SupportTabs.tsx
  - src/components/common/layouts/CustomerCenterLayout/CustomerCenterLayout.tsx
  - src/app/support/faq/page.tsx
  - src/app/support/store/page.tsx
  - src/app/support/notices/page.tsx
  - src/components/notices/NoticeDetailPage.tsx
  - src/components/notices/notices.data.ts
  - src/app/support/inquiries/page.tsx
  - src/app/support/inquiries/new/page.tsx
  - src/components/support/SupportPage.tsx
  - src/app/support/page.tsx
  - src/stories/features/support/SupportPages.stories.tsx
  - src/stories/features/support/SupportPages.CustomerCenter.Mobile.stories.tsx
  - src/components/care-guide/CareInstructions.tsx
  - src/stories/features/support/SupportPages.scenarios.tsx
sources:
  - id: inquiries-section-figma
    resource: https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design
    title: 1:1 문의 PC·모바일 목록과 등록 시안
  - id: terms-figma-20261102
    resource: 'https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design'
    title: '약관 PC 개인정보 및 모바일 이용약관·개인정보 시안'
  - id: care-section-figma
    resource: 'https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design'
    title: '세탁 및 손질 방법 PC·모바일 신발·의류용품 4개 프레임'
  - id: notices-figma
    resource: 'https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design'
    title: '공지사항 PC·모바일 목록·상세 시안'
  - id: customer-center-current-figma
    resource: 'https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design'
    title: '고객센터 PC·모바일 지정 섹션'
  - id: support-references
    resource: 'user-attachment:2026-10-20/customer-support-designs'
    title: '사용자가 첨부한 FAQ·공지·문의·매장·배송·세탁·약관 시안 7종'
  - id: customer-center-main-figma
    resource: 'https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design'
    title: '고객센터 메인 웹 시안'
  - id: customer-center-main-mobile-figma
    resource: 'https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design'
    title: '고객센터 메인 모바일 시안'
  - id: faq-section-figma
    resource: 'https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design'
    title: 'FAQ PC·모바일 기본·답변 펼침 시안'
---

# 고객센터 첨부 시안 반영

## 온라인 고객센터 운영시간과 문의 순서 (2026-12-29)

박규진 기획자의 `12.29 퍼블 수정사항 .pptx` 1~3장에 따라 푸터, 반품 주의사항의 호카 반품처, 고객센터의 온라인 스토어 문의에 `운영시간 10:00-17:00 (점심시간 12:00 ~ 13:00)`과 `*토,일요일 및 공휴일 휴무`를 표시한다. 고객센터는 온라인 스토어 문의를 첫 번째로 배치하고 제품 및 매장 문의는 기존 09:00~18:00을 유지한다. 11월 2일 기록 중 채널 순서와 운영시간은 이 기준을 따른다.

작업 트리 출처는 `src/data/supportContacts.ts`, `src/context/ShopShell.tsx`, `src/app/support/_components/SupportContacts.tsx`, `src/app/support/after-sales/_components/AfterSalesContent.tsx`다. 운영정보는 고정 표시 데이터이며 조회 요청은 없다.

Codex가 2026-12-29T02:13:44Z에 로컬 Chromium에서 320·375·390·1024·1025·1199·1200·1440·1920px로 두 경로의 문구와 순서를 확인했다. 고객센터 카드와 반품처는 모바일에서만 전화 링크를 제공하며 푸터의 온라인 번호는 두 환경 모두 연결된다. 375px와 1440px에서 배송 안내와 반품 주의사항 탭 전환을 확인했다. 320px에서 변경한 푸터 문구는 영역 안에 들어가며 기존 대표이사·사업자 등록번호 행은 화면 오른쪽을 2px 넘는다.

## 모바일 주문 상품 조회 구분선 (2026-12-08)

1:1 문의 주문 상품 조회 팝업의 모바일 주문 사이 구분선은 PC와 같은 1px `#E9EAEB`을 사용한다. 총 건수 아래 목록 시작선은 검정 1px이며, 펼친 주문 내부의 상품 영역 시작선은 1px `#E9EAEB`이다. [고객센터 검수 시안](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design).

작업 트리 출처는 `src/components/common/layouts/ModalDialog.recipe.tsx`다. 2026-12-08 Codex는 고객센터 주문 상품 조회 직접설정 미리보기의 모바일 390px 및 PC 1440px에서 목록 시작선, 주문 구분선 5개, 펼친 상품 영역 시작선의 계산 스타일을 확인했다.

## 문의 첨부파일 삭제 버튼 (2026-12-08)

고객센터와 마이페이지가 공유하는 1:1 문의 작성 목록은 삭제 버튼을 파일명 오른쪽에 표시한다. PC·모바일 모두 24px 버튼 안에 16px `Attachment Closed` 아이콘을 배치한다. 아이콘에는 원본의 흰 배경과 1px `#E9EAEB` 테두리가 포함된다. [고객센터 검수 시안](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design), [HOKA 디자인 시스템](https://www.figma.com/design/0dCBZJvU7aacxImQTV843M/HOKA-design-system-v1.0).

작업 트리 출처는 `src/app/support/inquiries/new/_components/InquiryFormContent.tsx`, `src/components/common/atoms/Icon.assets.ts`, `public/images/icon/hoka-attachment-closed.svg`다. 2026-12-08 Codex는 고객센터 PC 1440px와 모바일 390px에서 파일명과 아이콘 사이 12px 및 실제 아이콘 크기 16px를 확인했다. PC Enter 키와 모바일 클릭으로 선택한 파일 한 개가 제거되는 것을 확인했고, 마이페이지 모바일에서도 동일한 배치를 확인했다. 변경 파일 ESLint와 TypeScript 검사를 통과했다.

## 고객센터 PC 글자 크기 (2026-12-08)

공통 사이드바의 `SUPPORT` 제목은 PC 22px Bold, 고객센터 메인 바로가기 `1:1 문의`와 `FAQs` 제목은 PC 20px Bold로 표시한다. [HOKA 디자인 고객센터 검수 주석](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design).

작업 트리 출처는 `src/components/common/layouts/SidebarNavigationLayout.tsx`와 `src/app/support/_components/SupportQuickLinks.tsx`다.

2026-12-08 Codex는 로컬 브라우저 1440px에서 고객센터 메인과 FAQ의 해당 계산값을 확인했다. 390px에서는 PC 사이드바가 숨겨지고 바로가기 제목이 20px Bold로 표시되는 것을 확인했다. 변경 파일 ESLint와 TypeScript 검사를 통과했다.

## 고객센터 운영시간 제목 (2026-12-01)

사용자 브라우저 코멘트에 따라 `/support`의 온라인 스토어 문의와 제품 및 매장 문의는 PC·모바일에서 같은 `운영시간` 제목을 표시한다. 작업 트리 출처는 `src/app/support/_components/SupportContacts.tsx`다.

2026-12-01 Codex 검증에서 `/support`의 로컬 HTML 응답(200)에 `운영시간` 제목이 두 번 표시되는 것을 확인했다. 변경 컴포넌트의 ESLint 검사도 통과했다.

## 고객센터 PC 제목 굵기 (2026-11-27)

PC 고객센터 메인 제목은 36px, `제품 및 매장 문의`와 `온라인 스토어 문의`는 22px로 각각 Bold 700을 적용한다. `SUPPORT` 사이드바 제목은 당시 28px Bold 700이었으며 최신 크기는 [고객센터 PC 글자 크기](#고객센터-pc-글자-크기-2026-12-08)를 따른다. 고객센터 하위 페이지의 주 제목, 문의 작성 양식의 소제목과 매장 목록 이름도 같은 굵기를 사용한다. 출처는 사용자 브라우저 코멘트와 `src/app/support/`, `src/components/support/CustomerCenterLayout.tsx`, `src/components/common/layouts/SidebarNavigationLayout.tsx` 작업 트리다.

로컬 Chromium 1300px에서 메인의 코멘트 4곳, FAQ·공지·문의 목록과 작성·매장 찾기의 변경 제목을 확인했다. 최초 PC 반영 시 390px의 메인 주 제목은 28px/900, 연락처 카드 제목은 22px/900이었다. 후속 모바일 보정에서 해당 제목을 같은 크기의 700으로 바꿨다. FAQ·공지·문의 작성·매장 등 하위 화면 제목과 배송 안내의 해당 소제목에도 적용하며, 모바일 사이드바는 숨김을 유지한다.

## 고객센터 메인 전화 링크 (2026-11-27)

`/support`의 연락처 카드는 기존 플랫폼 상태에 따라 PC에서는 080-960-0456과 1551-0458을 일반 텍스트로, 모바일에서는 통화 링크로 표시한다. 표시값과 링크 주소는 공유 연락처 데이터에서 읽는다. 출처는 사용자 브라우저 코멘트와 `src/app/support/_components/SupportContacts.tsx` 작업 트리다.

Chromium에서 PC 1487px → 모바일 375px → PC 1487px로 전환해 두 번호의 텍스트와 모바일에서만 각각 `tel:0809600456`, `tel:15510458`이 연결되는 것을 확인했다.

## 1:1 문의 주문 상품 조회 영역 (2026-11-09)

Figma `1973:17151`의 미선택 상품 정보 영역은 22px 제목, 검정 60%·14px 안내문, 왼쪽 정렬된 160×48px 보조 버튼 순서다. `InquiryOrderProducts`의 선택 전 상태에 반영했다. 모바일은 기존 36px 버튼 크기를 유지하며 같은 순서로 표시한다. 출처: Figma 디자인 노드와 작업 트리의 `src/app/support/inquiries/new/_components/InquiryFormContent.tsx`; 브라우저에서 데스크탑·390px 모바일 표시를 확인했다.

## 문의 전체 시안 재대조와 반응형 상태 (2026-11-02)

지정 섹션 전체를 재확인해 PC 문의하기 버튼을 제목 오른쪽 36px·12px로 옮기고 모바일 하단 48px 버튼은 유지했다. MO 목록 제목 24px, 첨부 답변/등록 제목 22px, 등록자 라벨 14px, 확인 popup 568px·본문 20px과 주문 조회/선택 표현을 보정했다. 아래 이전 문의 적용 기록 중 PC 하단 문의하기 배치는 이 변경으로 대체한다. [프레임별 출처·14개 상태 URL·검증·OS 선택기 경계](inquiry-design-2026-11-02.md)를 참고한다. PC/MO 같은 상태는 하나의 반응형 URL을 사용하며 별도 iframe이나 플랫폼 링크는 남기지 않는다.

## 공지 상세 하단 구분선 색상 (2026-11-02)

[제공 섹션](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design)의 PC 상세 본문과 모바일은 하단 1px #E9EAEB 경계를 사용한다. 실행에서는 borderBottom 단축 속성이 borderColor를 덮어 currentColor #111111이 표시됐다. `src/app/support/notices/[id]/page.tsx`의 제목·본문 하단 경계를 borderBottomWidth/Style/Color로 분리하고 기존 black.20 토큰을 적용했다. 상단 검정선·목록보기 버튼과 링크, 기존 데이터·요청 계약은 유지한다.

검증: codex/gpt-6, 2026-11-02T07:29:48Z. `/support/notices/2`의 1920px·375px에서 두 하단선이 모두 `1px solid rgb(233, 234, 235)`로 표시됨을 확인했다. PC 상단 2px·모바일 1px 검정선, 목록보기 /support/notices 링크를 확인하고 PC/MO 캡처를 검토했다. 가로 넘침은 없었다. 대상 ESLint·Prettier·Panda 생성이 통과했다. 마크업 인계 지침의 기존 소유권·Panda 표현을 점검했으며 무관한 스타일·서비스 흐름은 변경하지 않았다.

## FAQ 더보기 버튼 시안 보정 (2026-11-02)

[지정 시안](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design)의 PC 버튼·모바일 버튼를 구조와 텍스트로 확인했다. 시안은 높이 40px·검정 1px 테두리·52px 반경, PC 너비 180px·모바일 hug, CTA 14px semibold·카운터 12px regular이며 화살표가 없다. 기존 FaqContent의 plain/text 표현을 Button secondary/short/compact와 loadMore.counter로 교체했다. 표시 건수/전체 건수를 실제 데이터로 전달하므로 현재 기본 fixture는 (10/12)이며 시안의 (1/10)과 구분한다. 기존 클릭·추가 조회·pending·실패 처리는 유지한다. 공용 Button 자체는 변경하지 않았다.

검증: codex/gpt-6, 2026-11-02T07:22:47Z. 브라우저에서 PC root와 실제 테두리 span이 모두 180×40px, 1px inset 검정 경계·52px 반경임을 확인했다. 모바일은 약 108×40px로 내용에 맞춘다. PC/MO 캡처를 검토하고 모바일 더보기 클릭으로 10→12개·버튼 제거를 확인했다. 대상 ESLint·Prettier·Panda·typecheck가 통과했다. 연결된 서버의 pending/실패 요청은 이번 표시 변경에서 실행하지 않았다. 마크업 인계 지침으로 기존 컴포넌트·상태 소유권과 Panda 표현 범위를 점검했다.

## 푸터와 고객센터 운영정보 공유 (2026-11-02)

기존 화면설계서 기준 연락처·운영시간을 `src/data/supportContacts.ts`의 supportContacts/supportContactHours로 옮겼다. /support 연락처와 ShopShell 푸터가 같은 데이터를 읽는다. 푸터에 제품·매장 080-960-0456 및 온라인 1551-0458의 전화 링크, 평일 09:00~18:00·점심 12:00~13:00·토/일/공휴일 휴무를 표시한다. 다른 사업자 정보는 기존 값을 유지한다. 데이터 소유자·사용처의 `[ 개발팀 바인딩 ]` 주석을 함께 갱신했다. 조회 API나 새 상태는 추가하지 않았다.

검증: codex/gpt-6, 2026-11-02T07:22:47Z. 1920px·375px 브라우저에서 푸터의 두 번호와 tel href·운영시간·점심·휴무를 확인했고 clientWidth/scrollWidth는 각각 1905/1905px·360/360px였다. 같은 화면의 /support 연락처는 기존 값과 순서를 보존했다. 대상 ESLint·Prettier·Panda·typecheck가 통과했다. 작업 트리 출처: src/data/supportContacts.ts, src/context/ShopShell.tsx, src/app/support/_components/SupportContacts.tsx, src/app/support/page.tsx.

## 고객센터 운영정보 화면설계서 반영 (2026-11-02)

[화면설계서](https://www.figma.com/design/4cJ1LkWUgme3lklyQ9U8qr/-%EC%9D%B4%EB%9E%9C%EB%93%9C--%ED%99%94%EB%A9%B4%EC%84%A4%EA%B3%84%EC%84%9C-%EC%A0%84%EC%B2%B4%EA%B3%B5%EC%9C%A0)의 고객센터 그룹, 연락처 텍스트을 읽어 `/support`에 적용했다. 앞선 디자인 시안의 상충하는 예시 번호와 기존 연락처 유지 결정은 이번 사용자 지정 설계서 기준으로 대체한다.

| 항목 | 반영값 |
| --- | --- |
| 제품 및 매장 문의 | 080-960-0456 / tel:0809600456 |
| 온라인 스토어 문의 | 1551-0458 / tel:15510458 |
| 두 채널 운영시간 | 평일 09:00~18:00 |
| 점심시간 | 12:00~13:00 |
| 휴무 | 토,일요일 및 공휴일 |

제품·매장 A/S 안내, 온라인 주문/배송 및 반품 안내와 온라인 1:1 문의 권장 문구도 반영했다. 기존 호카/호카 키즈 라벨과 디자인 배치, 문의·FAQ 링크를 유지한다. 작업 트리 출처: `src/app/support/_components/SupportContacts.tsx`. 해당 소유자의 `[ 개발팀 바인딩 ]` 주석에 고정 표시 자료와 운영정보 갱신 책임을 기록했다. 실시간 운영 시스템·전화 연결 성공 여부를 검증한 것은 아니다.

검증: codex/gpt-6, 2026-11-02T07:11:59Z. 1920px·375px 브라우저에서 두 번호·tel href·운영/점심/휴무·권장 문구를 확인하고 캡처를 검토했다. 각각 clientWidth/scrollWidth 1905/1905px·360/360px로 가로 넘침이 없었다. 대상 ESLint·Prettier·Panda 생성·typecheck가 통과했다. 마크업 인계 지침에 따라 기존 컴포넌트 소유권과 PC/MO 표현·일반 전화 링크를 점검했으며 API나 서비스 흐름을 추가하지 않았다.

## 고객센터 Sidebar 메뉴 순서 (2026-11-02)

[제공 시안](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design)의 구조화된 메뉴 텍스트 순서를 확인했다. `src/app/support/support.navigation.ts`에서 사이즈 가이드를 온라인 회원등급 안내 다음으로 이동했다. 나머지 항목의 순서·문구·href·그룹 및 기존 공용 Sidebar 표현은 유지한다.

검증: codex/gpt-6, 2026-11-02T07:04:25Z. 1920px 브라우저의 `/support`, `/support/size-guide`에서 전체 10개 항목 순서·href 및 각 활성 항목의 aria-current를 확인했다. 375px 전환 후 사이즈 가이드 제목 표시를 확인했다. 대상 ESLint가 통과했고 Prettier로 형식을 정리했다. 새 서비스 계약·컴포넌트·스타일은 추가하지 않았다.

## 공지사항 Figma 재적용 (2026-11-02)

지정 섹션의 PC 목록·상세, 모바일 목록·상세를 확인했다. PC 목록에 2px 상단선과 1px 하단선을 가진 제목/등록일 헤더(상하 16px)와 목록 앞 8px 간격을 추가했다. 본문 844px과 기존 행의 PC 최소 74px·모바일 최소 58px 구조를 유지하며, 긴 제목은 잘라내지 않고 행이 늘어난다. 목록 제목은 기존 heading10으로 16px/600/1.2를 사용한다. 더보기는 테두리 없는 버튼과 20px 영역 안의 기존 13px chevron SVG, 현재 목록에서 남은 건수로 표시하고 기존 추가 조회·실패 표시를 유지한다. 고정 예시의 문구·날짜·건수와 운영 연결 context는 바꾸지 않는다.[^notices-figma]

상세 제목은 heading9으로 PC 20px·모바일 16px/600, 날짜는 영문 body4(14px/400), 본문은 기존 14px·문단 간격 16px·상하 24px/좌우 8px을 사용한다. 모바일 상세 제목 앞 간격은 32px, 본문 최소 높이는 354px, 두 화면의 하단 여백은 72px이다. 기존 목록보기 버튼은 PC 180px·모바일 전체 폭/높이 48px을 유지한다. 시안의 회원가입 설명은 예시 제목과 내용이 일치하지 않아 기존 프로모션 본문 fixture를 유지하며, 외부 사이트의 가입 URL을 서비스 동작으로 이식하지 않았다.

검증: Panda 생성·공지 경로 ESLint·변경 TSX Prettier·최종 전체 타입 검사 통과. 1920px PC의 본문 844px/행 74px/상세 제목 20px·600/목록보기 180×48px, 375px 모바일의 제목 22px·900/목록 제목 16px·600/행 58px/상세 본문 354px/목록보기 328×48px를 DOM으로 확인했다. 두 플랫폼의 목록→상세 링크와 가로 넘침 없음을 확인했다. 모바일은 hydration 후 platform-mobile을 기다려 측정했으며 Windows 스크롤바로 clientWidth가 360px여서 본문 328px이다(시안은 343px). 실제 제목 글리프는 Pretendard Black/SemiBold이며, 날짜 글리프의 내부 이름 `.`은 로드된 hoka 400 face와 TheFutureHOKA-Regular.woff2의 생성 자산 해시 일치로 연결했다. 캡처 시간 초과로 최종 스크린샷 시각 대조는 완료하지 못했다. 전체 lint:fix는 범위 밖 FindAccountContent의 css·가입 완료 Stack 미사용 import 2건으로 실패했다. 첫 타입 검사의 동시 작업 중 TermsDocument weight 오류는 최종 재검사에서 사라졌다. Next production build는 다른 빌드가 실행 중이라는 잠금으로 완료하지 못했고 Storybook 빌드는 실행하지 않았다.

모바일 목록보기 복귀 뒤 더보기로 10건→11건이 표시되고 더보기 버튼이 사라지며 가로 넘침이 없음을 추가 확인했다. 기존 외부 서비스 데이터·실패/재시도 계약은 변경하지 않았고 이번에는 실제 서버 요청으로 검증하지 않았다. `git diff --check`와 OKF 작업 트리 매핑 검사 `pendingDocs(false)`도 통과했다.

최종 재검증(2026-11-02): 두 URL을 1920px PC·375px 모바일로 전체 페이지 캡처해 지정 네 프레임과 시각 비교했다. 이 과정에서 기존 `pb: '18!'`가 18px로 출력되는 문제를 발견해 `72px!`로 수정하고 실제 72px을 확인했다. 굵은 FontAwesome 화살표는 기존 얇은 chevron SVG로 교체했다. 보정 후 네 화면의 캡처를 확인했으며, 목록/상세 제목·선·간격과 48px 버튼을 대조했다. 시안의 모바일 상태바 유무, 공통 홍보 배너 50px, Windows 스크롤바, 서로 다른 제목/본문 fixture 및 목록 건수 때문에 절대 좌표·페이지 높이는 다르다. 이 차이를 없애기 위한 운영 데이터나 공통 헤더/푸터 변경은 하지 않았다. 최종 작업 트리 Next production build(타입 검사·119개 정적 페이지 생성 포함), Panda 생성과 공지 파일 ESLint·Prettier를 통과했다. 앞 문단의 캡처·빌드 미완료는 초기 검사 이력이며 이 재검증으로 해소했다. Storybook build와 실제 서버 요청 검증은 이번 재검증에서도 수행하지 않았다.

[^notices-figma]: 2026-11-02 확인한 [공지사항 섹션](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design)의 구조·스타일·PNG. 모바일 상세는 제목 간격/영문 날짜/354px 본문을 가진를 기준으로 삼았으며, 24px 제목 간격을 가진 이전 상세와 구분한다.

커밋 선별 범위: 사용자가 작업 전부터 있던 선행 변경을 제외하도록 지정했다. 따라서 공지 목록 헤더·제목 variant·더보기와 상세 제목 variant·영문 날짜·모바일 제목 앞 32px 및 본문 최소 354px, 직접 관련 문서만 선별한다. 선행 공지 모바일 제목 22px·목록 가로 배치·회색 선/날짜·breadcrumb 정리와 공통 className 전달은 포함하지 않는다. 해당 className에 의존하는 하단 72px 지정 두 줄도 미스테이징 상태로 보존한다. 위 스크린샷과 Next build는 선행 변경을 포함한 완성 작업 트리의 검증이며 선별 커밋만의 화면과 구분한다.

## FAQ Figma 적용 (2026-11-02)

지정 섹션 안의 PC, 모바일 기본와 답변 펼침을 구조·수치로 확인했다.[^faq-section-figma] 변경 소유자는 `src/app/support/faq/_components/FaqContent.tsx`이며 기존 동시 작업의 답변 문단·초기 펼침·카테고리 간격 변경을 보존했다.

PC 제목 아래 간격 32px와 검색 영역 상단 24px, 검색창 590×56px, 카테고리 아래 32px, 질문 20px/600/24px를 적용한다. 모바일 제목은 HOKA 22px/900, 검색 앞 32px, 질문은 Pretendard 16px/600/19.2px이며 Q는 17px 고정 폭의 HOKA 20px이다. 답변은 기존 #F7F7F9·24px 16px 패딩·14px 본문을 유지한다. 검색 아이콘은 기존 SearchField 기본 모드로 PC 오른쪽·모바일 왼쪽에 배치하고 모바일 placeholder는 #777777이다. 질문 화살표는 24px 영역 안의 16px 아이콘으로 보정했다. 하단은 로컬 footer의 plain Button으로 `더 보기 (전체 건수)`와 chevron을 표시하고 PC 40px·모바일 24px 앞 간격을 둔다. 공통 컴포넌트 기본값은 변경하지 않는다.

시안의 반복 질문·건수 16을 운영 데이터로 복사하지 않고 기존 FAQ fixture와 실제 totalCount를 표시한다. SupportContentContext.faq의 검색 결과·추가 조회 책임을 보존하며 추가 조회 중 버튼은 중복 실행을 막는다. 서버 검색·실패·재시도·응답 교체 자체는 이번 디자인 변경의 검증 대상이 아니다.

> 2026-11-05 현행화: `SupportContentContext.faq`은(는) 2026-11-02 [전체 화면 퍼블리싱 인계](state.md#전체-화면-퍼블리싱-인계-2026-11-02)에서 제거됐다. 현재는 준비된 표시 데이터와 로컬 UI 조작만 있으며 연결 경계는 [데이터 바인딩](data-binding.md#현재-연결-경계-2026-11-05)을 따른다.

2026-11-02 Codex 실행 확인: PC 1920px/clientWidth 1905px의 본문 844px·질문 20px/600/24px, 모바일 375px/clientWidth 360px의 제목 22px·검색 높이 56px·질문 16px/600·답변 14px 및 양쪽 가로 넘침 없음을 DOM으로 확인했다. 실제 질문 글리프는 Pretendard SemiBold였다. 영문 제목의 실제 글리프 내부 이름은 `.`이지만 --font-hoka의 hoka 900 normal face가 참조한 TheFutureHOKA_Black.2cswp60rr-lan.woff2와 public/fonts/TheFutureHOKA-Black.woff2의 SHA256이 같아 제공 파일과 연결했다. 모바일 답변 펼침·검색 결과 없음·상품정보 탭, 더 보기로 10→12건 표시와 버튼 제거를 확인했다.

[^faq-section-figma]: [사용자가 지정한 FAQ 섹션](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design), 2026-11-02 확인. 별도 디자인 시스템 파일의 지정 노드는 존재하지 않아 그 라이브러리를 이번 수치의 근거로 사용하지 않았다.

답변 문단 서식의 출처는 `src/app/support/faq/faq.data.ts`다. 최종 Storybook production build도 통과했으며 의존 패키지의 모듈 지시문·청크 크기 관련 경고는 남아 있다. PC/MO의 `/support/faq/preview-no-results` 직접 진입에서 검색 결과 없음 표시를 확인했다. 사용자가 FAQ 두 파일의 기존 관련 변경을 함께 커밋하도록 승인했으며 다른 고객지원 화면과 공통 컴포넌트 변경은 커밋 대상에서 제외한다.

최종 확인(2026-11-02): 앞선 타입 오류·빌드 잠금은 재검사에서 해소됐다. 전체 타입 검사, 최종 화살표/placeholder 수정 이후의 Next production build(119개 정적 경로), 변경 파일 ESLint·Prettier 및 Panda 생성을 통과했다. PC 1920px와 모바일 375px의 기본·답변 펼침 실행 이미지를 로컬에 저장하고 해당 Figma PNG와 시각 대조를 완료했다. 캡처에서 발견한 화살표 크기를 16px로 보정했으며 모바일 placeholder도 원본의 #777777에 맞췄다. 공통 홍보 배너와 시안의 iPhone status bar, Windows scrollbar 15px, 기존 fixture의 서로 다른 질문·12건과 시안의 반복 문구·16건 때문에 절대 y좌표·줄바꿈·전체 화면 높이는 다르다. 이 차이를 픽셀 일치로 주장하지 않으며 공통 헤더/푸터·사이드 메뉴·데이터 내용 변경으로 확대하지 않았다. 검증은 공유 작업 트리에서 실행했으며 다른 화면의 미커밋 변경도 함께 존재했다.

## 지정 고객센터 섹션 간격·타이포 보정 (2026-11-02)

지정 섹션의 PC과 모바일을 확인했다. 이번 기준은 아래 이전 섹션 기록보다 우선한다. 본문 844px과 연락처 카드 표현은 유지하고 제목/설명 간격을 PC 16px·모바일 24px, 헤더/카드 간격을 56px·40px, 연락처/하단 안내 간격을 32px·8px로 보정했다. 하단 제목은 Pretendard PC 20px/600·모바일 20px/700, 행간 24px이다. 52px 열 간격 중앙에 구분선을 두고 각 열을 같은 폭으로 배치했다. 모바일 첫 연락처 카드는 최소 322px에서 내용에 따라 확장한다.

하단 안내는 라우트 전용 `SupportQuickLinks.tsx`로 옮겼다. 기존 문의 작성·FAQ 링크와 운영 전화번호를 보존하며 새 서비스 계약·상태 URL은 추가하지 않았다. 시안의 PC/모바일 전화번호는 상이하므로 운영번호 변경의 근거로 쓰지 않는다. 디자인 시스템 별도 파일에서는 요청 노드를 찾지 못해 이번 규격은 지정 화면의 스타일·컴포넌트 참조를 근거로 삼았다.

Codex는 1920px·375px viewport에서 본문/카드 위치와 크기, 하단 제목 굵기, 40px 버튼 및 링크를 DOM으로 확인했다. Windows 스크롤바를 제외한 clientWidth는 1905px·360px이며 가로 넘침은 없었다. 모바일 첫 카드 높이는 322px, PC 본문은 844px, 하단 두 열은 각 363px이다. 실제 제목 글리프가 Pretendard Black을 사용하는 것도 확인했다. 캡처는 시간 초과 또는 검정 이미지로 실패하여 시각 대조를 완료하지 못했다. 전체 lint:fix는 범위 밖 로그인·가입 완료의 미사용 import 2건, 타입 검사는 동시 작업 중인 SupportTabs·AfterSalesContent 오류로 실패했다. 변경한 세 TSX의 ESLint·Prettier와 Panda 생성, git diff --check는 통과했다. Next.js 프로덕션 컴파일은 성공했으나 후속 전체 타입 검사는 범위 밖 SizeGuidePanel의 중복 JSX 속성과 TermsDocument의 normal weight 오류로 실패했다. 실행 중인 다른 채팅의 변경은 보존했다.

사용자 첨부 이미지를 시각적 비교 자료로 사용했다. 이미지 안의 문구는 작업 지시로 취급하지 않았다. 기존 시연 데이터와 법률·운영 안내 문구는 유지하며 표현과 화면 구성을 조정했다.[^support-references]

## 고객센터 메인 갱신 (2026-10-22)

최신 Figma 웹과 모바일에 맞춰 고객센터 메인에는 연락처 카드 두 개만 표시한다. 카드에는 기존 운영 전화번호를 유지하고 운영시간 정보를 함께 넣었다. 데스크톱은 카드 안에서 설명과 연락처를 가로로 배치하고, 모바일은 세로로 쌓는다. 연락처와 운영시간 묶음 사이 간격은 PC 52px·모바일 32px이다. 공지·FAQ 미리보기 및 별도 아이콘은 제거하며 해당 기능은 기존 독립 페이지에 남긴다. 출처는 Figma 고객센터 메인 시안과 `SupportPage.tsx`, `SupportContacts.tsx`, `SupportContactCard.tsx`다.

## 화면별 차이

| 화면      | 확인한 차이와 반영                                                                                                                                                                                            |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 공통      | PC 사이드 메뉴 제목을 `SUPPORT`로 변경했다. PageFrame의 공통 폭·Breadcrumb·모바일 여백을 재사용한다.                                                                                                          |
| FAQ       | 제목 아래의 불필요한 구분선을 제거하고 검색·카테고리 아래 질문 목록에 검정 구분선을 배치했다. 카테고리는 회색 채움형으로 맞췄다. 검색·필터·더보기·단일 펼침 동작을 유지한다.                                  |
| 공지      | PC는 단일 아코디언을 유지하고 중복 구분선을 제거했다. 모바일은 시안처럼 상세 경로로 이동하는 링크 목록과 전체 폭 목록보기 버튼을 사용한다. 공용 데이터로 제목·날짜를 맞추고 상세 화면에서 경로의 id를 읽는다. |
| 문의      | 읽기 화면의 첨부파일 목록·미리보기와 회색 답변 패널을 구성했다. 고객 정보는 dt/dd로 표현하고 PC 열 간격·패딩을 조정했다. 등록 폼의 필수값·파일 개수/크기/확장자 검사와 취소 확인을 유지한다.                  |
| 매장      | 제목과 탭 사이의 추가 구분선을 제거했다. 모바일 지도 높이를 174px에서 240px로 조정하고 이미지 종횡비를 유지한다. 지역 탭·길찾기 펼침·빈 지역 안내를 유지한다.                                                 |
| 배송/반품 | 기존 세 개 탭과 패널이 시안 구성을 충족해 유지했다. 단일 자식 Stack만 제거했다.                                                                                                                               |
| 세탁      | 신발·의류/용품 탭과 안내 내용을 유지하고 번호별 제목·목록을 CareInstructions로 분리했다.                                                                                                                      |
| 약관      | 제목 아래 추가 구분선을 제거하고 약관 표시·시행일 팝업을 TermsDocument로 분리했다. 약관/개인정보 탭의 URL 상태와 날짜 선택 동작을 유지한다.                                                                   |

## 재사용과 책임

- `ContentSection`·`ContentHeader`가 제목과 관련 콘텐츠, `PageActionButton`이 페이지 하단 액션을 담당한다. 세탁 안내도 기본 title/headerProps 계약을 사용한다.
- `InquiryReadAttachments`는 기능 내부 파일 목록·선택 상태를 소유한다. 미리보기는 공통 `SingleActionDialog`와 `Carousel`을 조합해 닫기·포커스·슬라이드 선택을 재사용한다. 실제 이미지 URL이 없는 시연 자료는 이미지/PDF 자리표시자로 표현한다.
- `StoreMapPreview`는 표시 영역만 분리한다. 기존 지도 샘플 이미지를 사용하며 실제 지도 API나 경로 안내 연동은 추가하지 않았다.
- `TermsDocument`는 시행일 선택값을, 기능 내부 `TermsDateSelect`는 시행일 Popover/Radio 표시와 열림 상태를 소유하고 페이지는 탭/URL만 소유한다. 기존 Base UI Popover/Radio 계약을 유지했다. 새 공용 원자 컴포넌트나 의존성을 추가하지 않았다.
- `InquiryNewPage`의 native form과 파일 input/button/link는 제출·파일 선택·탐색 의미를 보존한다. 스타일은 TSX의 Panda CSS/JSX를 사용한다. 실제 저장·업로드 API 연결 범위는 바뀌지 않는다.

## 검증 기록

2026-10-20 Codex가 다음을 확인했다. 사람의 디자인 승인이나 전체 픽셀 일치를 의미하지 않는다.

- Panda 생성, 타입 검사, 변경된 TypeScript/TSX ESLint, Next production build, Storybook production build가 통과했다.
- 기존 App Router manifest 테스트 2개와 git diff --check를 통과했다. pendingDocs(false)는 누락 문서가 없었다.
- production Storybook에서 PC FAQ와 375px 모바일 FAQ·문의·매장 화면을 캡처했다. 모바일 지도 비율과 첨부 팝업의 확인 버튼 정렬을 확인했다.
- 모바일 공지 링크가 각각 `/support/notices/1`, `/support/notices/2`를 가리키는 Storybook 검사를 실행했다. 첨부 미리보기 열기/닫기 뒤 파일 버튼 포커스 복원 검사와 약관 날짜 선택/Escape 검사도 실행했으며 해당 페이지의 브라우저 오류 로그가 없었다.
- 수동 UI 조작으로 첨부 세 번째 슬라이드 선택, 신발→의류/용품 전환, 배송/반품 세 탭, 문의 빈 등록의 필수값 오류와 입력 후 오류 해제·글자 수를 확인했다.
- PC 답변 완료 Storybook 상태를 추가했다. 업로드 서버·실제 파일 내용·지도 API·실제 공지 데이터·유효한 문의의 서버 저장은 기존 시연 범위 밖이므로 검증하지 않았다.

관련 문서: [컴포넌트와 스타일](ui.md), [필드 구성](form-fields.md), [라우팅](routing.md).

[^support-references]: 2026-10-20 사용자 첨부 이미지 7종. 원본 식별자는 fd7bd0bc(FAQ), 69f6a951(공지), 630eba5c(문의), 546187c1(매장), 958ad7fb(배송), 42ddada8(세탁), 4bfa3188(약관)이다. 로컬 Temp 원본은 영구 저장소 자산으로 가정하지 않는다.

## 顧客센터 메인 Figma 재적용 (2026-11-02)

사용자 지정 섹션의 PC·모바일을 재확인했다. 2026-10-22의 “연락처 카드 두 개만 표시” 기록은 현재 시안과 다르며, 하단 1:1 문의·FAQs 안내와 바로가기 버튼을 함께 표시하는 구성으로 대체한다.

본문 844px, 연락처 배경 #F7F7F9, 카드 사이 및 하단 안내 앞 간격 8px, 연락처 내부 PC 52px·모바일 32px 간격을 적용한다. 하단은 #E9EAEB 테두리와 구분선, PC 가로 2열/모바일 세로 배치, 32px 외곽 패딩(모바일 좌우는 항목별 16px), 40px Secondary Short 버튼을 사용한다. 제목은 기존 PC 36px·모바일 28px, 연락처 제목은 22px를 유지한다. 숫자와 TEL은 기존 HOKA 영문 body 타입, 안내는 일반 굵기로 표시한다. 공통 레이아웃·네비게이션 순서·상단 배너·헤더·푸터는 이 변경의 대상이 아니다.

운영 전화번호는 기존 고객상담실 080-665-5552·온라인 스토어 080-2225-6660과 각 tel 링크를 유지한다. 시안의 PC 온라인 번호와 모바일 공통 번호는 서로 달라 운영정보 확정 근거로 사용하지 않는다. 이 값은 고정 표시 자료이며 실제 BO/API 연동은 구현하지 않았다. 기존 문의 작성 /support/inquiries/new와 FAQ /support/faq 이동을 유지한다. 연결 주석은 페이지에 둔다.

Codex 검증: Panda 생성·타입 검사 통과. 1920px 및 375px viewport에서 본문/카드·버튼·폰트 계산값과 가로 넘침 없음을 DOM으로 확인했다. Windows 세로 스크롤바 15px 때문에 각각 clientWidth 1905px·360px이며, 앱 공통 홍보 배너와 모바일 status bar 차이가 있어 시안의 절대 y좌표와 구분한다. 제목 실제 글리프는 Pretendard Black으로 확인했다. 이미지 캡처는 시간 초과 또는 검정 이미지로 실패하여 최종 스크린샷의 시각 대조는 완료하지 못했다. 전체 lint:fix는 기존 로그인 FindAccountContent의 css·가입 완료의 Stack 미사용 import 2건으로 실패했으며 범위 밖 소스는 수정하지 않았다. PC/MO Storybook 검증은 신규 하단 제목과 링크 계약에 맞춰 갱신했다.

## 약관 Figma 재적용 (2026-11-02)

사용자 지정 [약관 섹션](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design)의 PC 개인정보, 모바일 이용약관·개인정보을 기준으로 `/support/terms`와 `?tab=privacy`의 표시를 보정했다. 이 섹션에는 별도 PC 이용약관 프레임이 없어 PC 개인정보의 공통 구조를 재사용한다.

제목과 탭 사이 PC 40px·MO 24px, 탭 높이 PC 40px·MO 32px, 탭과 시행일 사이 PC 40px·MO 24px, 시행일과 본문 사이 16px을 적용한다. PC 탭 인스턴스 외곽 40px·내부 그룹 42px의 차이는 외곽 크기를 기준으로 구현한다. 탭·날짜는 Pretendard 16px/400, 제목은 기존 PC 36px·MO 22px/900을 유지한다. PC 본문 좌우 16px 들여쓰기를 제거해 탭과 같은 844px 폭으로 표시하고, 회색 본문 높이 PC 407px·MO 404px은 유지한다. 개인정보 하단 안내는 12px/#777777, 본문과의 간격은 PC 16px·MO 12px이다. 모바일 하단 여백은 이 라우트에서만 64px로 적용한다.

`SupportTabs`의 명시적인 `terms` variant로 높이·글자 굵기를 지정한다. 기본/guide/scrollable 및 다른 고객지원 variant의 계약은 유지한다. `TermsDocument`의 기존 버전 선택과 `SupportContentContext.terms` 연결, URL tab 전환·뒤로/앞으로 탐색은 변경하지 않는다. 본문의 회색 약관내용은 시안과 기존 미연결 표시 자료이며 실제 법률 문서나 API 구현을 뜻하지 않는다.

> 2026-11-05 현행화: `SupportContentContext.terms`은(는) 2026-11-02 [전체 화면 퍼블리싱 인계](state.md#전체-화면-퍼블리싱-인계-2026-11-02)에서 제거됐다. 현재는 준비된 표시 데이터와 로컬 UI 조작만 있으며 연결 경계는 [데이터 바인딩](data-binding.md#현재-연결-경계-2026-11-05)을 따른다.

작업 트리 출처: `src/app/support/terms/page.tsx`, `src/app/support/terms/_components/TermsDocument.tsx`, `src/components/common/molecules/SupportTabs.tsx`.

2026-11-02 Codex 검증: 변경 파일 ESLint·Prettier, Panda 생성, 타입 검사, Next production build(119개 정적 경로), `git diff --check`를 통과했다. 작업 트리 전체의 `pendingDocs(false)`는 누락 없음이었다. 전체 `lint:fix`는 기존 로그인 FindAccountContent의 css·가입 완료의 Stack 미사용 import 2건으로 중단되었으며 이 소스는 수정하지 않았다.

브라우저에서 두 URL의 탭 전환·뒤로/앞으로 탐색, 시행일 변경, Escape 닫기와 트리거 포커스 복원을 확인했다. 1920px PC 본문 844×407px·탭 40px, 375px MO 제목 22px·탭 32px·본문 높이 404px과 하단 안내 12px/#777777·12px 간격, 하단 여백 64px을 DOM 계산값으로 확인했다. 양쪽 가로 넘침은 없다. Windows 세로 스크롤바 15px 때문에 PC clientWidth는 1905px, MO는 360px이며, 공통 홍보 배너와 모바일 status bar 차이를 시안 절대 좌표와 구분한다. 실제 글리프는 제목 Pretendard Black·탭 Pretendard Regular였고, 시행일에 `language="ko"`를 지정한 뒤 숫자도 Pretendard Regular임을 확인했다. Storybook의 명시적 WEB/Mobile 기본 약관에서 각각 탭 40/32px·본문 높이 407/404px을 확인했다. 기존 회색 표시 자료와 BO 본문 연결은 유지하며 새 서비스 계약 검증 대상은 없다.

Figma 모바일 프레임 PNG는 확인했으나 실행 화면의 스크린샷 캡처는 시간 초과로 실패했다. 따라서 DOM·실제 폰트 검증과 별개로 최종 스크린샷 시각 대조는 완료하지 못했다. 별도 PC 이용약관 시안, 실제 운영 약관 본문과 서버 조회는 이번 작업에서 제공·검증되지 않았다.

## 문의 목록·등록 Figma 적용 (2026-11-02)

지정 섹션의 PC 빈 목록·접수·답변와 모바일 빈 목록·답변, PC/MO 등록를 확인했다. 본문 844px, 제목 PC 36px·MO 22px은 기존 소유자를 유지한다. 모바일 빈 목록 설명은 14px, 문의 있는 목록·등록 설명은 16px로 프레임별 차이를 유지한다.[^inquiries-section-figma]

목록 제목/설명부터 구분선까지 PC 32px·MO 16px, 빈 영역 높이는 PC 약 427px(203px 상하 패딩과 20.8px 텍스트)·MO 190px로 맞췄다. 203px 패딩은 구현에서 427px 최소 높이로 표현한다. 목록 항목마다 article을 두고 16px 상하 여백과 #E9EAEB 구분선을 적용하며 첫/마지막 여백은 목록 소유자가 맡는다. PC 상태 배지와 제목은 가로, MO는 세로이며 간격은 8px이다. 질문/답변 본문은 14px, Q/A는 기존 HOKA 영문 폰트 20px 일반 굵기를 사용한다. 답변 패널은 #F7F7F9, PC 24px 30px·MO 16px 패딩이다. 목록 fixture는 기존 대기 1건과 완료 1건을 유지하므로 시안의 행 개수·문장 길이와 구분한다.

등록자 정보는 PC 16px·MO 값 14px의 일반 굵기를 사용한다. 내용 입력은 100px textarea와 내부 글자 수 표시를 유지하고, 필드 패딩 12px·내부 간격 8px로 조정했다. 파일 첨부 제목은 PC 20px·MO 16px이며, 취소/등록 버튼은 PC 각 180×48px·MO 가변 2열 48px이다. 유의사항은 위쪽 20px 패딩·제목 14px 일반·본문 12px 및 시안의 네 번째 환불계좌 안내를 추가한다. 목록 하단 버튼 앞 간격은 PC 48px·MO 24px이다. 공통 고객센터 레이아웃·폰트 등록·전역 플랫폼은 이번 변경의 대상이 아니다.

기존 InquiryDataContext와 입력/파일 선택/검증/주문 조회/답변 펼침/첨부 미리보기 계약은 변경하지 않았다. 실제 API 연결은 기존 통합 소유자의 책임이며 시안 문구가 서비스 구현을 의미하지 않는다. 등록/오류 상태가 동일 표현 부품을 사용하므로 기존 오류 URL도 시각 변경을 공유한다.

> 2026-11-05 현행화: `InquiryDataContext`은(는) 2026-11-02 [전체 화면 퍼블리싱 인계](state.md#전체-화면-퍼블리싱-인계-2026-11-02)에서 제거됐다. 현재는 준비된 표시 데이터와 로컬 UI 조작만 있으며 연결 경계는 [데이터 바인딩](data-binding.md#현재-연결-경계-2026-11-05)을 따른다.

Codex 검증(2026-11-02): Panda 생성·최종 타입 검사·문의 소스 ESLint/Prettier·Storybook production build·diff 공백 검사 통과. PC 1920px의 본문 844px·180×48px 버튼, MO 375px의 빈 영역 190px·설명 Empty 14px/List 16px·100px textarea·48px 버튼과 가로 넘침 없음을 실행 DOM으로 확인했다. Windows 세로 스크롤바 때문에 clientWidth는 각각 1905px·360px, MO 본문은 328px이다. 앱 공통 홍보 배너·Figma status bar·fixture 문장 길이 차이는 화면 절대 위치와 구분한다. 모바일 목록 답변 접기/펼치기를 확인했고 제목의 실제 글리프는 Pretendard Black으로 확인했다. 공유 개발 서버에서 범위 밖 size-guide의 shoeSizes export 빌드 오류가 나타나 후반 PC/MO 확인은 빌드한 Storybook의 명시 플랫폼을 사용했다. 스크린샷은 capture 시간 초과로 실패하여 최종 렌더 이미지와 Figma의 시각 대조는 완료하지 못했다. 전체 lint 및 lint:fix는 기존 find-account의 css·signup/complete의 Stack 미사용 import 2건으로 실패했다. Next production build와 실제 API 요청 검증은 수행하지 않았다. OKF staged check는 통과했으며 index는 비어 있고 pendingDocs(false)는 누락이 없다.

[^inquiries-section-figma]: 사용자 지정 Figma 문의 섹션과 위의 PC/MO 자식 프레임. 2026-11-02 구조·레이아웃·텍스트 스타일과 PC 답변/MO 등록 PNG를 확인했다.

## 세탁 및 손질 안내 Figma 적용 (2026-11-02)

사용자 지정 섹션의 PC 신발·의류용품, 모바일 신발·의류용품을 기준으로 반영했다.[^care-section-figma] 화면 파일과 별도 디자인 시스템 파일의 읽기 접근을 각각 확인했으며 이 화면의 관측값을 전역 토큰으로 승격하지 않았다.

- PC 본문 844px, 제목 36px/모바일 22px, 제목→탭 40px/24px, 탭 높이 42px/32px, 탭→패널 40px/24px를 적용한다. 본문 좌우 패딩은 8px이며 신발 소개 위 패딩은 16px이다.
- 신발 요약은 PC 3열·열 간격 40px, 모바일 3묶음 세로·묶음 간격 10px이다. 요약 항목 간격은 4px, 신발 소개/상세 영역 간격은 PC 32px·모바일 40px이다. 소재 요약은 시안의 문구이며 대응하는 상세 설명이 없는 항목을 임의로 작성하거나 클릭 링크로 만들지 않았다.
- 소제목은 16px·600·19.2px 행간, 본문은 14px·400·18.2px·#4D4D4D이다. 의류 소개는 PC 12px·모바일 14px이다. 기존 Pretendard face와 Typography를 재사용한다. 기본 제목색은 기존 공통 text-primary(#111)를 유지한다.
- 의류 소개·가죽이 젖었을 때 안내·공통 주의사항 3개를 고정 표시 데이터에 추가했다. 신발 상세 10개 섹션과 순차 번호를 유지한다. 시안 데이터의 반복 1. 표기와 명백한 오타를 그대로 복제하지 않는다.
- CareContent는 라우트 전용 소개/본문 조합을 소유한다. CareInstructions의 care 옵션은 항목 간격 10px·패딩 0·하이픈을 사용하며 상품 상세의 default 옵션(16px 간격·기존 패딩·가운뎃점)을 보존한다. SupportTabs의 care 옵션만 해당 높이·밑줄·패널 여백을 사용한다. 기존 tabs의 값과 Base UI 키보드 계약을 유지한다.

Codex 브라우저 검증(2026-11-02): 1920px 및 375px에서 두 탭의 선택·10개/3개 섹션·공통 주의사항 표시, 방향키 후 Enter 선택, 42px/32px 탭 높이, 14px/18.2px/#4D4D4D 계산 스타일을 확인했다. 제목의 실제 글리프 폰트는 Pretendard Black이었다. Windows 스크롤바 15px로 clientWidth는 1905px·360px이며 가로 넘침은 없었다. 시안에는 없는 공통 홍보 배너와 모바일 status bar 유무 때문에 절대 y좌표를 동일하다고 보지 않는다. 브라우저 캡처는 Page.captureScreenshot 시간 초과로 실패하여 최종 이미지 대조는 미완료다. 원격 요청이나 BO 연동은 구현·검증하지 않았다.

[^care-section-figma]: 사용자 제공 Figma 세탁 및 손질 안내 섹션 https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design (2026-11-02 확인).

검사 기록: 변경 파일 ESLint, Panda 생성, Storybook production build, git diff --check 및 OKF pendingDocs(false)의 누락 없음 확인을 수행했다. 기존 WEB/Mobile Storybook에서 탭 높이 42px/32px과 의류 공통 주의사항 표시를 확인했다. 전체 lint:fix는 범위 밖 FindAccountContent의 css, signup/complete의 Stack, AfterSalesContent의 ButtonLink 미사용 import로 실패했다. 전체 타입 검사는 범위 밖 TermsDocument.tsx:51의 weight="normal" 타입 오류 1건으로 실패했다. Next production build는 다른 next build 프로세스가 실행 중이라는 잠금 오류로 완료하지 못했다. 다른 채팅의 변경과 index는 보존했으며 이 기록은 전체 저장소의 검증 통과를 의미하지 않는다.

## 배송 및 반품안내 Figma 적용 (2026-11-02)

디자인 출처는 [지정 배송 및 반품안내 섹션](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design)이며, PC과 MO을 읽었다. PC 본문 844px, 제목 36px/900·MO 22px/900, 탭 PC 42px·MO 32px, 소제목 16px/600, 본문 14px/18.2px, 반품처 배경 #F7F7F9와 PC 36px·MO 24px 16px 32px 패딩을 적용했다. 본문과 카드는 기존 route-private AfterSalesContent가 소유하고 SupportTabs의 shipping-returns 옵션으로 기존 탭 사용처를 보존한다. 제목→탭 간격은 PC 40px·MO 24px, 탭→배송 안내는 PC 12px·MO 24px다.

세 패널은 배송 안내 → 반품 안내(절차) → 상품 반품안내(반품처·유의 사항·바로가기)로 연결한다. 원본 프레임마다 두 번째/세 번째 탭 문구가 반품 주의사항·상품 반품안내 등으로 달라, 화면 이동 중 명칭이 바뀌지 않도록 본문에 맞춰 통일했다. 반품 절차의 PC 4~6번은 환불→요청 확인→물류센터 도착, MO는 물류센터 도착→요청 확인→환불로 서로 다르며 각 시안 순서를 유지했다. 이 차이는 실제 업무 정책 확정이나 서비스 상태를 의미하지 않는다.

2026-12-23 박규진 기획자 요청에 따라 반품처 전화번호를 1551-0458로 변경했다. 운영시간과 주소는 기존 시안을 유지한다. 기존 1:1 문의·FAQ·주문조회 경로를 ButtonLink로 연결한다. 서버 조회·반품 신청·배송비 계산은 구현하지 않았고, 운영정보 연결 소유자와 요청 경계는 page의 [ 개발팀 바인딩 ] 주석에 기록했다.

검증: 브라우저 PC 1600px에서 본문 844px, 제목 36px/900, 소제목 16px/600, 본문 14px/18.2px와 탭 42px를 실측했다. MO viewport 375px(스크롤바 제외 clientWidth 360px)에서 제목 22px·탭 32px와 모바일 절차 순서를 확인했다. PNG 캡처는 브라우저 Page.captureScreenshot 시간 초과로 완료하지 못했으므로 이미지 대조 완료로 간주하지 않는다. Panda 생성은 통과했다.

작업 트리 출처: src/app/support/after-sales/page.tsx, src/app/support/after-sales/_components/AfterSalesContent.tsx, src/components/common/molecules/SupportTabs.tsx.

추가 검사: 변경한 세 TSX의 ESLint와 git diff --check를 통과했다. 공유 SupportTabs의 동시 변경은 보존했다.

## 공통 더보기·표 재사용 (2026-11-02)

공지/FAQ의 footer 배치와 PC/MO 여백은 기존 소비자에 남기고, 버튼 내부 문구·숫자·아이콘 조합은 Button.loadMore의 appearance=text로 통합했다. 공지는 남은 건수와 inline 본문, FAQ는 전체 건수와 별도 한글/숫자 타이포를 유지한다. 서버 목록·pending/error·추가 조회 소유권은 바뀌지 않았다. 사이즈 표도 DataTable.striped로 재사용한다. [공통 옵션과 검증](ui.md#빈-상태더보기표-공통-컴포넌트-복원-2026-11-02)을 참고한다.

작업 트리 출처: `src/components/common/atoms/Button.tsx`, `src/components/common/atoms/DataTable.tsx`, `src/app/support/notices/_components/NoticesContent.tsx`, `src/app/support/faq/_components/FaqContent.tsx`, `src/app/support/size-guide/_components/SizeGuidePanel.tsx`. 검토: codex/gpt-6, 2026-11-02T04:46:17Z.

## 공통 전체 대조 후 구성 (2026-11-02)

고객센터/반품 연락처와 빠른 링크·공지 제목/작성일은 ContentHeader/ContentSection을, 문의 고객 정보는 DescriptionList를 재사용한다. FAQ·문의 목록의 빈 상태는 EmptyState, 문의 첨부 오류는 StatusMessage를 사용하며 기존 준비 데이터·조회 조건·문구·PC/MO 간격·time 의미를 유지한다. [전체 공통 판단과 검증](common-reuse-audit.md)을 참고한다.

전수 대조 검토: codex/gpt-6, 2026-11-02T05:57:28Z. 미커밋 변경 출처는 [조사표](common-reuse-audit.md)의 working_tree_sources에 기록한다.


## 배송·반품과 관리 안내 최신 시안 반영 (2026-11-19)

[고객센터 디자인](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design)의 배송·반품 3개 상태와 관리 안내 2개 상태를 확인했다. 이전 2026-11-02 기록의 수치·문구·절차 차이보다 이번 관측값이 우선한다. 탭은 PC54/MO44px, 본문 PC16px/24px·MO14px/21px, 소제목 PC20px/700·MO16px/600이다. 본문844px과 기존 제목·플랫폼 소유권은 유지한다.

배송안내와 반품 주의 문구를 최신화하고 주의사항→반품처→빠른 링크 순서를 적용했다. 반품 절차는 두 플랫폼 모두 물류센터 도착→확인→환불의6개 STEP 카드이며 #F7F7F9·padding24px 16px·카드gap8px, PC가로/MO세로로 표시한다. URL의 shipping/product-returns/return-cautions 값은 유지하고 마지막 탭 문구를 반품 주의사항으로 맞췄다.

관리 안내는 고객센터 전용 care.data.ts에 최신 신발10개·의류용품3개 안내를 둔다. 상품 상세가 사용하는 기존 shoeCareSections는 변경하지 않았다. 요약은 PC3열·padding24px 16px·열gap40px, MO세로·padding16px 8px·gap10px 및1px #E9EAEB 테두리다. 요약의 밑줄 링크는 실제 본문 앵커로 연결한다. CareInstructions의 care 표시만 본문 크기와 PC16/MO10px 항목 간격·PC12/MO8px 제목 간격을 적용하고 default는 유지한다. 신규 서비스 요청이나 데이터 계약은 추가하지 않았다.

실제 검증: PC1920/MO375에서5개 탭 직접 진입·본문 폭·타이포·탭 높이와 가로 넘침 없음, 반품 카드 배경/패딩/배치, 탭 클릭·방향키 후 Enter의 URL 전환,10개 앵커 대상 존재를 확인했다. PC반품/MO신발 실행 스크린샷을 원본 이미지와 대조했다. 제목 실제 글리프의 Pretendard Black을 확인했다. 모바일은 hydration 완료 후 측정했고 Windows scrollbar15px로 clientWidth360px인 점과 공통 홍보배너 차이를 구분한다. 타입·대상 ESLint/Prettier·Panda·소스그래프 생성 통과. hoka-markup-handoff 기준의 기존 소유권·Panda primitive·반응형·URL/Suspense·표시 fixture 경계를 검토했다. 실서비스 API는 검증 대상이 아니다.

최종 추가 확인: 모바일 신발 요약의 세로 배치·padding16px 8px·1px #E9EAEB·본문14px·소제목600·가로 넘침 없음을 계산값과 스크린샷으로 확인했다. 두 화면의 모바일 탭은 본문 좌우16px 바깥까지 확장한다. production build는164개 정적 페이지 생성까지 통과했다. 이후 모바일 요약 flexDirection과 탭 가로 확장·링크 장식의 스타일 수정은 대상 lint/format·Panda와 실행 화면으로 확인했고 전체 build는 재실행하지 않았다.


## 배송·반품 탭과 연락처 표시 보정 (2026-11-19)

사용자 화면 코멘트를 우선해 shipping-returns의 선택 탭만700, 미선택400으로 표시한다. 지정 PC 탭의 구조화 데이터는 공통16px/400을 반환했으며 선택 굵기는 사용자 지정 보정값이다. STEP1~6 라벨·운영시간09:00~18:00·TEL.전화번호 전체는500이며 설명 본문400은 유지한다. 반품처 전화 1551-0458은 usePlatform의 mobile일 때만 밑줄과 tel:15510458 링크를 제공하고 PC에서는 일반 텍스트로 표시한다. 데이터·쿼리·탭 상태 소유자는 유지한다.

PC1461/MO375에서 선택700·미선택400, 탭 전환 후 굵기 이동과 STEP6개500/본문400을 계산값으로 확인했다. 대상 ESLint/Prettier·TypeScript 검사를 수행했고 관련 Panda 스타일을 생성했다. hoka-markup-handoff 기준으로 기존 공통 옵션의 범위·Typography·플랫폼 소유권과 단일 표시 트리를 점검했다. 전체 build는 이번 보정 후 실행하지 않았다. 출처: 사용자 화면 코멘트, [배송·반품 시안](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design), 작업 트리 src/components/common/molecules/SupportTabs.tsx와 src/app/support/after-sales/_components/AfterSalesContent.tsx.

추가 실행 확인: PC1297→MO375→PC1297 리사이즈에서 전화번호 표시 유지·모바일만 밑줄/tel 링크·PC 링크 제거와 운영시간500을 확인했다.

전화번호500도 PC1297/MO375/PC1297 전환에서 계산값으로 확인했다. 전화 연결의 실제 OS 다이얼러 실행은 수행하지 않았다.


## 신발 관리 요약 가운데점 표기 (2026-11-19)

사용자 화면 코멘트에 따라 CareContent의 요약10개 항목 앞 하이픈을 HTML &middot; 엔티티로 바꿔 가운데점(·)을 표시한다. 본문 관리 지침의 하이픈·요약 링크·문구·PC3열/MO세로 배치는 유지한다. 작업 트리 출처: src/app/support/care/_components/CareContent.tsx.

PC1398/MO375에서10개 요약 기호가 모두·이고 모든 앵커 대상이 존재함을 실행 확인했다. 대상 ESLint를 통과했고 Prettier를 적용했다. 텍스트 변경이므로 전체 타입·Panda·빌드는 재실행하지 않았다.


## 고객지원 공통 선택 탭·관리 소제목 굵기 (2026-11-19)

사용자 공통 적용 요청에 따라 shipping-returns 한정 선택 굵기를 제거하고 SupportTabs 목록의 active 탭과 표시 span에700을 적용했다. care·shipping-returns·terms·guide·default·scrollable 모두 같은 선택 규칙을 사용한다. 미선택 굵기와 타이포·높이·밑줄·쿼리·키보드 계약은 유지한다. scrollable의 기존800은700으로 통일한다. 관리 안내 CareInstructions는 care 옵션의 번호 소제목만500으로 표시하며 신발10개·의류용품3개가 공유한다. 상품 상세가 사용하는 default 스타일은 유지한다. 출처: 사용자 화면 코멘트와 작업 트리 src/components/common/molecules/SupportTabs.tsx, src/components/care-guide/CareInstructions.tsx.


## 관리 목록의 CSS 가운데점 (2026-11-19)

사용자 요청에 따라 CareContent 요약 li와 CareInstructions care 본문 li의 ::before가 가운데점(·)을 표시한다. 문자열 앞 하이픈·HTML 엔티티와 care 전용 별도 기호 span은 제거했다. 기존 Flex/Stack/HStack·ul/li 의미와 PC3열/MO세로·본문 들여쓰기는 유지하며 flex gap으로 줄바꿈의 시작선을 맞춘다. marker는 PC16/24px·MO14/21px, text-subtle색·flexShrink0이다. 번호 소제목500과 본문400은 유지하고 상품 상세 default의 기존 기호는 변경하지 않았다. 이전 엔티티 적용 기록보다 이 구현이 우선한다. 출처: 사용자 화면 코멘트 및 [관리 안내 시안](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design), 작업 트리 CareContent.tsx·CareInstructions.tsx.

검증: PC1398/MO375에서 care·shipping-returns·terms·guide의 선택700/미선택400과 care 탭 전환을 확인했다. 신발10개·의류용품3개 소제목500 및 요약/본문 ::before 가운데점·24/21px 행간·가로 넘침 없음을 확인했고 모바일 신발 스크린샷을 검토했다. 대상 ESLint/Prettier·TypeScript·Panda를 수행했다. default는 publishing-guide 사용처가 있으며 이번 실행 검증에는 포함하지 않았다. scrollable은 실제 라우트 소비자가 없어 코드 분기로 검토했다. hoka-markup-handoff 기준의 소유권·Panda primitive·목록 의미·기본 옵션과 상품 상세 계약 보존을 확인했다. 전체 build는 재실행하지 않았다.


## 관리 안내 앵커의 헤더 여백 (2026-11-19)

요약 링크를 눌렀을 때 고정 헤더가 번호 소제목을 가리는 문제를 CareInstructions의 care 옵션 앵커 대상에서 수정했다. scrollMarginTop은 calc(var(--layout-site-header-height) + 16px)이며 기존 공통 헤더 높이PC88/MO52px를 사용한다. native hash 링크·URL·표시 트리·키보드 계약은 유지하고 JS 스크롤이나 공통 헤더 변경은 추가하지 않았다. default 옵션에는 적용하지 않는다. 출처: 사용자 화면 코멘트, 작업 트리 src/components/care-guide/CareInstructions.tsx·기존 src/styles/global.scss의 헤더 변수.

실제 검증: PC1398px에서 첫/여섯 번째 링크 클릭 후 대상top104px, MO631/375px에서top68px를 확인했다. 각각 헤더88/52px 아래16px 여백으로 제목이 노출된다. 대상 ESLint·Panda 생성 통과, Prettier 적용. hoka-markup-handoff 기준으로 기존 native fragment·플랫폼 변수·옵션 범위를 점검했다. 텍스트/스타일 보정 이후 전체 빌드·타입은 재실행하지 않았다.

## 온라인 회원등급 안내와 공유 본문 (2026-11-19)

고객센터 `/support/member-benefits`의 작업 중 문구를 제거하고 제공된 PC1920·MO375 온라인 회원등급 안내 시안을 반영했다. 사용자 후속 지시에 따라 로그인 고객은 제목 아래에 마이페이지와 같은 개인 등급·구매금액·진행률을 표시한다. 비로그인 고객은 개인 요약 없이 등급 안내·공통 혜택만 본다. RUNNER 무료 반품 쿠폰은 시안 간 차이보다 최신 사용자 코멘트를 우선해 두 화면 PC/MO 모두 `무료 반품 쿠폰 1장 (*연 1회 지급)`으로 통일했다.

두 경로는 `MembershipRewards` 하나의 본문을 사용한다. `MembershipRewards`가 개인 요약·등급 배지·진행률·등급 3종·공통 혜택 4종을 소유하며 내부 보조 컴포넌트를 같은 모듈에 둔다. 마이페이지와 고객센터의 제목·좌측 탐색·breadcrumb은 각 기존 프레임이 유지한다. 고객센터 `_components/MemberBenefitsContent`는 셸의 현재 로그인 표시를 showSummary에 전달하는 라우트 연결 소유자다.

시안 수치: PC 본문844px, 제목36px/900·등급 제목28px/900, 등급 행 padding40px/56px와 badge72px(ELITE)·72×70px(ADVANCED)·63×72px(RUNNER), 조건20px/행간150%, 혜택16px/행간150%. MO 본문343px(375px 화면의 좌우16px), 등급 제목22px, 조건16px·혜택14px/행간150%, badge48px·48×46px·42×48px, 세로 목록의 위·행 하단 가로선 1px #E9EAEB, 공통 혜택은 아래 2026-11-26 개정 시안을 따른다. 현재 두 경로는 [마이페이지 회원등급 PC·모바일 시안 규격](ui.md#마이페이지-회원등급-pc모바일-디자인-2026-11-27)을 함께 적용한다. 위 수치는 11월 19일 시안 기준이다.

공개 표시 계약: summary는 개인 요약의 현재 props이고 benefits는 등급 조건·공통 혜택의 현재 props다. 생략하면 공유 고정 예시를 사용한다. showSummary는 기본 true이며 고객센터만 로그인 표시 상태를 명시적으로 전달한다. 기존 마이페이지 loading/error 직접 URL과 display 입력은 유지한다. 실제 인증·정책/개인 등급 API·쿠폰 지급·금액 계산은 구현하지 않았다.

출처: [온라인 회원등급 안내 PC·모바일 시안](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design), 현재 사용자 화면 코멘트, 위 working_tree_sources의 작업 트리. Codex 작성·검토, 2026-11-19.

로그인 전후 고정 상태: `/support/member-benefits?preview=logged-out`과 `?preview=logged-in`을 IA213의 별도 STATE 링크로 노출한다. 기본 경로는 셸의 현재 표시 상태를 따르고, 두 preview는 인증 상태를 바꾸지 않은 채 개인 요약 노출만 고정한다. 쿼리는 `useSearchParams`로 읽으며 기존 루트 Suspense 경계를 유지한다.

검증(2026-11-19, Codex): PC1920·MO375에서 두 로그인 경로의 공통 본문이 텍스트·크기·상대 위치·글자/행간/간격 계산값까지 동일함을 확인했다. 로그인 전후 query 4개 조합의 개인 요약 유무·RUNNER 확정 문구·가로 overflow 없음, IA213의 기본 및 로그인 전/후 링크를 확인했다. PC·MO에서 로컬 로그아웃 확인 후 클라이언트 탐색한 기본 고객센터의 개인 요약 숨김과 혜택 유지를 확인했다. 기존 마이페이지 로딩·오류 안내도 확인했다. Pretendard Black 실제 글리프 폰트를 확인했고 영문은 로드된 HOKA 자산을 사용한다(브라우저 내부 폰트명은 점으로 보고됨). 대상 ESLint·Prettier·전체 TypeScript·Panda·소스 그래프·프로덕션 빌드(164개 정적 페이지 생성)를 통과했다. 전체 lint는 실행하지 않았다. 실제 인증/등급 조회 API는 미연결이다.


## 재대조에서 확인한 미수정 차이 (2026-11-19)

사용자의 확인 요청에 따라5개 탭의PC/MO 총10개 상태를 원본 구조와 렌더 이미지·실행 계산값으로 재대조했으며 이 단계에서는 코드를 수정하지 않았다. 현재 커밋은 시안 완전 일치를 의미하지 않는다.

- 두 화면 PC탭 문구는 현재20px/30px이며 시안16px/24px와 다르다.
- PC배송 둘째 문단의 휴일 안내 앞 줄바꿈이 추가되어 있고 모바일 STEP2 괄호 안내 앞 줄바꿈이 빠져 있다. 모바일 절차 제목 아래 간격은 현재12px/시안16px다.
- 모바일 반품처는 현재 전화→접수처→운영시간이며 시안은 전화→운영시간→접수처다. PC주소·점심시간 글자는 현재16px/시안14px다.
- 반품 주의사항 하위 불릿은 현재 하이픈이며 시안은 가운데점이다.
- 모바일 바로가기 제목/설명 간격은 현재모두8px이며 시안은 문의/FAQ12px·주문조회2px다. 버튼 문구는 현재14px/700/21px이며 시안14px/400/18.2px다.
- 모바일 신발 요약은 현재#4D4D4D이며 시안은#000000이다.

이미 사용자 확정으로 보정한 선택700·소제목/STEP/전화/운영시간500·모바일 전용 전화 링크·CSS가운데점·헤더+16px 앵커 여백은 유지한다. 위 차이의 추가 수정은 이번 커밋 요청 범위에 포함하지 않는다.


## 재검수 차이 전체 보정과 고객센터 LNB 높이 통일 (2026-11-19)

사용자 승인으로 바로 위 재대조의 미수정9개 항목을 수정했다. 이전 미수정 목록은 발견 당시 이력이며 현행 계약은 이 항목이 우선한다.

- care/shipping-returns PC탭을16px/24px로 맞추고 선택700·미선택400은 유지했다.
- 배송의 휴일 안내 앞 줄바꿈은 모바일에서만 표시한다. STEP2 괄호 안내도 모바일에서만 줄바꿈하고 절차 소제목 아래gap16px을 적용했다.
- 반품처의 모바일 DOM 읽기 순서를 전화→운영시간→접수처로 맞추며 PC는전화/접수처→운영시간2열을 유지한다. 주소·점심시간14px, 휴일12px과 모바일 제목/정보gap8px을 적용했다. 전화·운영시간500 및 모바일 전용tel링크는 유지한다.
- 반품 주의 하위 목록은li::before 가운데점·16/24px와MO14/21px로 맞추며 내부 배송비 설명의하이픈은 유지한다.
- 모바일 바로가기 제목/설명 간격은 문의·FAQ12px/주문조회2px이다. 세 버튼의 실제 문구는14px/400/18.2px로 지역 소유자의클래스에서만 보정하며 공통Button 기본값은 유지한다.
- 모바일 신발 요약의 문구와가운데점을#000000으로 맞추고 PC#4D4D4D·기존링크·헤더+16px 앵커여백은 유지한다.

후속 사용자 코멘트의LNB 높이 차이는공통SideNavigation support옵션의본문행간상속(1.3/1.5)과선택border2px·Grid stretch가 원인이었다. support aside에서만행간변수를1.5로 고정하고alignSelf=start로자연높이를 유지한다. 선택선은inset shadow로표시하여행높이에 영향을주지 않는다. 다른 appearance와모바일숨김·활성링크·URL은 유지한다.

출처: 사용자 재검수 수정 지시·LNB 화면 코멘트, [고객센터 시안](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design), 작업 트리 AfterSalesContent.tsx·CareContent.tsx·SupportTabs.tsx·SidebarNavigationLayout.tsx. 서비스API·외부표시데이터계약은변경하지 않았다.


최종 실행 검증: PC viewport1935/client1920과MO390/client375에서5개탭 총10개 상태를직접열어계산값과스크린샷을대조했다. 추가MO375/client360에서도전화링크·순서·카드간격·버튼400/18.2px·검정요약색과가로넘침없음을확인했다. LNB는PC1253px의/support·size-guide·after-sales·care·faq·notices·member-benefits7개경로에서각행46px·행간30px·nav676px·aside750px와동일y좌표를확인했다. MO631에서는support aside가display:none이고PC복귀시같은높이를유지한다. 실제LNB링크이동·관리탭방향키/Enter·앵커top68px도확인했다.

대상ESLint/Prettier·전체TypeScript·Panda·소스그래프·production build(정적페이지164개)·git diff공백검사와OKF미갱신문서없음을확인했다. 마지막hoka-markup-handoff검토에서기존Panda구조·HTML목록·공통옵션기본값·플랫폼/포커스·표시데이터/서비스책임을유지함을확인했다. 공통헤더·모바일플랫폼기준·서비스API는수정하지않았다. 전화앱실행이나운영서버연동은검증하지않았다.

- 모바일 FAQ 카테고리 탭은 화면 양쪽 끝까지 스크롤되며, 첫 탭 앞과 마지막 탭 뒤에 16px 여백을 둔다.

- 공통 `FilterTabs`는 모바일에서 탭이 가로로 넘칠 때 선택한 항목을 가운데 방향으로 스크롤한다. 움직임 줄이기 설정에서는 즉시 이동하며 FAQ도 같은 동작을 사용한다.

## 회원 공통 혜택 개정 (2026-11-26)

마이페이지 회원등급과 고객센터 온라인 회원등급 안내는 같은 쿠폰 목록을 표시한다. PC는 2열로 정렬하고 각 행에 하단 구분선과 60px 세로 구분선을 둔다. 모바일은 제목 아래 16px부터 한 열로 배치한다. 카드는 최소 높이 128px, 안쪽 여백 24px, 카드 간격 12px이다. 각 쿠폰명 앞에는 공통 티켓 아이콘을 20px로 표시한다. 쿠폰명은 PC 20px Medium, 모바일 16px Bold, 설명은 모두 14px Regular다.

출처는 [회원 공통 혜택 시안](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql)과 `src/components/membership/MembershipRewards.tsx`다.

## 고객센터 UI 검수 (2026-11-30)

1:1 문의 목록에서 Q/A는 Bold, 문의 제목은 18px Medium, 문의·답변 본문은 16px Regular로 표시한다. 고객센터 1:1 문의 유의사항은 항상 펼쳐진 목록으로 제공한다. 작성자 정보는 PC 라벨과 값 열 사이 88px을 적용한다. 선택 상품 카드의 주문일은 PC 20px와 모바일 16px, 주문번호·상품코드 라벨은 PC 16px와 모바일 14px Medium 계열로 구분한다.

배송 및 반품안내와 세탁 및 손질안내의 본문 제목은 PC 20px/700, 모바일 16px/600을 적용한다. 고객센터 온라인 회원등급 안내의 PC ‘등급 안내’를 Bold(700)로 변경했다. ‘HOKA 회원 공통 혜택’도 Bold(700)를 사용한다. 출처는 [HOKA 디자인 파일](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql)의 고객센터 검수 보드와 아래 작업 트리다.

Codex가 2026-11-30 KST에 PC 1440px·모바일 390px에서 문의 제목 18px/500과 Q/A 700, 유의사항 목록 표시, 작성자 정보의 열 간격 88px/8px, 문의 유형 오류 문구 #CC0000을 확인했다. 배송 안내 제목, 탭 선택 700/미선택 400, 주문 선택 후 상품코드 라벨도 확인했다. 사이즈 차트의 재검수와 상품 반품 절차 제목의 지정값은 다음 기록을 따른다. [사이즈 차트 헤더 경계선](ui.md#사이즈-차트-헤더-경계선-2026-11-30) · [상품 반품 절차 제목](routing.md#상품-반품-절차-제목-2026-11-30).
