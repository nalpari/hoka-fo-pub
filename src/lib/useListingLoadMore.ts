import { useEffect, useRef } from 'react';

export function useListingLoadMore(enabled: boolean, onLoadMore: () => void) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const target = ref.current;
    if (!target || !enabled) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) onLoadMore();
      },
      { rootMargin: '240px 0px' },
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, [enabled, onLoadMore]);

  return ref;
}
