import type { Metadata } from 'next';

import { OurImpactContent } from './_components/OurImpactContent';
import { ourImpact } from './ourImpact.data';

export const metadata: Metadata = {
  title: 'Our Impact | HOKA',
  description: ourImpact.intro,
};

/** HOKA의 Our Impact 캠페인 페이지를 표시합니다. (Displays the HOKA Our Impact campaign page.) */
export default function Page() {
  return (
    <main>
      <OurImpactContent impact={ourImpact} />
    </main>
  );
}
