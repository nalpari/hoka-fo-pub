/**
 * [ 개발팀 바인딩 ]
 * 부모가 색상 선택지의 id/라벨/이미지와 현재 선택값을 전달합니다. 상세 제목의 컬러명은 슬래시로 구분된 선택값 중 첫 번째 이름을 사용합니다.
 * onValueChange에는 전체 선택값을 전달하며, 부모가 갤러리·발볼·사이즈 등 후속 표시를 갱신합니다. 이 선택기 자체에는 조회 요청이 연결되어 있지 않습니다.
 */

import Image from 'next/image';

import { useLayoutEffect, useRef } from 'react';
import { usePlatform } from '@/context/platform';

import { css } from 'styled-system/css';

import { Radio } from '@/components/common/atoms/Radio';
import { Typography, type TypographyProps } from '@/components/common/atoms/Typography';

import {
  ProductOptionList,
  type ProductOptionThumbnail,
} from '@/components/common/molecules/ProductOptionList';

import { centerHorizontalScroll } from '@/lib/centerHorizontalScroll';
import { getPrimaryProductColor } from '@/lib/formatProductOptions';

import { ProductOptionSection } from './ProductOptionSection';

const styles = {
  colors: css({
    '&[role="radiogroup"]': {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill, 74px)',
      gap: '8px',
      _mobile: { display: 'flex' },
    },
    pb: '8px',
    scrollbarWidth: 'thin',
    scrollbarColor: 'var(--color-black-40) transparent',
    '&::-webkit-scrollbar': { h: '4px' },
    '&::-webkit-scrollbar-thumb': { bg: 'var(--color-black-40)' },
    _mobile: {
      overflowX: 'auto',
      w: 'calc(100% + 16px)',
      mr: '-16px',
      '@media (prefers-reduced-motion: no-preference)': { scrollBehavior: 'smooth' },
    },
    '& [role="radio"]': {
      position: 'relative',
      flex: '0 0 74px',
      w: '74px',
      h: '74px',
      _mobile: { flexBasis: '76px', w: '76px', h: '76px' },
      overflow: 'hidden',
      bg: '#fff',
      cursor: 'pointer',
      _focusVisible: { outline: '2px solid var(--color-focus-ring)', outlineOffset: '-2px' },
      _after: {
        content: '""',
        position: 'absolute',
        bottom: '0',
        insetInline: '0',
        h: '4px',
        borderRadius: '50px',
        bg: 'transparent',
      },
    },
    '& [role="radio"]:has(> img[src*="img_comming_soon" i])': {
      bg: '#ECECEC',
    },
    '& [role="radio"][data-checked]::after': {
      content: '""',
      position: 'absolute',
      bottom: '0',
      left: '0',
      right: '0',
      h: '4px',
      bg: 'var(--color-black-100)',
      borderRadius: '999px',
      pointerEvents: 'none',
    },
  }),
  thumbnail: css({
    position: 'absolute',
    top: '50%',
    left: 0,
    w: '100%',
    h: 'auto',
    transform: 'translateY(-50%)',
  }),
};

export type ProductColorSelectorProps = {
  options: readonly ProductOptionThumbnail[];
  value: string;
  onValueChange: (color: string) => void;
  appearance?: 'detail' | 'cart';
  selectedLabelProps?: Pick<TypographyProps, 'className' | 'language'>;
};

/** 상품 상세와 장바구니의 컬러 이름과 선택 이미지를 표시합니다. (Displays color names and selection images for product details and cart options.) */
export function ProductColorSelector({
  options,
  value,
  onValueChange,
  appearance = 'detail',
  selectedLabelProps,
}: ProductColorSelectorProps) {
  const platform = usePlatform();
  const groupRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const group = groupRef.current;
    if (platform !== 'mobile' || !group) return;

    const selected = group.querySelector<HTMLElement>('[role="radio"][data-checked]');
    if (selected) centerHorizontalScroll(group, selected);
  }, [platform, value]);

  return (
    <ProductOptionSection
      appearance={appearance}
      title={
        appearance === 'cart' ? (
          <>
            컬러:{' '}
            <Typography as="span" web="b4" mo="b6">
              {value}
            </Typography>
          </>
        ) : (
          <Typography variant="b6M" language="en" {...selectedLabelProps}>
            {getPrimaryProductColor(value)}
          </Typography>
        )
      }
    >
      {appearance === 'cart' ? (
        <ProductOptionList
          ariaLabel="컬러"
          layout="cart"
          selectedId={value}
          options={options}
          onSelect={onValueChange}
        />
      ) : (
        <Radio
          ariaLabel="컬러 선택"
          ref={groupRef}
          className={styles.colors}
          onValueChange={onValueChange}
          options={options.map((option) => ({
            value: option.id,
            label: (
              <Image
                className={styles.thumbnail}
                alt={option.label}
                src={option.image}
                width={74}
                height={74}
                sizes="76px"
              />
            ),
          }))}
          value={value}
          variant="custom"
        />
      )}
    </ProductOptionSection>
  );
}
