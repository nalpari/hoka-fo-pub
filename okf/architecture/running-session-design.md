---
type: Architecture
title: '러닝세션 목록·상세 Figma 적용'
description: '러닝세션 목록과 상세의 PC/MO 규격, 표시 데이터와 신청 상태 검증을 기록한다.'
tags: [running-session, figma, responsive, binding]
status: draft
updated: '2026-12-01T07:14:02Z'
generated:
  by: codex/gpt-6
  at: '2026-11-02T04:21:59.926Z'
source_revision: 475a695edd648a64f9ab0f26c9f573bb279dba0d
working_tree_sources:
  - src/components/common/layouts/OrderActionBar.tsx
  - src/components/running-session/RunningSession.recipe.tsx
  - public/images/running-session/session-card-01.png
  - public/images/running-session/session-card-02.png
  - public/images/running-session/session-card-03.png
  - public/images/running-session/session-card-04.png
  - public/images/running-session/session-card-05.png
  - public/images/running-session/session-card-06.png
  - public/images/running-session/session-card-07.png
  - public/images/running-session/session-card-08.png
  - src/components/common/atoms/EmptyState.tsx
  - src/components/running-session/RunningSessionPage.tsx
  - src/components/running-session/runningSession.data.ts
  - src/app/running/running-session/[sessionId]/page.tsx
  - src/app/running/running-session/[sessionId]/_components/RunningSessionSessionContent.tsx
  - src/app/screen-index/screenConnections.ts
  - src/components/common/atoms/Badge.tsx
  - src/stories/features/running-session/RunningSessionPreview.tsx
  - src/stories/features/binding/RemainingBinding.stories.tsx
sources:
  - id: figma-running-session-opening-color
    resource: https://www.figma.com/design/soQFEF6eeDjnQP7wY9Q96M/Main---PLP---PDP
    title: '러닝세션 신청 시작 알림'
  - id: figma-running-session-card-corners
    resource: https://www.figma.com/design/soQFEF6eeDjnQP7wY9Q96M/Main---PLP---PDP
    title: '러닝세션 목록 이미지 모서리'
  - id: figma-running-session
    resource: https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design
    title: 'HOKA RUN CLUB 시안'
  - id: figma-running-session-application-notices
    resource: https://www.figma.com/design/qyXJp4bnoeYSQxQULV8Wql/-HOKA-Design
    title: '러닝세션 신청 확인·완료·미성년자 제한·모집 마감 팝업'
---

# 러닝세션 목록·상세 Figma 적용

## 러닝세션 카드 제목과 장소명 말줄임 (2026-12-16)

목록 카드의 제목은 한 줄을 넘으면 말줄임한다. 이미지 위 날짜·장소 영역의 좌우 여백은 PC 32px, 모바일 16px이다. 장소와 거리가 함께 들어가면 한 줄에 표시한다. 공간이 부족하면 거리를 다음 줄 가운데에 표시하고, 장소명이 가용 너비를 넘으면 한 줄에서 말줄임한다.

출처는 사용자 브라우저 코멘트와 첨부 시안, `RunningSessionPage.tsx`, `RunningSession.recipe.tsx`, `runningSession.data.ts` 작업 트리다. 기본 목록 fixture의 첫 여의도 카드에 긴 장소명을 적용했다. Chromium PC 1440px과 모바일 375px에서 예시의 말줄임, 거리 줄바꿈, 좌우 여백을 확인했다. 브라우저에서 긴 제목과 장소명을 주입한 별도 검사에서는 1440px·1025px·1024px·375px·320px에서 짧은 장소의 한 줄 표시와 긴 텍스트의 말줄임을 확인했다.

## 세션 안내 하단 주의 사항 (2026-12-11)

