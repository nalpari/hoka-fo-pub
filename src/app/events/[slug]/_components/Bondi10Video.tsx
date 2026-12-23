'use client';

import { useEffect, useRef } from 'react';

import { bindResponsiveVideo } from '@/lib/bindResponsiveVideo';

const assetDirectory = '/images/events/bondi-10';

/** 본디10 기기의 화면 크기에 맞는 티저 영상을 재생합니다. (Plays the Bondi 10 teaser for the current viewport.) */
export function Bondi10Video() {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const controller = new AbortController();
    const cleanup = bindResponsiveVideo(
      ref.current,
      window.matchMedia('(prefers-reduced-motion: reduce)'),
      controller.signal,
    );

    return () => {
      controller.abort();
      cleanup?.();
    };
  }, []);

  return (
    <video
      ref={ref}
      className="bondi-hero d_block w_100% h_auto obj-f_cover bg_black.100"
      data-mobile-poster={`${assetDirectory}/hero-mobile.webp`}
      poster={`${assetDirectory}/hero-desktop.webp`}
      width={1920}
      height={1080}
      preload="none"
      controls
      muted
      playsInline
      loop
      aria-label="본디10 티저 영상"
    >
      <source
        src={`${assetDirectory}/hero-mobile.mp4`}
        media="(max-width: 1024px)"
        type="video/mp4"
      />
      <source src={`${assetDirectory}/hero-desktop.mp4`} type="video/mp4" />
    </video>
  );
}
