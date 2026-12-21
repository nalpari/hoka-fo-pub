import type { Metadata } from 'next';

import { RegisteredHtml } from '@/components/common/layouts/RegisteredHtml';

import { readEvent, registeredEventSlugs } from '@/app/events/events.data';

type EventPageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return registeredEventSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: EventPageProps): Promise<Metadata> {
  const { slug } = await params;
  const { title, description } = await readEvent(slug);
  return { title: `${title} | HOKA`, description, robots: { index: false, follow: false } };
}

/** 경로에 등록된 이벤트의 HTML 본문을 표시합니다. (Displays the registered HTML for an event route.) */
export default async function EventPage({ params }: EventPageProps) {
  const { slug } = await params;
  const { html } = await readEvent(slug);
  return <RegisteredHtml html={html} />;
}
