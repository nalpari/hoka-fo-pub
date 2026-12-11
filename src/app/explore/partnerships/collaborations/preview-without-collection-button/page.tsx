import type { Metadata } from 'next';

import { CollaborationsContent } from '@/app/explore/partnerships/collaborations/_components/CollaborationsContent';
import {
  collaborationArchives,
  collaborationCampaigns,
} from '@/app/explore/partnerships/collaborations/collaborations.data';

export const metadata: Metadata = {
  title: 'HOKA x Collaborations | HOKA',
  robots: { index: false, follow: false },
};

/** 컬렉션 링크가 없는 협업 화면을 표시합니다. (Previews collaborations without collection links.) */
export default function Page() {
  return (
    <CollaborationsContent
      campaigns={collaborationCampaigns}
      archives={collaborationArchives}
      showCollectionButton={false}
    />
  );
}
