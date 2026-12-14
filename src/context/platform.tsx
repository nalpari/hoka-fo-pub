'use client';

import {
  createContext,
  type ReactNode,
  useContext,
  useLayoutEffect,
  useSyncExternalStore,
} from 'react';

import { type Platform, viewportPlatformCookie } from './platform-config';

export type { Platform } from './platform-config';

const mobileQuery = '(max-width: 1024px)';

function subscribePlatform(onChange: () => void) {
  const query = window.matchMedia(mobileQuery);
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
}

const subscribeFixedPlatform = () => () => {};

const getPlatform = (): Platform => (window.matchMedia(mobileQuery).matches ? 'mobile' : 'web');

const getServerPlatform = (): Platform => 'web';

const getServerMobilePlatform = (): Platform => 'mobile';

const PlatformContext = createContext<Platform>('web');

type PlatformProviderProps = {
  platform?: Platform;
  initialPlatform?: Platform;
  children: ReactNode;
};

/** 화면 폭 또는 명시한 플랫폼을 제공합니다. (Provides the viewport-based or explicitly selected platform.) */
export function PlatformProvider({ platform, initialPlatform, children }: PlatformProviderProps) {
  const viewportPlatform = useSyncExternalStore(
    platform === undefined ? subscribePlatform : subscribeFixedPlatform,
    platform === undefined ? getPlatform : getServerPlatform,
    initialPlatform === 'mobile' ? getServerMobilePlatform : getServerPlatform,
  );
  const resolvedPlatform = platform ?? viewportPlatform;

  useLayoutEffect(() => {
    if (platform !== undefined) return;

    // Persist the measured viewport for the next document request, including after resizing.
    if (initialPlatform !== undefined) {
      document.cookie = `${viewportPlatformCookie}=${getPlatform()}; Path=/; SameSite=Lax`;
    }

    const { classList } = document.body;
    const wasMobile = classList.contains('platform-mobile');
    const wasWeb = classList.contains('platform-web');
    classList.toggle('platform-mobile', resolvedPlatform === 'mobile');
    classList.toggle('platform-web', resolvedPlatform === 'web');

    return () => {
      classList.toggle('platform-mobile', wasMobile);
      classList.toggle('platform-web', wasWeb);
    };
  }, [initialPlatform, platform, resolvedPlatform]);

  return <PlatformContext.Provider value={resolvedPlatform}>{children}</PlatformContext.Provider>;
}

export function usePlatform() {
  return useContext(PlatformContext);
}
