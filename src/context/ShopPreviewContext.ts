'use client';

import { createContext, useContext } from 'react';

type ShopPreviewState = {
  isLoggedIn: boolean;
  logout: () => void;
  highlightedMenuIds?: readonly string[];
};

/** 셸에서 준비한 로그인 상태와 상단 메뉴 강조를 공유합니다. */
export const ShopPreviewContext = createContext<ShopPreviewState | null>(null);

export function useHighlightedMenuIds() {
  return useContext(ShopPreviewContext)?.highlightedMenuIds;
}

export function useShopPreviewLogout() {
  return useContext(ShopPreviewContext)?.logout ?? null;
}

export function useShopPreviewLoggedIn() {
  return useContext(ShopPreviewContext)?.isLoggedIn ?? false;
}
