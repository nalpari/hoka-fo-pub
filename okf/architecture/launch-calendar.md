---
type: Architecture
title: 런칭 캘린더
description: 런칭 캘린더 시안과 직접 URL 및 표시 전용 인계 경계를 설명한다.
tags: [launch-calendar, figma, publishing, ia]
status: draft
updated: '2026-12-01T16:22:19+09:00'
generated:
  by: codex/gpt-6
  at: '2026-11-11T01:09:17Z'
source_revision: b4fac81f1ba16d76585e64264941c0e35fcecb7f
working_tree_sources:
  - src/app/launch-calendar/preview-empty/page.tsx
  - src/app/launch-calendar/upcoming/preview-empty/page.tsx
  - src/app/launch-calendar/clifton-11-gtx/preview-phone-required/page.tsx
  - src/app/launch-calendar/clifton-11-gtx/preview-notification/page.tsx
  - src/app/launch-calendar/page.tsx
  - src/app/launch-calendar/in-stock/page.tsx
  - src/app/launch-calendar/upcoming/page.tsx
  - src/app/launch-calendar/clifton-11-gtx/page.tsx
  - src/app/launch-calendar/clifton-11-gtx/preview-notified/page.tsx
  - src/app/launch-calendar/_components/LaunchCalendarContent.tsx
  - src/app/launch-calendar/_components/LaunchCalendarDetail.tsx
  - src/app/launch-calendar/_components/LaunchCalendar.recipe.tsx
  - src/app/launch-calendar/launchCalendar.data.ts
  - src/app/screen-index/screenConnections.ts
  - src/app/screen-index/screenProgress.ts
  - src/app/screen-index/storybookLinks.ts
  - src/stories/features/launch-calendar/LaunchCalendar.Web.stories.tsx
  - src/stories/features/launch-calendar/LaunchCalendar.Mobile.stories.tsx
sources:
  - id: launch-calendar-december-feedback
    resource: https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design
    title: Launch Calendar 12월 1일 PC 탭 전환과 모바일 목록·상품 상세 수정
  - id: launch-calendar-revised-design
    resource: https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design
    title: Launch Calendar PC 수정 및 모바일 Feed·Upcoming·상세·알림 신청 팝업
  - id: launch-calendar-design
    resource: https://www.figma.com/design/soQFEF6eeDjnQP7wY9Q96M/Main---PLP---PDP
    title: Launch Calendar
---

# 런칭 캘린더

## 모바일 상품 정보 본문과 발매 정보 (2026-12-01)

`LaunchCalendarDetail`의 상품 설명 본문은 모바일 15px Regular(400)다. 발매 사이즈·발매 매장·쿠폰 적용의 항목명과 값은 모두 모바일 14px이며 항목명은 SemiBold(600), 값은 Regular(400)다. PC는 본문 16px, 발매 정보 15px을 사용한다.

사용자 브라우저 코멘트를 반영한 뒤 모바일 496px과 PC 2039px에서 본문 및 세 발매 정보 행의 계산 크기와 굵기를 확인했다.

## 모바일 알림 바의 푸터 경계 (2026-12-01)

상품 상세의 `main`에 기획전 영역과 모바일 알림 바를 배치한다. 바는 `position: sticky`와 `bottom: 0`으로 붙고, 공통 푸터가 화면에 들어오면 푸터 바로 위에서 함께 올라간다. 바는 본문 흐름에 높이를 확보하므로 기존 푸터 하단 여백을 제거했다. 세이프 에어리어 패딩과 기존 팝업 트리거를 사용한다.

브라우저 541×1261px과 375×815px에서 본문·기획전 구간의 하단 고정, 푸터 진입 시 겹침 방지, 위로 스크롤할 때 재고정을 확인했다. 모바일 알림 팝업의 Escape 닫기와 포커스 복귀, 신청 완료 CTA의 비활성 상태, PC 1920px 상세의 본문 CTA도 확인했다. 출처는 사용자 브라우저 코멘트와 `LaunchCalendarDetail.tsx`, `LaunchCalendar.recipe.tsx`의 작업 트리다.

## 런칭 캘린더 목록과 상세 UI (2026-12-01)

12월 1일 시안에 따라 PC Feed와 Upcoming 제목에 공통 Wide H1B의 44px 행간을 적용했다. 모바일 Feed 카드의 출시 문구에서 상품명까지는 8px이다.[^launch-calendar-december-feedback]

