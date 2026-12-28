export const guideFactLabels = [
  '신발 유형',
  'BEST FOR',
  '특징',
  '추천 고객',
  '무게',
  '드롭',
] as const;

type GuideProduct = {
  name: string;
  image: string;
  imageHasBackdrop?: boolean;
  description: string;
  facts: readonly [type: string, bestFor: string, feature: string, runner: string];
  weight: string;
  drop: string;
  links: readonly { gender: 'women' | 'men'; href: string }[];
  comingSoon?: 'artwork' | 'silhouette';
};

type GuideGroup = {
  id: string;
  title: string;
  shoeType: string;
  summary: string;
  description: string;
  mobileTypeRegular?: boolean;
  products: readonly GuideProduct[];
};

export type RunningGuide = {
  activity: 'road-running' | 'trail-running';
  label: string;
  title: string;
  introduction: string;
  typesTitle: string;
  desktopImage: string;
  mobileImage: string;
  heroAlt: string;
  purposes: readonly { label: string; groups: readonly string[] }[];
  groups: readonly GuideGroup[];
};

function searchHref(query: string) {
  return `https://hokakorea.co.kr/search?q=${encodeURIComponent(query)}`;
}

function genderSearchLinks(query: string) {
  return (['women', 'men'] as const).map((gender) => ({
    gender,
    href: `${searchHref(query)}&gender=${gender}`,
  }));
}

export const roadRunningGuide = {
  activity: 'road-running',
  label: '로드 러닝화 가이드',
  title: 'Built for the Road',
  introduction:
    '일상의 러닝부터 새로운 기록에 도전하는 레이스까지.\n당신의 러닝 목적에 맞는 최적의 러닝화를 만나보세요.',
  typesTitle: '호카 로드 러닝화 유형 가이드',
  desktopImage: '/images/running-guides/road-hero-desktop.webp',
  mobileImage: '/images/running-guides/road-hero-mobile.webp',
  heroAlt: '도로 위를 나란히 달리는 두 러너',
  purposes: [
    { label: '데일리 러닝', groups: ['stability', 'cushion'] },
    { label: '스피드 훈련', groups: ['speed'] },
    { label: '기록 도전', groups: ['race'] },
  ],
  groups: [
    {
      id: 'stability',
      title: 'Feel the support',
      shoeType: '안정화',
      summary: '흔들림 없이 안정적으로\n즐기는 워킹&러닝',
      description: '흔들림을 잡아주는 안정적인 러닝을 위한',
      products: [
        {
          name: 'Arahi 9',
          image: 'arahi-9-1176570-sstc.webp',
          description: '부드러운 착화감과 균형 잡힌 지지력',
          facts: [
            '안정화',
            '로드 러닝 / 워킹',
            '편안한 착화감, 안정적인 주행',
            '가볍고 편안하게 매일 신는 안정화를 찾는 러너',
          ],
          weight: 'W 232g / M 283g',
          drop: '8mm',
          links: genderSearchLinks('아라히9'),
        },
        {
          name: 'Gaviota 6',
          image: 'gaviota-6-1171935-alkt.jpg',
          imageHasBackdrop: true,
          description: '편안한 발볼과 최상의 지지력의 안정화',
          facts: [
            '안정화',
            '로드 러닝 / 워킹',
            '넓은 발볼, 최상의 지지력',
            '편안한 발볼과 흔들림 없는 지지력을 찾는 러너',
          ],
          weight: 'W 245g / M 291g',
          drop: '6mm',
          links: genderSearchLinks('가비오타6'),
        },
      ],
    },
    {
      id: 'cushion',
      title: 'Soften every landing',
      shoeType: '쿠션화',
      summary: '부드러운 쿠셔닝이 편하게\n받쳐주는 워킹&러닝',
      description: '부드러운 쿠셔닝으로 즐기는 데일리 러닝을 위한',
      products: [
        {
          name: 'Bondi 10',
          image: 'bondi-10.webp',
          description: '프리미엄 쿠셔닝, 최상의 편안함',
          facts: [
            '쿠션화',
            '로드 러닝 / 워킹',
            '프리미엄 맥스 쿠셔닝, 오래 지속되는 편안함',
            '고급스러운 착화감과 최상의 쿠셔닝을 찾는 러너',
          ],
          weight: 'W 263g / M 312g',
          drop: '5mm',
          comingSoon: 'artwork',
          links: [],
        },
        {
          name: 'Clifton 11',
          image: 'clifton-11-1177538-arss.jpg',
          imageHasBackdrop: true,
          description: '매일의 러닝을 더 즐겁게, 클리프톤',
          facts: [
            '쿠션화',
            '로드 러닝 / 워킹',
            '가벼운 쿠셔닝과 편안함을 두루 갖춘 올라운더',
            '균형 잡힌 쿠셔닝으로 편안한 러닝을 원하는 데일리 러너',
          ],
          weight: 'W 236g / M 282g',
          drop: '8mm',
          links: genderSearchLinks('클리프톤11'),
        },
        {
          name: 'Clifton PRO',
          image: 'clifton-pro-1176510-mrts.webp',
          description: '역동적인 반발력과 경쾌한 쿠셔닝',
          facts: [
            '쿠션화',
            '로드 러닝',
            '클리프톤의 안정성에 경쾌한 반발력을 더한 러닝화',
            '편안함은 그대로, 더욱 역동적인 러닝을 원하는 러너',
          ],
          weight: 'W 242g / M 296g',
          drop: '8mm',
          links: [{ gender: 'men', href: searchHref('클리프톤pro') }],
        },
      ],
    },
    {
      id: 'speed',
      title: 'Push the pace',
      shoeType: '스피드화',
      summary: '더 빠른 페이스를 위한\n스피드 훈련',
      description: '더 빠른 페이스에 도전하는',
      products: [
        {
          name: 'Mach 7',
          image: 'mach-7.webp',
          description: '경쾌하고 가벼운 데일리 트레이너',
          facts: [
            '스피드화',
            '로드 러닝',
            '가볍고 경쾌한 반발력의 데일리 스피드 러닝화',
            '템포런, 빌드업 훈련 등 더 빠른 스피드를 원하는 러너',
          ],
          weight: 'W 203g / M 238g',
          drop: '5mm',
          links: genderSearchLinks('마하7'),
        },
      ],
    },
    {
      id: 'race',
      title: 'Fly on race day',
      shoeType: '레이스화',
      summary: 'PB를 향한 레이스 데이\n전용 퍼포먼스',
      description: '최고의 퍼포먼스를 위한',
      products: [
        {
          name: 'Rocket X3',
          image: 'rocket-x3.webp',
          description: '나의 한계를 넘는 질주를 위한 레이싱화',
          facts: [
            '레이스화',
            '로드 레이스',
            '안정감과 강력한 추진력을 두루 갖춘 카본화',
            '풀코스 레이스 끝까지 안정적인 주행을 유지하고 싶은 러너',
          ],
          weight: '226g (UNI)',
          drop: '7mm',
          comingSoon: 'silhouette',
          links: [],
        },
        {
          name: 'Cielo X1 3.0',
          image: 'cielo-x1-30.webp',
          description: '레이스를 위한 초경량 고반발 레이스 슈퍼슈즈',
          facts: [
            '레이스화',
            '로드 레이스',
            '초경량을 바탕으로 강력한 추진력이 느껴지는 카본화',
            '가볍고 빠른 주행감으로 최고의 기록에 도전하는 러너',
          ],
          weight: 'W 175g / M 213g',
          drop: '7mm',
          comingSoon: 'silhouette',
          links: [],
        },
      ],
    },
  ],
} as const satisfies RunningGuide;

