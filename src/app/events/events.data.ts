import { notFound } from 'next/navigation';

import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { cache } from 'react';

type EventEntry = { title: string; description: string } & (
  | { kind: 'html'; filename: string }
  | { kind: 'react'; campaign: 'bondi-10'; releaseDate: string; releaseLabel: string }
);

const events = new Map<string, EventEntry>([
  [
    'lets-fly-korea',
    {
      kind: 'html',
      title: 'Let’s Fly Korea',
      description: 'HOKA 공식 온라인 스토어 오픈과 크루 혜택을 만나보세요.',
      filename: 'lets-fly-korea.html',
    },
  ],
  [
    'bondi-10-coming-soon',
    {
      kind: 'react',
      campaign: 'bondi-10',
      title: '본디10 커밍순',
      description: '1월 14일 발매 예정인 본디10과 호카 멤버십 혜택을 만나보세요.',
      releaseDate: '2027-01-14',
      releaseLabel: '1.14',
    },
  ],
]);

export const registeredEventSlugs = Array.from(events.keys());

export function getEvent(slug: string) {
  const event = events.get(slug);
  if (!event) notFound();
  return event;
}

/**
 * [ 개발팀 바인딩 ] HTML 이벤트는 저장소에서 검토한 본문을 사용합니다.
 * 실제 연동 시 이벤트 라우트의 서버 조회 담당자가 게시 상태와 slug를 기준으로 검증된 본문을 제공합니다.
 * 미등록·미게시 이벤트의 404와 조회 실패·재시도 정책은 운영 연동에서 정의합니다.
 * Let’s Fly Korea의 가입 혜택은 기존 가입 화면으로 이동합니다.
 * Crew Week 알림 버튼은 표시용입니다.
 */
export const readEventHtml = cache((filename: string) =>
  readFile(join(process.cwd(), 'public/bo-html', filename), 'utf8'),
);
