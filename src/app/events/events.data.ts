import { notFound } from 'next/navigation';

import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { cache } from 'react';

type EventEntry = { title: string; description: string } & (
  | { kind: 'html'; filename: string }
  | { kind: 'react'; campaign: 'lets-fly-korea' }
  | { kind: 'react'; campaign: 'membership' }
  | { kind: 'react'; campaign: 'bondi-10'; releaseDate: string; releaseLabel: string }
);

const events = new Map<string, EventEntry>([
  [
    'membership',
    {
      kind: 'react',
      campaign: 'membership',
      title: '멤버십 소개',
      description: '1월 신규 크루를 위한 가입 혜택과 호카 멤버십 등급별 혜택을 만나보세요.',
    },
  ],
  [
    'lets-fly-korea',
    {
      kind: 'react',
      campaign: 'lets-fly-korea',
      title: 'Let’s Fly Korea',
      description: 'HOKA 공식 온라인 스토어 오픈과 크루 혜택을 만나보세요.',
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
 */
export const readEventHtml = cache((filename: string) =>
  readFile(join(process.cwd(), 'public/bo-html', filename), 'utf8'),
);
