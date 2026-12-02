'use client';

/** [ 개발팀 바인딩 ] 푸터의 tab 값으로 제공받은 정적 약관 원문을 선택한다. 과거 버전과 서버 조회는 연결하지 않는다. */

import { usePathname, useRouter, useSearchParams } from 'next/navigation';

import { css } from 'styled-system/css';
import { Stack } from 'styled-system/jsx';

import { SupportTabs } from '@/components/common/molecules/SupportTabs';

import { getSupportBreadcrumbItems, supportNavigation } from '@/app/support/support.navigation';
import { CustomerCenterLayout } from '@/components/support/CustomerCenterLayout';

import { TermsDocument } from './_components/TermsDocument';

/** 해당 경로의 화면과 상호작용을 구성합니다. (Composes the route screen and its interactions.) */
export default function Page() {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const router = useRouter();
  const tab = searchParams.get('tab') === 'privacy' ? 'privacy' : 'terms';

  const tabs = [
    {
      value: 'terms',
      label: '이용 약관',
      content: <TermsDocument privacy={false} />,
    },
    {
      value: 'privacy',
      label: '개인정보 처리방침',
      content: <TermsDocument privacy />,
    },
  ];

  return (
    <CustomerCenterLayout
      className={css({ '&&': { _mobile: { pb: '16' } } })}
      title="약관"
      activePath="/support/terms"
      breadcrumbItems={getSupportBreadcrumbItems('약관')}
      groups={supportNavigation}
    >
      <Stack mt={{ base: '10', _mobile: '6' }}>
        <SupportTabs
          ariaLabel="약관 종류"
          variant="terms"
          defaultValue="terms"
          value={tab}
          onValueChange={(value) => {
            const next = new URLSearchParams(searchParams.toString());
            if (value === 'privacy') next.set('tab', 'privacy');
            else next.delete('tab');
            router.push(`${pathname}${next.size ? `?${next.toString()}` : ''}`, { scroll: false });
          }}
          tabs={tabs}
        />
      </Stack>
    </CustomerCenterLayout>
  );
}
