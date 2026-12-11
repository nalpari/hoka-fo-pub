'use client';

import Image from 'next/image';

import { usePlatform } from '@/context/platform';

import type { RunningGuide } from '@/app/explore/guides/running-guides.data';

import { runningGuideStyles as styles } from './running-guide.recipe';

/** 가이드의 PC·모바일 배너를 현재 플랫폼에 맞춰 표시합니다. (Displays the guide banner for the active platform.) */
export function RunningGuideHeroImage({
  desktopImage,
  mobileImage,
  heroAlt,
}: Pick<RunningGuide, 'desktopImage' | 'mobileImage' | 'heroAlt'>) {
  const mobile = usePlatform() === 'mobile';

  return (
    <div className={styles.heroMedia}>
      <Image
        src={mobile ? mobileImage : desktopImage}
        alt={heroAlt}
        fill
        sizes={mobile ? '100vw' : '(max-width: 1200px) 600px, 50vw'}
        className={styles.heroImage}
        loading="eager"
        fetchPriority="high"
      />
    </div>
  );
}
