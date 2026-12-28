import Swiper from 'swiper';
import { Mousewheel } from 'swiper/modules';

export function getFragmentTarget(root: HTMLElement, hash: string) {
  if (!hash.startsWith('#') || hash.length < 2) return null;

  const id = hash.slice(1);
  const document = root.ownerDocument;
  let target = document.getElementById(id);
  if (!target && id.includes('%')) {
    try {
      target = document.getElementById(decodeURIComponent(id));
    } catch {
      return null;
    }
  }
  return target && root.contains(target) ? target : null;
}

export function bindTabs(root: HTMLElement, nav: HTMLElement, signal: AbortSignal) {
  const tabs = Array.from(nav.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')).flatMap(
    (link) => {
      const section = getFragmentTarget(root, link.hash);
      return section ? [{ link, section }] : [];
    },
  );
  const tabsFromEnd = [...tabs].reverse();

  const select = (current: (typeof tabs)[number] | undefined) => {
    tabs.forEach((tab) => {
      if (tab === current) tab.link.setAttribute('aria-current', 'location');
      else tab.link.removeAttribute('aria-current');
    });
  };

  const selectFromHash = () => {
    const target = getFragmentTarget(root, window.location.hash);
    select(tabs.find(({ section }) => target && section.contains(target)) ?? tabs[0]);
  };

  let frame: number | undefined;
  const selectFromScroll = () => {
    if (frame !== undefined) return;

    frame = requestAnimationFrame(() => {
      frame = undefined;
      const current = tabsFromEnd.find(({ section }) => {
        const margin = Number.parseFloat(window.getComputedStyle(section).scrollMarginTop) || 0;
        return section.getBoundingClientRect().top <= margin + 2;
      });
      select(current ?? tabs[0]);
    });
  };

  window.addEventListener('hashchange', selectFromHash, { signal });
  window.addEventListener('scroll', selectFromScroll, { passive: true, signal });
  selectFromHash();

  return () => {
    if (frame !== undefined) cancelAnimationFrame(frame);
  };
}

// PC로 전환할 때는 카드 목록을 원래 그리드로 복원한다.
export function bindMobileCarousel(
  viewport: HTMLElement,
  reducedMotion: MediaQueryList,
  signal: AbortSignal,
) {
  const track = viewport.querySelector<HTMLElement>(
    ':scope > .bo-carousel-track[data-carousel-track]',
  );
  if (!track || track.querySelectorAll(':scope > .bo-carousel-slide').length < 2) return;

  const gap = Number.parseFloat(getComputedStyle(track).columnGap) || 0;
  viewport.setAttribute('data-carousel-ready', '');
  viewport.setAttribute('aria-roledescription', '캐러셀');
  viewport.tabIndex = 0;

  const swiper = new Swiper(viewport, {
    modules: [Mousewheel],
    wrapperClass: 'bo-carousel-track',
    slideClass: 'bo-carousel-slide',
    slidesPerView: 'auto',
    spaceBetween: gap,
    speed: reducedMotion.matches ? 0 : 280,
    grabCursor: true,
    longSwipesRatio: 0.25,
    mousewheel: { forceToAxis: true, releaseOnEdges: true },
  });

  viewport.addEventListener(
    'keydown',
    (event) => {
      if (event.target !== viewport || event.altKey || event.ctrlKey || event.metaKey) return;
      switch (event.key) {
        case 'ArrowLeft':
          swiper.slidePrev();
          break;
        case 'ArrowRight':
          swiper.slideNext();
          break;
        case 'Home':
          swiper.slideTo(0);
          break;
        case 'End':
          swiper.slideTo(swiper.slides.length - 1);
          break;
        default:
          return;
      }
      event.preventDefault();
    },
    { signal },
  );

  return () => {
    swiper.destroy(true, true);
    viewport.removeAttribute('data-carousel-ready');
    viewport.removeAttribute('aria-roledescription');
    viewport.removeAttribute('tabindex');
  };
}
