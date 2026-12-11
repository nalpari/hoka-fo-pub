export const utmbImages = {
  hero: {
    desktopImage: '/images/utmb/hero-desktop.webp',
    mobileImage: '/images/utmb/hero-mobile.webp',
  },
  ending: {
    desktopImage: '/images/utmb/ending-desktop.webp',
    mobileImage: '/images/utmb/ending-mobile.webp',
  },
};

export const utmbVideo = {
  title: 'HOKA x UTMB',
  embedUrl: 'https://www.youtube-nocookie.com/embed/DEm5Boi4lN8',
};

export const courseMetrics = [
  '출발지',
  '총 거리',
  '누적 상승 고도',
  '최고 고도',
  '통과 국가',
  '제한시간',
  '비포장 구간',
  '참가 정원',
] as const;

export type Course = {
  id: string;
  label: string;
  metrics: readonly [value: string, detail: string][];
};

export const utmbCourses = [
  {
    id: 'utmb',
    label: 'UTMB® (100M)',
    metrics: [
      ['샤머니', '프랑스'],
      ['171km', '106마일'],
      ['9,963m', '에베레스트 높이의 약 1.1배'],
      ['2,567m', '8,420피트'],
      ['3개국', '프랑스, 이탈리아, 스위스'],
      ['46.5시간', '완주 기준 컷오프'],
      ['85%', '전체 코스 기준'],
      ['2,500', '추첨 및 초청'],
    ],
  },
  {
    id: 'ccc',
    label: 'CCC® (100K)',
    metrics: [
      ['쿠르마외르', '프랑스'],
      ['100km', '62.1마일'],
      ['6,155m', '20,196피트'],
      ['2,567m', '8,408피트'],
      ['2개국', '프랑스, 스위스'],
      ['26.5시간', '완주 기준 컷오프'],
      ['80%', '전체 코스 기준'],
      ['2,000', '추첨 및 초청'],
    ],
  },
  {
    id: 'occ',
    label: 'OCC (50K)',
    metrics: [
      ['오르시에르', '스위스'],
      ['55km', '34.2마일'],
      ['3,424m', '11,237피트'],
      ['2,202m', '7,224피트'],
      ['2개국', '스위스, 프랑스'],
      ['14.5시간', '완주 기준 컷오프'],
      ['95%', '전체 코스 기준'],
      ['1,000', '추첨 및 초청'],
    ],
  },
] as const satisfies readonly Course[];

export const utmbInfoCards = [
  {
    id: 'running-stones',
    subtitle: 'Running Stones',
    title: '러닝 스톤',
    description:
      'UTMB 월드 시리즈 대회를 완주하면 얻을 수 있는 추첨 기회입니다. 러닝 스톤을 많이 모을수록 몽블랑 파이널 참가 추첨에서 당첨될 가능성이 높아집니다.',
  },
  {
    id: 'utmb-index',
    subtitle: 'UTMB Index',
    title: '인덱스',
    description:
      'UTMB가 인정하는 트레일러닝 대회의 완주 기록을 바탕으로 러너의 실력을 평가하는 점수입니다. 대회별 완주 시간과 코스 특성 등을 종합해 산정하며, 몽블랑 파이널 참가 자격을 판단하는 데 활용됩니다.',
  },
] as const;
