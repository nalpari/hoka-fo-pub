import { ExistingSocialAccountPreview } from './_components/ExistingSocialAccountPreview';

/** 제공자별 기존 소셜 계정 팝업을 표시합니다. (Displays the existing social-account dialog for a provider.) */
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ provider?: string | string[] }>;
}) {
  const { provider } = await searchParams;

  return <ExistingSocialAccountPreview provider={provider === 'naver' ? 'naver' : 'kakao'} />;
}
