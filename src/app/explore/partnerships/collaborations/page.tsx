import type { Metadata } from 'next';

import { CollaborationsContent } from './_components/CollaborationsContent';
import { collaborationArchives, collaborationCampaigns } from './collaborations.data';

export const metadata: Metadata = { title: 'HOKA x Collaborations | HOKA' };

/** HOKA 협업 컬렉션 페이지를 표시합니다. (Displays HOKA collaboration collections.) */
export default function Page() {
  return (
    <CollaborationsContent campaigns={collaborationCampaigns} archives={collaborationArchives} />
  );
}