상세 가격의 `원`은 PC 18px·모바일 16px의 Pretendard Bold(700)이며, 숫자는 같은 크기의 Medium(500)이다. 사용자 브라우저 코멘트에 따라 PC 2039px과 모바일 496px에서 가격 글자의 크기와 굵기를 확인했다. 모바일 발매 안내는 16px SemiBold(600), 상품 정보 제목은 20px Black(900), 상품 설명 소제목은 15px Bold(700)로 표시한다. 표시 데이터와 알림 팝업의 연결 경계는 기존 컴포넌트에서 관리한다.

PC 1920px에서 Feed → Upcoming → Feed 전환 시 제목의 시작 좌표와 44px 행간이 일치했다. 모바일 375px에서 카드의 8px과 상세 글꼴 계산값을 측정하고 알림 팝업을 열어 Escape로 닫은 뒤 CTA로 포커스가 돌아오는 것을 확인했다. 작업 트리 출처는 `LaunchCalendarContent.tsx`, `LaunchCalendarDetail.tsx`, `LaunchCalendar.recipe.tsx`다.

[^launch-calendar-december-feedback]: [HOKA 디자인의 Launch Calendar 12월 1일 시안](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design).

## 알림 신청 팝업 시안 적용 (2026-11-16)

출처: [HOKA 디자인](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design)의 런칭캘린더 알림 신청 PC·모바일 화면. `LaunchCalendarDetail.tsx`의 기존 CTA가 공통 ModalDialog를 열며 PC 640px·제목24px·반경10px, 모바일 바텀시트·반경24px를 사용한다. 출시 정시/15분 전/30분 전 라디오는16px 간격이며 PC 본문24px 32px 40px, 신청 버튼160×48px를 적용했다. 모바일은 본문 좌우16px, 전체 폭 버튼과 구분된 하단 액션을 사용한다.

등록 번호는 `launchCalendar.data.ts`의 명시적 `launchNotificationPreview` fixture다. 변경 버튼은 공통 FormField·TextInput의 번호 입력으로 전환한다. 선택·입력 draft는 팝업을 닫거나 열린 상태로 플랫폼을 바꿔도 유지한다. 서비스 신청 버튼은 미연결이며 실제 저장·알림톡·완료 전환을 실행하지 않는다. 회원 번호와 신청 payload·요청 상태 및 성공 후 갱신은 상품 통합 소유자가 연결할 책임으로 인계 주석에 기록했다. 기존 완료 URL과 외부 notificationStatus를 유지한다.

실제 검증: PC1920에서 팝업640px·버튼160px·제목24px·반경10px, 로드된 HOKA/Pretendard face를 확인했다. MO375×815에서 바텀시트가 하단815px에 닿고 가로 넘침이 없으며 기존 scrollbar 예약으로 콘텐츠 가용 폭360px·버튼328px였다. 시점 선택·번호 변경 입력·열린 상태 PC/MO 전환·닫기/Escape·닫기 버튼 사용 후 CTA 포커스 복귀와 완료 URL의 비활성 CTA를 확인했다. 수정 파일 ESLint/Prettier·TypeScript·Panda 생성은 통과했다. 전체 lint는 범위 밖 `tests/wh-file-summary.test.mjs`의 URL/Request/Response 전역 선언 오류8건으로 실패했다.

최종 인계 검토: 기존 route-private 소유권, 공유 모달/라디오/폼 직접 재사용, Panda 스타일, 단일 overlay 트리와 플랫폼 소유권 및 표시 fixture/미연결 서비스 경계를 점검했다. 공통 모달·플랫폼·폰트 정의는 수정하지 않았다. 번호 입력 요청 alert와 별도 회원 유형별 직접 preview URL은 이번 버튼 연결에 추가하지 않았다.

## PC 수정 및 모바일 시안 반영 (2026-11-11)

새로 수급한 디자인을 기준으로 아래 초기 구현과 RUN Club 대체 규격을 갱신했다. Feed·Upcoming 두 탭은 PC 120×40px·간격16px, 모바일 99×32px·간격8px이며 제목은 중앙 정렬한다. 모바일 제목과 탭 간격은32px, 목록까지32px다. IA159~161 디자인은 PC/MO 수급으로 갱신했고, 새 시안에 없는 In Stock의 디자인 수급 상태는 변경하지 않았다.

