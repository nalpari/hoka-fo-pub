import type { Metadata } from 'next';

import { UtmbContent } from './_components/UtmbContent';
import { utmbCourses, utmbImages, utmbVideo } from './utmb.data';

export const metadata: Metadata = { title: 'HOKA x UTMB | HOKA' };

/** 스토리의 UTMB 파트너십 페이지를 표시합니다. (Displays the UTMB partnership story page.) */
export default function Page() {
  return <UtmbContent images={utmbImages} video={utmbVideo} courses={utmbCourses} />;
}
