/**
 * [ 개발팀 바인딩 ]
 * 이 파일은 미연동 리뷰 예시 생성기입니다. 운영 목록의 실제 id/product/purchasedAt/review는 통합 소유자가 공급합니다. 작성 가능한 리뷰의 PC·모바일 표시 건수 차이는 시안용입니다. 현재 연결 Context·요청은 없습니다.
 */

import { formatProductOptions } from '@/lib/formatProductOptions';

const readyProduct = {
  name: 'Speedgoat 7 GTX',
  imageSrc: '/images/cart/speedgoat-black.png',
  optionLabel: formatProductOptions({ color: '브라운', size: '235', width: '레귤러' }),
  gender: "Men's",
  price: '240,000원',
};

const readyReviews = Array.from({ length: 7 }, (_, index) => ({
  id: `preview-purchase-${index}`,
  product: readyProduct,
  purchasedAt: '2026.08.18',
}));

const writtenReviews = Array.from({ length: 2 }, (_, index) => ({
  id: `preview-written-${index}`,
  product: readyProduct,
  purchasedAt: '2026.08.18',
  review: {
    attachments:
      index === 0
        ? ['black', 'brown', 'red']
            .map((color, photoIndex) => ({
              id: color,
              src: `/images/home/best-sellers/pc-speedgoat-${color}.webp`,
              alt: `스피드고트 리뷰 첨부사진 ${photoIndex + 1}`,
            }))
            .concat({
              id: 'detail',
              src: '/images/mypage/speedgoat-7-gtx.png',
              alt: '스피드고트 리뷰 첨부사진 4',
            })
        : [],
    rating: 4.5,
    count: 472,
    body: '쿠션감이 좋아서 집 앞 외출할 때도 자주 신고다녀요.',
  },
}));

const more = { counter: { current: 1, total: 10 }, onLoadMore: undefined };

/** 탭별 목록과 총 건수, 더보기 표시를 위한 고정 예시입니다. */
export const reviewListPreview = {
  ready: {
    items: readyReviews,
    totalCount: 62,
    more,
  },
  written: { items: writtenReviews, totalCount: 2, more },
};

/** 플랫폼별 시안의 목록 길이와 표시 건수를 제공합니다. */
export const reviewPagePreview = {
  web: {
    ready: { ...reviewListPreview.ready, items: readyReviews.slice(0, 3) },
    written: reviewListPreview.written,
  },
  mobile: {
    ready: { ...reviewListPreview.ready, totalCount: 2 },
    written: reviewListPreview.written,
  },
};

export const emptyReviewListPreview = { items: [], totalCount: 0, more };