- PC Feed는 12개·Upcoming은8개 fixture와 4열을 유지하고 이미지 반경을0으로 변경했다. Feed 판매 상품 가격 대신 시안의 보조 문구를 표시한다. 모바일은 별도의 명시적 fixture로 Feed6개, Upcoming6개를 표시한다. 외부 items prop을 전달하면 플랫폼별 fixture 선별 없이 현재 배열을 그대로 읽는다.
- 모바일 Feed는4:5 이미지, 이미지/정보20px, 정보 좌우16px·상품명20px/26px, 버튼110×44px, 카드 하단54px이다. Upcoming은 날짜별3개 묶음·묶음간40px, 이미지 너비48%·4:5, 텍스트와16px, 버튼96×36px, 행하단8px·구분선1px이다.
- 상세는 성별·사이즈 선택·더보기 대신 전체 상품 설명과 발매 사이즈·매장·쿠폰 DescriptionList를 표시한다. PC 본문1532px·갤러리1016px·패널484px·간격32px, CTA484×48px다. 모바일은 캐러셀과 본문16px 여백·발매일 행24px 패딩, 하단 고정 공유22px 아이콘·알림44px 버튼·하단32px 여백을 사용한다. 푸터 뒤에 CTA 여유 공간을 두어 마지막 안내가 가려지지 않게 한다.
- 시안의 기획전 영역은 PC1920:980·모바일1:1의 준비 슬롯이다. 실제 이미지가 제공되지 않아 시안의 임시 안내를 명시적 fixture로 표시한다. 실제 기획전 콘텐츠와 신청·공유 동작은 미연결이다.

| 기본 URL                          | 상태                | 확인 URL                                           | IA                |
| --------------------------------- | ------------------- | -------------------------------------------------- | ----------------- |
| `/launch-calendar/clifton-11-gtx` | 입고 알림 신청 가능 | 기본 URL                                           | 159               |
| 동일                              | 입고 알림 신청 완료 | `/launch-calendar/clifton-11-gtx/preview-notified` | 159 previewRoutes |

`notificationStatus`는 직접 URL의 표시 옵션이며 클릭·타이머·저장으로 완료를 연출하지 않는다. 공통 Button·Carousel·ContentHeader·ContentSection·DescriptionList를 직접 재사용하고 route-private UI와 표시 데이터 소유권을 유지했다.

### 검증

PC clientWidth1920px(뷰포트1935px·스크롤바15px)에서 Feed12·Upcoming8·4열, 이미지432×540px, 카드CTA120×48px, 상세CTA484×48px·제목32px를 측정했다. 모바일 뷰포트375px(client360px)에서 Feed6·Upcoming6, 버튼110×44px/96×36px와 상세 고정CTA93px·버튼44px·완료 비활성 배경#E9EAEB를 확인했다. client375px에서는 Upcoming 이미지180×225px·제목28px를 확인했다. 뷰포트768px(client753px)에서도 가로 넘침이 없다. 기본·완료 직접 URL과 푸터 마지막 링크 위의 고정CTA 여유 공간을 스크린샷으로 확인했다. 공통 홍보배너50px는 디자인 프레임과 별도이며 변경하지 않았다.

제목의 실제 글리프가 커스텀 웹폰트를 사용하는 것을 확인했다. 파일 내부 이름은 `.`으로 반환되어 내부 이름만으로 서체를 판별하지 않았다. 기존 layout의 TheFutureHOKA Black900 등록과 로드된 face를 사용한다. ESLint·Prettier·전체 TypeScript·Panda·Next.js 빌드, App Router·preview 링크·의존 그래프·진행 상태26개 검사를 통과했다. IA159에 완료 링크가 생성되고 해당 직접 URL이 새 탭으로 열리는 것을 확인했다. 실제 알림/공유 요청·실제 IMC 이미지·In Stock 신규 시안은 미연결/미제공 범위다.

마지막 마크업 인계 검토에서 공통 컴포넌트 직접 사용·현재 props 반영·Panda 소유권·한글/영문 JSDoc·내부 Next Image/Link·고정 상태 책임을 확인했다. 모바일 갤러리 페이지 표시를 이미지 안에 배치하고 실제 두 번째 이미지 선택을 확인했다. 신규 API·인증·저장·시뮬레이션은 추가하지 않았다.

이하 기록은 최초 구현과 수정 이력이다.

