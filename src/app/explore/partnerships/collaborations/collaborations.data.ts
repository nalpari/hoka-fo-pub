type CollaborationImage = {
  desktopImage: string;
  mobileImage: string;
};

export type CollaborationProduct = CollaborationImage & {
  name: string;
};

export type CollaborationCampaign = {
  id: string;
  partner: string;
  description: string;
  descriptionWidth: number;
  photos: readonly [CollaborationImage, CollaborationImage];
  products: readonly CollaborationProduct[];
  collectionHref: string;
};

export type CollaborationArchive = CollaborationImage & {
  id: string;
  name: string;
  mobile?: boolean;
};

const imagePath = (name: string) => `/images/collaborations/${name}.webp`;

function imagePair(desktopName: string, mobileName = desktopName): CollaborationImage {
  return { desktopImage: imagePath(desktopName), mobileImage: imagePath(mobileName) };
}

function campaign(
  id: string,
  partner: string,
  description: string,
  descriptionWidth: number,
  productNames: readonly string[],
): CollaborationCampaign {
  return {
    id,
    partner,
    description,
    descriptionWidth,
    collectionHref: '/collection',
    photos: [
      imagePair(`${id}-campaign-1`, `${id}-mobile-campaign-1`),
      imagePair(`${id}-campaign-2`, `${id}-mobile-campaign-2`),
    ],
    products: productNames.map((name, index) => ({
      name,
      ...imagePair(`${id}-product-${index + 1}`),
    })),
  };
}

export const collaborationCampaigns = [
  campaign(
    'wtaps',
    'WTAPS',
    '트레일 러닝화에 일본 특유의 절제된 스트리트 감성을 더한 스피드고트 TS WTAPS. 마니아들의 꾸준한 사랑을 받아온 오리지널 스피드고트를 바탕으로, 하라주쿠의 독창적인 스트리트 문화를 담아 새로운 스타일을 완성했습니다.',
    507,
    ['Speedgoat TS WTAPS', 'Speedgoat TS WTAPS', 'Trail Run Hat WTAPS', 'Trail Run Vest 8L WTAPS'],
  ),
  campaign(
    'marni',
    'MARNI',
    '모든 마라톤이 거리로만 측정되는 것은 아닙니다. 호카와 이탈리아 브랜드 Marni가 만나, 클리프톤 11을 대담한 컬러와 감각적인 럭셔리 디테일로 재구성했습니다. 운동선수뿐만 아니라, 일상에서 다양한 가능성과 마주하고 달려가는 모든 이들을 위해 탄생했습니다.',
    599,
    ['Clifton MARNI', 'Clifton MARNI', 'Clifton MARNI'],
  ),
  campaign(
    'beams',
    'BEAMS',
    '일본 큐레이션 편집샵 BEAMS와 협업하여 선보인 익스클루시브 본디 7은, 전통 젠가든인 가레산스이의 자연스러운 질감과 색감을 호카만의 울트라 쿠션 디자인에 담아냈습니다.',
    766,
    ['Bondi 7 BEAMS', 'Bondi 7 BEAMS'],
  ),
] satisfies readonly CollaborationCampaign[];

const archiveNames = [
  'U Mafate Speed 2 TS XLIM',
  'U Mafate Speed 2 TS XLIM',
  'Mafate X _J.L - A.L_',
  'Mafate X _J.L - A.L_',
  'Rocket X3 John Elliot',
  'Clifton One9 Supervsn',
  'Clifton One9 Supervsn',
  'Tecton X 2 MAAP',
  'Kawana Mid Studio Proba',
  'Ora Primo Studio Proba',
  'Speedgoat 6 Studio Proba',
  'Elevon x Spencer Badu',
  'Elevon x Spencer Badu',
  'Bondi B3LS MARNI',
  'Bondi B3LS MARNI',
  'Bondi B3LS MARNI',
] as const;

export const collaborationArchives: readonly CollaborationArchive[] = archiveNames.map(
  (name, index) => {
    const id = `archive-${index + 1}`;
    return { id, name, ...imagePair(id), mobile: id !== 'archive-9' };
  },
);
