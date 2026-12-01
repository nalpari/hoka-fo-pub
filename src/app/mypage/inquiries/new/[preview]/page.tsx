import { notFound } from 'next/navigation';

import { inquiryFormStates } from '@/app/mypage/inquiries/new/inquiryFormStates';
import { InquiryFormStatePreview } from '@/app/support/inquiries/new/_components/InquiryFormStatePreview';

/** 마이페이지 안에서 문의 작성의 고정 상태를 표시합니다. (Displays prepared inquiry form states within My Page.) */
export default async function Page({ params }: { params: Promise<{ preview: string }> }) {
  const { preview } = await params;
  const state = inquiryFormStates.get(preview);

  if (!state) notFound();
  return <InquiryFormStatePreview section="mypage" state={state} />;
}
