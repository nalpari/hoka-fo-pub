import type { Metadata } from 'next';

import { RegisteredHtml } from '@/components/common/layouts/RegisteredHtml';

import { getEvent, readEventHtml, registeredEventSlugs } from '@/app/events/events.data';

import { Bondi10Event } from './_components/Bondi10Event';
import { LetsFlyKoreaEvent } from './_components/LetsFlyKoreaEvent';
import { MembershipEvent } from './_components/MembershipEvent';

type EventPageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return registeredEventSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: EventPageProps): Promise<Metadata> {
  const { slug } = await params;
  const { title, description } = getEvent(slug);
  return { title: `${title} | HOKA`, description, robots: { index: false, follow: false } };
}

/** 이벤트 유형에 맞는 본문을 공통 레이아웃에 표시합니다. (Renders each event's content in the common layout.) */
export default async function EventPage({ params }: EventPageProps) {
  const { slug } = await params;
  const event = getEvent(slug);
  if (event.kind === 'html') return <RegisteredHtml html={await readEventHtml(event.filename)} />;

  if (event.campaign === 'lets-fly-korea') return <LetsFlyKoreaEvent />;
  if (event.campaign === 'membership') return <MembershipEvent />;

  return (
    <Bondi10Event
      campaignId={event.campaign}
      releaseDate={event.releaseDate}
      releaseLabel={event.releaseLabel}
    />
  );
}
