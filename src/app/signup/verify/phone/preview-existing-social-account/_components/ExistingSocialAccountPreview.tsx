'use client';

import { useState } from 'react';

import { Stack } from 'styled-system/jsx';

import { Typography } from '@/components/common/atoms/Typography';

import { ModalDialog } from '@/components/common/layouts/ModalDialog';

import { PhoneVerificationStatePreview } from '@/components/phone-verification/PhoneVerificationStatePreview';

type SocialAccount = {
  name: string;
  provider: 'kakao' | 'naver';
  maskedEmail: string;
};

type ExistingSocialAccountModalProps = {
  account: SocialAccount;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;
};

const providerNames = { kakao: '카카오', naver: '네이버' };

const previewAccounts = {
  kakao: { name: '홍길동', provider: 'kakao', maskedEmail: 'hong********@kakao.com' },
  naver: { name: '홍길동', provider: 'naver', maskedEmail: 'hong********@naver.com' },
} satisfies Record<SocialAccount['provider'], SocialAccount>;

/** [ 개발팀 바인딩 ] 회원가입 인증 연결 소유자가 기존 소셜 회원 조회 성공 시 이름·가입 제공자·이미 마스킹된 이메일과 모달 열림 상태를 전달합니다. 요청 중·실패·재시도와 오래된 응답 무효화는 연결 소유자가 관리합니다. 미리보기는 고정 데이터로 팝업을 열고 확인 시 닫습니다. */
/** 기존 소셜 계정의 가입 정보와 로그인 방법을 안내합니다. (Shows an existing social account and its sign-in instructions.) */
function ExistingSocialAccountModal({
  account,
  open,
  onOpenChange,
  onConfirm,
}: ExistingSocialAccountModalProps) {
  const providerName = providerNames[account.provider];

  return (
    <ModalDialog
      variant="alert"
      open={open}
      onOpenChange={onOpenChange}
      title="HOKA Korea 회원 안내"
      closeLabel="이미 가입한 회원 안내 닫기"
      actions={{ kind: 'single', onConfirm }}
      message={`${account.name}님 가입하신 정보입니다.`}
      description={
        <Stack as="span" gap="16px">
          <Stack as="span" gap="0">
            <Typography web="b4B" mo="b5B">
              {providerName}로 가입된 사용자
            </Typography>
            <Typography web="b4B" mo="b5B" language="en">
              {account.maskedEmail}
            </Typography>
          </Stack>
          <Typography web="b4" mo="b6" tone="subtle">
            로그인 화면의 ‘{providerName} 로그인’을 통해 로그인해 주시기 바랍니다.
          </Typography>
        </Stack>
      }
    />
  );
}

/** 휴대폰 인증 화면에서 소셜 계정 팝업의 고정 상태를 엽니다. (Opens a fixed social-account dialog on the phone verification screen.) */
export function ExistingSocialAccountPreview({
  provider,
}: {
  provider: SocialAccount['provider'];
}) {
  const [open, setOpen] = useState(true);

  return (
    <>
      <PhoneVerificationStatePreview state="code-entry" />
      <ExistingSocialAccountModal
        account={previewAccounts[provider]}
        open={open}
        onOpenChange={setOpen}
        onConfirm={() => setOpen(false)}
      />
    </>
  );
}