2026-11-03 사용자 수급 안내에 따라 삭제된 목업을 복구하지 않고, 현재 공통 ContentLayout·ContentHeader·ContentSection·Button·DescriptionList·SizeSelector·Carousel를 조합해 실제 화면을 추가했다. 상품 상세의 기존 구매 흐름이나 새 API·인증·저장을 만들지 않는다.

| IA  | 화면                         | 확인 URL                                              |
| --- | ---------------------------- | ----------------------------------------------------- |
| 159 | 캘린더 진입 / 발매 예정 상세 | `/launch-calendar`, `/launch-calendar/clifton-11-gtx` |
| 160 | Feed                         | `/launch-calendar`                                    |
| 161 | Upcoming                     | `/launch-calendar/upcoming`                           |
| 162 | In Stock                     | `/launch-calendar/in-stock`                           |

IA 159의 previewRoutes에 발매 예정 상품 상세를 연결한다. 기존 IA 번호·Feed/Coming/In-stock 행과 삭제된 키즈 163~165를 보존한다. PC 디자인은 네 프레임을 수급했고 모바일 프레임은 제공되지 않았다. 사용자 지시로 MO는 HOKA RUN Club의 기존 반응형 패턴을 적용한다. MO 디자인 수급 여부는 missing을 유지한다.

## 레이아웃과 표시 데이터

- PC 목록: 1920px 시안의 본문 1776px, 상하 96px, 제목 44px/900·행간30.72px, 제목과 탭40px·탭높이40px·너비120px·간격16px, 목록까지60px. 4열·열16px·행96px, 이미지432×540px·반경9.315px, 이미지/정보26px, 이름24px/900·가격16px·CTA120×48px다. 실제 브라우저 scrollbar의 clientWidth 차이는 별도로 측정한다.
- Feed는 12개, Upcoming/In Stock은 각각 8개 명시적 fixture다. 시안의 상품명과 사진이 다른 경우에도 임의 수정하지 않는다. 사진 원본의 크롭 위치와 contain/cover를 표시 데이터의 crop/imageFit에 기록했다. 이미지의 원본 픽셀을 유지하는 lossless WebP와 중복 제거를 적용했고 외부 임시 asset URL을 런타임에 남기지 않았다.
- 상세: 최대1532px, 좌우1016/484 비율·gap32px, 2열8개 이미지·gap16px, 상56px·하96px. 상품명32px, 발매일16px 파랑, 전 사이즈 비활성 5열·높이36px, 신청CTA48px, 설명padding32/32/40px와 더보기 로컬 토글을 사용한다. 날짜는 시안 문자열이며 현재 날짜로 계산하지 않는다.
- MO 목록은 RUN Club처럼 상48/하72px, 제목28px 좌측·16px 여백, 높이32px·간격6px의 둥근 탭, 정사각 이미지·반경0, 카드간16px·본문padding16px의 1열이다. 상세는 공통 모바일 캐러셀로 이미지1개씩 표시하고 16px 본문 여백과 세로 배치를 사용한다. PC/MO 모두 동일 URL이다.

## 인계 경계

`LaunchCalendarContent`는 mode와 현재 items prop을 읽고 `LaunchCalendarDetail`은 현재 product prop을 읽는다. fixture는 실제 재고·발매·회원 데이터 계약과 구분한다. 목록의 신청 완료·품절은 처음부터 표시하는 상태이며 알림 버튼을 클릭해 성공을 연출하지 않는다. 실제 목록/상품/발매 ID·신청 payload·pending/실패/재시도·응답 갱신과 오래된 응답 폐기는 통합 소유자가 구현해야 한다. 상품 카드의 상세/구매 링크는 준비된 샘플 상세 주소로 이동하는 일반 탐색이다. 실제 상품별 연결은 href를 공급해야 한다. 루트 page는 진입만, UI는 `_components`, 데이터는 route 옆, stories는 `src/stories/features/launch-calendar`가 소유한다.

공통 Header/Footer·플랫폼·서체 등록·상품상세 계약은 변경하지 않았다. 이 페이지의 선택, 미제공 사이즈, 알림 CTA를 위해 새 provider나 서비스 callback을 추가하지 않았다.

## 검증 (2026-11-03)

