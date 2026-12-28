import iaSource from '@/data/screenIaSource.json';

export type ScreenCategory = 'page' | 'popup' | 'layer';

export type ScreenDefinition = {
  iaNumber: number;
  sourceIaNumber?: number;
  sourceDepths?: ScreenDefinition['depths'];
  sourceNote?: string;
  source: 'FO.html' | 'project';
  depths: [string, string, string, string, string];
  category: ScreenCategory;
  page: string;
  requiresLogin: boolean;
  screenCode: string;
  note: string;
};

type RawScreenDefinition = [
  iaNumber: number,
  depths: [string, string, string, string, string],
  category: ScreenCategory,
  page: string,
  requiresLogin: boolean,
  screenCode: string,
  note: string,
];

// 기존 내부 번호는 상품 필터와 상태 연결을 위해 유지하며 원본 번호는 별도로 병합합니다.
const rawScreens: RawScreenDefinition[] = [
  [1, ['Main', '', '', '', ''], 'page', '1', false, 'eland_hma_01', ''],
  [2, ['', 'Pop-up', '', '', ''], 'popup', '1', false, 'eland_hma_02', ''],
  [3, ['MEN', 'Featured', 'Best', '목록', ''], 'page', '1', false, 'eland_hca_01', ''],
  [4, ['', '', '', '상세', ''], 'page', '1', false, 'eland_hca_02', ''],
  [5, ['', '', 'New', '목록', ''], 'page', '1', false, 'eland_hca_01', ''],
  [6, ['', '', '', '상세', ''], 'page', '1', false, 'eland_hca_02', ''],
  [7, ['', '', 'Coming Soon', '목록', ''], 'page', '1', false, 'eland_hca_01', ''],
  [8, ['', '', '', '상세', ''], 'page', '1', false, 'eland_hca_02', ''],
  [9, ['', '', 'Triple Black', '목록', ''], 'page', '1', false, 'eland_hca_01', ''],
  [10, ['', '', '', '상세', ''], 'page', '1', false, 'eland_hca_02', ''],
  [11, ['', '', 'Ready for UTMB', '목록', ''], 'page', '1', false, 'eland_hca_01', ''],
  [12, ['', '', '', '상세', ''], 'page', '1', false, 'eland_hca_02', ''],
  [
    261,
    ['', '', '가을 러닝의 시작, Bondi', '목록', ''],
    'page',
    '1',
    false,
    'eland_hca_01',
    '최종 GNB 추가',
  ],
  [262, ['', '', 'Sale', '목록', ''], 'page', '1', false, 'eland_hca_01', '최종 GNB 추가'],
  [48, ['', '액티비티', '로드 러닝', '목록', ''], 'page', '1', false, 'eland_hca_01', ''],
  [49, ['', '', '', '상세', ''], 'page', '1', false, 'eland_hca_02', ''],
  [50, ['', '', '트레일 러닝', '목록', ''], 'page', '1', false, 'eland_hca_01', ''],
  [51, ['', '', '', '상세', ''], 'page', '1', false, 'eland_hca_02', ''],
  [52, ['', '', '라이프스타일', '목록', ''], 'page', '1', false, 'eland_hca_01', ''],
  [53, ['', '', '', '상세', ''], 'page', '1', false, 'eland_hca_02', ''],
  [54, ['', '', '하이킹', '목록', ''], 'page', '1', false, 'eland_hca_01', ''],
  [55, ['', '', '', '상세', ''], 'page', '1', false, 'eland_hca_02', ''],
  [56, ['', '', '워킹', '목록', ''], 'page', '1', false, 'eland_hca_01', ''],
  [57, ['', '', '', '상세', ''], 'page', '1', false, 'eland_hca_02', ''],
  [58, ['', '', '리커버리', '목록', ''], 'page', '1', false, 'eland_hca_01', ''],
  [59, ['', '', '', '상세', ''], 'page', '1', false, 'eland_hca_02', ''],
  [13, ['', '신발', '전체보기', '목록', ''], 'page', '1', false, 'eland_hca_01', ''],
  [14, ['', '', '로드러닝', '목록', ''], 'page', '1', false, 'eland_hca_01', ''],
  [15, ['', '', '', '상세', ''], 'page', '1', false, 'eland_hca_02', ''],
  [16, ['', '', '트레일러닝', '목록', ''], 'page', '1', false, 'eland_hca_01', ''],
  [17, ['', '', '', '상세', ''], 'page', '1', false, 'eland_hca_02', ''],
  [18, ['', '', '라이프스타일', '목록', ''], 'page', '1', false, 'eland_hca_01', ''],
  [19, ['', '', '', '상세', ''], 'page', '1', false, 'eland_hca_02', ''],
  [20, ['', '', '하이킹', '목록', ''], 'page', '1', false, 'eland_hca_01', ''],
  [21, ['', '', '', '상세', ''], 'page', '1', false, 'eland_hca_02', ''],
  [22, ['', '', '워킹', '목록', ''], 'page', '1', false, 'eland_hca_01', ''],
  [23, ['', '', '', '상세', ''], 'page', '1', false, 'eland_hca_02', ''],
  [24, ['', '', '리커버리', '목록', ''], 'page', '1', false, 'eland_hca_01', ''],
  [25, ['', '', '', '상세', ''], 'page', '1', false, 'eland_hca_02', ''],
  [
    26,
    ['', '의류', '전체보기', '목록', ''],
    'page',
    '1',
    false,
    'eland_hca_01',
    '(261001) 제가 전달드린 IA 기준으로 의류 / 용품 등은 3depth 더 늘어난 것으로 봐주시면 되겠습니다!',
  ],
  [27, ['', '', '러닝웨어', '목록', ''], 'page', '1', false, 'eland_hca_01', ''],
  [28, ['', '', '', '상세', ''], 'page', '1', false, 'eland_hca_02', ''],
  [29, ['', '', '아우터', '목록', ''], 'page', '1', false, 'eland_hca_01', '10/6 추가'],
  [30, ['', '', '', '상세', ''], 'page', '1', false, 'eland_hca_02', '10/6 추가'],
  [31, ['', '', '탑&티셔츠', '목록', ''], 'page', '1', false, 'eland_hca_01', '10/6 추가'],
  [32, ['', '', '', '상세', ''], 'page', '1', false, 'eland_hca_02', '10/6 추가'],
  [33, ['', '', '후디&스웻셔츠', '목록', ''], 'page', '1', false, 'eland_hca_01', '10/6 추가'],
  [34, ['', '', '', '상세', ''], 'page', '1', false, 'eland_hca_02', '10/6 추가'],
  [35, ['', '', '쇼츠', '목록', ''], 'page', '1', false, 'eland_hca_01', '10/6 추가'],
  [36, ['', '', '', '상세', ''], 'page', '1', false, 'eland_hca_02', '10/6 추가'],
  [37, ['', '', '타이즈', '목록', ''], 'page', '1', false, 'eland_hca_01', ''],
  [38, ['', '', '', '상세', ''], 'page', '1', false, 'eland_hca_02', ''],
  [39, ['', '용품', '전체보기', '목록', ''], 'page', '1', false, 'eland_hca_01', ''],
  [40, ['', '', '모자', '목록', ''], 'page', '1', false, 'eland_hca_01', ''],
  [41, ['', '', '', '상세', ''], 'page', '1', false, 'eland_hca_02', ''],
  [42, ['', '', '양말', '목록', ''], 'page', '1', false, 'eland_hca_01', ''],
  [43, ['', '', '', '상세', ''], 'page', '1', false, 'eland_hca_02', ''],
  [263, ['', '', '라이프스타일', '목록', ''], 'page', '1', false, 'eland_hca_01', '최종 GNB 추가'],
  [44, ['', '', '베스트&벨트', '목록', ''], 'page', '1', false, 'eland_hca_01', ''],
  [45, ['', '', '', '상세', ''], 'page', '1', false, 'eland_hca_02', ''],
  [46, ['', '', '기타용품', '목록', ''], 'page', '1', false, 'eland_hca_01', ''],
  [47, ['', '', '', '상세', ''], 'page', '1', false, 'eland_hca_02', ''],
  [60, ['WOMEN', 'Featured', 'Best', '목록', ''], 'page', '1', false, 'eland_hca_01', ''],
  [61, ['', '', '', '상세', ''], 'page', '1', false, 'eland_hca_02', ''],
  [62, ['', '', 'New', '목록', ''], 'page', '1', false, 'eland_hca_01', ''],
  [63, ['', '', '', '상세', ''], 'page', '1', false, 'eland_hca_02', ''],
  [64, ['', '', 'Coming Soon', '목록', ''], 'page', '1', false, 'eland_hca_01', ''],
  [65, ['', '', '', '상세', ''], 'page', '1', false, 'eland_hca_02', ''],
  [66, ['', '', 'Triple Black', '목록', ''], 'page', '1', false, 'eland_hca_01', ''],
  [67, ['', '', '', '상세', ''], 'page', '1', false, 'eland_hca_02', ''],
  [68, ['', '', 'Ready for UTMB', '목록', ''], 'page', '1', false, 'eland_hca_01', ''],
  [69, ['', '', '', '상세', ''], 'page', '1', false, 'eland_hca_02', ''],
  [
    264,
    ['', '', '가을 러닝의 시작, Bondi', '목록', ''],
    'page',
    '1',
    false,
    'eland_hca_01',
    '최종 GNB 추가',
  ],
  [265, ['', '', 'Sale', '목록', ''], 'page', '1', false, 'eland_hca_01', '최종 GNB 추가'],
  [105, ['', '액티비티', '로드 러닝', '목록', ''], 'page', '1', false, 'eland_hca_01', ''],
  [106, ['', '', '', '상세', ''], 'page', '1', false, 'eland_hca_02', ''],
  [107, ['', '', '트레일 러닝', '목록', ''], 'page', '1', false, 'eland_hca_01', ''],
  [108, ['', '', '', '상세', ''], 'page', '1', false, 'eland_hca_02', ''],
  [113, ['', '', '라이프스타일', '목록', ''], 'page', '1', false, 'eland_hca_01', ''],
  [114, ['', '', '', '상세', ''], 'page', '1', false, 'eland_hca_02', ''],
  [109, ['', '', '하이킹', '목록', ''], 'page', '1', false, 'eland_hca_01', ''],
  [110, ['', '', '', '상세', ''], 'page', '1', false, 'eland_hca_02', ''],
  [111, ['', '', '워킹', '목록', ''], 'page', '1', false, 'eland_hca_01', ''],
  [112, ['', '', '', '상세', ''], 'page', '1', false, 'eland_hca_02', ''],
  [115, ['', '', '리커버리', '목록', ''], 'page', '1', false, 'eland_hca_01', ''],
  [116, ['', '', '', '상세', ''], 'page', '1', false, 'eland_hca_02', ''],
  [70, ['', '신발', '전체보기', '목록', ''], 'page', '1', false, 'eland_hca_01', ''],
  [71, ['', '', '로드러닝', '목록', ''], 'page', '1', false, 'eland_hca_01', ''],
  [72, ['', '', '', '상세', ''], 'page', '1', false, 'eland_hca_02', ''],
  [73, ['', '', '트레일러닝', '목록', ''], 'page', '1', false, 'eland_hca_01', ''],
  [74, ['', '', '', '상세', ''], 'page', '1', false, 'eland_hca_02', ''],
  [75, ['', '', '라이프스타일', '목록', ''], 'page', '1', false, 'eland_hca_01', ''],
  [76, ['', '', '', '상세', ''], 'page', '1', false, 'eland_hca_02', ''],
  [77, ['', '', '하이킹', '목록', ''], 'page', '1', false, 'eland_hca_01', ''],
  [78, ['', '', '', '상세', ''], 'page', '1', false, 'eland_hca_02', ''],
  [79, ['', '', '워킹', '목록', ''], 'page', '1', false, 'eland_hca_01', ''],
  [80, ['', '', '', '상세', ''], 'page', '1', false, 'eland_hca_02', ''],
  [81, ['', '', '리커버리', '목록', ''], 'page', '1', false, 'eland_hca_01', ''],
  [82, ['', '', '', '상세', ''], 'page', '1', false, 'eland_hca_02', ''],
  [83, ['', '의류', '전체보기', '목록', ''], 'page', '1', false, 'eland_hca_01', ''],
  [84, ['', '', '러닝웨어', '목록', ''], 'page', '1', false, 'eland_hca_01', '10/6 추가'],
  [85, ['', '', '', '상세', ''], 'page', '1', false, 'eland_hca_02', '10/6 추가'],
  [86, ['', '', '아우터', '목록', ''], 'page', '1', false, 'eland_hca_01', '10/6 추가'],
  [87, ['', '', '', '상세', ''], 'page', '1', false, 'eland_hca_02', '10/6 추가'],
  [88, ['', '', '탑&티셔츠', '목록', ''], 'page', '1', false, 'eland_hca_01', '10/6 추가'],
  [89, ['', '', '', '상세', ''], 'page', '1', false, 'eland_hca_02', '10/6 추가'],
  [90, ['', '', '후디&스웻셔츠', '목록', ''], 'page', '1', false, 'eland_hca_01', '10/6 추가'],
  [91, ['', '', '', '상세', ''], 'page', '1', false, 'eland_hca_02', '10/6 추가'],
  [92, ['', '', '쇼츠', '목록', ''], 'page', '1', false, 'eland_hca_01', '10/6 추가'],
  [93, ['', '', '', '상세', ''], 'page', '1', false, 'eland_hca_02', '10/6 추가'],
  [94, ['', '', '타이즈', '목록', ''], 'page', '1', false, 'eland_hca_01', '10/6 추가'],
  [95, ['', '', '', '상세', ''], 'page', '1', false, 'eland_hca_02', '10/6 추가'],
  [96, ['', '용품', '전체보기', '목록', ''], 'page', '1', false, 'eland_hca_01', ''],
  [97, ['', '', '모자', '목록', ''], 'page', '1', false, 'eland_hca_01', ''],
  [98, ['', '', '', '상세', ''], 'page', '1', false, 'eland_hca_02', ''],
  [99, ['', '', '양말', '목록', ''], 'page', '1', false, 'eland_hca_01', ''],
  [100, ['', '', '', '상세', ''], 'page', '1', false, 'eland_hca_02', ''],
  [266, ['', '', '라이프스타일', '목록', ''], 'page', '1', false, 'eland_hca_01', '최종 GNB 추가'],
  [101, ['', '', '베스트&벨트', '목록', ''], 'page', '1', false, 'eland_hca_01', ''],
  [102, ['', '', '', '상세', ''], 'page', '1', false, 'eland_hca_02', ''],
  [103, ['', '', '기타용품', '목록', ''], 'page', '1', false, 'eland_hca_01', ''],
  [104, ['', '', '', '상세', ''], 'page', '1', false, 'eland_hca_02', ''],
  [117, ['SHOES', 'ICONS', '본디', '목록', ''], 'page', '1', false, 'eland_hca_01', ''],
  [118, ['', '', '', '상세', ''], 'page', '1', false, 'eland_hca_02', ''],
  [119, ['', '', '클리프톤', '목록', ''], 'page', '1', false, 'eland_hca_01', ''],
  [120, ['', '', '', '상세', ''], 'page', '1', false, 'eland_hca_02', ''],
  [121, ['', '', '스피드고트', '목록', ''], 'page', '1', false, 'eland_hca_01', ''],
  [122, ['', '', '', '상세', ''], 'page', '1', false, 'eland_hca_02', ''],
  [123, ['', '', '마파테', '목록', ''], 'page', '1', false, 'eland_hca_01', ''],
  [124, ['', '', '', '상세', ''], 'page', '1', false, 'eland_hca_02', ''],
  [125, ['', '', '호파라', '목록', ''], 'page', '1', false, 'eland_hca_01', ''],
  [126, ['', '', '', '상세', ''], 'page', '1', false, 'eland_hca_02', ''],
  [127, ['', '남성', '전체보기', '목록', ''], 'page', '1', false, 'eland_hca_01', ''],
  [128, ['', '', '로드 러닝', '목록', ''], 'page', '1', false, 'eland_hca_01', ''],
  [129, ['', '', '', '상세', ''], 'page', '1', false, 'eland_hca_02', ''],
  [130, ['', '', '트레일 러닝', '목록', ''], 'page', '1', false, 'eland_hca_01', ''],
  [131, ['', '', '', '상세', ''], 'page', '1', false, 'eland_hca_02', ''],
  [132, ['', '', '라이프스타일', '목록', ''], 'page', '1', false, 'eland_hca_01', ''],
  [133, ['', '', '', '상세', ''], 'page', '1', false, 'eland_hca_02', ''],
  [134, ['', '', '하이킹', '목록', ''], 'page', '1', false, 'eland_hca_01', ''],
  [135, ['', '', '', '상세', ''], 'page', '1', false, 'eland_hca_02', ''],
  [136, ['', '', '워킹', '목록', ''], 'page', '1', false, 'eland_hca_01', ''],
  [137, ['', '', '', '상세', ''], 'page', '1', false, 'eland_hca_02', ''],
  [138, ['', '', '리커버리', '목록', ''], 'page', '1', false, 'eland_hca_01', ''],
  [139, ['', '', '', '상세', ''], 'page', '1', false, 'eland_hca_02', ''],
  [140, ['', '여성', '전체보기', '목록', ''], 'page', '1', false, 'eland_hca_01', ''],
  [141, ['', '', '로드 러닝', '목록', ''], 'page', '1', false, 'eland_hca_01', ''],
  [142, ['', '', '', '상세', ''], 'page', '1', false, 'eland_hca_02', ''],
  [143, ['', '', '트레일 러닝', '목록', ''], 'page', '1', false, 'eland_hca_01', ''],
  [144, ['', '', '', '상세', ''], 'page', '1', false, 'eland_hca_02', ''],
  [149, ['', '', '라이프스타일', '목록', ''], 'page', '1', false, 'eland_hca_01', ''],
  [150, ['', '', '', '상세', ''], 'page', '1', false, 'eland_hca_02', ''],
  [145, ['', '', '하이킹', '목록', ''], 'page', '1', false, 'eland_hca_01', ''],
  [146, ['', '', '', '상세', ''], 'page', '1', false, 'eland_hca_02', ''],
  [147, ['', '', '워킹', '목록', ''], 'page', '1', false, 'eland_hca_01', ''],
  [148, ['', '', '', '상세', ''], 'page', '1', false, 'eland_hca_02', ''],
  [151, ['', '', '리커버리', '목록', ''], 'page', '1', false, 'eland_hca_01', ''],
  [152, ['', '', '', '상세', ''], 'page', '1', false, 'eland_hca_02', ''],
  [
    153,
    ['EXPLORE', 'Featured', '로드 러닝 가이드', '', ''],
    'page',
    '1',
    false,
    'eland_hex_01',
    '',
  ],
  [154, ['', '', '트레일 러닝 가이드', '', ''], 'page', '1', false, 'eland_hex_02', ''],
  [155, ['', '', 'Running Session', '', ''], 'page', '1', false, 'eland_hex_03', ''],
  [258, ['EXPLORE', 'Featured', 'Running Session', '목록', ''], 'page', '1', false, '', ''],
  [259, ['EXPLORE', 'Featured', 'Running Session', '상세', ''], 'page', '1', false, '', ''],
  [156, ['', 'Technology', '고어텍스', '', ''], 'page', '1', false, 'eland_hex_04', ''],
  [157, ['', '', '비브람', '', ''], 'page', '1', false, 'eland_hex_05', ''],
  [158, ['', 'Partnerships', 'UTMB', '', ''], 'page', '1', true, 'eland_hex_06', ''],
  [268, ['', '', 'HOKA x Collaborations', '', ''], 'page', '1', false, '', ''],
  [159, ['런칭 캘린더', '', '', '', ''], 'page', '1', false, 'eland_hla_01', ''],
  [160, ['', 'Feed', '목록', '', ''], 'page', '1', false, 'eland_hla_02', ''],
  [161, ['', 'Coming', '목록', '', ''], 'page', '1', false, 'eland_hla_03', ''],
  [162, ['', 'In-stock', '목록', '', ''], 'page', '1', false, 'eland_hla_04', '삭제 / 제외'],
  [
    163,
    ['', '키즈', 'Feed', '목록', ''],
    'page',
    '1',
    false,
    'eland_hla_05',
    '(261001) 키즈 상품 없으므로 런칭캘린더는 성인/키즈 구분 필요 없습니다! 10/6 삭제',
  ],
  [164, ['', '', 'Coming', '목록', ''], 'page', '1', false, 'eland_hla_06', '10/6 삭제'],
  [165, ['', '', 'In-stock', '목록', ''], 'page', '1', false, 'eland_hla_07', '10/6 삭제'],
  [
    166,
    ['기획전', '목록', '', '', ''],
    'page',
    '1',
    false,
    'eland_hpl_01',
    '[ 11/16 기획 원복 ] 기획전 목록 페이지 복원',
  ],
  [
    167,
    ['', '상세', '', '', ''],
    'page',
    '1',
    false,
    'eland_hpl_02',
    'PC/MO 기획·디자인 미수급. 목업 삭제, 실제 페이지 연결 없음.',
  ],
  [168, ['이벤트', '목록', '', '', ''], 'page', '1', true, 'eland_hev_01', '래플 포함 9/23 삭제'],
  [169, ['', '상세', '', '', ''], 'page', '1', true, 'eland_hev_02', '9/23 삭제'],
  [269, ['', 'Let’s Fly Korea', '', '', ''], 'page', '1', false, '', 'React'],
  [270, ['', '본디10 커밍순', '', '', ''], 'page', '1', false, '', '오픈 알림 신청'],
  [271, ['', '멤버십 소개', '', '', ''], 'page', '1', false, '', 'React · 회원가입 유도 기획전'],
  [
    170,
    ['장바구니', '목록', '', '', ''],
    'page',
    '1',
    true,
    'eland_hsc_01',
    '옵션변경/관심상품 등록/상품삭제/주문하기',
  ],
  [
    171,
    ['주문', '상세', '', '', ''],
    'page',
    '1',
    true,
    'eland_hor_01',
    '주문정보/배송정보/할인정보/결제수단 확인선택, 약관동의',
  ],
  [172, ['', '', '배송지 변경', '', ''], 'popup', '1', true, 'eland_hor_02', ''],
  [173, ['', '', '', '주소 변경 팝업', ''], 'popup', '1', true, 'eland_hor_03', '공통'],
  [174, ['', '', '쿠폰', '', ''], 'popup', '1', true, 'eland_hor_04', ''],
  [175, ['', '', 'pg', '', ''], 'popup', '1', true, 'eland_hor_05', ''],
  [176, ['', '', '약관', '', ''], 'popup', '1', true, 'eland_hor_06', ''],
  [177, ['마이페이지', 'index', '', '', ''], 'page', '1', true, 'eland_hmy_01', ''],
  [178, ['', '구매내역', '주문배송 조회', '목록', ''], 'page', '1', true, 'eland_hmy_02', ''],
  [179, ['', '', '', '상세', ''], 'page', '1', true, 'eland_hmy_03', ''],
  [180, ['', '', '취소/반품 내역', '목록', ''], 'page', '1', true, 'eland_hmy_04', ''],
  [181, ['', '', '', '상세', ''], 'page', '1', true, 'eland_hmy_05', ''],
  [182, ['', '상품내역', '관심상품', '목록', ''], 'page', '1', true, 'eland_hmy_06', ''],
  [183, ['', '', '오늘 본 상품', '목록', ''], 'page', '1', true, 'eland_hmy_07', ''],
  [184, ['', '', '재입고 알림 상품', '목록', ''], 'page', '1', true, 'eland_hmy_08', ''],
  [
    185,
    ['', 'Q&A', 'FAQs', '목록', ''],
    'page',
    '1',
    true,
    'eland_hcu_02',
    '9/30 화면 아이디 수정(eland_hmy_08 → eland_hcu_02)',
  ],
  [
    186,
    ['', '', '', '상세', ''],
    'page',
    '1',
    true,
    'eland_hmy_10',
    '9/15 상세 화면은 필요 없어서 삭제함',
  ],
  [
    187,
    ['', '', '1:1 문의', '목록', ''],
    'page',
    '1',
    true,
    'eland_hcu_04',
    '9/30 화면 아이디 수정(eland_hmy_11 → eland_hcu_04)',
  ],
  [
    188,
    ['', '', '', '상세', ''],
    'page',
    '1',
    true,
    'eland_hmy_12',
    '9/15 목록 화면 내에 상세 문의를 같이 보여줌으로 삭제함',
  ],
  [
    189,
    ['', '', '', '등록', ''],
    'page',
    '',
    true,
    'eland_hcu_17',
    '9/30 화면 아이디 수정(eland_hmy_13 → eland_hcu_17)',
  ],
  [190, ['', '', 'A/S 처리현황', '', ''], 'page', '1', true, 'eland_hmy_14', '10/06 메뉴 삭제'],
  [191, ['', '', '상품리뷰', '목록', ''], 'page', '1', true, 'eland_hmy_15', ''],
  [194, ['', 'My HOKA', '', '', ''], 'page', '1', true, 'eland_hmy_16', ''],
  [195, ['', '', '회원등급', '', ''], 'page', '1', true, 'eland_hmy_17', ''],
  [196, ['', '', '쿠폰', '목록', ''], 'page', '1', true, 'eland_hmy_18', ''],
  [
    197,
    ['', '', '', '상세', ''],
    'page',
    '1',
    true,
    'eland_hmy_30',
    '9/17 쿠폰 상세 페이지 필요하여 추가',
  ],
  [
    198,
    ['', '', '이벤트 응모내역', '', ''],
    'page',
    '1',
    true,
    'eland_hmy_19',
    '(261001) 제거해도 무방합니다. 10/6 메뉴 삭제',
  ],
  [
    199,
    ['', '', '나의 발 아치 확인', '', ''],
    'page',
    '1',
    true,
    'eland_hmy_20',
    '(261001) 제거해도 무방합니다. 10/6 메뉴 삭제',
  ],
  [
    200,
    ['', '', '러닝세션 신청내역', '', ''],
    'page',
    '1',
    true,
    'eland_hmy_31',
    '9/22 신규 추가 (261001) 1차 오픈 때는 대회신청내역 대신, 러닝세션 신청내역으로 변경해서 개발하면 될 것 같습니다. 10/6 명칭 수정. /mypage/event-entries → RunningSessionEntriesContent.tsx (러닝세션 신청내역 전용 화면)',
  ],
  [
    201,
    ['', '계정관리', '회원정보확인 및 수정', '상세', ''],
    'page',
    '1',
    true,
    'eland_hmy_21',
    '',
  ],
  [202, ['', '', '', '수정', ''], 'page', '1', true, 'eland_hmy_22', ''],
  [203, ['', '', '배송지 관리', '목록', ''], 'page', '1', true, 'eland_hmy_23', ''],
  [204, ['', '', '', '등록', ''], 'page', '1', true, 'eland_hmy_24', ''],
  [205, ['', '', '', '수정', ''], 'page', '1', true, 'eland_hmy_25', ''],
  [206, ['고객센터', '', '', '', ''], 'page', '1', false, 'eland_hcu_01', ''],
  [207, ['', 'FAQs', '', '', ''], 'page', '1', false, 'eland_hcu_02', ''],
  [208, ['', '공지사항', '목록', '', ''], 'page', '1', false, 'eland_hcu_03', ''],
  [209, ['', '', '상세', '', ''], 'page', '1', false, 'eland_hcu_16', '9/15 페이지 추가'],
  [210, ['', '1:1문의', '목록', '', ''], 'page', '1', true, 'eland_hcu_04', ''],
  [211, ['', '', '등록', '', ''], 'page', '1', true, 'eland_hcu_17', ''],
  [212, ['', '매장 찾기', '', '', ''], 'page', '1', false, 'eland_hcu_05', ''],
  [213, ['', '온라인 회원등급 안내', '', '', ''], 'page', '1', false, 'eland_hcu_06', ''],
  [
    214,
    ['', '통합 마일리지 안내', '', '', ''],
    'page',
    '1',
    false,
    'eland_hcu_07',
    '10/1 메뉴 삭제',
  ],
  [216, ['', '배송 및 반품안내', '', '', ''], 'page', '1', false, 'eland_hcu_09', ''],
  [217, ['', '세타 및 손질 방법 안내', '', '', ''], 'page', '1', false, 'eland_hcu_10', ''],
  [260, ['고객센터', '사이즈 가이드', '', '', ''], 'page', '1', false, '', '품목별 사이즈 가이드'],
  [218, ['', '약관', '개인정보 처리방침', '', ''], 'page', '1', false, 'eland_hcu_11', ''],
  [219, ['', '', '이용약관', '', ''], 'page', '1', false, 'eland_hcu_12', ''],
  [
    220,
    ['', '회원 전용 쿠폰 혜택', '', '', ''],
    'page',
    '1',
    false,
    'eland_hcu_13',
    '(261001) 회원 등급 안내 페이지에서 혜택까지 포함해서 노출하는 것으로 하겠습니다. 10/6 메뉴 삭제',
  ],
  [
    221,
    ['', '회원 전용 서비스 제공', '', '', ''],
    'page',
    '1',
    false,
    'eland_hcu_14',
    '(261001) 회원 등급 안내 페이지에서 혜택까지 포함해서 노출하는 것으로 하겠습니다. 10/6 메뉴 삭제',
  ],
  [
    222,
    ['', '회원 전용 이벤트 참여', '', '', ''],
    'page',
    '1',
    false,
    'eland_hcu_15',
    '(261001) 회원 등급 안내 페이지에서 혜택까지 포함해서 노출하는 것으로 하겠습니다. 10/6 메뉴 삭제',
  ],
  [223, ['로그인', '', '', '', ''], 'page', '1', true, 'eland_hlo_01', ''],
  [224, ['', '아이디찾기', '휴대폰번호', '', ''], 'page', '1', true, 'eland_hlo_02', ''],
  [
    251,
    ['로그인', '아이디찾기', '계정 잠금 안내 모달', '', ''],
    'popup',
    '1',
    true,
    '',
    'Typography / Button 디테일 수정 예정',
  ],
  [
    253,
    ['로그인', '아이디찾기', '계정 잠금 안내 모달', '계정 잠금 해제', ''],
    'page',
    '1',
    true,
    '',
    '',
  ],
  [
    254,
    ['로그인', '아이디찾기', '계정 잠금 안내 모달', '계정 잠금 해제 완료', ''],
    'page',
    '1',
    true,
    '',
    '',
  ],
  [225, ['로그인', '아이디찾기', '개인정보', '', ''], 'page', '1', true, 'eland_hlo_03', ''],
  [226, ['', '', '아이디확인', '', ''], 'page', '1', true, 'eland_hlo_04', ''],
  [227, ['', '비밀번호찾기', '휴대폰번호', '', ''], 'page', '1', true, 'eland_hlo_05', ''],
  [228, ['', '', '이메일', '', ''], 'page', '1', true, 'eland_hlo_06', ''],
  [229, ['', '', '비밀번호 재설정', '', ''], 'page', '1', true, 'eland_hlo_07', ''],
  [
    252,
    ['로그인', '비밀번호찾기', '비밀번호 재설정', '비밀번호 변경완료 모달', ''],
    'popup',
    '1',
    true,
    '',
    '',
  ],
  [230, ['로그인', '카카오 로그인', '', '', ''], 'page', '1', true, 'eland_hlo_08', ''],
  [231, ['', '네이버 로그인', '', '', ''], 'page', '1', true, 'eland_hlo_09', ''],
  [232, ['', '로그아웃', '', '', ''], 'page', '1', true, 'eland_hlo_10', '9/29 메뉴 삭제'],
  [233, ['회원가입', '자체 회원', '회원가입 안내', '', ''], 'page', '1', false, 'eland_hjo_01', ''],
  [234, ['', '', '가입여부확인', '휴대폰 인증', ''], 'popup', '1', false, 'eland_hjo_02', ''],
  [
    257,
    ['회원가입', '자체 회원', '가입여부확인', '이미 가입된 회원 모달', ''],
    'popup',
    '1',
    false,
    '',
    '',
  ],
  [
    235,
    ['회원가입', '자체 회원', '가입여부확인', '아이핀 인증', ''],
    'popup',
    '1',
    false,
    'eland_hjo_03',
    '',
  ],
  [236, ['', '', '약관동의', '', ''], 'page', '1', false, 'eland_hjo_04', ''],
  [237, ['', '', '회원 정보 입력', '', ''], 'page', '1', false, 'eland_hjo_05', ''],
  [
    255,
    ['회원가입', '자체 회원', '회원 정보 입력', '부가정보', ''],
    'page',
    '1',
    false,
    '',
    '삭제 / 제외 (회원 정보 입력에 통합)',
  ],
  [
    256,
    ['회원가입', '자체 회원', '회원 정보 입력', '마케팅 정보 수신내역 모달', ''],
    'popup',
    '1',
    false,
    '',
    '',
  ],
  [238, ['회원가입', '자체 회원', '가입완료', '', ''], 'page', '1', false, 'eland_hjo_06', ''],
  [239, ['', '소셜회원', '카카오톡', 'API동의', ''], 'popup', '1', false, 'eland_hjo_07', ''],
  [240, ['', '', '', '가입완료', ''], 'page', '1', false, 'eland_hjo_08', ''],
  [241, ['', '', '네이버', 'API동의', ''], 'popup', '1', false, 'eland_hjo_09', ''],
  [242, ['', '', '', '가입완료', ''], 'page', '1', false, 'eland_hjo_10', ''],
  [243, ['Company', 'Our Story', '', '', ''], 'page', '1', false, 'eland_hab_01', ''],
  [244, ['', 'Our Impact', '', '', ''], 'page', '1', false, 'eland_hab_02', ''],
  [245, ['공통', '전체메뉴', '', '', ''], 'page', '1', false, 'eland_hut_01', ''],
  [246, ['', '검색', '', '', ''], 'layer', '1', false, 'eland_hut_02', ''],
  [
    247,
    ['', '검색결과', '목록', '', ''],
    'page',
    '1',
    false,
    'eland_hca_01',
    '9/29 화면코드명 변경(eland_hut_03 → eland_hca_01)',
  ],
  [248, ['', '404에러페이지', '', '', ''], 'page', '1', false, 'eland_hut_04', ''],
  [249, ['', '시스템점검페이지', '', '', ''], 'page', '1', false, 'eland_hut_05', ''],
  [250, ['', '기타에러페이지', '', '', ''], 'page', '1', false, 'eland_hut_06', ''],
  [267, ['공통', '국가선택', '', '', ''], 'page', '1', false, '', ''],
];

