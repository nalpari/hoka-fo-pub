import type { ReactNode } from 'react';

/** 이벤트 본문에 공통 스타일과 랜드마크를 적용합니다. (Applies the common event styles and landmark.) */
export default function EventsLayout({ children }: { children: ReactNode }) {
  return <main className="hoka-event">{children}</main>;
}
