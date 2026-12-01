import { HStack, Stack } from 'styled-system/jsx';

import { Typography } from '@/components/common/atoms/Typography';

type CautionListProps = {
  items: readonly string[];
  compact: boolean;
};

/** 안내 문장을 줄바꿈이 정렬된 하이픈 목록으로 표시합니다. (Displays guidance as a hyphenated list with aligned wrapping.) */
export function CautionList({ items, compact }: CautionListProps) {
  const variant = compact ? 'b8' : 'b6';
  const mo = compact ? undefined : 'b7';

  return (
    <Stack as="ul" gap="0" listStyleType="none">
      {items.map((item) => (
        <HStack as="li" key={item} alignItems="flex-start" gap="1">
          <Typography as="span" variant={variant} mo={mo} tone="tertiary" aria-hidden="true">
            -
          </Typography>
          <Typography variant={variant} mo={mo} tone="tertiary">
            {item}
          </Typography>
        </HStack>
      ))}
    </Stack>
  );
}

type CautionSectionProps = {
  title: string;
  items: readonly string[];
  className?: string;
};

/** 제목과 안내 목록을 항상 펼쳐진 섹션으로 표시합니다. (Displays a heading and guidance list in an always-visible section.) */
export function CautionSection({ title, items, className }: CautionSectionProps) {
  return (
    <Stack
      as="section"
      aria-label={title}
      className={className}
      borderTop="1px solid token(colors.black.20)"
      pt="5"
      gap="4"
    >
      <Typography as="h2" variant="b6B" tone="tertiary">
        {title}
      </Typography>
      <CautionList items={items} compact={false} />
    </Stack>
  );
}