PC 1920px에서 Feed12/Upcoming8/In Stock8과 4열, 제목44px·탭120×40px·목록 간격을 측정했다. scrollbar clientWidth1905px에서는 카드428.25×535.31px로 줄며 문서 넘침은 없다. 실제 로드된 사진·아이콘과 크롭을 확인했다. 로컬 에셋25개 이미지·4개SVG는 비어 있지 않으며 상세8개 source는2400×1947px이다. 공통 헤더의 홍보 배너와 로그인 표시는 Figma와 별도다.

최초 MO375px 검증에서 세 목록의 1열·44px분할탭·이미지반경0, 상세 캐러셀과 비활성17개사이즈, 네 URL의 가로 넘침 없음을 확인했다. 상세 더보기 펼침과 알림 클릭 후 URL 유지, IA의 런칭 검색과 기본/상세/Coming/In-stock 링크를 확인했다. 실제 신청·완료·저장은 실행하지 않는다. Next 빌드(타입 포함)·Panda·Storybook 빌드·변경 ESLint/Prettier는 통과했다. 공유 작업 트리의 링크/진행/그래프/라우트19개 중18개 통과, App Router manifest 검사는 동시 추가된 범위 밖 로그인·FAQ 두 URL이 빌드 목록에 없어 실패했다.

선별 커밋 검증: HEAD와 이번 스테이지로만 만든 저장소 밖 사본에서 TypeScript·변경 ESLint·App Router/preview-links/IA graph/screen-progress 검사19개가 모두 통과했다. 공유 작업 트리의 동시 변경 실패와 구분한다. IA의 상세 링크 클릭으로 실제 URL 진입도 확인했다.

## 모바일 탭 시안 정정 (2026-11-03)

