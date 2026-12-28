---
type: Playbook
title: '이벤트 퍼블리싱 정책'
description: '이벤트 본문 유형 선택, 공통 동작, 화면 등록과 PC·모바일 검수 방법을 설명한다.'
tags: [events, publishing, react, panda-css]
status: draft
updated: '2026-12-28T05:39:40Z'
generated:
  by: codex/gpt-6
  at: '2026-12-28T04:39:32Z'
source_revision: d8ad7003cd304878a6eaa05093ab5a3488c929f2
working_tree_sources:
  - src/app/layout.tsx
  - src/app/events/events.data.ts
  - src/app/events/[slug]/page.tsx
  - src/app/events/[slug]/_components/MembershipEvent.tsx
  - src/styles/eventHtml.ts
  - public/images/events/membership/
  - src/data/screenRegistry.ts
  - src/app/screen-index/screenConnections.ts
sources:
  - id: event-layout
    resource: https://github.com/nalpari/hoka-fo-pub/blob/d8ad7003cd304878a6eaa05093ab5a3488c929f2/src/app/events/layout.tsx
    title: 이벤트 공통 레이아웃
  - id: registered-html
    resource: https://github.com/nalpari/hoka-fo-pub/blob/d8ad7003cd304878a6eaa05093ab5a3488c929f2/src/components/common/layouts/RegisteredHtml.tsx
    title: BO 본문 동작 연결
  - id: membership
    resource: https://www.figma.com/design/URmenaPEdIExUFcIa2wDWp/
    title: 멤버십 소개 PC·모바일 기본형과 안내사항 펼침형
  - id: signup
    resource: https://hokakorea.atlassian.net/browse/PBHP-35
    title: 호카 회원가입 유도 기획전
---

# 이벤트 퍼블리싱 정책

모든 이벤트는 `/events/{slug}`에서 [공통 레이아웃](../../src/app/events/layout.tsx)의 `main.hoka-event` 안에 본문 하나를 표시한다. 본문에 헤더, 푸터, 두 번째 `main`이나 웹폰트 선언을 넣지 않는다. 이벤트 주소는 메뉴나 메인 배너의 노출 기간과 별개로 관리한다.

## 본문 유형 선택

| 유형 | 선택 기준 | 구현 위치 |
| --- | --- | --- |
| React | 전용 시안, 서비스 연동, 공통 모달이나 신청 상태가 필요한 캠페인. 멤버십 소개처럼 React 제작을 지정한 경우도 포함한다. | [이벤트 전용 컴포넌트](../../src/app/events/%5Bslug%5D/_components/)를 만들고 `kind: 'react'`와 `campaign`으로 연결한다. |
| BO HTML | 운영자가 문구와 이미지를 편집하고 아래의 공통 동작만 쓰는 본문 | `kind: 'html'`과 `filename`으로 등록한다. 현재는 검토된 `public/bo-html` 파일을 서버에서 읽고 [RegisteredHtml](../../src/components/common/layouts/RegisteredHtml.tsx)이 동작을 연결한다. |

현재 이벤트 세 건은 React로 제공한다. HTML에서 React로 변경할 때는 공개 주소와 IA 번호를 유지한다. BO 등록 범위는 본문 조각뿐이다. `<script>`, 인라인 이벤트 핸들러, 임의의 전역 CSS는 넣지 않는다. 실제 BO 조회·검증·게시와 접근 권한은 운영 연동 담당자가 처리한다. 저장한 본문에서 필요한 HTML 태그, `data-*`, `aria-*`, `class`, `id`, `href`가 보존되는지 확인한다.

## 공통 동작

### 안내사항 보기와 닫기

공통 [이벤트 스타일](../../src/styles/eventHtml.ts)에 정의된 다음 구조를 React와 BO HTML에서 함께 사용한다. 각 `details`에 첫 자식으로 `summary`를 두고, 해당 구역의 고유한 제목 ID를 설명으로 연결한다.

```html
<h2 id="signup-benefits">가입 혜택</h2>
<details data-disclosure>
  <summary data-disclosure-toggle aria-describedby="signup-benefits">
    <span data-disclosure-label="closed">안내사항 보기</span>
    <span data-disclosure-label="open">안내사항 닫기</span>
  </summary>
  <div data-disclosure-panel>
    <p>가입 혜택 안내문</p>
  </div>
</details>
```

