import localFont from 'next/font/local';

import type { ReactNode } from 'react';

const hokaMono = localFont({
  src: '../../../public/fonts/TheFutureHOKAMono-Regular.woff2',
  weight: '400',
  style: 'normal',
  variable: '--font-event-mono',
  display: 'swap',
  preload: false,
  adjustFontFallback: false,
});

/** 이벤트 본문에 공통 스타일과 랜드마크를 적용합니다. (Applies the common event styles and landmark.) */
export default function EventsLayout({ children }: { children: ReactNode }) {
  return <main className={`hoka-event ${hokaMono.variable}`}>{children}</main>;
}