사용자가 지목한 [RUN Club 모바일](https://www.figma.com/design/soQFEF6eeDjnQP7wY9Q96M/Main---PLP---PDP)의 Category Button Group과 버튼을 기준으로 수정했다. 기존 서비스의 사각 분할 탭을 참조했던 최초 구현 대신 높이32px, radius52px, 가로padding16px, 간격6px, 글자14px/500의 내용 너비 pill을 사용한다. 선택은 검정/흰 글자, 미선택은 흰 배경/검정 1px 테두리다. 탭 행은 상하16px이며 제목은28px/30.72px이다. PC 120×40px 탭과44px 제목, 세 상태 URL·탐색·1열 카드/상세는 유지한다.

정정 검증: MO375px의 세 목록에서 높이32px·반경52px·간격6px·선택 색상과 넘침 없음을 측정했다. PC1920px에서는44px 제목과120×40px 탭을 유지한다. TypeScript·변경 ESLint/Prettier·Panda·링크/진행 상태16개 검사를 통과했다.

검증 추가(2026-11-16): Next.js 프로덕션 빌드와 156개 정적 페이지 생성이 통과했다. 기존 아키텍처 인덱스의 런칭 캘린더 링크에서 이번 알림 팝업 기록까지 접근할 수 있다.

## 휴대폰 번호 입력 안내 팝업 (2026-11-16)

사용자가 첨부한 이미지의 런칭캘린더 헤더, 휴대폰 번호를 입력해주세요 메시지, 알림을 받을 휴대폰 번호를 입력해 주세요. 설명을 공통 alert로 추가했다. 이미지의2배 표현을 기준으로 PC640px 팝업, 제목24px·메시지28px/900·설명16px·확인180×48px을 사용한다. 모바일은 기존 공통 규칙인 메시지20px·버튼44px·반경24px을 따른다.

직접 확인 경로는 /launch-calendar/clifton-11-gtx/preview-phone-required이며 IA159 STATE에 alert 유형과 검색을 연결한다. LaunchCalendarDetail의 preview seed가 최초 open만 소유한다. 확인/닫기는 안내만 닫으며 실제 신청 조건·회원 번호 검증·API·저장·완료 전환은 미연결이다. 기존 신청 form과 완료 상태는 보존한다.

PC1440/MO375에서 실제 문구·메시지28px/20px·900, 버튼180×48px/가용 폭×44px, 확인과 신청CTA 포커스 복귀를 확인했다. PC Escape 닫기와 IA 검색·STATE 유형 표시도 확인했다. Windows classic scrollbar 예약이 있는 MO375 캡처의 CTA 가용 폭은296px이다. 첨부 이미지와 계산 스타일·PC/MO 캡처가 검증 근거이며 별도 Figma 구조 측정은 하지 않았다.

## 알림 신청 팝업 IA 직접 확인 (2026-11-16)

알림 신청은 기존 상세 CTA로만 열리던 UI여서 IA159의 열린 STATE가 누락돼 있었다. /launch-calendar/clifton-11-gtx/preview-notification에서 기존 LaunchCalendarDetail에 preview=notification 초기 seed만 전달하고 form 팝업을 처음부터 연다. IA159에 입고 알림 신청 링크·작업 파일·variant=form 검색/표시를 등록했다. 선택·번호 변경·닫기 동작과 미연결 신청 API 경계는 유지하며 새 성공/저장 흐름은 추가하지 않았다.

## Feed·Upcoming 빈 목록 (2026-11-17)

사용자 지정 [런칭 캘린더 빈 화면 디자인](https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design)의 PC·모바일 구조와 사용자 확정 문구를 적용했다. Feed는 등록된 런칭 일정이 없습니다., Upcoming은 출시 예정인 상품이 없습니다.를 표시하고 보조 문구는 새로운 런칭 소식을 준비하고 있습니다. 조금만 기다려 주세요.를 공유한다. 기존 LaunchCalendarContent가 현재 items=[]일 때 공통 EmptyState를 표시한다. items 미전달의 fixture 선택은 유지하며 빈 배열을 loading/실패와 동일시하지 않는다. 실제 조회와 요청 상태 처리는 기존 통합 소유자의 책임이고 새 API·서비스 상태는 추가하지 않았다.

PC는 본문 최소711px·상단96px·하단160px·탭과 안내 사이160px, 문구 최대520px·간격16px이다. 제목 Pretendard28px·900·행간1.2, 보조16px·400·행간1.5를 사용한다. 모바일은 기존 제목·탭과 본문 경계를 유지하고 안내 영역340px 중앙 정렬·좌우12px, 제목22px·900·행간1.2, 보조14px·400·행간1.5를 적용한다. 공통 EmptyState의 기본값은 변경하지 않고 해당 화면의 className과 title/description 슬롯만 사용한다.

직접 URL은 `/launch-calendar/preview-empty`와 `/launch-calendar/upcoming/preview-empty`이며 IA160·161의 빈 목록 STATE로 등록했다. 기본 경로와 탭의 정상 목록 탐색은 유지한다. PC1920/MO375에서 두 문구·글꼴 수치·문구 간16px·본문711px/안내340px·가로 넘침 없음을 실측하고 Feed 캡처를 검토했다. 제목의 실제 커스텀 Pretendard-Black 글리프를 확인했다. 기본 목록 PC12/8개·MO각6개와 IA 두 링크 표시를 확인했다. 대상 ESLint·Prettier·전체 TypeScript·Panda423개 추출 통과, 링크/그래프 검사16개 중15개 통과다. 실패1개는 기존 문의 첨부파일 선택 상태의 그래프 연결이며 새 런칭 경로와 구분한다. 전체 빌드·명시적 플랫폼·경계 viewport는 이번에 재실행하지 않았다. 출처: 사용자 지정 시안·문구와 관련 작업 트리, Codex 실제 실행(2026-11-17).

빈 화면 전용 메인 제목은 추가 실측한 시안에 맞춰 HOKA PC42px/MO28px·900·행간100%로 적용한다. 정상 목록의 기존 메인 제목은 유지한다. 최종 실측 본문 높이는 PC711px/MO512px이고 모바일 안내 영역340px이 유지된다. IA의 Feed 빈 상태 링크가 새 탭의 정확한 URL과 문구를 여는 것도 확인했다. 최종 hoka-markup-handoff 검토에서 기존 Panda 요소·EmptyState 기본값·현재 items prop·페이지 진입점·IA 소유권과 서비스 미연결 경계를 보존했고 해당 스타일 수정 후 대상 lint·Panda를 재통과했다.

## 런칭 카드 출시 문구의 한영 폰트 (2026-12-01)

Feed와 Upcoming의 목록 카드 출시 문구는 한글에 Pretendard, 영문과 숫자에 The Future HOKA를 사용한다. `11:00`처럼 콜론이 포함된 시각은 같은 영문 폰트 구간에 둔다. 화면별 크기와 행간은 카드 레시피가 소유한다. Codex가 Chromium PC 1440px·모바일 390px에서 문구가 유지되고 구간별 폰트가 다름을 확인했다. 출처는 `LaunchCalendarContent.tsx`와 `LaunchCalendar.recipe.tsx`의 작업 트리다.
