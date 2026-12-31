import type { ComponentPropsWithoutRef } from 'react';

import { css, cx } from 'styled-system/css';

import { Typography } from '@/components/common/atoms/Typography';

const styles = {
  list: css({
    listStyleType: 'disc',
    pl: '4',
    wordBreak: 'keep-all',
    overflowWrap: 'anywhere',
  }),
};

/** 새 비밀번호 입력란에 공통 안내를 표시합니다. (Displays guidance for choosing a new password.) */
export function PasswordHint({ className, ...props }: ComponentPropsWithoutRef<'ul'>) {
  return (
    <Typography
      {...props}
      as="ul"
      variant="b8"
      tone="black.100"
      className={cx(styles.list, className)}
    >
      <li>영문, 숫자, 특수문자를 모두 포함하여 10~20자로 입력해 주세요.</li>
      <li>사용 가능한 특수문자 : _ - . ~ ! ^ ( ) [ ]</li>
      <li>
        연속된 문자(예: 1234, abcd) 및 동일한 문자의 3회 이상 반복(예: aaa, 111)은 사용할 수
        없습니다.
      </li>
      <li>
        아이디와 동일하거나 생년월일, 전화번호 등 쉽게 추측할 수 있는 비밀번호는 사용할 수 없습니다.
      </li>
    </Typography>
  );
}
