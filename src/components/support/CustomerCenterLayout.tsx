import { type ComponentProps, type ReactNode } from 'react';

import { Box } from 'styled-system/jsx';

import { Button, ButtonLink } from '@/components/common/atoms/Button';

import { type BreadcrumbItem } from '@/components/common/molecules/Breadcrumb';
import { type ContentHeaderProps } from '@/components/common/molecules/ContentHeader';

import { ContentSection } from '@/components/common/layouts/ContentSection';
import {
  type SidebarNavigationGroup,
  SidebarNavigationLayout,
} from '@/components/common/layouts/SidebarNavigationLayout';

import { MyPageFrame } from '@/app/mypage/_components/MyPageFrame';

type LayoutProps = {
  className?: string;
  activePath: string;
  children: ReactNode;
} & (
  | {
      section?: 'support';
      breadcrumbItems: BreadcrumbItem[];
      groups: SidebarNavigationGroup[];
      breadcrumbLabel?: never;
    }
  | {
      section: 'mypage';
      breadcrumbLabel: string;
      breadcrumbItems?: never;
      groups?: never;
    }
);

type FooterActionPresentation = {
  label: ReactNode;
  variant?: 'primary' | 'secondary';
  size?: 'short' | 'tall';
  width?: 'default' | 'compact' | 'narrow';
  containerProps?: Pick<ComponentProps<typeof Box>, 'mt' | 'pt' | 'pb' | 'maxW' | '_mobile'>;
};

export type CustomerCenterFooterAction = FooterActionPresentation &
  (
    | { kind: 'link'; href: string; counter?: { current: number; total: number } }
    | { kind: 'loadMore'; onClick?: () => void; counter: { current: number; total: number } }
    | { kind: 'button'; onClick?: () => void }
  );

type Props = LayoutProps &
  (
    | { footer?: ReactNode; footerAction?: never }
    | { footer?: never; footerAction: CustomerCenterFooterAction | false | null | undefined }
  ) &
  (
    | {
        title: string;
        description?: ReactNode;
        descriptionProps?: ContentHeaderProps['descriptionProps'];
        header?: never;
      }
    | {
        header: Exclude<ReactNode, undefined>;
        title?: never;
        description?: never;
        descriptionProps?: never;
      }
  );

/** 고객센터 하단의 이동·더보기·일반 버튼을 배치합니다. (Arranges a customer-center link, load-more action, or regular button.) */
function CustomerCenterFooter({ action }: { action: CustomerCenterFooterAction }) {
  const {
    label,
    variant = 'secondary',
    size = 'short',
    width = 'default',
    containerProps,
  } = action;
  return (
    <Box
      pt="9"
      w="100%"
      maxW={width === 'compact' ? '180px' : width === 'narrow' ? '160px' : '500px'}
      mx="auto"
      {...containerProps}
      _mobile={{ maxW: width === 'default' ? '500px' : 'none', ...containerProps?._mobile }}
    >
      {action.kind === 'link' ? (
        action.counter ? (
          <ButtonLink
            href={action.href}
            variant={variant}
            size={size}
            fullWidth
            loadMore={{ counter: action.counter, label }}
          />
        ) : (
          <ButtonLink href={action.href} variant={variant} size={size} fullWidth>
            {label}
          </ButtonLink>
        )
      ) : action.kind === 'loadMore' ? (
        <Button
          loadMore={{ counter: action.counter, label }}
          variant={variant}
          size={size}
          fullWidth
          onClick={action.onClick}
        />
      ) : (
        <Button variant={variant} size={size} fullWidth onClick={action.onClick}>
          {label}
        </Button>
      )}
    </Box>
  );
}

/** 고객지원 본문을 진입 메뉴의 프레임에 배치합니다. (Places help content in the entry section’s layout.) */
export function CustomerCenterLayout(props: Props) {
  const { activePath, children, className, footer, footerAction } = props;
  const resolvedFooter = footerAction ? <CustomerCenterFooter action={footerAction} /> : footer;
  const headingProps =
    props.header !== undefined
      ? { header: props.header }
      : {
          title: props.title,
          headerProps: {
            titleAs: 'h1' as const,
            titleProps: { web: 'h6' as const, mo: 'h7' as const },
            description: props.description,
            descriptionProps: { variant: 'b4' as const, ...props.descriptionProps },
          },
        };

  const content = (
    <ContentSection minW="0" gap="0" footer={resolvedFooter} {...headingProps}>
      {children}
    </ContentSection>
  );

  if (props.section === 'mypage') {
    return (
      <MyPageFrame
        activePath={activePath}
        breadcrumbs={[{ label: props.breadcrumbLabel }]}
        className={className}
      >
        {content}
      </MyPageFrame>
    );
  }

  return (
    <SidebarNavigationLayout
      className={className}
      activePath={activePath}
      appearance="support"
      breadcrumbItems={props.breadcrumbItems}
      groups={props.groups}
      title="SUPPORT"
      titleTo="/support"
    >
      {content}
    </SidebarNavigationLayout>
  );
}
