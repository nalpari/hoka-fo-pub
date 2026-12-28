import type { Promotions } from '@/components/common/atoms/Badge';
export type ProductWidthOption = {
  label: 'Regular' | 'Wide' | 'X-Wide';
  sizes: string[];
  soldOut: string[];
  /** 알림 신청이 가능한 품절 사이즈. 생략하면 기존 품절 옵션 전체를 사용합니다. */
  restockSizes?: string[];
  /** Prepared width-level sold-out state supplied independently of size availability. */
  isSoldOut?: boolean;
};

export type ProductMeasurementChart = {
  sizes: readonly string[];
  rows: readonly {
    label: string;
    valuesCm: readonly (number | string)[];
  }[];
};

export type ProductColorOption = {
  color: string;
  widths: ProductWidthOption[];
};
/** [ 개발팀 바인딩 ] 현재는 준비된 표시 데이터와 고정 상태의 마크업입니다. 입력·선택·열람·열기/닫기만 로컬로 처리하며 인증·조회·저장·삭제·결제·완료 전환은 실행하지 않습니다. 실제 상품 연결 소유자가 표시 모델과 식별자·입력/선택 payload, 요청 중/실패/성공/재시도 및 응답 갱신을 별도로 구현해야 합니다. */
export type Product = {
  id: string;
  name: string;
  category: '라이프스타일' | '러닝' | '트레일' | '리커버리';
  productKind?: 'footwear' | 'apparel' | 'accessories';
  /**
   * [ 개발팀 바인딩 ] 상품상세 통합 소유자가 현재 상품 ID에 해당하는 실측표를 표시용으로 전달합니다.
   * 각 측정 행의 cm 값은 sizes와 같은 순서입니다. 의류·용품의 실측표가 제공되면 탭과 본문을 함께 표시합니다.
   * 상품 상세 응답을 교체할 때 통합 소유자가 최신 상품의 값만 전달합니다. 실측표 자체는 읽기 전용입니다.
   */
  measurementChart?: ProductMeasurementChart;
  /** [ 개발팀 바인딩 ] 상품 상세 통합 소유자가 현재 상품 ID의 이미지세트와 원본 픽셀 크기를 표시 순서대로 전달합니다. 생략 시 퍼블 자리표시자, 빈 배열은 미노출입니다. */
  detailImages?: readonly { src: string; alt: string; width: number; height: number }[];
  gender?: "Men's" | "Women's" | 'All Gender';
  price: number;
  originalPrice?: number;
  discountLabel?: string;
  colors: string[];
  sizes: string[];
  hasSizeGuide?: boolean;
  /** [ 개발팀 바인딩 ] 상품상세 통합 소유자가 양말 표 대상 상품에 'socks'를 전달합니다. */
  sizeGuide?: 'socks';
  soldOut: string[];
  /** 알림 신청이 가능한 품절 사이즈. 생략하면 기존 품절 옵션 전체를 사용합니다. */
  restockSizes?: string[];
  rating: number;
  /** 목록 카드의 품절 표시이며 실제 재고 판정은 연결 소유자가 전달합니다. */
  listingSoldOut?: boolean;
  reviewCount: number;
  colorOptions?: ProductColorOption[];
  promotion?: Promotions;
  launchStatus: 'COMING' | 'IN_STOCK';
  cushioning: 'Balanced' | 'Plush' | 'Responsive';
  collection: '클리프톤' | '아라히' | '가비오타' | '마하';
  runningType: '데일리 러닝' | '레이스 데이';
  stability: 'Neutral' | 'Stable';
  width: 'Regular' | 'Wide';
  use: 'Everyday Run' | 'Trail Running' | 'Walking';
  primaryImage: string;
  hoverImage: string;
  galleryImages?: string[];
  colorThumbnails?: {
    id: string;
    label: string;
    image: string;
    href?: string;
    galleryImages?: string[];
  }[];
  /** 상품정보의 상품별 제목이며 미제공 시 다른 상품의 문구를 대신 표시하지 않습니다. */
  detailTitle?: string;
  detailDescription?: string;
  styleCode?: string;
};
// Bondi 9 color samples for the publishing preview.
// Source: https://www.hoka.com/en/us/womens-everyday-running-shoes/bondi-9/1162012.html
const bondiColorThumbnails = [
  {
    id: 'LRMT',
    label: 'Lilac Cream / Tangerine Glow',
    image: '/images/products/bondi-9/lrmt.png',
  },
  { id: 'BWHT', label: 'Black / White', image: '/images/products/bondi-9/bwht.png' },
  { id: 'VCH', label: 'Vanilla / Birch', image: '/images/products/bondi-9/vch.png' },
  { id: 'FTCL', label: 'Frost / Cielo Blue', image: '/images/products/bondi-9/ftcl.png' },
  { id: 'SNNR', label: 'Sienna / Rose Gold', image: '/images/products/bondi-9/snnr.png' },
  { id: 'MLLW', label: 'Mellow Lilac / Purple Fog', image: '/images/products/bondi-9/mllw.png' },
].map((color) => ({
  ...color,
  galleryImages: [
    color.image,
    ...[2, 3, 4, 5].map(
      (index) => `/images/products/bondi-9/${color.id.toLowerCase()}-${index}.png`,
    ),
  ],
}));
const hokaProductImages = [
  {
    productKind: 'footwear',
    primaryImage:
      'https://dms.deckers.com/hoka/image/upload/f_auto/q_auto/dpr_auto/b_rgb:F7F7F9/w_800/v1787757169/1162012-MLLW_1.png?bgcolor=F3F3F3',
    hoverImage:
      'https://dms.deckers.com/hoka/image/upload/f_auto/q_auto/dpr_auto/b_rgb:F7F7F9/w_800/v1787757169/1162012-MLLW_4.png?bgcolor=F3F3F3',
  },
  {
    productKind: 'footwear',
    primaryImage:
      'https://dms.deckers.com/hoka/image/upload/f_auto/q_auto/dpr_auto/b_rgb:F7F7F9/w_800/v1787757160/1162011-SYSQ_1.png?bgcolor=F3F3F3',
    hoverImage:
      'https://dms.deckers.com/hoka/image/upload/f_auto/q_auto/dpr_auto/b_rgb:F7F7F9/w_800/v1787757160/1162011-SYSQ_4.png?bgcolor=F3F3F3',
  },
  {
    primaryImage:
      'https://dms.deckers.com/hoka/image/upload/f_auto/q_auto/dpr_auto/b_rgb:F7F7F9/w_800/v1782243556/1175853-VGL_1.png?bgcolor=F3F3F3',
    hoverImage:
      'https://dms.deckers.com/hoka/image/upload/f_auto/q_auto/dpr_auto/b_rgb:F7F7F9/w_800/v1782243556/1175853-VGL_2.png?bgcolor=F3F3F3',
  },
  {
    primaryImage:
      'https://dms.deckers.com/hoka/image/upload/f_auto/q_auto/dpr_auto/b_rgb:F7F7F9/w_800/v1787757557/1176573-SLWL_1.png?bgcolor=F3F3F3',
    hoverImage:
      'https://dms.deckers.com/hoka/image/upload/f_auto/q_auto/dpr_auto/b_rgb:F7F7F9/w_800/v1787757557/1176573-SLWL_4.png?bgcolor=F3F3F3',
  },
  {
    primaryImage:
      'https://dms.deckers.com/hoka/image/upload/f_auto/q_auto/dpr_auto/b_rgb:F7F7F9/w_800/v1785409044/1176572-GLCT_1.png?bgcolor=F3F3F3',
    hoverImage:
      'https://dms.deckers.com/hoka/image/upload/f_auto/q_auto/dpr_auto/b_rgb:F7F7F9/w_800/v1785409044/1176572-GLCT_4.png?bgcolor=F3F3F3',
  },
  {
    primaryImage:
      'https://dms.deckers.com/hoka/image/upload/f_auto/q_auto/dpr_auto/b_rgb:F7F7F9/w_800/v1782323049/1164930-VTLV_1.png?bgcolor=F3F3F3',
    hoverImage:
      'https://dms.deckers.com/hoka/image/upload/f_auto/q_auto/dpr_auto/b_rgb:F7F7F9/w_800/v1782323049/1164930-VTLV_2.png?bgcolor=F3F3F3',
  },
] as const;
const names = [
  'Aero Flow Runner',
  'Cloud Ridge Trail',
  'Daily Motion',
  'Summit Pace',
  'Urban Glide',
  'Pulse Knit',
  'Tempo Street',
  'Light Arc',
];
const catalogColors = [
  'red',
  'blue',
  'green',
  'orange',
  'gray',
  'black',
  'white',
  'pink',
  'brown',
  'yellow',
  'purple',
  'cream',
] as const;
export const products: Product[] = Array.from({ length: 24 }, (_, i) => ({
  id: `shoe-${i + 1}`,
  name: `${names[i % names.length]} ${i + 1}`,
  colorThumbnails: bondiColorThumbnails,
  category: (['라이프스타일', '러닝', '트레일', '리커버리'] as const)[i % 4],
  gender: (["Men's", "Women's", 'All Gender'] as const)[i % 3],
  // Publishing example: Daily Motion 3 is 20% off.
  price: i === 2 ? 232000 : 129000 + (i % 5) * 15000,
  originalPrice: i === 2 ? 290000 : undefined,
  discountLabel: i === 2 ? '20%' : undefined,
  colors: [catalogColors[i % catalogColors.length], catalogColors[(i + 5) % catalogColors.length]],
  sizes: ['230', '240', '250', '260', '270', '280', '300'],
  soldOut: i % 4 === 0 ? ['260', '280', '300'] : ['300'],
  restockSizes: ['300'],
  rating: Number((4.2 + (i % 8) * 0.1).toFixed(1)),
  reviewCount: 12 + i * 7,
  colorOptions:
    i % 3 === 0
      ? [
          {
            color: catalogColors[i % catalogColors.length],
            widths: [
              {
                label: 'Regular',
                sizes: ['230', '240', '250', '260', '270', '280', '300'],
                soldOut: ['300'],
              },
            ],
          },
          {
            color: catalogColors[(i + 5) % catalogColors.length],
            widths: [
              {
                label: 'Regular',
                sizes: ['230', '240', '250', '260', '270', '280', '300'],
                soldOut: ['260', '300'],
                restockSizes: ['300'],
              },
              {
                label: 'Wide',
                sizes: ['240', '250', '260', '270', '280', '300'],
                soldOut: ['280', '300'],
                restockSizes: ['300'],
              },
            ],
          },
        ]
      : undefined,
  promotion: i % 5 === 0 ? 'New' : undefined,
  launchStatus: i % 6 === 0 ? 'COMING' : 'IN_STOCK',
  cushioning: (['Balanced', 'Plush', 'Responsive'] as const)[i % 3],
  collection: (['클리프톤', '아라히', '가비오타', '마하'] as const)[i % 4],
  runningType: (['데일리 러닝', '레이스 데이'] as const)[i % 2],
  stability: i % 3 === 0 ? 'Stable' : 'Neutral',
  width: i % 4 === 0 ? 'Wide' : 'Regular',
  use: (['Everyday Run', 'Trail Running', 'Walking'] as const)[i % 3],
  ...hokaProductImages[i % hokaProductImages.length],
}));
const cliftonGalleryImages = Array.from(
  { length: 8 },
  (_, index) => `/images/products/clifton-11-gtx/gallery-${index + 1}.png`,
);
products[0] = {
  ...products[0],
  name: 'Clifton 11 GTX',
  productKind: 'footwear',
  category: '러닝',
  gender: "Men's",
  price: 240000,
  colors: ['Black / Outer Orbit', 'Oat Milk / Stone', 'White / Frost', 'Cosmic Grey'],
  sizes: [
    '220',
    '225',
    '230',
    '235',
    '240',
    '245',
    '250',
    '255',
    '260',
    '265',
    '270',
    '275',
    '280',
    '285',
    '290',
    '295',
    '300',
  ],
  soldOut: ['300'],
  rating: 4,
  reviewCount: 472,
  promotion: 'Exclusive',
  collection: '클리프톤',
  width: 'Regular',
  colorOptions: [
    {
      color: 'Black / Outer Orbit',
      widths: [
        {
          label: 'Regular',
          sizes: [
            '220',
            '225',
            '230',
            '235',
            '240',
            '245',
            '250',
            '255',
            '260',
            '265',
            '270',
            '275',
            '280',
            '285',
            '290',
            '295',
            '300',
          ],
          soldOut: ['300'],
        },
        {
          label: 'Wide',
          sizes: [
            '230',
            '235',
            '240',
            '245',
            '250',
            '255',
            '260',
            '265',
            '270',
            '275',
            '280',
            '285',
            '290',
            '300',
          ],
          soldOut: ['300'],
        },
        {
          label: 'X-Wide',
          sizes: ['240', '245', '250', '255', '260', '265', '270', '275', '280', '300'],
          soldOut: ['300'],
        },
      ],
    },
  ],
  primaryImage: cliftonGalleryImages[0],
  hoverImage: cliftonGalleryImages[1],
  galleryImages: cliftonGalleryImages,
  // The Bondi thumbnails inherited from the generated base would hide the Clifton colour options and gallery.
  colorThumbnails: undefined,
  detailTitle: '어떤 날씨에도 쿠션감 있는 편안한 주행',
  detailDescription:
    '어떤 날씨에도 견딜 수 있도록 설계된 실루엣인 클리프턴 11 GTX는 보이지 않는 핏 멤브레인, 밀폐된 메쉬 갑피, 발수 코팅으로 외부 환경을 완벽히 차단합니다. 조절 가능한 스피드 레이스로 쉽게 착용할 수 있고, 날씨에 강한 접지력 포드와 반사 디테일까지 갖춘 클리프턴 11 GTX는 날씨와 상관없이 빛나도록 설계되었습니다.',
  styleCode: 'HOKADFG34S',
};
// Preview single-line name truncation and the full catalog color selection.
products.splice(1, 0, {
  ...products[1],
  id: 'shoe-25',
  name: 'HOKA Clifton Ultra Long Distance Everyday Running All Weather Limited Edition Special Collection',
  colors: [...catalogColors],
  colorThumbnails: catalogColors.map((color, index) => ({
    ...bondiColorThumbnails[index % bondiColorThumbnails.length],
    id: color,
    label: color,
  })),
  colorOptions: catalogColors.map((color) => ({
    color,
    widths: [{ label: 'Regular', sizes: [...products[1].sizes], soldOut: ['300'] }],
  })),
  soldOut: ['300'],
  launchStatus: 'IN_STOCK',
});
