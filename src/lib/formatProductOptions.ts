type ProductOptions = {
  color?: string;
  size?: string;
  width?: string;
};

/** 슬래시로 구분된 컬러명에서 상세 화면에 표시할 첫 번째 이름을 반환합니다. */
export function getPrimaryProductColor(color: string) {
  return color.split('/', 1)[0]?.trim() ?? '';
}

/** 상품 옵션을 색상, 사이즈, 발볼 순서로 표시하고 필요한 경우 수량을 붙입니다. */
export function formatProductOptions({ color, size, width }: ProductOptions, quantity?: number) {
  return [color, size, width, quantity === undefined ? undefined : `${quantity}개`]
    .filter((value) => value?.trim())
    .join(', ');
}
