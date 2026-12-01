import { notFound } from 'next/navigation';

import { InquiryListPreview } from '@/app/support/inquiries/_components/InquiryListPreview';
import { inquiryListPreviews } from '@/app/support/inquiries/inquiryPreviews';

/** 마이페이지 안에서 문의 목록의 고정 상태를 표시합니다. (Displays prepared inquiry list states within My Page.) */
export default async function Page({ params }: { params: Promise<{ preview: string }> }) {
  const { preview } = await params;

  if (preview === 'preview-list') return <InquiryListPreview section="mypage" />;
  const entry = inquiryListPreviews.find(({ href }) => href.endsWith('/' + preview));
  if (!entry) notFound();
  return <InquiryListPreview section="mypage" state={entry.state} />;
}