PC·모바일 세션 안내 하단의 `주의 사항` 제목에는 정보 문자를 표시하지 않는다. 본문은 상단 안내 사항과 `noteItem`을 공유해 줄높이 1.75를 적용한다. 출처는 이슈와 `RunningSessionSessionContent.tsx`, `RunningSession.recipe.tsx` 작업 트리다. [HKIT-3815](https://hokakorea.atlassian.net/browse/HKIT-3815)

Chromium의 여의도 상세에서 주의 사항 6개와 상단 안내 사항 3개 모두 PC 1464px에서 24.5px, 모바일 390px에서 22.75px로 표시됨을 확인했다.

## PC 세션 안내 정보 행 패딩 (2026-12-11)

세션 안내 정보 표의 각 행에 PC 위아래 패딩 18px을 적용한다. 모바일의 해당 행은 24px이며, 상단 신청 정보 표는 자체 규격을 사용한다. 출처는 이슈와 `RunningSession.recipe.tsx` 작업 트리다. [HKIT-3814](https://hokakorea.atlassian.net/browse/HKIT-3814)

Chromium의 여의도 상세에서 항목 8개의 위아래 패딩을 PC 1464px·1025px에서 18px, 모바일 1024px·390px에서 24px로 실측했다.

## PC 세션 안내 포스터 보조 제목 (2026-12-11)

PC 세션 안내 왼쪽의 `Hoka Run Club`에는 영문 H1(44px·700)을 적용한다. 아래 세션 제목과의 간격은 20px이다. 모바일은 영문 B1B(24px·700)와 20px 간격을 사용한다. 출처는 이슈와 `RunningSessionSessionContent.tsx`, `RunningSession.recipe.tsx` 작업 트리다. [HKIT-3813](https://hokakorea.atlassian.net/browse/HKIT-3813)

Chromium의 여의도 Road와 북악산 Trail 상세에서 PC 1464px·1025px, 모바일 390px 모두 해당 글자 크기·굵기와 간격을 실측했다.

## 상세 안내 사항 본문 행간 (2026-12-11)

러닝세션 상세의 `안내 사항` 본문은 PC·모바일 모두 `line-height: 1.75`를 사용한다. `RunningSessionSessionContent.tsx`에서 안내 사항에만 `RunningSession.recipe.tsx`의 줄높이 스타일을 적용한다. 출처는 이슈와 두 파일의 작업 트리다. [HKIT-3812](https://hokakorea.atlassian.net/jira/browse/HKIT-3812)

Chromium의 여의도 상세에서 안내 사항 3개 모두 PC 1464px에서 24.5px, 모바일 390px에서 22.75px을 실측했다. 모바일 첫 문구는 두 줄로 표시됐다. 별도 주의 사항은 각 플랫폼에서 21px과 19.5px이었다.

## 상세 안내 사항의 정보 문자 제거 (2026-12-11)

러닝세션 상세의 PC·모바일 `안내 사항` 제목은 텍스트만 표시한다. 정보 문자를 제거해 툴팁으로 오인될 수 있는 표시를 없앴다. 출처는 이슈와 `RunningSessionSessionContent.tsx` 작업 트리다. [HKIT-3811](https://hokakorea.atlassian.net/jira/browse/HKIT-3811)

Chromium 1464px·390px의 여의도 상세에서 제목과 안내 문구 3개를 확인했다. 별도 `주의 사항`의 표시는 기존과 같다.

## PC 상세 상단 정보 간격 (2026-12-11)

상세 상단의 PC 정보 목록에 `rowGap`과 `columnGap`을 16px로 지정한다. 항목명과 값의 가로 거리는 행의 기존 16px을 따르며, 모바일 행 사이는 12px이다. 출처는 이슈, 사용자 브라우저 코멘트와 `RunningSession.recipe.tsx` 작업 트리다. [HKIT-3810](https://hokakorea.atlassian.net/jira/browse/HKIT-3810)

Chromium의 여의도 상세에서 목록의 행 간격은 PC 1464px·1025px에서 16px, 모바일 1024px·390px에서 12px이었다. 모든 폭에서 이름과 값 사이 16px을 실측했다.

## PC 상세 카테고리 배지 높이 (2026-12-11)

상세의 Road·Trail 배지는 목록과 같은 `runClubCategoryBadge`를 사용한다. PC 배경 높이는 27px이고 위아래 패딩은 3px이다. 출처는 이슈의 목록과 동일한 높이 요청과 `RunningSession.recipe.tsx`, `RunningSessionPage.tsx`, `RunningSessionSessionContent.tsx` 작업 트리다. [HKIT-3809](https://hokakorea.atlassian.net/jira/browse/HKIT-3809)

Chromium에서 목록 8개와 여의도 Road·우먼스 Trail 상세 배지를 실측했다. PC 1440px·1025px에서는 모두 27px, 모바일 1024px·390px에서는 모두 31px이었고 글자 굵기는 700이었다.

## PC 목록 카테고리 배지 높이 (2026-12-11)

러닝세션 목록의 PC Road·Trail 배지 배경 높이는 27px이다. 목록 레시피의 최소 높이 27px과 위아래 패딩 3px을 기존 배지에 적용한다. 글자는 14px Bold(700), 줄높이는 21px이며 좌우 패딩은 8px이다. 수치 출처는 이슈에 첨부된 시안이다. [HKIT-3807](https://hokakorea.atlassian.net/jira/browse/HKIT-3807) · [Main / PLP / PDP](https://www.figma.com/design/soQFEF6eeDjnQP7wY9Q96M/Main---PLP---PDP)

Chromium에서 PC 1440px·1025px의 목록 배지 8개를 27px로 실측했다. 목록은 PC 1440px에서 변경 전 37px이었고, 모바일 1024px·390px에서는 31px로 표시됐다. HKIT-3807 검수 당시 여의도 상세 배지는 PC 37px·모바일 31px이었다. 구현 출처는 `RunningSessionPage.tsx`와 `RunningSession.recipe.tsx` 작업 트리다.

## 분류 배지와 상세 정보 UI (2026-12-01)

- 목록과 상세의 Road·Trail 배지는 `runningSessionCategoryBadgeProps`를 공유한다. PC 14px·모바일 10px에 모두 Bold(700)를 사용한다.
- 상세의 일정·장소·거리 요약은 PC 20px·모바일 16px Regular(400)다. 주소와 예약금 보조 안내문은 PC 16px·모바일 15px Regular(400)다.
- 상세 상단 정보 표에서 일시·장소 등 행 사이 세로 간격은 PC·모바일 12px이고, 항목명과 값 사이 가로 간격은 16px이다. 모바일 세션 신청 고정 바의 상단 구분선은 `black.20`(`#E9EAEB`)이다.
- `RunningSessionRecommendations`의 ‘로드 러닝 Essential’ 제목 위 여백은 PC 96px·모바일 72px이다. 보조 이미지가 있는 경우에도 추천 섹션에서 여백을 한 번 적용한다.

PC 2039px과 모바일 496px에서 목록의 배지 8개와 북악산·여의도·인왕산의 상세를 확인했다. 상세에서는 요약과 보조 문구의 크기·굵기, 모바일 신청 바의 고정 위치와 1px 구분선을 측정했다. 출처는 사용자 브라우저 코멘트와 해당 컴포넌트의 작업 트리다.

행 간격 정정 후 같은 PC·모바일 폭의 북악산 상세에서 ‘일시’ 행 하단과 ‘장소’ 행 상단 사이 12px, 같은 행의 열 간격 16px을 측정했다.

같은 브라우저에서 보조 이미지가 없는 북악산 상세와 보조 이미지가 있는 여의도 상세의 추천 제목 위 여백을 측정했다. 두 화면 모두 PC 96px·모바일 72px이었다.

## 목록 썸네일 원본 교체 (2026-12-01)

기존 카드 PNG 8개에는 둥근 모서리의 투명 픽셀이 있었다. 데스크톱 Figma에서 저장한 PC 러닝세션 목록의 이미지 원본을 기존 사진의 구도에 맞춰 371×494px PNG로 내보내고, `public/images/running-session/session-card-01.png`부터 `session-card-08.png`까지 교체했다. 목록은 기존 이미지 경로와 0px 반경을 사용한다. 일부 상세 화면도 동일한 카드 파일을 참조한다. [Main / PLP / PDP 러닝세션 목록](https://www.figma.com/design/soQFEF6eeDjnQP7wY9Q96M/Main---PLP---PDP).

브라우저 PC 2039px과 모바일 375px에서 최적화된 이미지 8개씩을 디코딩해 네 모서리의 알파 255와 링크의 계산 반경 0px을 확인했다. 러닝세션 이미지 경로 테스트 2건도 통과했다.

## 신청 팝업 4종 Figma 적용 (2026-11-25)

신청 확인은 이름·휴대폰번호·세션명·일시·장소와 취소·확인 버튼을 표시한다. 상세의 CTA로 열면 현재 세션 제목과 일시를 표시하고, IA의 확인 팝업 URL에서는 시안의 북악산 트레일 세션과 10월 30일 일시를 표시한다. 완료, 미성년자 제한과 모집 마감 안내는 확인 및 닫기 아이콘을 표시한다. 제한 문구는 시안과 상세 본문의 만 18세 기준을 사용한다. 신청 확인 모바일에는 닫기 아이콘을 표시하지 않는다.

네 상태 모두 기존 ModalDialog를 재사용한다. PC 팝업 최대 폭 640px·반경 10px, 모바일 양쪽 16px 여백·반경 8px, PC 버튼 너비 180px과 모바일 가용 폭을 적용했다. 버튼 높이는 42px이며 라벨은 15px이다. 확인 정보의 상하 테두리는 #E9EAEB이며 행 간격은 PC 16px·모바일 8px이다. 결과 안내 본문은 [공통 Alert 기준](ui.md#공통-alert-본문-크기-2026-12-01)에 따라 PC 20px·모바일 18px이다.

Figma 노드의 제목과 버튼 라벨은 숫자 추출값이 Regular/400이며, 연결된 굵기 모드는 각각 `Body Weights: Bold`와 `CTA Weights: Bold`다. 같은 디자인 파일에서 확인한 모드 매핑과 저장소의 모드 우선 정책에 따라 공통 모달의 Pretendard Bold/700을 적용한다. 신청정보 소제목은 Bold/700, 항목 라벨과 상세 주소는 Regular/400, 정보값·확인 질문·안내 본문은 Medium/500이다.

확인과 취소는 팝업을 닫는 로컬 동작이다. 회원·세션 식별자, 신청 요청과 결과, 연령·모집 판정 및 새로고침은 통합 소유자가 연결한다. 완료와 제한 상태는 고정 확인 URL에서 표시한다. [디자인][^figma-running-session-application-notices]과 [IA 연결](routing.md#러닝세션-신청-팝업-ia-연결-2026-11-25)을 참고한다.

PC 1440px·모바일 375px에서 네 상태 직접 진입, 문구, 규격, 닫기와 IA 검색·상태 링크를 확인했다. 고정 신청 확인의 새로고침, 상세의 여의도 세션명 표시, 확인 후 같은 상세 경로 유지와 Escape 닫기도 확인했다. 375×400px 뷰포트에서 확인 본문을 스크롤해도 하단 버튼이 보였다.

굵기 보정 후 PC·모바일 팝업 8개에서 텍스트 50개의 크기·계산 굵기를 Figma와 대조했다. 신청 확인의 제목·소제목·버튼은 실제 Pretendard Bold, 라벨은 Regular, 정보값과 질문은 Medium face를 사용했다. Panda 재생성과 변경 파일 ESLint·Prettier·TypeScript 검사도 통과했다.

마크업 인계 기준에 따라 기존 상세·팝업 소유권과 고정 URL을 사용했다. 화면 그래프 생성 후 그래프에 변경이 없었다. 변경 파일 ESLint·Prettier, Panda 생성, TypeScript와 Next 프로덕션 빌드(정적 페이지 172개)를 통과했다. IA 관련 테스트는 25개 중 24개가 통과했고 기존 `/mypage/preview-no-orders`의 활성 IA 링크 누락으로 1개가 실패했다.

[^figma-running-session-application-notices]: 사용자 지정 디자인 파일의 신청 확인·완료·미성년자 신청 제한·모집 마감 PC 및 모바일 프레임 8개.

## 신청 시작 알림 색상과 목록 이미지 모서리 (2026-11-05)

상세의 신청 예정 상태에서 ‘신청 시작’ 알림을 Figma 속성의 `Markdown/Red-100`(`#E10F00`)에 맞춰 기존 `--color-red-80`으로 표시한다. 목록의 세션 카드 이미지는 Figma 변경 코멘트에 맞춰 PC의 8px 반경을 0으로 바꾸고 모바일도 같은 0을 사용한다.[^figma-running-session-opening-color][^figma-running-session-card-corners]

[^figma-running-session-opening-color]: 지정 노드의 변경 코멘트와 ‘신청 시작’ 텍스트 색상 속성.

[^figma-running-session-card-corners]: 지정 목록 노드의 이미지 모서리 변경 코멘트.

2026-11-02 사용자가 지정한 /running/running-session과 /running/running-session/yeouido-night에 적용했다. 원본 섹션에서 PC 목록·빈 목록·상세·신청예정, 모바일 목록·빈 목록·상세와 고정 CTA을 확인했다. 필요한 카드·신청 정보·안내·CTA 자식 노드도 읽었다. 동일 섹션의 모집 마감·모바일 미리보기는 기존 상태 표시와 공유 컴포넌트 경계를 유지했다. 헤더·일반 사이트 푸터의 추가 디자인 변경은 하지 않았다.[^figma-running-session]

## 목록

- PC 본문 최대 1532px·상단/하단 96px, 제목 EN heading4 50px/900·32px 설명 간격·40px 필터 간격이다. 정상 PC 필터는 40px 높이의 기존 Button short이며 8px 간격이다.
- PC 카드 4열·가로 16px·행 96px, 최대 이미지 371×494px(기존 3:4), 사진/배지 간격 20px·배지/제목 14px·제목/일정 16px·본문/자세히 보기 26px이다. 자세히 보기는 140×48px이다.
- 모바일 상단 48px·좌우 16px, 제목은 시안의 한글 font face를 명시한 headingKr3 36px/900, 설명은 body3 16px이다. 텍스트 그룹 최대 316px·제목/설명 24px이며 신청내역 링크를 필터 위 별도 행에 표시한다.
- 모바일 필터는 검정/회색 동일 폭·44px, 카드 사진은 화면 폭 정사각형이다. 카드 텍스트는 16px 패딩·20px 제목·16px 일정이다. 카드 사이 하단 48px+목록 gap 16px을 두며 마지막 카드의 추가 48px은 생략한다. 본문 하단은 72px이다.
- 사진 오버레이 날짜·장소는 36px, 두 줄 사이 8px이다. 기존 PNG 사진·세션 ID·일정·필터 결과 데이터는 유지했다. PC 이미지 sizes는 실제 4열·1200px 최소 캔버스·최대 371px, 명시적 모바일은 100vw에서 계산한다.
- 빈 목록은 기존 /preview-empty URL을 유지한다. PC 484×48px 분할 필터·516px 안내 영역·안내 아래 신청 내역 링크·하단 160px, 모바일 44px 필터·504px 안내 영역과 body4 14px 문구를 적용한다.

## 상세

- PC hero 최대 1340px·640px 정사각 이미지/정보 열·60px 간격·상하 96px이다. 제목 36px/900·일정 20px, 배지/제목 12px·제목/일정 16px, 주요 그룹 32px·안내/버튼 40px이다. 모바일 이미지 전체 폭·제목 28px·일정 16px·좌우 16px·아래 72px이다.
- hero 사실 정보는 dl/dt/dd를 유지한다. 라벨 열 58px·간격 16px, 상하 32px·행 간격 24px이며 모바일도 본문 16px을 사용한다. 보조 설명은 14px·상단 4px이다.
- 안내 배경은 기존 black.10(#F7F7F9), PC 상하 96px·좌측 72px 기준의 최대 1558px 그리드(858/640px·60px 간격)이다. 모바일 위 48px·아래 72px·좌우 16px·포스터/안내 사이 64px이다. 포스터는 기존 세션 카테고리의 내용을 유지하며 PC 제목 84px·모바일 42px, eyebrow PC 42px·모바일 28px이다.
- 안내 표 행은 상하 24px·라벨 60px·간격 16px이다. 안내 본문은 16px, 표 내용 14px, 주의 사항은 PC 14px/모바일 12px이다.
- 고정 신청 바는 모바일 좌우/위 16px·아래 max(32px, safe-area)와 48px 버튼이다. 모집중/모집마감/신청예정의 기존 문구·disabled를 유지한다. footer 뒤 96px+safe-area로 가림을 방지한다.
- PC 보조 이미지 자리 표시는 최대 1776px·2.6667 비율·상하 96px이다. showSupplementalImagePlaceholder를 명시한 여의도/기존 북촌 fixture에서만 표시한다. 실제 운영 사진은 연결되지 않았다. 추천 상품은 기존 products 표시 데이터와 Carousel을 유지하며 섹션 폭 1776px·간격 16px·제목 36px을 scope 안에서 지정했다. 모바일 추천/보조 이미지 숨김은 당시 유지했으며, 아래 2026-11-23 변경으로 해제했다.

## 공통 배지와 표시 데이터

Badge.runningSessionCategory의 production 사용처는 목록·상세 두 곳이다. 이 모드만 8px 패딩·EN body4 14px/400·Road #E1FF04·Trail #5E661F로 맞췄다. 일반 배지·status·promotion 모드는 변경하지 않았다. 제목·날짜·사진은 기존 데이터와 외부 Context를 읽으며, 디자인에 등장한 북촌/북악산 내용을 여의도 ID에 덮어쓰지 않았다.

applicationOpeningLabel은 연결 소유자가 전달하는 신청 시작 표시 문구다. 기존 미연결 신청예정 날짜는 fixture와 Storybook에 옮겼고, 운영 데이터에 이 값이 없으면 임의 날짜를 만들어 표시하지 않는다. showSupplementalImagePlaceholder는 시안용 표시 옵션이며 ID로 추정하지 않는다.

## 신청 연결과 검증

기존 RunningSessionDataContext.detail과 useRequestAction을 유지한다. 상세 경로 조회의 session/facts/guide/recommendedProducts는 현재 Context에서 읽는다. apply(session.id) 완료 전 성공 안내를 표시하지 않고, request.pending/binding.pending을 hero/고정 신청 버튼에 전달해 요청 중 비활성화한다. 실패는 기존 alert에 남기고 상세를 유지한다. 성공 후 세션/신청내역 갱신·오래된 응답 폐기는 연결 소유자의 책임이다. 새 API·결제·인증은 구현하지 않았다.

> 2026-11-05 현행화: `RunningSessionDataContext.detail`과 `useRequestAction`은(는) 2026-11-02 [전체 화면 퍼블리싱 인계](state.md#전체-화면-퍼블리싱-인계-2026-11-02)에서 제거됐다. 현재는 준비된 표시 데이터와 로컬 UI 조작만 있으며 연결 경계는 [데이터 바인딩](data-binding.md#현재-연결-경계-2026-11-05)을 따른다.

기존 Integration/RemainingBinding RunningSessionApplication을 수동 완료 Promise로 보강하고 모바일 시나리오를 추가했다. api-session-99의 늦은 응답·제목 교체·정원 45명/예약금 8,000원·pending disabled·실패 유지·재시도·완료 후 성공 안내를 PC/MO에서 실행해 data-running-application-result=passed를 확인했다. Storybook 검증용 응답 버튼은 제품 UI에 포함되지 않는다.

실제 앱에서 PC 1920px(clientWidth 1905px)의 목록 1532px·카드 371px·제목 50px, 상세 이미지 640px·제목 36px·안내 그리드 858/640px을 측정했다. 모바일 375px(clientWidth 360px)의 제목 36px·분할 필터 44px·전체 폭 사진·상세 제목 28px·고정 버튼 48px·가로 넘침 없음, 빈 목록 504px·14px 문구, 모집마감/신청예정 disabled를 확인했다. 목록 필터와 미연결 신청 준비 안내·Escape 닫기도 확인했다. 이미지 8개의 로드와 기존 10개 PNG 경로 검사를 통과했다. 세로 scrollbar 15px·배너 50px 차이는 Figma와 구분한다. 실기기 모바일의 overlay scrollbar와 전수 시각 회귀를 검증한 것은 아니다.

앱의 상세 한글 제목은 Pretendard-Black custom font 사용을 확인했다. 기존 next/font/local과 Storybook 별도 face 등록은 유지한다. 최종 검사 결과와 추가 Storybook 상태 확인은 아래 후속 기록에 추가한다. 검증 주체: codex/gpt-6, 2026-11-02T04:21:59.926Z.

[^figma-running-session]: 사용자가 제공한 Figma 링크의 지정 노드와 필요한 하위 노드를 읽고 화면 export와 대조했다. 원본을 수정하지 않았다.

## 공통 EmptyState 재사용과 최종 검증

사용자가 지적한 러닝세션 빈 안내의 직접 Center/Stack/Typography 구성을 제거하고 기존 EmptyState(title, action)를 재사용했다. 공통 owner에 선택적 className과 typed titleProps(variant/mo/weight/tone/className)를 추가해 영역 높이·본문 타이포를 호출자가 지정한다. 기존 standard/minimal 기본값·제목 heading7·설명/액션·compound API는 유지한다. 러닝세션은 EmptyState 한 개로 PC 516px·body3, MO 504px·body4를 표시하며 신청 내역 action은 PC에서만 전달한다.

지정 두 URL의 PC/MO 실측·이미지·필터·신청 안내를 확인했다. 빌드된 Storybook의 PC/MO 빈 목록과 상세 open/closed/upcoming 8개 상태에서 484×48/44px 필터·516/504px 안내·48px 버튼과 disabled·포스터 84/42px을 확인했다. Badge Filled 기본 스토리는 기존 배송완료 표시를 유지했다. Integration/RemainingBinding의 PC/MO 신청 시나리오에서 비표준 ID·늦은 응답·교체·pending·실패/재시도·성공을 실행했다.

Panda 생성·타입 검사·대상 ESLint/Prettier·Next/Storybook 빌드와 기존 이미지 경로 검사 2건을 통과했다. 전체 lint는 작업 범위 밖 FindAccountContent.tsx의 css와 signup/complete/page.tsx의 Stack 미사용 import 2건으로 실패했다. 실서비스 호출·결제는 검증하지 않았으며 연결 소유자의 작업으로 남는다. 픽셀 일치율은 산출하지 않았다. 최종 문서 갱신: codex/gpt-6, 2026-11-02T04:28:10.019Z.

공통 EmptyState의 기본/Minimal 스토리를 빌드 결과에서 재확인했다. 두 제목은 기존 28px/900을 유지하고 standard 위 96px·아래 160px, minimal 위 42px·최소 높이 180px을 확인했다. 러닝세션 호출의 PC 516px·16px·링크 1개, 모바일 504px·14px·링크 없음도 확인했다.

## 카드·정보·하단 바 공통 재사용 (2026-11-02)

목록 카드는 Card, 상세 세션/코스 정보는 DescriptionList, 모바일 고정 신청 바는 OrderActionBar.mobileOnly를 재사용한다. 카드 article·정보 dt/dd·모바일 전용 행·58/60px 라벨 열·안전 영역·기존 신청 버튼/콜백을 유지한다. 신청 내역은 Badge.textProps와 Divider의 vertical 옵션으로 기존 글꼴과 선을 보존한다. [전체 공통 판단과 실제 비교](common-reuse-audit.md)를 참고한다.

전수 대조 검토: codex/gpt-6, 2026-11-02T05:57:28Z. 미커밋 변경 출처는 [조사표](common-reuse-audit.md)의 working_tree_sources에 기록한다.

## 모바일 보조 이미지와 Essential 추가 (2026-11-23)

출처: [최신 러닝클럽 상세 디자인](https://www.figma.com/design/soQFEF6eeDjnQP7wY9Q96M/Main---PLP---PDP), 작업 트리의 `src/app/running/running-session/[sessionId]/_components/RunningSessionSessionContent.tsx`. 검토 주체 codex/gpt-6, 2026-11-23 KST.

모바일에서 보조 이미지와 로드 러닝 Essential을 기존 컴포넌트로 표시한다. 이미지 표시 여부는 기존 showSupplementalImagePlaceholder fixture 옵션을 따른다. 모바일 이미지는 전체 콘텐츠 폭·1:1·외부 여백0, 안내 글자는 관측 Bold/700에 맞춘 Pretendard22px/700·행간34px이다. 굵기 모드 이름은 확인하지 못했다. Essential은 상하72px, 제목/목록16px, 좌측16px, 상품 간10px을 적용했다. 기존 상품 카드 폭150px과 표시 데이터는 유지한다. PC의 이미지 비율2.6667·상하96px과 추천 영역 하단192px을 유지한다. API나 서비스 계약은 추가하지 않았다.

실행 검증: 375px viewport/clientWidth360px에서 이미지360×360px, 안내22px/700, 추천 상하72px, 제목/상품 시작x16px, 상품150px·다음 시작x176px 및 가로 넘침 없음을 확인했다. 상품 이미지 로드와 드래그 후 레일 이동을 확인했다. PC1440px/clientWidth1425px에서 이미지1315×493.1px, 기존 추천 패딩과 가로 넘침 없음을 확인하고 PC/MO 스크린샷을 검토했다. 변경 경로 ESLint·Prettier, 전체 TypeScript, Panda 생성을 통과했다. 설치된 Next CSS 가이드와 마크업 인계의 Panda·소유권·반응형 경계를 검토했다. 자식 상세 조회는 API429로 중단했으므로 상품/제목의 세부 최신 디자인 일치는 미확정이며 기존 표현을 유지한다. Next 전체 빌드와 실제 모바일 기기는 검증하지 않았다.
