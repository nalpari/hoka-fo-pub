'use client';

import Image from 'next/image';

import { usePlatform } from '@/context/platform';

import { utmbBannerImageStyles as styles } from './utmb.recipe';

const desktopSizes = '(max-width: 1200px) 1200px, 100vw';

type UtmbBannerImageProps = {
  desktopImage: string;
  mobileImage: string;
  alt: string;
  eager?: boolean;
};

/** 현재 플랫폼에 맞는 UTMB 배너 이미지를 표시합니다. (Displays the UTMB banner for the active platform.) */
export function UtmbBannerImage({
  desktopImage,
  mobileImage,
  alt,
  eager = false,
}: UtmbBannerImageProps) {
  const mobile = usePlatform() === 'mobile';

  return (
    <Image
      src={mobile ? mobileImage : desktopImage}
      alt={alt}
      fill
      sizes={mobile ? '100vw' : desktopSizes}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : undefined}
      className={styles.cover}
    />
  );
}
