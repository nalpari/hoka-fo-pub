/**
 * [ 개발팀 바인딩 ]
 * footerGroups는 제목/라벨/목적지 표시 데이터입니다. 운영 CMS 링크를 받을 때 label과 to를 함께 변환합니다.
 * 회사/고객센터 정보는 실제 승인된 운영 문구를 사용합니다. 링크 데이터는 사용자별 회원/결제 데이터와 별개입니다.
 */

export type FooterGroup = {
  title: string;
  links: { label: string; to: string }[];
};

/**
 * [ 개발팀 바인딩 ]
 * PC·모바일 푸터 Shop의 마지막 항목입니다. collection은 퍼블리싱용 경로입니다.
 * 개발팀은 메뉴 구성 시 label을 '아라히'로 유지하고 to에 해당 환경의 아라히 전시 카테고리 번호(dispCategoryNo)를 연결합니다.
 */
const arahiFooterLink: FooterGroup['links'][number] = {
  label: '아라히',
  to: '/products?collection=아라히',
};

export const footerGroups: FooterGroup[] = [
  // {
  //   title: 'Company',
  //   links: [
  //     { label: 'Our Story', to: '/' },
  //     { label: 'Our Impact', to: '/' },
  //   ],
  // },
  {
    title: 'About Us',
    links: [
      { label: '로드 러닝 가이드', to: '/explore/guides/road-running' },
      { label: '트레일 러닝 가이드', to: '/explore/guides/trail-running' },
      { label: 'GORE-TEX®', to: '/story/gore-tex' },
      { label: 'UTMB', to: '/story/utmb' },
      { label: 'HOKA X Collaborations', to: '/explore/partnerships/collaborations' },
    ],
  },
  {
    title: 'Customer Care',
    links: [
      { label: 'Membership', to: '/support/member-benefits' },
      { label: '공지사항', to: '/support/notices' },
      { label: '배송 및 반품 안내', to: '/support' },
      { label: '고객센터', to: '/support' },
      { label: '1:1 문의', to: '/support/inquiries' },
      { label: 'FAQs', to: '/support/faq' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: '사이즈가이드', to: '/support/size-guide' },
      { label: '세탁 및 손질 방법', to: '/support/care' },
    ],
  },
  {
    title: 'Shop',
    links: [
      // 매장 찾기 노출 보류
      // { label: '매장 찾기', to: '/support/store' },
      { label: '본디', to: '/products?collection=본디' },
      { label: '클리프톤', to: '/products?collection=클리프톤' },
      { label: '스피드고트', to: '/products?collection=스피드고트' },
      { label: '마파테', to: '/products?collection=마파테' },
      arahiFooterLink,
    ],
  },
];

export const socials = [
  {
    label: 'Instagram',
    file: 'instagram.svg',
    href: 'https://www.instagram.com/hokakorea.official/',
    target: '_blank',
    rel: 'noopener noreferrer',
  },
  {
    label: 'YouTube',
    file: 'youtube.svg',
    href: 'https://www.youtube.com/@hoka_korea',
    target: '_blank',
    rel: 'noopener noreferrer',
  },
] as const;
