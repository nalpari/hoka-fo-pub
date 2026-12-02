import { SignupTermsStatePreview } from './_components/SignupTermsStatePreview';

/** 가입 경로에 맞는 동의 항목을 표시합니다. (Displays agreements for the signup provider.) */
export default async function Page({ searchParams }: PageProps<'/signup/terms'>) {
  const { provider } = await searchParams;
  return (
    <SignupTermsStatePreview errors={false} social={provider === 'naver' || provider === 'kakao'} />
  );
}
