import { usePlatform } from '@/context/platform';

import { HStack } from 'styled-system/jsx';

import { Button } from '@/components/common/atoms/Button';
import { Icon } from '@/components/common/atoms/Icon';

type SearchHeaderProps = { onClose: () => void };

/** 전체 검색 패널의 닫기 행을 표시합니다. (Displays the close row of the global search panel.) */
export function SearchHeader({ onClose }: SearchHeaderProps) {
  const mobile = usePlatform() === 'mobile';

  return (
    <HStack
      h="76px"
      pt="40px"
      px="23px"
      justifyContent="flex-end"
      gap="0"
      _mobile={{ h: '56px', pt: '0', px: '16px' }}
    >
      <Button
        variant="icon"
        aria-label="검색 닫기"
        size={mobile ? '24px' : '36px'}
        onClick={onClose}
      >
        <Icon name={mobile ? 'xmark-regular' : 'xmark-large'} size={mobile ? 20 : 18} />
      </Button>
    </HStack>
  );
}
