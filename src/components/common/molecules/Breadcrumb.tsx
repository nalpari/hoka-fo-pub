'use client';

import Link from 'next/link';

import { css } from 'styled-system/css';
import { Box, HStack } from 'styled-system/jsx';

import { Icon } from '@/components/common/atoms/Icon';
import { Typography } from '@/components/common/atoms/Typography';

const style = {
  link: css({
    display: 'flex',
    alignItems: 'center',
    _hover: {
      textDecoration: 'underline',
    },
  }),
  label: css({
    display: 'flex',
    alignItems: 'center',
    lineHeight: '1 !important',
  }),
};

export type BreadcrumbItem = { label: string; href?: string };

export type BreadcrumbProps = {
  items: BreadcrumbItem[];
  /** 현재 화면에서 링크를 처리했으면 true를 반환합니다. (Returns true when a link is handled locally.) */
  onNavigate?: (item: BreadcrumbItem) => boolean;
};

/** 현재 페이지의 탐색 경로를 표시합니다. (Displays the navigation path to the current page.) */
export function Breadcrumb({ items, onNavigate }: BreadcrumbProps) {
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
          <HStack
            as="span"
            key={`${item.label}-${index}`}
            gap="2"
            alignItems="center"
            _mobile={{ gap: '2px', flexShrink: '0' }}
          >
            {index > 0 && (
              <HStack as="span" w="13px" h="11px" justifyContent="center" aria-hidden="true">
                <Icon name="chevron-right" size="12px" color="black.50" />
              </HStack>
            )}
            {item.href && index < items.length - 1 ? (
              <Link
                className={style.link}
                href={item.href}
                onNavigate={(event) => {
                  if (onNavigate?.(item)) event.preventDefault();
                }}
              >
                <Typography web="b6M" mo="b8M" className={style.label}>
                  {item.label}
                </Typography>
              </Link>
            ) : (
              <Typography
                web="b6M"
                mo="b8M"
                tone="tertiary"
                aria-current={index === items.length - 1 ? 'page' : undefined}
                className={style.label}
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