function normalizeScreens(rawDefinitions: readonly RawScreenDefinition[]): ScreenDefinition[] {
  const inheritedDepths = ['', '', '', '', ''];

  return rawDefinitions.map(
    ([iaNumber, rawDepths, category, page, requiresLogin, screenCode, note]) => {
      rawDepths.forEach((depth, index) => {
        if (!depth) return;

        inheritedDepths[index] = depth;

        for (
          let descendantIndex = index + 1;
          descendantIndex < inheritedDepths.length;
          descendantIndex += 1
        ) {
          inheritedDepths[descendantIndex] = '';
        }
      });

      return {
        iaNumber,
        source: 'project',
        depths: [...inheritedDepths] as ScreenDefinition['depths'],
        category,
        page,
        requiresLogin,
        screenCode,
        note,
      };
    },
  );
}

// 실제 메뉴·화면에서 확인한 변경입니다. 원본 계층과 화면 식별자는 별도로 보존합니다.
const currentMenuPaths: Readonly<Record<string, readonly string[]>> = {
  '런칭 캘린더|Coming': ['런칭 캘린더', 'Upcoming'],
  '마이페이지|구매내역|주문배송 조회': ['마이페이지', '구매내역', '주문/배송조회'],
  '마이페이지|구매내역|취소/반품 내역': ['마이페이지', '구매내역', '취소/반품내역'],
  '마이페이지|상품내역|오늘 본 상품': ['마이페이지', '상품내역', '최근 본 상품'],
  '마이페이지|Q&A|상품리뷰': ['마이페이지', '구매내역', '상품리뷰'],
  '마이페이지|계정관리|회원정보확인 및 수정': ['마이페이지', '계정관리', '회원정보 관리'],
  'SUPPORT|1:1문의': ['SUPPORT', '1:1 문의'],
  'SUPPORT|사이즈가이드': ['SUPPORT', '사이즈 가이드'],
  '회원가입|자체 회원|가입완료': ['회원가입', '자체 회원', '회원가입 완료'],
};

