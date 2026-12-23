'use client';

import { useEffect, useRef } from 'react';
import { usePlatform } from '@/context/platform';

import { bindResponsiveVideo } from '@/lib/bindResponsiveVideo';
import { bindMobileCarousel, bindTabs, getFragmentTarget } from '@/lib/campaignInteractions';

function bindCarousel(carousel: HTMLElement, reducedMotion: MediaQueryList, signal: AbortSignal) {
  const rail = carousel.querySelector<HTMLElement>('[data-carousel-track]');
  const controls = carousel.querySelector<HTMLElement>('[data-carousel-controls]');
  const previous = controls?.querySelector<HTMLButtonElement>('[data-carousel-prev]');
  const next = controls?.querySelector<HTMLButtonElement>('[data-carousel-next]');
  if (!rail) return;

  carousel.setAttribute('data-carousel-ready', '');
  if (!controls || !previous || !next) {
    return () => carousel.removeAttribute('data-carousel-ready');
  }

  const updateControls = () => {
    previous.disabled = rail.scrollLeft <= 1;
    next.disabled = rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 1;
  };

  const move = (direction: -1 | 1) => {
    const positions = Array.from(rail.children)
      .filter(
        (card): card is HTMLElement =>
          card instanceof HTMLElement && !!card.getClientRects().length,
      )
      .map((card) => card.offsetLeft);
    const left =
      direction === 1
        ? (positions.find((position) => position > rail.scrollLeft + 1) ??
          rail.scrollWidth - rail.clientWidth)
        : (positions.reverse().find((position) => position < rail.scrollLeft - 1) ?? 0);

    rail.scrollTo({ left, behavior: reducedMotion.matches ? 'auto' : 'smooth' });
  };

  controls.hidden = false;
  previous.addEventListener('click', () => move(-1), { signal });
  next.addEventListener('click', () => move(1), { signal });
  rail.addEventListener('scroll', updateControls, { passive: true, signal });

  const resize = new ResizeObserver(updateControls);
  resize.observe(rail);
  updateControls();

  return () => {
    resize.disconnect();
    controls.hidden = true;
    carousel.removeAttribute('data-carousel-ready');
  };
}

function bindScrollLinks(root: HTMLElement, signal: AbortSignal) {
  const selector = 'a[data-scroll-to][href^="#"]';
  const links = Array.from(root.querySelectorAll<HTMLAnchorElement>(selector)).flatMap((link) => {
    const target = getFragmentTarget(root, link.hash);
    return target && !link.inert ? [{ link, target }] : [];
  });

  let frame: number | undefined;
  const updateVisibility = () => {
    frame = undefined;
    links.forEach(({ link, target }) => {
      const reached = target.getBoundingClientRect().top <= window.innerHeight;
      link.toggleAttribute('data-scroll-to-reached', reached);
      link.inert = reached;
    });
  };

  const scheduleVisibilityUpdate = () => {
    if (frame === undefined) frame = requestAnimationFrame(updateVisibility);
  };

  window.addEventListener('scroll', scheduleVisibilityUpdate, { passive: true, signal });
  window.addEventListener('resize', scheduleVisibilityUpdate, { signal });
  const resize = new ResizeObserver(scheduleVisibilityUpdate);
  resize.observe(root);
  updateVisibility();

  root.addEventListener(
    'click',
    (event) => {
      if (
        event.defaultPrevented ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      )
        return;

      const link = event.target instanceof Element ? event.target.closest(selector) : null;
      if (!(link instanceof HTMLAnchorElement) || !root.contains(link)) return;

      // The native link handles smooth fragment navigation and browser history.
      getFragmentTarget(root, link.hash)?.focus({ preventScroll: true });
    },
    { signal },
  );

  return () => {
    resize.disconnect();
    if (frame !== undefined) cancelAnimationFrame(frame);
    links.forEach(({ link }) => {
      link.removeAttribute('data-scroll-to-reached');
      link.inert = false;
    });
  };
}

/** 등록용 HTML 본문의 탭, 캐러셀, 바로가기와 반응형 영상을 연결합니다. (Binds tabs, carousels, jump links and responsive videos for registered HTML.) */
export function RegisteredHtml({ html }: { html: string }) {
  const platform = usePlatform();
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    const controller = new AbortController();
    const { signal } = controller;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const tabCleanups = Array.from(root.querySelectorAll<HTMLElement>('[data-tab]')).map((nav) =>
      bindTabs(root, nav, signal),
    );
    const carouselCleanups = Array.from(root.querySelectorAll<HTMLElement>('[data-carousel]')).map(
      (carousel) => {
        if (carousel.dataset.carousel === 'mobile') {
          return platform === 'mobile'
            ? bindMobileCarousel(carousel, reducedMotion, signal)
            : undefined;
        }
        return bindCarousel(carousel, reducedMotion, signal);
      },
    );
    const videoCleanups = Array.from(
      root.querySelectorAll<HTMLVideoElement>('video[data-registered-video]'),
    ).map((video) => bindResponsiveVideo(video, reducedMotion, signal));
    const scrollLinksCleanup = bindScrollLinks(root, signal);

    return () => {
      controller.abort();
      tabCleanups.forEach((cleanup) => cleanup());
      carouselCleanups.forEach((cleanup) => cleanup?.());
      videoCleanups.forEach((cleanup) => cleanup?.());
      scrollLinksCleanup();
    };
  }, [html, platform]);

  return <div ref={containerRef} dangerouslySetInnerHTML={{ __html: html }} />;
}
