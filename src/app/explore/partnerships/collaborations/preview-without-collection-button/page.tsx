import type { Metadata } from 'next';

import { CollaborationsHtml } from '@/app/explore/partnerships/collaborations/_components/CollaborationsHtml';

export const metadata: Metadata = {
  title: 'HOKA x Collaborations | HOKA',
  robots: { index: false, follow: false },
};

/** 컬렉션 링크가 없는 협업 화면을 표시합니다. (Previews collaborations without collection links.) */
export default function Page() {
  return <CollaborationsHtml showCollectionButton={false} />;
}
