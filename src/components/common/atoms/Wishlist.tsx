/**
 * [개발팀 바인딩]
 * active는 서버에서 준비한 찜 상태이고 onActiveChange는 변경 의도입니다. 부모에서 실제 상품/행 ID로 요청합니다.
 * 서버 거절 시 기존 active를 유지하거나 낙관적 변경을 복원해야 합니다. 이 버튼 자체는 찜 저장 성공을 판단하지 않습니다.
 */

import { Toggle as BaseToggle } from '@base-ui/react/toggle';
import type { CSSProperties } from 'react';
import { usePlatform } from '@/context/platform';

import { css } from 'styled-system/css';

import { Icon } from '@/components/common/atoms/Icon';
import { Typography } from '@/components/common/atoms/Typography';

const wishlist = css({
  display: 'block',
  flexShrink: '0',
});

const button = css.raw({
  display: 'grid',
  w: 'var(--wishlist-button-size, 38px)',
  h: 'var(--wishlist-button-size, 38px)',
  placeItems: 'center',
  border: '0',
  bg: 'transparent',
  color: 'black.100',
  cursor: 'pointer',
  _focusVisible: {
    outline: '2px solid var(--color-focus-ring, var(--focus-ring))',
    outlineOffset: '2px',
  },
});

export type WishlistProps = {
  active: boolean;
  ariaLabel: string;
  className?: string;
  size?: string;
  label?: string;
  iconSize?: string;
  onActiveChange: (active: boolean) => void;
};

/** 18px 기본형 하트를 화면 크기에 맞춰 표시하는 관심상품 토글입니다. (Displays a wishlist toggle using scaled 18px heart assets.) */
export function Wishlist({
  active,
  ariaLabel,
  className,
  size,
  label,
  iconSize,
  onActiveChange,
}: WishlistProps) {
  const platform = usePlatform();

  return (
    <BaseToggle
      aria-label={ariaLabel}
      className={[
        css(
          button,
          Boolean(label) && { display: 'inline-flex', gap: '1', w: 'auto', h: '4', p: '0' },
        ),
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      onPressedChange={onActiveChange}
      pressed={active}
      style={size ? ({ '--wishlist-button-size': size } as CSSProperties) : undefined}
      type="button"
    >
      <Icon
        name={active ? 'heart-solid' : 'heart-regular'}
        color="black.100"
        size={iconSize ?? (platform === 'mobile' ? '22px' : '24px')}
        alt=""
        className={wishlist}
      />
      {label ? (
        <Typography as="span" variant="b8">
          {label}
        </Typography>
      ) : null}
    </BaseToggle>
  );
}
