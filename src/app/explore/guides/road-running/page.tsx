import type { Metadata } from 'next';

import { RunningGuideContent } from '@/app/explore/guides/_components/RunningGuideContent';
import { roadRunningGuide } from '@/app/explore/guides/running-guides.data';

export const metadata: Metadata = { title: '로드 러닝 가이드 | HOKA' };

/** 로드 러닝화 유형과 추천 상품을 표시합니다. (Displays road running shoe types and recommended products.) */
export default function Page() {
  return <RunningGuideContent guide={roadRunningGuide} />;
}