- `open` 속성을 생략하면 접힌 상태로 시작한다. 처음부터 펼치려면 `<details data-disclosure open>`으로 쓴다. `open="false"`도 열린 상태로 해석되므로 사용하지 않는다.
- 각 구역은 독립적이다. 같은 `name`으로 묶지 않는다. 브라우저가 클릭, Enter, Space와 펼침 상태를 처리한다. 별도 초기화나 `aria-expanded` 수동 갱신은 필요 없다.
- 접히면 `closed` 문구를, 열리면 본문 아래에 `open` 문구를 표시한다. 문구는 본문에서, 색상·구분선·좌우 정렬·구역 간격은 캠페인에서 지정한다. 중첩된 버튼이나 링크를 `summary` 안에 두지 않는다.

### 다른 동작의 연결 범위

| 목적 | BO HTML에서 필요한 구조 | React에서의 연결 |
| --- | --- | --- |
| 스크롤에 따라 활성 탭 변경 | `data-tab` 안에 `href="#대상ID"` 링크를 두고 같은 본문에 고유 ID를 준다. | [공통 함수](../../src/lib/campaignInteractions.ts)의 `bindTabs`를 탭 소유자가 연결한다. |
| 캐러셀 | `data-carousel` 아래 `data-carousel-track`과 카드 직계 자식을 둔다. 화살표는 `data-carousel-controls` 안에 `data-carousel-prev`, `data-carousel-next`를 둔다. | 모바일 전용은 [Crew Week 예시](../../src/app/events/%5Bslug%5D/_components/LetsFlyKoreaControls.tsx)처럼 `bindMobileCarousel`을 모바일에서 연결하고 PC 전환 시 해제한다. |
| 모바일 전용 캐러셀 | `data-carousel="mobile"`의 직계 자식에 `class="bo-carousel-track" data-carousel-track`, 각 카드에 `class="bo-carousel-slide"`를 준다. | 같은 목록을 PC 그리드로 재사용한다. |
| 영역 바로가기 | `<a data-scroll-to href="#products">`와 `id="products" tabindex="-1"`인 대상을 둔다. 대상이 화면에 들어오면 링크에 `data-scroll-to-reached`와 `inert`가 적용된다. | React에서 고정 링크가 필요하면 해당 화면이 표시 상태를 연결한다. 페이드 스타일은 캠페인에서 지정한다. |
| 반응형 영상 | `video[data-registered-video]`에 모바일 `source[media]`와 기본 `source`를 두고 필요하면 `data-mobile-poster`를 지정한다. | [영상 연결 함수](../../src/lib/bindResponsiveVideo.ts)를 사용해 동작 줄이기 설정과 소스 전환을 처리한다. |

탭, 캐러셀, 바로가기와 영상의 자동 초기화는 등록형 HTML 컨테이너에 한정된다. React 본문에는 필요한 동작만 연결한다. 신청·로그인·등급 판정·쿠폰 발행은 담당 서비스의 책임이다. 표시 자료와 콜백을 구분하고 연결 경계에 `[ 개발팀 바인딩 ]` 주석을 둔다.

## 제작 및 검수 순서

1. [이벤트 목록](../../src/app/events/events.data.ts)에 고유 slug, 유형, 제목과 설명을 등록하고 [페이지](../../src/app/events/%5Bslug%5D/page.tsx)에 연결한다. 기존 `noindex`와 미등록 경로 404 동작을 보존한다.
2. 기본 폰트와 공통 클래스는 상속한다. 기존 Panda 클래스는 BO 본문의 `class`에서 바로 사용한다. TSX에서 공통으로 쓸 스타일은 `eventHtml.ts`에 한정하고, 시안별 레이아웃과 예외는 해당 컴포넌트에 둔다. BO에서만 쓰는 신규 클래스는 빌드 결과에 실제 생성되는지 확인한다.
3. 캠페인 원본 이미지는 `public/images/events/{slug}/`에서 관리한다. PC와 모바일 원본이 다르면 `desktopImage`, `mobileImage`를 구분하고 `picture`의 소스와 실제 표시 크기를 맞춘다. PC만 받은 경우에는 기존 원본의 초점과 텍스트 가독성을 확인하고 모바일 배치를 임시 기준으로 기록한다.
4. [IA 목록](../../src/data/screenRegistry.ts)과 [경로 연결](../../src/app/screen-index/screenConnections.ts)에 같은 번호로 기본 주소와 작업 파일을 등록한다. 별도 확인이 필요한 상태는 그 행에 `previewRoutes`로 연결한다. `npm run screen-files`로 그래프를 생성하고 `/screen-index`에서 이름과 경로로 찾아 링크를 확인한다.
5. 디자인과 같은 본문 폭에서 `font-size`, `font-weight`, `line-height`, `letter-spacing`, 실제 폰트와 `column-gap`, `row-gap`을 확인한다. 숫자와 굵기 모드가 충돌하면 명시된 모드와 기존 폰트 매핑을 우선한다.
6. 자동 모바일은 1024px 이하이며 PC는 1025~1199px에서 1200px 캔버스를 쓴다. 좁은 모바일, 경계 너비, PC에서 이미지 잘림과 가로 넘침을 확인한다. 링크 목적지와 쿼리, 키보드 조작, 다른 안내문의 열림 상태 유지도 확인한다.

