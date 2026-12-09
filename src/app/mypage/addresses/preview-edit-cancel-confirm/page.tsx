import { AddressStatePreview } from '@/app/mypage/addresses/_components/AddressStatePreview';

/** 배송지 수정 취소 확인창을 바로 표시합니다. (Opens the address edit cancellation confirmation directly.) */
export default function Page() {
  return <AddressStatePreview state="edit" initialConfirmation="cancel-edit" />;
}
