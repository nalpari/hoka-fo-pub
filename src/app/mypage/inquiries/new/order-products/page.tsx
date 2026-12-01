import { InquiryFormStatePreview } from '@/app/support/inquiries/new/_components/InquiryFormStatePreview';

/** 마이페이지 문의의 주문 상품 조회를 표시합니다. (Displays the order lookup within My Page inquiries.) */
export default function Page() {
  return (
    <InquiryFormStatePreview
      section="mypage"
      state="order-lookup"
      lookupPreview={{ period: '12', selected: true }}
    />
  );
}
