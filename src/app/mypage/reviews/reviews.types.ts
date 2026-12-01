/**
 * [ 개발팀 바인딩 ]
 * ReviewListEntry.id에 실제 구매/리뷰 식별자를 전달하고 product/purchasedAt/review와 선택적 리뷰 건수를 같은 행으로 매핑합니다.
 * WrittenReview는 목록에 표시할 별점·본문·선택적 건수와 표시 순서대로 전달하는 첨부사진(최대 4장 노출)입니다. 작성·수정 화면과 제출 계약은 리뷰 통합 소유자가 담당합니다.
 */

export type ReviewTab = 'ready' | 'written';

export type WrittenReview = {
  rating: number;
  body: string;
  count?: number;
  attachments?: ReadonlyArray<{ id: string; src: string; alt: string }>;
};

export type ReviewListEntry = {
  id: number | string;
  product: { name: string; imageSrc: string; optionLabel: string; gender?: string; price?: string };
  purchasedAt: string;
  review?: WrittenReview;
};
