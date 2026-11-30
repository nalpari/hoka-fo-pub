---
type: Reference
title: '1:1 문의 시안과 반응형 상태 연결'
description: '문의 목록·등록·팝업·주문 조회의 변경 수치와 상태별 직접 URL을 설명한다.'
tags: [support, inquiry, figma, responsive, preview]
status: draft
updated: '2026-11-30T19:13:52+09:00'
generated:
  by: codex/gpt-6
  at: '2026-11-02T08:15:31Z'
source_revision: 506365ca81d802d077674897101c0f7974d8fed2
working_tree_sources:
  - src/app/support/inquiries/inquiryPreviews.ts
  - src/app/support/inquiries/[preview]/page.tsx
  - src/app/support/inquiries/new/[preview]/page.tsx
  - src/app/support/inquiries/new/order-products/preview-custom/page.tsx
  - src/app/support/inquiries/new/order-products/page.tsx
  - src/components/common/molecules/DateRangeSearch.tsx
  - src/components/common/layouts/ModalDialog.recipe.tsx
  - src/components/support/InquiryCautions.tsx
  - src/app/support/inquiries/_components/InquiryListLayout.tsx
  - src/app/support/inquiries/_components/InquiryListContent.tsx
  - src/app/support/inquiries/_components/InquiryListPreview.tsx
  - src/app/support/inquiries/page.tsx
  - src/app/support/inquiries/new/_components/InquiryFormLayout.tsx
  - src/app/support/inquiries/new/_components/InquiryFormContent.tsx
  - src/app/support/inquiries/new/_components/InquiryFormStatePreview.tsx
  - src/app/support/inquiries/new/order-products/_components/InquiryOrderLookup.tsx
  - src/app/support/inquiries/new/page.tsx
  - src/app/screen-index/screenConnections.ts
  - src/app/screen-index/sourceGraph.generated.json
sources:
  - id: inquiry-design
    resource: https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design
    title: '1:1 문의 섹션'
---

# 1:1 문의 시안과 반응형 상태 연결

사용자가 지정한 섹션 전체의 구조·텍스트·폰트·버튼 수치를 읽었다. PC/MO 제품 화면·팝업 24개와 OS 파일선택 참고 프레임 1개를 구분한다. 타이포 변경 안내과 표시용 도형은 제품 화면이 아니다. PC/MO가 같은 상태이면 하나의 반응형 URL을 사용한다. 시안 프레임 수를 맞추려고 플랫폼별 URL이나 고정 viewport iframe을 만들지 않는다. 초기의 플랫폼별 링크·iframe은 사용자 정정에 따라 제거했다.[^inquiry-design]

## 반영한 표현

| 책임 | 시안 → 구현 |
| --- | --- |
| PC 목록 문의하기 | 제목/설명 오른쪽, 검정 채움 36px·12px semibold. 하단 중복 버튼은 PC에서 숨긴다. |
| 모바일 목록 문의하기 | 유의사항 아래 전체 폭·48px·16px semibold를 유지한다. |
| 페이지 제목 | PC 36px. MO 목록 24px, 첨부 답변·문의 등록은 22px을 각각 기존 제목 owner의 표시 옵션으로 적용한다. |
| 등록자 정보 | PC 16px, MO 라벨·값 14px. 실제 customer prop/context 값을 읽는 소유권은 유지한다. |
| 취소·주문 미선택 안내 | PC 568px·모바일 가용 폭 popup, 제목 16px·본문 20px, 흰 제목 영역·#E9EAEB 경계. 확인/취소는 PC 160×40px. |
| 주문 조회 전 버튼 | 검정 채움에서 테두리형으로 변경. PC 160×48px, MO 내용 너비·36px·14px. |
| 선택한 주문 정보 | 상품 정보 제목, 날짜 16px bold, 주문번호·코드 14px, 삭제 액션. 상품변경은 카드 아래 왼쪽 36px·12px. |
| 모바일 주문 조회 | 공통 ModalDialog fullscreen을 사용해 닫기·focus·Escape를 유지한다. 안내 14/12px, 기간 탭 14px·4px 간격, 날짜/주문번호 세로 배치, 40px 테두리 더보기를 적용한다. |
| 첨부 표시 | 기존 첨부 모달·캐러셀 owner에 초기 index만 전달한다. 폼 첨부 이름은 12px·40px 자리 표시 thumbnail이며 실제 파일 미리보기 URL을 만들지 않는다. |