export const trailRunningGuide = {
  activity: 'trail-running',
  label: '트레일 러닝화 가이드',
  title: 'Built for the Trail',
  introduction:
    '트레일 러닝이란, 거친 산과 언덕 지형을 달리는 러닝입니다.\n무한한 자연과 나만의 리듬을 즐겨보세요.',
  typesTitle: '호카 트레일 러닝화 유형 가이드',
  desktopImage: '/images/running-guides/trail-hero-desktop.webp',
  mobileImage: '/images/running-guides/trail-hero-mobile.webp',
  heroAlt: '바위가 있는 산길을 달리는 러너',
  purposes: [
    { label: '하이킹&트레일 러닝', groups: ['daily-trail'] },
    { label: '기록 도전', groups: ['race'] },
  ],
  groups: [
    {
      id: 'daily-trail',
      title: 'Hit the trail',
      shoeType: '데일리 트레일화',
      summary: '편안하게 잡아주는\n트레일 올라운더',
      description: '균형잡힌 쿠션과 안정적인 그립의',
      products: [
        {
          name: 'Speedgoat 7',
          image: 'speedgoat-7-figma.webp',
          description: '빠른 반응성, 강력한 접지력, 트레일의 올라운더',
          facts: [
            '쿠션화',
            '트레일 러닝/하이킹',
            '뛰어난 접지력과 민첩성',
            '트레일 입문부터 대회까지 한 켤레로 해결하고 싶은 러너',
          ],
          weight: 'M 275g / W 235g',
          drop: '5mm',
          links: genderSearchLinks('스피드고트7'),
        },
        {
          name: 'Challenger 9',
          image: 'challenger-9.webp',
          description: '로드부터 트레일까지 어디서든 편안한 쿠셔닝',
          facts: [
            '쿠션화',
            '로드 러닝/ 트레일 러닝/하이킹',
            '로드와 트레일에 모두 적합한 균형 잡힌 쿠셔닝 및 아웃솔 러그',
            '트레일 입문, 로드와 트레일을 한 켤레로 해결하고 싶은 러너',
          ],
          weight: 'M 280g / W 265g',
          drop: '8mm',
          comingSoon: 'silhouette',
          links: [],
        },
        {
          name: 'Mafate 5',
          image: 'mafate-5.webp',
          description: '거친 산길을 오래 달려도 편안한 풍부한 쿠셔닝',
          facts: [
            '쿠션화',
            '트레일 러닝/하이킹',
            '편안한 쿠셔닝과 안정감',
            '맥스 쿠션으로 험준한 코스에서의 충격을 줄이고 싶은 러너',
          ],
          weight: 'M 332g / W 286g',
          drop: '8mm',
          comingSoon: 'silhouette',
          links: [],
        },
      ],
    },
    {
      id: 'race',
      title: 'Lead the pack',
      shoeType: '레이스화',
      summary: '최고의 기록에 도전하는\n트레일 레이스 퍼포먼스',
      description: '지형별 맞춤 대응으로,\n어디에서나 최고의 기록을 내는',
      mobileTypeRegular: true,
      products: [
        {
          name: 'Tecton X4',
          image: 'tecton-x4.webp',
          description: '트레일에서의 빠른 레이스를 위해 설계된 Tecton',
          facts: [
            '레이스화',
            '트레일 러닝/ 레이스',
            '카본의 강력한 추진력과 거친 지형에 대응하는 접지력',
            '완만한 코스는 물론, 험준한 지형에서의 레이스를 준비하는 러너',
          ],
          weight: 'M 275g / W 234g',
          drop: '5mm',
          comingSoon: 'silhouette',
          links: [],
        },
      ],
    },
  ],
} as const satisfies RunningGuide;
