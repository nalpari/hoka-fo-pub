import type { ComponentProps, ReactNode } from 'react';

import { HStack } from 'styled-system/jsx';

import { Typography, type TypographyProps } from '@/components/common/atoms/Typography';

type Props = Omit<ComponentProps<typeof HStack>, 'children' | 'web' | 'mo'> &
  Pick<TypographyProps, 'web' | 'mo'> & {
    amountWeb?: TypographyProps['web'];
    amountMo?: TypographyProps['mo'];
    /** Numeric weight override for amounts with a separate typography variant. Defaults to Medium. */
    amountWeight?: TypographyProps['weight'];
    /** Currency unit weight when the amount has a separate typography variant. */
    amountUnitWeight?: TypographyProps['weight'];
    /** 생략·undefined는 standard입니다. orderDetail은 회색 라벨과 Medium 금액을 한 줄로 표시합니다. */
    presentation?: 'standard' | 'orderDetail';
    label: string;
    amount: number;
    discount?: boolean;
    emphasis?: boolean;
    emphasizeLabel?: boolean;
    /** 라벨 굵기를 우선 지정합니다. 생략·undefined는 기본 PC700/MO400, emphasizeLabel이면 PC700/MO500입니다. */
    labelWeight?: TypographyProps['weight'];
    action?: ReactNode;
  };

/** 금액 합계를 계산하지 않고 전달받은 값으로 표시합니다. (Displays a prepared amount without calculating totals.) */
export function AmountRow({
  label,
  amount,
  presentation = 'standard',
  amountWeb,
  amountMo,
  amountWeight = 'medium',
  amountUnitWeight,
  discount = false,
  emphasis = false,
  emphasizeLabel = false,
  labelWeight,
  action,
  web,
  mo,
  ...layoutProps
}: Props) {
  const orderDetail = presentation === 'orderDetail';
  const defaultLabelWeight = orderDetail ? undefined : '700-400';
  const labelContent = (
    <Typography
      data-amount-label
      variant="b6"
      web={web}
      mo={mo}
      tone={orderDetail ? 'subtle' : undefined}
      weight={labelWeight ?? (emphasizeLabel ? '700-500' : defaultLabelWeight)}
    >
      {label}
    </Typography>
  );

  return (
    <HStack justifyContent="space-between" gap={orderDetail ? '16px' : undefined} {...layoutProps}>
      {action ? (
        <HStack gap="2">
          {labelContent}
          {action}
        </HStack>
      ) : (
        labelContent
      )}
      {emphasis ? (
        <HStack alignItems="baseline" gap="0.5">
          <Typography web="h8B" mo="h8" tone={discount ? 'accent' : undefined}>
            {discount ? '- ' : ''}
            {amount.toLocaleString()}
          </Typography>
          <Typography variant="b4" tone={discount ? 'accent' : undefined}>
            원
          </Typography>
        </HStack>
      ) : amountWeb || amountMo ? (
        <HStack gap="0" whiteSpace="nowrap">
          <Typography
            variant="b6"
            web={amountWeb ?? web}
            mo={amountMo ?? mo}
            language="en"
            tone={discount ? 'accent' : undefined}
            weight={amountWeight}
          >
            {discount ? '-' : ''}
            {amount.toLocaleString()}
          </Typography>
          <Typography
            variant="b6"
            web={amountWeb ?? web}
            mo={amountMo ?? mo}
            tone={discount ? 'accent' : undefined}
            weight={amountUnitWeight}
          >
            원
          </Typography>
        </HStack>
      ) : (
        <Typography
          data-amount-value
          variant={orderDetail ? 'b6M' : 'b6'}
          web={web}
          mo={mo}
          tone={discount ? 'accent' : undefined}
        >
          <span data-amount-number>
            {discount ? '- ' : ''}
            {amount.toLocaleString()}
          </span>
          원
        </Typography>
      )}
    </HStack>
  );
}
