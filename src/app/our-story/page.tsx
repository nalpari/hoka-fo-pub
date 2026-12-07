import type { Metadata } from 'next';

import { OurStoryContent } from './_components/OurStoryContent';
import { ourStory } from './ourStory.data';

export const metadata: Metadata = {
  title: 'Our Story | HOKA',
  description: ourStory.intro,
};

/** HOKA 브랜드 스토리 페이지를 표시합니다. (Displays the HOKA brand story page.) */
export default function Page() {
  return (
    <main>
      <OurStoryContent story={ourStory} />
    </main>
  );
}
