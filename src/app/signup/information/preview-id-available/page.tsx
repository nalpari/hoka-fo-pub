import { RegistrationStatePreview } from '@/app/signup/information/_components/RegistrationStatePreview';

/** 아이디 중복확인 성공 상태를 표시합니다. (Displays the successful member ID availability check state.) */
export default function Page() {
  return <RegistrationStatePreview errors={false} idAvailable />;
}
