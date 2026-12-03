'use client';

import { useRouter } from 'next/navigation';

import {
  SignupLayout,
  type SignupMethod,
  signupMethods,
  SignupMethodStep,
} from './_components/SignupContent';

/** 회원가입 방법과 가입 흐름의 진입점을 표시합니다. (Displays signup methods and entry points to registration.) */
export default function Page() {
  const router = useRouter();
  const startSignup = (method: SignupMethod) => {
    if (method === 'local') {
      router.push('/signup/verify');
      return;
    }

    router.push(`/signup/terms?provider=${method}`);
  };

  return (
    <SignupLayout step={0} method="local">
      <SignupMethodStep methods={signupMethods} onSelect={startSignup} />
    </SignupLayout>
  );
}