## 화면별 기준

| IA | 경로 | 확인 범위 |
| --- | --- | --- |
| 269 | `/events/lets-fly-korea` | 모바일 고정 탭과 Crew Week 캐러셀 |
| 270 | `/events/bondi-10-coming-soon` | 오픈 알림 신청 모달과 상태별 확인 링크 |
| 271 | `/events/membership` | [멤버십 소개](../../src/app/events/%5Bslug%5D/_components/MembershipEvent.tsx), [회원가입 바로가기](https://hokakorea.co.kr/signup?from=header), 독립된 안내문 3개 |

[멤버십 소개 PC 디자인](https://www.figma.com/design/URmenaPEdIExUFcIa2wDWp/)과 [PBHP-35](https://hokakorea.atlassian.net/browse/PBHP-35)를 기준으로 한다. 1920px에서 콘텐츠 폭은 1532px, 안내문 최대 폭은 960px이다. 다음 값은 이 기획전에 적용한다.

| 요소 | 글자 크기 / 굵기 / 행간 | 배치 |
| --- | --- | --- |
| 키비주얼 | 78px / 900 / 96%, 설명 20px / 700 / 150% | 1920 × 980px |
| 오픈 소개 | 58px / 900 / 100%, 기간 32px / 700 / 100% | 문단 사이 32px |
| 섹션 제목 | 40px / 900 / 100% | 제목 영역 48px |
| 신규 크루 혜택 | 제목 32px / 900 / 120%, 본문 20px / 400 / 150% | 754 × 340px 두 장, 열 간격 24px |
| 회원가입·안내사항 | 16px / 600 / 130% | 가입 링크 280 × 48px |
| 가입 쿠폰 | 라벨 22px / 한글 600·영문 500 / 100%, 숫자 66px / 700 / 100%, 한글 혜택 50px / 800 / 100% | 3장과 2장, 열 간격 24px, 행 간격 60px |
| 등급 카드 | 등급명 40px / 900 / 100%, 조건 20px / 700 / 150%, 지급 주기 14px / 500 / 100% | 494 × 554px 세 장, 열 간격 25px |
| 안내 본문 | 14px / 400·700 / 150% | 펼침 상태의 상단 여백과 닫기 간격 각 24px |

### 멤버십 소개 모바일

[모바일 기본형과 안내사항 펼침형](https://www.figma.com/design/URmenaPEdIExUFcIa2wDWp/)은 375px 기준이다. [멤버십 소개](../../src/app/events/%5Bslug%5D/_components/MembershipEvent.tsx)는 1024px까지 `picture`로 키비주얼과 로고, 가입 혜택 이미지 두 장의 모바일 원본을 선택한다. 본문은 좌우 16px을 두고 343px 한 열로 구성한다. 별도 태블릿 시안이 없어 넓은 모바일에서는 본문 폭을 최대 494px로 제한하고 가운데에 놓는다.

| 요소 | 글자 크기 / 굵기 / 행간 | 375px 배치 |
| --- | --- | --- |
| 키비주얼 | 제목 44px / 900 / 96%, 설명 18px / 700 / 150% | 375 × 500px, 문구 간격 6px |
| 오픈 소개 | 제목 34px / 900 / 96%, 기간 20px / 700 / 100%, 본문 16px / 400·600 / 150% | 단락 간격 16px, 위아래 96px |
| 섹션 제목 | 26px / 900, 한 줄 26px, 두 줄 62px | 제목과 카드 사이 24px |
| 신규 크루 혜택 | 제목 22px / 900 / 26px, 본문 16px / 400 / 150% | 이미지 343 × 280px, 카드 사이 24px |
| 회원가입·안내사항 | 가입 15px / 600 / 130%, 보기·닫기 14px / 600 / 130%, 안내 본문 14px / 400·700 / 150% | 가입 링크 240 × 44px, 펼친 안내문 단락 간격 10px |
| 가입 쿠폰 | 라벨 16px / 한글 600·영문 500, 숫자 48px / 700, 한글 혜택 36px / 800, 모두 행간 100% | 5장, 카드 사이 16px |
| 등급 카드 | 등급명 28px / 900 / 100%, 조건 14px / 700 / 150%, 혜택 16px / 700 / 100%, 지급 주기 12px / 500 / 100% | 높이 300·300·384px, 카드 사이 24px |

모바일 시안의 A/S 안내는 가품 및 병행수입 제품에 대한 문장까지 표시한다. 접수 상세 문단은 PC에만 표시한다. [이벤트 경로](routing.md#멤버십-소개)와 [공통 동작](ui.md#html-등록형-이벤트-스타일-2026-12-21)은 유지한다.

## 멤버십 소개 검증 기록 (2026-12-28)

### 모바일 시안 반영 후

- 피그마 1배율 PNG와 Chromium에서 캡처한 본문을 같은 좌표에서 대조했다. 기본형은 375 × 4591px, 세 안내문 펼침형은 375 × 5696px이다. 공통 헤더·푸터와 마지막 소수점 높이의 한 행을 제외한 RGB 채널 평균 절대 오차는 기본형 2.541, 펼침형 3.366이었다. 글자와 곡선 가장자리, 이미지 압축과 축소 표현에는 차이가 남았다.
- 모바일의 가입 혜택·쿠폰·등급 카드 간격은 24·16·24px이다. 클릭과 Enter·Space로 안내문을 조작하고 320~1920px에서 화면 폭에 따른 이미지 교체와 열린 상태 유지를 확인했다. 1920px PC 기본형·펼침형은 기존 본문 캡처와 비교해 RGB 차이가 없었다.

### PC 시안 반영 당시

- Codex가 피그마 1배율 PNG와 로컬 Chromium의 1920px 본문을 같은 좌표에서 비교했다. 기본형 1920 × 4374px과 세 안내문 펼침형 1920 × 5105px에서 공통 헤더·푸터를 제외했다. 피그마의 마지막 한 줄은 일부만 불투명하고 브라우저에는 푸터가 포함돼 두 상태 모두 해당 줄을 계산에서 뺐다.
- 키비주얼과 혜택 카드는 기존 WebP를 재압축 없이 표시한다. PC에서 안내문과 오픈 소개 본문은 숫자와 영문까지 Pretendard를 사용하고, 카드의 ADVANCED와 A/S 1은 The Future HOKA의 자간 0을 적용한다. 쿠폰 금액과 한글 혜택의 기준선, 혜택 구분자 간격, 접수 상세 강조와 안내문 밑줄을 조정했다.
- RGB 각 채널의 절대 차이를 전체 픽셀에 걸쳐 평균한 값은 0~255 범위에서 기본형 1.876 → 0.986, 펼침형 2.607 → 1.188이었다. 한 채널이라도 차이가 16을 넘는 픽셀은 각각 152,472 → 101,240개와 257,204 → 176,080개였다. 사진의 압축 흔적과 글자·도형의 가장자리 표현 차이가 남았다.
- PC 1920px에서 헤더와 푸터를 제외한 본문 높이는 기본 4,373px, 모두 펼침 5,104px이었다. 두 시안의 높이와 정수 반올림 기준으로 일치했다. 열 간격 24·24·25px, 쿠폰 행 간격 60px과 위 표의 주요 타이포그래피를 계산 스타일로 대조했다. The Future HOKA Regular·Medium·Bold·Black과 Pretendard Regular·Medium·SemiBold·Bold·ExtraBold·Black 파일 로드를 확인했다.
- 클릭·Enter·Space로 각 안내문을 독립적으로 여닫고 화면 폭을 바꿔도 열린 항목을 유지했다. 1024px 이하 모바일과 1025·1199px의 1200px PC 캔버스, 1200·1920px 화면을 확인했다. 320px에서 이벤트 본문은 폭 안에 맞고 기존 공통 푸터의 사업자정보확인 링크가 약 2px 넘친다.
- IA에서 화면명과 주소로 검색해 경로와 작업 파일을 확인했다. 세 이벤트는 HTTP 200, 미등록 slug는 404였다. 회원가입은 외부 주소와 쿼리까지만 검증했다. 위의 HTML 예시는 로컬 이벤트 본문에 넣어 확인했으며 실제 BO 저장·발행은 검증하지 않았다.
- Next.js 빌드, 타입 검사, 변경 대상 ESLint, IA·OKF 관련 테스트 30건이 통과했다. Prettier는 기존 점검 화면의 소스 파일 배열 한 곳에 형식 차이를 보고했다.
