'use client';

import { useEffect, useRef } from 'react';

function bindCarousel(carousel: HTMLElement, reducedMotion: MediaQueryList, signal: AbortSignal) {
  const rail = carousel.querySelector<HTMLElement>('.bo-rail');
  const controls = carousel.querySelector<HTMLElement>('.bo-controls');
  const previous = controls?.querySelector<HTMLButtonElement>('[data-bo-prev]');
  const next = controls?.querySelector<HTMLButtonElement>('[data-bo-next]');
  if (!rail || !controls || !previous || !next) return;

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
  };
}

/** 고정 HTML 본문의 섹션 탐색과 캐러셀을 연결합니다. (Binds section navigation and carousels for the HTML fragment.) */
export function CollaborationsHtmlInteractions({ html }: { html: string }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = containerRef.current?.querySelector<HTMLElement>('.hoka-bo-collaborations');
    if (!root) return;

    const controller = new AbortController();
    const { signal } = controller;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const links = Array.from(root.querySelectorAll<HTMLAnchorElement>('.bo-nav a'));
    const updateCurrentLink = () => {
      const current = links.find((link) => link.hash === window.location.hash) ?? links[0];
      links.forEach((link) => {
        if (link === current) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    };

    window.addEventListener('hashchange', updateCurrentLink, { signal });
    updateCurrentLink();

    const cleanups = Array.from(root.querySelectorAll<HTMLElement>('[data-bo-carousel]')).map(
      (carousel) => bindCarousel(carousel, reducedMotion, signal),
    );
    root.setAttribute('data-bo-ready', '');

    return () => {
      controller.abort();
      cleanups.forEach((cleanup) => cleanup?.());
      root.removeAttribute('data-bo-ready');
    };
  }, [html]);

  return <div ref={containerRef} dangerouslySetInnerHTML={{ __html: html }} />;
}
