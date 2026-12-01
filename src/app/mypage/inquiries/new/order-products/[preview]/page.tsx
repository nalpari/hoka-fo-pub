import { notFound } from 'next/navigation';

import { InquiryFormStatePreview } from '@/app/support/inquiries/new/_components/InquiryFormStatePreview';

/** 주문 상품 조회의 빈 결과와 직접설정 상태를 표시합니다. (Displays empty and custom-period order lookup states.) */
export default async function Page({ params }: { params: Promise<{ preview: string }> }) {
  const { preview } = await params;

  if (preview !== 'preview-empty' && preview !== 'preview-custom') notFound();

  return (
    <InquiryFormStatePreview
      section="mypage"
      state="order-lookup"
      lookupPreview={
        preview === 'preview-empty' ? { empty: true } : { period: 'custom', selected: true }
      }
    />
  );
}
