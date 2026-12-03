import { SignupTermsStatePreview } from './_components/SignupTermsStatePreview';

const channels = {
  naver: ['이메일 알림', '문자메세지(SMS)'],
  kakao: ['이메일 알림', '문자메세지(SMS)', '카카오톡 알림톡'],
} as const;

/** 가입 경로에 맞는 동의 항목을 표시합니다. (Displays agreements for the signup provider.) */
export default async function Page({ searchParams }: PageProps<'/signup/terms'>) {
  const { provider } = await searchParams;
  const method = provider === 'naver' || provider === 'kakao' ? provider : undefined;
  return (
    <SignupTermsStatePreview
      errors={false}
      key={method ?? 'local'}
      channels={method && channels[method]}
    />
  );
}
