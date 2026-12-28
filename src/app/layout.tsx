/** [ 개발팀 바인딩 ] 현재는 준비된 표시 데이터와 고정 상태의 마크업입니다. 입력·선택·열람·열기/닫기만 로컬로 처리하며 인증·조회·저장·삭제·결제·완료 전환은 실행하지 않습니다. 실제 콘텐츠 연결 소유자가 표시 모델과 식별자·입력/선택 payload, 요청 중/실패/성공/재시도 및 응답 갱신을 별도로 구현해야 합니다. */
import type { Metadata } from 'next';
import localFont from 'next/font/local';
import { cookies } from 'next/headers';

import { viewportPlatformCookie } from '@/context/platform-config';
import { ShopShell } from '@/context/ShopShell';
import '@/styles/global.scss';
import 'simplebar-react/dist/simplebar.min.css';

// Keep all existing faces available without preloading every weight and italic variant.
const hoka = localFont({
  src: [
    { path: '../../public/fonts/TheFutureHOKA-Regular.woff2', weight: '400', style: 'normal' },
    { path: '../../public/fonts/TheFutureHOKA-Italic.woff2', weight: '400', style: 'italic' },
    { path: '../../public/fonts/TheFutureHOKA-Medium.woff2', weight: '500', style: 'normal' },
    { path: '../../public/fonts/TheFutureHOKA-MediumItalic.woff2', weight: '500', style: 'italic' },
    { path: '../../public/fonts/TheFutureHOKA-Bold.woff2', weight: '700', style: 'normal' },
    { path: '../../public/fonts/TheFutureHOKA-BoldItalic.woff2', weight: '700', style: 'italic' },
    { path: '../../public/fonts/TheFutureHOKA-Black.woff2', weight: '900', style: 'normal' },
    { path: '../../public/fonts/TheFutureHOKA-BlackItalic.woff2', weight: '900', style: 'italic' },
  ],
  // Basic Latin includes the digits, spaces and punctuation used in names and prices.
  declarations: [{ prop: 'unicode-range', value: 'U+0020-007E, U+2018-2019' }],
  variable: '--font-hoka',
  display: 'swap',
  preload: false,
  adjustFontFallback: false,
});

const pretendard = localFont({
  src: [
    { path: '../../public/fonts/Pretendard-Thin.woff2', weight: '100', style: 'normal' },
    { path: '../../public/fonts/Pretendard-ExtraLight.woff2', weight: '200', style: 'normal' },
    { path: '../../public/fonts/Pretendard-Light.woff2', weight: '300', style: 'normal' },
    { path: '../../public/fonts/Pretendard-Regular.woff2', weight: '400', style: 'normal' },
    { path: '../../public/fonts/Pretendard-Medium.woff2', weight: '500', style: 'normal' },
    { path: '../../public/fonts/Pretendard-SemiBold.woff2', weight: '600', style: 'normal' },
    { path: '../../public/fonts/Pretendard-Bold.woff2', weight: '700', style: 'normal' },
    { path: '../../public/fonts/Pretendard-ExtraBold.woff2', weight: '800', style: 'normal' },
    { path: '../../public/fonts/Pretendard-Black.woff2', weight: '900', style: 'normal' },
  ],
  // The default stack still selects HOKA first. Pretendard-first copy also needs ASCII.
  declarations: [
    {
      prop: 'unicode-range',
      value: 'U+0020-007E, U+1100-11FF, U+3130-318F, U+A960-A97F, U+AC00-D7FF, U+FFA0-FFDC',
    },
  ],
  variable: '--font-pretendard',
  display: 'swap',
  preload: false,
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  title: 'HOKA Wireframe',
  description: 'Adaptive publishing wireframe',
};

/** 공통 쇼핑 프레임을 서버 문서에 배치합니다. (Places the shared shopping frame in the server document.) */
export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const viewport = (await cookies()).get(viewportPlatformCookie)?.value;
  const initialPlatform = viewport === 'mobile' ? 'mobile' : 'web';

  return (
    <html lang="ko" className={`${hoka.variable} ${pretendard.variable}`}>
      <body className={`platform-${initialPlatform}`}>
        <ShopShell initialPlatform={initialPlatform} state={{ isLoggedIn: true }}>
          {children}
        </ShopShell>
      </body>
    </html>
  );
}
