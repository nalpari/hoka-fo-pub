import { specialExhibitionCategories } from './_components/specialExhibition.data';
import { SpecialExhibitionContent } from './_components/SpecialExhibitionContent';

/**
 * [ 개발팀 바인딩 ] 기획전 통합 소유자가 진입·갱신 시 정렬된 categories와 상품 ID·표시 정보·API의 품절 값을 listingSoldOut으로 전달합니다.
 * 화면은 현재 props로 카드를 렌더링합니다. 조회 중·실패·재시도와 이전 응답 폐기는 통합 소유자가 처리하며, 현재 진입점은 고정 fixture를 전달합니다.
 */
/** 기획전의 카테고리별 상품 목록을 표시합니다. (Displays the special exhibition product listing by category.) */
export default function Page() {
  return <SpecialExhibitionContent categories={specialExhibitionCategories} />;
}
