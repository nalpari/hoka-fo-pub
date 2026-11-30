/**
 * [개발팀 바인딩]
 * 색상 선택지의 id/라벨/이미지와 현재 선택값을 부모에서 전달합니다. 변경 이벤트로 같은 상품의 갤러리·발볼·사이즈·재고를 함께 갱신합니다.
 * 표시 색상 이름을 서버 SKU로 사용하지 말고 부모 어댑터에서 실제 옵션 식별자로 변환합니다. 이 컴포넌트는 원격 조회를 하지 않습니다.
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
      bg: 'var(--color-black-10)',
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
};

export type ProductColorSelectorProps = {
  options: readonly ProductOptionThumbnail[];
  value: string;
  onValueChange: (color: string) => void;
  appearance?: 'detail' | 'cart';
  /** Detail labels include the colour prefix by default. */
  showDetailLabelPrefix?: boolean;
  selectedLabelProps?: Pick<TypographyProps, 'className' | 'language'>;
};

/** 상품 상세와 장바구니의 컬러 이름과 선택 이미지를 표시합니다. (Displays color names and selection images for product details and cart options.) */
export function ProductColorSelector({
  options,
  value,
  onValueChange,
  appearance = 'detail',
  showDetailLabelPrefix = true,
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
          <>
            {showDetailLabelPrefix ? '컬러: ' : null}
            <Typography variant="b6" {...selectedLabelProps}>
              {value}
            </Typography>
          </>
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
                className={css({ w: '100%', h: '100%', objectFit: 'contain' })}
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