문의/답변 본문 14px, Q/A HOKA 영문 20px, 배지 12px, 문의 제목 16px semibold, 유의사항 14/12px은 기존 표현을 유지한다. 기본 데모의 상품·날짜·운영 정보는 덮어쓰지 않으며 시안의 예시 이름·이미지·사업자 값과 구분한다. 시안 상태의 빈 File 객체는 파일명 확인용이며 업로드 자료가 아니다.

## 상태·직접 URL·IA 연결

목록은 IA 210, 등록은 IA 211의 기존 route·Storybook 연결을 유지하고 `previewRoutes`에 상태만 추가했다. 기존 187/189 연결에도 같은 상태 데이터가 적용된다. 기본·오류·빈 조회·첨부 오류 URL은 재사용했다. 시안 24개는 아래 14개 반응형 상태로 대응하며, 기존 누적 문의 목록과 추가 첨부 오류 예시는 별도로 유지한다.

| 상태 | 시안 확인 플랫폼 | URL |
| --- | --- | --- |
| 문의 없음 | PC / MO | `/support/inquiries` |
| 접수완료 | PC / MO | `/support/inquiries/preview-pending` |
| 답변완료 | PC / MO | `/support/inquiries/preview-answered` |
| 접수완료·첨부 | PC | `/support/inquiries/preview-pending-attachments` |
| 답변완료·첨부 | MO | `/support/inquiries/preview-attachments` |
| 첨부 미리보기 | PC / MO | `/support/inquiries/preview-attachment` |
| 문의등록 | PC / MO | `/support/inquiries/new` |
| 입력 오류 | PC / MO | `/support/inquiries/new/preview-error` |
| 작성 취소 | PC / MO | `/support/inquiries/new/preview-cancel` |
| 주문 미선택 안내 | PC / MO | `/support/inquiries/new/preview-order-required` |
| 주문 조회 전 | PC / MO | `/support/inquiries/new/preview-order-lookup` |
| 주문 선택 후 | PC / MO | `/support/inquiries/new/preview-order-selected` |
| 주문 조회 | PC / MO | `/support/inquiries/new/order-products` |
| 조회 기간 직접설정 | MO | `/support/inquiries/new/order-products/preview-custom` |

시안는 모바일 OS의 사진/파일 선택 메뉴 참고다. 앱에서 OS 메뉴 모양을 복제하거나 자동으로 띄우는 별도 화면을 만들지 않는다. 문의 등록 화면의 파일찾기 클릭이 실제 기기의 선택기를 연다. Windows 브라우저로 iOS 메뉴 자체를 검증했다고 기록하지 않는다.

## 상태와 데이터 소유권

InquiryListPreview와 InquiryFormStatePreview는 준비 fixture와 초기 popup/선택 상태를 공유한다. 기본 InquiryDataContext의 조회·late data·pending/error/retry·제출 payload·성공 대기·실패 시 입력 보존은 유지한다. InquiryOrderLookup의 preview.period만 고정 자료를 사용해 조회·선택 복원·저장을 건너뛴다. 기본 경로의 주문 조회/선택 복원과 반환 계약은 변경하지 않았다. 실제 재고·가격·업로드 API를 추가하지 않았다.

