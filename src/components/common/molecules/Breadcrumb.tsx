'use client';

import Link from 'next/link';

import { css, sva } from 'styled-system/css';
import { Box, HStack } from 'styled-system/jsx';

import { Icon } from '@/components/common/atoms/Icon';
import { Typography } from '@/components/common/atoms/Typography';

const linkStyle = css({
  display: 'flex',
  alignItems: 'center',
  _hover: { textDecoration: 'underline' },
});

const breadcrumbStyles = sva({
  slots: ['item', 'label'],
  base: {
    item: { _mobile: { flexShrink: '0' } },
    label: { display: 'flex', alignItems: 'center' },
  },
  variants: {
    variant: {
      standard: {
        item: { gap: '2', _mobile: { gap: '2px' } },
        label: { lineHeight: '1 !important' },
      },
      featured: { item: { gap: '4px' } },
    },
  },
  defaultVariants: { variant: 'standard' },
});

export type BreadcrumbItem = { label: string; href?: string };

export type BreadcrumbProps = {
  items: BreadcrumbItem[];
  /** 현재 화면에서 링크를 처리했으면 true를 반환합니다. (Returns true when a link is handled locally.) */
  onNavigate?: (item: BreadcrumbItem) => boolean;
  /** 기본값은 standard입니다. catalog는 모바일 13px과 단계별 색상을 사용하고 featured는 PC·모바일에서 같은 라벨을 사용합니다. */
  variant?: 'standard' | 'catalog' | 'featured';
};

const mobileLabels = {
  standard: 'b8M',
  catalog: 'b7M',
  featured: 'b6M',
} as const;

/** 현재 페이지의 탐색 경로를 표시합니다. (Displays the navigation path to the current page.) */
export function Breadcrumb({ items, onNavigate, variant = 'standard' }: BreadcrumbProps) {
  const styleVariant = variant === 'catalog' ? 'standard' : variant;
  const styles = breadcrumbStyles({ variant: styleVariant });
  const itemStyle = breadcrumbStyles.raw({ variant: styleVariant }).item;
  const mobileLabel = mobileLabels[variant];

  return (
    <Box
      pt="24px"
      h="56px"
      _mobile={{
        h: 'auto',
        pb: '8px',
        overflowX: 'auto',
      }}
    >
      <HStack as="nav" gap="4px" alignItems="center" minH="24px" aria-label="현재 위치">
        {items.map((item, index) => (
          <HStack as="span" key={`${item.label}-${index}`} alignItems="center" css={itemStyle}>
            {index > 0 && (
              <HStack as="span" w="13px" h="11px" justifyContent="center" aria-hidden="true">
                <Icon name="chevron-right" size="12px" color="black.50" />
              </HStack>
            )}
            {item.href && index < items.length - 1 ? (
              <Link
                className={linkStyle}
                href={item.href}
                onNavigate={(event) => {
                  if (onNavigate?.(item)) event.preventDefault();
                }}
              >
                <Typography web="b6M" mo={mobileLabel} className={styles.label}>
                  {item.label}
                </Typography>
              </Link>
            ) : (
              <Typography
                web="b6M"
                mo={mobileLabel}
                tone={
                  (variant === 'catalog' && index < 2) ||
                  (variant === 'featured' && index < items.length - 1)
                    ? 'primary'
                    : 'tertiary'
                }
                aria-current={index === items.length - 1 ? 'page' : undefined}
                className={styles.label}
              >
                {item.label}
              </Typography>
            )}
          </HStack>
        ))}
      </HStack>
    </Box>
  );
}
