import type { BreadcrumbItem } from '@/components/common/molecules/Breadcrumb';

import type { SidebarNavigationGroup } from '@/components/common/layouts/SidebarNavigationLayout';

export type HelpSection = 'support' | 'mypage';

export function getHelpNavigation(
  section: HelpSection,
  screen: 'faq' | 'inquiries',
  fromMyPage: boolean,
) {
  const label = screen === 'faq' ? 'FAQs' : '1:1문의';

  return section === 'mypage'
    ? { activePath: `/mypage/${screen}`, section, breadcrumbLabel: label }
    : {
        activePath: `/support/${screen}`,
        section,
        breadcrumbItems: getSupportBreadcrumbItems(label, fromMyPage),
        groups: supportNavigation,
      };
}

export function getSupportBreadcrumbItems(label: string, fromMyPage = false): BreadcrumbItem[] {
  return [
    { label: 'Home', href: '/' },
    ...(fromMyPage
      ? [{ label: '마이페이지', href: '/mypage' }, { label: 'Q&A' }]
      : [{ label: 'SUPPORT', href: '/support' }]),
    { label },
  ];
}

export const supportNavigation: SidebarNavigationGroup[] = [
  {
    heading: 'NEED HELP',
    items: [
      { label: '고객센터', to: '/support' },
      { label: 'FAQs', to: '/support/faq' },
      { label: '공지사항', to: '/support/notices' },
      { label: '1:1 문의', to: '/support/inquiries' },
      // 매장 찾기 노출 보류
      // { label: '매장 찾기', to: '/support/store' },
    ],
  },
  {
    heading: 'INFORMATION',
    items: [
      { label: '온라인 회원등급 안내', to: '/support/member-benefits' },
      { label: '사이즈 가이드', to: '/support/size-guide' },
      { label: '배송 및 반품안내', to: '/support/after-sales' },
      { label: '세탁 및 손질 방법 안내', to: '/support/care' },
      { label: '약관', to: '/support/terms' },
    ],
  },
];
