export type Placement = {
  x: number;
  y: number;
  width: number;
  depth: number;
};

export type StoryLayer = {
  desktop: Placement;
  mobile?: Placement;
};

type Artwork = {
  file: string;
  width: number;
  height: number;
};

export type StoryPhoto = StoryLayer & {
  image: Artwork;
  mobileImage?: Artwork;
  alt?: string;
  edge?: 'left' | 'right' | 'square';
  mobileHidden?: boolean;
  zoom?: boolean;
  eager?: boolean;
  fadeOnEnter?: boolean;
  translucent?: number;
};

// Coordinates are the projected viewport percentages at scroll position zero. Depth
// determines how much of the document scroll is applied to the layer (1 = normal scroll).
function at(x: number, y: number, width: number, depth: number): Placement {
  return { x, y, width, depth };
}

function artwork(file: string, width: number, height: number): Artwork {
  return { file, width, height };
}

/** [ 개발팀 바인딩 ] Our Story 라우트가 공식 캠페인 본문과 로컬 미디어, PC·모바일 배치를 준비합니다. CMS 또는 별도 조회는 없고, 영상 재생과 시각 효과는 본문 컴포넌트에서 처리합니다. */
export const ourStory = {
  intro: 'Everything we do is rooted in optimism.',
  video: {
    file: 'ocean-timelapse.mp4',
    desktop: at(56.33, 15, 34, 1 / 3),
    mobile: at(31.92, 43.75, 64.4, 1 / 3),
  },
  jump: {
    desktop: at(0, 1.08, 27.97, 1 / 3.7),
    image: artwork('hero-jump.jpg', 899, 969),
    edge: 'right',
    mobileHidden: true,
    eager: true,
  },
  openingRunners: {
    desktop: at(30.91, 7.83, 39.13, 1 / 2.3),
    mobile: at(4.82, 24.61, 68.87, 1 / 2.3),
    image: artwork('desert-run.jpg', 1346, 1652),
    eager: true,
  },
  optimism: {
    desktop: at(6, 38.33, 24, 1 / 3),
    mobile: at(7.14, 132.5, 85.71, 1 / 2.8),
    image: artwork('optimism.png', 558, 104),
  },
  mountain: {
    desktop: at(0, 61.67, 100, 1 / 3),
    mobile: at(0, 170.33, 100, 1 / 3),
    image: artwork('mountain-origins.jpg', 1600, 900),
    mobileImage: artwork('mountain-mobile.jpg', 750, 1626),
    gradient: artwork('orange-gradient.jpg', 971, 1080),
    mobileGradient: artwork('orange-gradient-mobile.jpg', 750, 1626),
  },
  shoe: {
    desktop: at(-2.59, 72.59, 51.63, 1 / 2.7),
    mobile: at(2.33, 216, 95.2, 1 / 3),
    image: artwork('shoe.png', 500, 238),
  },
  origins: {
    desktop: at(7.33, 96.33, 77, 1 / 3),
    mobile: at(7.33, 288, 83.33, 1 / 3),
    paragraphs: [
      {
        desktop: [
          'HOKA was born out of the unwavering belief',
          'that if you ignored the doubters,',
          'brushed off the critics,',
          'and poured your heart into a wild idea,',
        ],
        mobile: [
          'HOKA was born out of the',
          'unwavering belief that if',
          'you',
          'ignored the doubters,',
          'brushed',
          'off the critics, and poured',
          'your heart into a wild idea,',
        ],
      },
      {
        desktop: ['it was possible to create a shoe', 'that let people fly down mountains.'],
        mobile: ['it was possible to create a', 'shoe that let people fly', 'down mountains.'],
      },
    ],
  },
  cliff: {
    desktop: at(10.33, 130.67, 38.5, 1 / 3),
    mobile: at(3.75, 408.75, 68.91, 1 / 3.2),
    image: artwork('cliff-river.jpg', 800, 1044),
  },
  pursuits: {
    desktop: at(57.31, 161.92, 42.31, 1 / 2.6),
    mobile: at(8.33, 543, 96, 1 / 3),
    paragraph: {
      desktop: [
        'Next we pushed our pursuits forward —',
        'certain there was a way to design running shoes',
        'that could be remarkably kind to the human body',
        'and still be world-class fast.',
      ],
      mobile: [
        'Next we pushed our pursuits',
        'forward—certain there was a',
        'way to design running shoes',
        'that could be remarkably',
        'kind to the human body and',
        'still be world-class',
        'fast.',
      ],
    },
  },
  hills: {
    desktop: at(0, 196.92, 100, 1 / 2.6),
    mobile: at(0, 613.67, 100, 1 / 3),
    image: artwork('running-hills.jpg', 2880, 1800),
    mobileImage: artwork('running-hills-mobile.jpg', 750, 1704),
    edge: 'square',
  },
  athletics: [
    {
      desktop: at(0, 204.23, 16.93, 1 / 2.6),
      mobile: at(0, 641.38, 28.86, 1 / 2.9),
      image: artwork('road-running.jpg', 459, 669),
      edge: 'right',
    },
    {
      desktop: at(16.25, 212.5, 30.75, 1 / 2.4),
      mobile: at(26, 621, 45.1, 1 / 3),
      image: artwork('red-shorts.jpg', 600, 886),
    },
    {
      desktop: at(45.38, 187.69, 31.77, 1 / 2.6),
      mobile: at(49, 483, 53.1, 1 / 3),
      image: artwork('city-movement.jpg', 800, 678),
    },
    {
      desktop: at(70, 173, 15.87, 1 / 3),
      mobile: at(5, 506, 45.33, 1 / 3),
      image: artwork('joy.png', 432, 159),
      alt: 'Joy',
      fadeOnEnter: true,
    },
  ] satisfies StoryPhoto[],
  today: {
    desktop: at(49.23, 218.46, 44, 1 / 2.6),
    mobile: at(9, 768.67, 88.66, 1 / 3),
    paragraph: {
      desktop: [
        'we make gear for pro runners and first milers,',
        'ultra-marathoners and mountain roamers,',
        'neighborhood walkers and wild trail runners,',
        'that lets moving go beyond performance.',
      ],
      mobile: [
        'we make gear for pro runners',
        'and first milers, ultra-',
        'marathoners',
        'and mountain roamers,',
        'neighborhood walkers and',
        'wild',
        'trail runners, that lets moving',
        'go',
        'beyond performance.',
      ],
    },
  },
  movement: [
    {
      desktop: at(0, 265.77, 19.62, 1 / 2.6),
      mobile: at(0, 973.33, 39.67, 1 / 3),
      image: artwork('movement-together.jpg', 521, 571),
      mobileImage: artwork('human-wings-mobile.jpg', 734, 602),
      edge: 'right',
    },
    {
      desktop: at(41.54, 238.08, 38.08, 1 / 2.6),
      mobile: at(4.33, 859.33, 91.3, 1 / 3),
      image: artwork('runners-hands.jpg', 1000, 1227),
      zoom: true,
      edge: 'square',
    },
    {
      desktop: at(78.08, 221.54, 23.08, 1 / 2.6),
      mobile: at(73.1, 682.41, 45.52, 1 / 2.9),
      image: artwork('hike.jpg', 779, 601),
      edge: 'left',
    },
    {
      desktop: at(0, 250.77, 53.08, 1 / 2.6),
      mobile: at(0, 949.67, 100.27, 1 / 3),
      image: artwork('hoka-wings.png', 2000, 742),
      mobileImage: artwork('hoka-wings-mobile.png', 1279, 770),
      edge: 'right',
      translucent: 0.9,
    },
  ] satisfies StoryPhoto[],
  closing: {
    desktop: at(17.31, 291.54, 36, 1 / 2.6),
    mobile: at(8, 1038, 85, 1 / 3),
    paragraphs: [
      {
        desktop: [
          'Because every run is about more than just a run.',
          "It's about finding oneself.",
          'Losing oneself.',
        ],
        mobile: [
          'Because every run is about',
          'more than just a run.',
          "It's about finding oneself.",
          'Losing oneself.',
        ],
      },
      {
        desktop: ['Movement is good magic. For all of us.'],
        mobile: ['Movement is good magic.', 'For all of us.'],
      },
      {
        desktop: [
          'And sharing it with as many people as possible',
          'is our whole reason for being.',
        ],
        mobile: [
          'And sharing it with as many',
          'people as possible is our whole',
          'reason for being.',
        ],
      },
    ],
  },
  ending: [
    {
      desktop: at(56.92, 278.08, 33.46, 1 / 2.6),
      mobile: at(4.33, 1140.67, 82.17, 1 / 3),
      image: artwork('run-and-stop.jpg', 950, 1166),
    },
    {
      desktop: at(90, 333.64, 2.73, 1 / 2.2),
      mobile: at(85.45, 1496.36, 10, 1 / 2.2),
      image: artwork('possibility.png', 79, 597),
      translucent: 0.8,
    },
  ] satisfies StoryPhoto[],
  starburst: {
    desktop: at(0, 673.6, 100, 1 / 1.25),
    mobile: at(0, 2580, 100, 1 / 1.5),
    image: artwork('starburst.jpg', 2880, 1419),
    mobileImage: artwork('starburst-mobile.jpg', 750, 1750),
    edge: 'square',
  },
  bridge: {
    desktop: at(0, 707.2, 100, 1 / 1.25),
    mobile: at(0, 2580, 100, 1 / 1.5),
    image: artwork('starburst-bridge.jpg', 1800, 420),
    edge: 'square',
  },
  logo: {
    desktop: at(36, 693.6, 30, 1 / 1.25),
    mobile: at(14, 2666.67, 74, 1 / 1.5),
    image: artwork('fly-human-fly.png', 1042, 215),
    alt: 'Fly Human Fly',
    edge: 'square',
  },
} satisfies {
  jump: StoryPhoto;
  openingRunners: StoryPhoto;
  shoe: StoryPhoto;
  cliff: StoryPhoto;
  hills: StoryPhoto;
  starburst: StoryPhoto;
  bridge: StoryPhoto;
  logo: StoryPhoto;
  [key: string]: unknown;
};

export type OurStory = typeof ourStory;
