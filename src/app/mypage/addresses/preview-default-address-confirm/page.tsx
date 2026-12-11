import { AddressStatePreview } from '@/app/mypage/addresses/_components/AddressStatePreview';

/** 기본 배송지 변경 확인창을 바로 표시합니다. (Opens the default address confirmation directly.) */
export default function Page() {
  return <AddressStatePreview state="edit" initialConfirmation="default-address" />;
}
