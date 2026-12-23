'use client';

import Image from 'next/image';

import { useEffect, useRef } from 'react';
import { usePlatform } from '@/context/platform';

import { bindMobileCarousel, bindTabs } from '@/lib/campaignInteractions';

const notificationLabels = {
  open: '오픈 알림 신청하기',
  completed: '알림 신청 완료',
  closed: '알림 신청 마감',
};

export type CrewWeekDay = {
  id: string;
  label: string;
  title: string;
  date: string;
  dateLabel: string;
  image: string;
  notificationState: keyof typeof notificationLabels;
};

const daySizes =
  '(max-width: 1024px) 253px, (max-width: 1200px) 202px, (max-width: 1628px) calc((100vw - 192px) / 5), 288px';

/** 해시와 스크롤 위치에 맞춰 선택 섹션을 표시합니다. (Highlights the current section on hash and scroll changes.) */
export function LetsFlyKoreaTabs() {
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const nav = navRef.current;
    const root = nav?.closest('article');
    if (!nav || !root) return;

    const controller = new AbortController();
    const cleanup = bindTabs(root, nav, controller.signal);
    return () => {
      controller.abort();
      cleanup();
    };
  }, []);

  return (
    <nav ref={navRef} className="event-mobile-nav" data-tab aria-label="Let’s Fly Korea 섹션">
      <a href="#crew-benefit-title" aria-current="location">
        가입 혜택
      </a>
      <a href="#shopping-benefits-title">구매 혜택</a>
      <a href="#crew-week-title">호카 크루 위크</a>
    </nav>
  );
}

type CrewWeekCarouselProps = {
  days: readonly CrewWeekDay[];
  onOpenNotification?: (dayId: string) => void;
};

/**
 * [ 개발팀 바인딩 ] 이벤트 연동 담당자가 days로 날짜별 식별자와 알림 상태를 전달합니다.
 * 고정 일정에는 신청 UI가 연결되지 않아 버튼을 비활성화합니다.
 * 신청 화면을 연동할 때는 클라이언트에서 open 항목의 onOpenNotification(dayId)을 연결합니다.
 * 신청 요청과 중복 방지, 실패 시 재시도, 성공 후 해당 날짜의 상태 갱신은 연동 담당자가 처리합니다.
 */

/** 크루 위크 일정을 PC 그리드와 모바일 캐러셀로 표시합니다. (Shows Crew Week as a desktop grid and mobile carousel.) */
export function CrewWeekCarousel({ days, onOpenNotification }: CrewWeekCarouselProps) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const platform = usePlatform();

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport || platform !== 'mobile') return;
    const controller = new AbortController();
    const cleanup = bindMobileCarousel(
      viewport,
      window.matchMedia('(prefers-reduced-motion: reduce)'),
      controller.signal,
    );
    return () => {
      controller.abort();
      cleanup?.();
    };
  }, [platform, days.length]);

  return (
    <div
      ref={viewportRef}
      className="event-week-viewport"
      data-carousel="mobile"
      role="group"
      aria-label="호카 크루 위크"
    >
      <ol
        className="bo-carousel-track event-week-track d_grid mobile:d_flex li-s_none"
        data-carousel-track
        aria-label="크루 위크 날짜별 안내"
      >
        {days.map((day) => (
          <li key={day.id} className="bo-carousel-slide event-week-card d_grid gap_24px ac_start">
            <div>
              <Image
                className="d_block w_100% h_auto asp_1 obj-f_cover"
                width={574}
                height={574}
                sizes={daySizes}
                src={day.image}
                alt=""
              />
              <div className="event-week-body d_grid gap_16px" lang="en">
                <h3 className="fw_900">
                  {day.label}
                  <br />
                  {day.title}
                </h3>
                <div className="event-week-card-meta d_flex flex-wrap_wrap jc_space-between ai_baseline gap_4px fw_700">
                  <time dateTime={day.date}>{day.dateLabel}</time>
                  <small>HOKA Crew Week</small>
                </div>
              </div>
            </div>
            <button
              className="event-cta"
              type="button"
              data-notification-state={day.notificationState}
              disabled={day.notificationState !== 'open' || !onOpenNotification}
              onClick={() => onOpenNotification?.(day.id)}
            >
              {notificationLabels[day.notificationState]}
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