function getCurrentMenuDepths(depths: ScreenDefinition['depths']): ScreenDefinition['depths'] {
  for (let length = depths.length; length > 0; length -= 1) {
    const currentPath = currentMenuPaths[depths.slice(0, length).join('|')];
    if (currentPath) {
      return depths.map(
        (label, depth) => currentPath[depth] ?? label,
      ) as ScreenDefinition['depths'];
    }
  }
  return depths;
}

/** 변경된 메뉴의 원본 경로를 해당 IA 행의 비고에 표시합니다. */
export function getScreenMenuChangeNote(screen: ScreenDefinition, depth: number) {
  const sourcePath = screen.sourceDepths?.slice(0, depth + 1);
  if (!sourcePath) return undefined;
  const currentPath = currentMenuPaths[sourcePath.join('|')];
  if (!currentPath) return undefined;

  const parentChanged = sourcePath.slice(0, -1).join('|') !== currentPath.slice(0, -1).join('|');
  const previous = parentChanged ? sourcePath.slice(1).join(' > ') : sourcePath[depth];
  const current = parentChanged ? currentPath.slice(1).join(' > ') : currentPath[depth];
  return 'IA 원본 ‘' + previous + '’ → 현재 ‘' + current + '’';
}

function mergeSourceScreens(): ScreenDefinition[] {
  const definitions = normalizeScreens(rawScreens);
  return definitions.flatMap((screen) => {
    // 원본 220번 사이즈가이드 추가 이전의 내부 번호와 원본 번호를 연결합니다.
    const sourceNumber =
      screen.iaNumber === 260
        ? 220
        : screen.iaNumber <= 219
          ? screen.iaNumber
          : screen.iaNumber <= 250
            ? screen.iaNumber + 1
            : undefined;
    const source = iaSource.screens.find((candidate) => candidate.iaNumber === sourceNumber);
    if (!source) return [screen];
    if (screen.screenCode && screen.screenCode !== source.screenCode) {
      throw new Error('IA source code mismatch: ' + screen.iaNumber);
    }
    const merged: ScreenDefinition = {
      ...screen,
      source: 'FO.html',
      sourceIaNumber: source.iaNumber,
      sourceDepths: source.depths as ScreenDefinition['depths'],
      sourceNote: source.note,
      // 상품 최종 GNB는 보존하고 화면에서 확인한 메뉴명은 표시 계층에만 적용합니다.
      depths:
        screen.iaNumber <= 152
          ? screen.depths
          : getCurrentMenuDepths(source.depths as ScreenDefinition['depths']),
      category: source.category as ScreenCategory,
      page: source.page,
      requiresLogin: source.requiresLogin,
      screenCode: source.screenCode,
      note: [...new Set([source.note, screen.note].filter(Boolean))].join(' / '),
    };
    if (screen.iaNumber !== 216) return [merged];
    const deleted = iaSource.screens.find((candidate) => candidate.iaNumber === 215)!;
    return [
      {
        ...deleted,
        depths: deleted.depths as ScreenDefinition['depths'],
        category: deleted.category as ScreenCategory,
        source: 'FO.html' as const,
        sourceIaNumber: 215,
        sourceDepths: deleted.depths as ScreenDefinition['depths'],
        sourceNote: deleted.note,
      },
      merged,
    ];
  });
}

export const screens = mergeSourceScreens();