> 2026-11-05 현행화: `InquiryDataContext`은(는) 2026-11-02 [전체 화면 퍼블리싱 인계](state.md#전체-화면-퍼블리싱-인계-2026-11-02)에서 제거됐다. 현재는 준비된 표시 데이터와 로컬 UI 조작만 있으며 연결 경계는 [데이터 바인딩](data-binding.md#현재-연결-경계-2026-11-05)을 따른다. 미리보기 시나리오는 `InquiryPreviewContext`가 선택한다.

## 검증

- 최종 반응형 URL 14개를 1920px·375px에서 각각 직접 열어 28개 확인이 통과했다. runtime error·iframe·가로 overflow는 모두 없었다. IA SUPPORT 영역의 실제 링크에서 PC/MO 접두사와 이전 디자인별 URL이 남지 않았음을 확인했다.
- `/support/inquiries/preview-attachment`의 같은 URL에서 popup을 연 채 1920→375px로 전환해 열린 상태와 568px→가용 모바일 폭을 확인했다. `/support/inquiries/new/preview-order-selected`는 입력한 제목을 유지하며 375→1920px로 전환됐고 iframe은 없었다.
- 1920px·375px에서 PC 제목 36px, MO 목록 24px/등록 22px, MO 등록자 라벨 14px, PC popup 568px·본문 20px을 실측하고 주요 목록·등록·선택·popup·조회 캡처를 검토했다.
- 주문 첫 항목 선택 후 4개 상품 선택, 하나 해제 후 3개 유지, 직접설정 전환·date input 2개, Escape 닫기와 5개 문의 목록의 답변 접기를 확인했다.
- 실제 제목 글리프는 CSS font 검사에서 `Pretendard-Black` webfont로 확인했다. 대상 ESLint/Prettier·Panda·타입 검사와 경로 통합 후 Next production build가 통과했다. Storybook production build도 통과했으며 의존성 use-client directive 경고가 있었다. 전체 Storybook play 실행을 의미하지 않는다.
- 실서비스 API·업로드·실기기 OS 파일 메뉴는 검증하지 않았다. 마크업 인계의 기존 owner·wrapper·Panda·페이지 진입점과 반응형 지침을 검토했으며, 별도 서비스 경량화나 인증/저장 삭제로 범위를 확대하지 않았다.

[^inquiry-design]: 사용자 제공 Figma 섹션과 그 하위 제품 화면·팝업. 시안 가이드와 OS 참고 UI는 제품 화면 수와 구분한다.

## 2026-11-05 주문 상품 조회 모달

[PC](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design)과 [MO](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design)의 중앙·전체 화면 구성과 하단 액션을 적용했다. 현재 조회는 준비된 주문 fixture를 사용하며 문의 폼은 선택 결과만 로컬로 반영한다. 화면의 주문번호·날짜·상품 이미지에는 기존 fixture를 사용한다. 출처는 `InquiryOrderLookup.tsx`, `InquiryFormStatePreview.tsx`, `InquiryFormContent.tsx`, `inquiryOrders.data.ts` 작업 트리다.

### 모바일 주문 상품 조회 간격 보완

375px 시안 기준으로 제목 바 56px, 본문 여백 24px 16px 64px, 주요 구간 간격 32px, 결과 건수와 목록 간격 8px을 적용했다. 조회 기간 탭은 37px, 하단 액션은 48px이며 버튼은 본문과 함께 스크롤한다. 기본 조회 미리보기만 첫 상품을 미리 선택한다. 출처는 `InquiryOrderLookup.tsx`와 `order-products/page.tsx` 작업 트리다.

## 1:1 문의 IA 상태 재검수 (2026-11-30)

지정된 1:1 문의 섹션의 제품 프레임 29개는 PC·모바일을 합쳐 다음 15개 반응형 상태로 연결한다. 시안의 완료 표시 도형은 상태 수에 포함하지 않는다. 출처는 [HOKA 디자인 파일](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql)의 1:1 문의 섹션과 `inquiryPreviews.ts`, `screenConnections.ts`, 조회 미리보기 작업 트리다.

| 상태 | 확인 경로 |
| --- | --- |
| 문의 없음 | `/support/inquiries` |
| 접수완료 | `/support/inquiries/preview-pending` |
| 답변완료 | `/support/inquiries/preview-answered` |
| 답변완료 · 첨부파일 | `/support/inquiries/preview-answered-attachments` |
| 답변완료 · 첨부파일 및 주문상품 | `/support/inquiries/preview-attachments` |
| 첨부파일 미리보기 | `/support/inquiries/preview-attachment` |
| 문의 등록 | `/support/inquiries/new` |
| 입력 오류 | `/support/inquiries/new/preview-error` |
| 주문상품 조회 전 | `/support/inquiries/new/preview-order-lookup` |
| 주문상품 선택 후 | `/support/inquiries/new/preview-order-selected` |
| 주문 상품 조회 · 1년 | `/support/inquiries/new/order-products` |
| 주문 상품 조회 · 직접설정 | `/support/inquiries/new/order-products/preview-custom` |
| 첨부 방법 선택 (모바일) | `/support/inquiries/new/preview-attachment-picker` |
| 작성 취소 안내 | `/support/inquiries/new/preview-cancel` |
| 주문 선택 안내 | `/support/inquiries/new/preview-order-required` |

첨부만 있는 답변완료 경로를 기존 목록 동적 진입점에 추가했다. 주문상품이 포함된 기존 경로에는 그 내용이 드러나는 라벨을 적용했다. 두 조회 미리보기에서는 첫 상품을 선택하며, 각각 1년과 직접설정을 초기 기간으로 사용한다. 미리보기의 날짜 입력과 조회는 직접설정에서 표시한다. 기본 문의 화면에서 직접 여는 조회 팝업의 초기 기간은 기존 직접설정을 사용한다. IA 187·210 목록과 189·211 등록 연결은 같은 상태 정의를 재사용한다. 문의 혼합 목록, 접수완료 첨부, 첨부 오류 3개, 조회 내역 없음의 기존 경로도 제공한다.

Codex가 IA 구조도에 표시된 21개 경로를 PC 1548px·모바일 390px에서 각각 열었다. 첨부 두 상태의 주문상품 포함 여부와 조회 두 상태의 기간·날짜 필드·상품 선택을 확인했다.

## 1:1 문의 PC·모바일 스타일 재검수 (2026-11-30)

| 영역 | 적용 규격 |
| --- | --- |
| 목록·등록 공통 제목 | PC 36px·모바일 22px Bold |
| 문의 목록 | Q/A PC 22px·모바일 20px Bold. 질문 제목 18/16px Medium, 질문·답변 본문 16/14px Regular. 질문 헤더와 답변의 열 간격 12px. 목록 구분선 #E9EAEB |
| 첨부 목록 | 모바일 첨부 라벨 13px Regular, 주문 날짜 14px Medium. 첨부·주문 영역 구분선 #E9EAEB |
| 등록 폼 | 고객정보 열 간격 PC 88px·모바일 8px. 문의 유형 기본 외곽선 1px #000, 오류 외곽선 2px #C00. 제목·내용 필드 기본 #B3B3B3, 오류 #C00 |
| 등록 폼 첨부·상품 정보 | 파일 첨부 제목 PC 22px Black·모바일 16px Semibold. 모바일 상품 정보 제목 16px Semibold |
| 유의사항 | 제목 14px Bold, 본문 PC 14px·모바일 13px Regular. 글자색 #777, 제목과 본문 간격 16px, 시작선 #E9EAEB |
| 주문 상품 조회 | 팝업 제목 PC 24px Regular·모바일 20px Bold. 상품명 PC 16px·모바일 13px Medium. 체크박스와 상품 간격 16px, 상품과 배지 간격 4px. 목록 시작선 양쪽 #000, 주문 행 경계 PC #E9EAEB·모바일 #000, 펼친 상품 영역 시작선 #E9EAEB |
| 안내 팝업 | 작성 취소 문구 PC 24px·모바일 18px Bold, 주문 선택 안내 문구 PC 28px·모바일 20px Black |

출처는 [HOKA 디자인 파일](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design)의 1:1 문의 섹션과 위 작업 트리다.

Codex가 IA에 등록된 21개 경로를 PC 1920px과 모바일 375px에서 열었다. 적용된 제목·Q/A·본문·안내문 크기와 굵기, 문의 헤더·고객정보 열 간격, 기본·오류 필드와 주문 목록 외곽선을 계산 스타일로 확인했다.
