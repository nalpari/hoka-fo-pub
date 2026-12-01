import { notFound } from 'next/navigation';

import { RouteContent } from '@/app/support/faq/_components/FaqContent';

/** 마이페이지에서 FAQ의 펼침과 빈 결과 상태를 표시합니다. (Displays expanded and empty FAQ states within My Page.) */
export default async function Page({ params }: { params: Promise<{ preview: string }> }) {
  const { preview } = await params;

  if (preview === 'preview-expanded') return <RouteContent section="mypage" previewExpanded />;
  if (preview === 'preview-no-results') return <RouteContent section="mypage" previewEmpty />;
  notFound();
}
