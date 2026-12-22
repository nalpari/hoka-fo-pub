'use client';

import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';

import { useRef, useState } from 'react';

import { css } from 'styled-system/css';
import { HStack, Stack } from 'styled-system/jsx';

import { Button, ButtonLink } from '@/components/common/atoms/Button';
import { TextInput } from '@/components/common/atoms/TextInput';
import { Typography } from '@/components/common/atoms/Typography';

import { ModalDialog } from '@/components/common/layouts/ModalDialog';

type Eligibility =
  | { status: 'guest' | 'already-applied' | 'closed' }
  | { status: 'member'; maskedPhone: string | null };

type Notice = 'already-applied' | 'closed' | 'complete';

type ApplyResult = Notice | 'guest' | 'phone-required' | 'error';

type NotificationProps = {
  campaignId: string;
} & (
  | { eligibility?: undefined; onApply?: never }
  | { eligibility: Eligibility; onApply: (request: { campaignId: string }) => Promise<ApplyResult> }
);

const actionClass = 'event-cta bondi-notification justify-self_center';

const noticeCopy = {
  'already-applied': {
    message: '이미 오픈 알림을 신청하셨습니다.',
    description: '오픈 알림 신청은 ID당 1회만 가능합니다.',
  },
  closed: {
    message: '오픈 알림 신청이 종료되었습니다.',
    description: '발매일 이후에는 오픈 알림을 신청하실 수 없습니다.',
  },
  complete: {
    message: '오픈 알림 신청이 완료되었습니다.',
    description: '발매 알림은 등록된 휴대폰 번호로 발송됩니다.',
  },
};

const guest: Eligibility = { status: 'guest' };

const previews = new Map<string, { eligibility: Eligibility; notice?: Notice; error?: 'phone' }>([
  ['phone', { eligibility: { status: 'member', maskedPhone: '010-****-5678' } }],
  ['no-phone', { eligibility: { status: 'member', maskedPhone: null } }],
  ['phone-error', { eligibility: { status: 'member', maskedPhone: null }, error: 'phone' }],
  ['already-applied', { eligibility: { status: 'already-applied' } }],
  ['closed', { eligibility: { status: 'closed' } }],
  [
    'complete',
    { eligibility: { status: 'member', maskedPhone: '010-****-5678' }, notice: 'complete' },
  ],
]);

const styles = {
  formPopup: css({ '&&': { maxWidth: '480px', borderRadius: '12px' } }),
  phoneInput: css({ flex: '1', minWidth: '0' }),
  phoneHelp: css({ color: 'black.60' }),
  error: css({ color: 'red.80' }),
};

/** 게스트용 본디10 알림 신청 링크를 표시합니다. (Displays the Bondi 10 notification login link.) */
export function Bondi10LoginAction() {
  return (
    <Link className={actionClass} href="/login">
      오픈 알림 신청하기
    </Link>
  );
}

/**
 * 기존 공통 모달로 본디10 알림 신청 상태를 표시합니다. (Shows Bondi 10 notification states in the shared dialog.)
 *
 * [ 개발팀 바인딩 ] 이벤트 통합 소유자가 회원과 최신 신청 가능 상태를 eligibility로 제공하고
 * onApply({ campaignId })를 연결합니다. 실제 회원 ID, 등록 번호, 신청 종료와 ID당 1회 판정은 서버가 관리합니다.
 * 요청 중 재제출·닫기를 막고, 실패 시 모달에서 재시도하며, 저장 성공의 확인 이후 상태를 다시 조회합니다.
 * 서비스가 없는 퍼블리싱 라우트는 게스트 경로와 고정 preview 상태만 표시합니다.
 */
export function Bondi10Notification({ campaignId, eligibility, onApply }: NotificationProps) {
  const query = useSearchParams();
  const router = useRouter();
  const previewKey = query.get('preview');
  const preview = !eligibility && previewKey ? previews.get(previewKey) : undefined;
  const current = eligibility ?? preview?.eligibility ?? guest;
  const [opened, setOpened] = useState<{ key: string | null; open: boolean } | null>(null);
  const [result, setResult] = useState<Notice | null>(null);
  const [error, setError] = useState<'phone' | 'request' | null>(null);
  const [pending, setPending] = useState(false);
  const pendingRef = useRef(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const open = opened?.key === previewKey ? opened.open : !!preview;
  const visibleError = (opened?.key === previewKey ? error : preview?.error) ?? null;
  const phone =
    current.status === 'member' && visibleError !== 'phone' ? current.maskedPhone : null;
  const notice =
    (opened?.key === previewKey ? result : null) ??
    preview?.notice ??
    (current.status === 'already-applied' || current.status === 'closed' ? current.status : null);

  if (current.status === 'guest') return <Bondi10LoginAction />;

  function changeOpen(next: boolean) {
    if (pendingRef.current) return;
    setOpened({ key: previewKey, open: next });
    setError(null);
    if (next) {
      setResult((previous) => (previous === 'complete' ? 'already-applied' : previous));
    }
  }

  async function apply() {
    if (pendingRef.current) return;
    if (!phone) {
      setOpened({ key: previewKey, open: true });
      setError('phone');
      return;
    }
    if (!onApply) return;

    pendingRef.current = true;
    setPending(true);
    setError(null);
    try {
      const outcome = await onApply({ campaignId });
      if (outcome === 'guest') {
        router.push('/login');
      } else if (outcome === 'error' || outcome === 'phone-required') {
        setError(outcome === 'error' ? 'request' : 'phone');
      } else {
        setResult(outcome);
      }
    } catch {
      setError('request');
    } finally {
      pendingRef.current = false;
      setPending(false);
    }
  }

  return (
    <>
      <button
        ref={trigger}
        className={actionClass}
        type="button"
        aria-haspopup="dialog"
        onClick={() => changeOpen(true)}
      >
        오픈 알림 신청하기
      </button>
      {notice ? (
        <ModalDialog
          {...noticeCopy[notice]}
          open={open}
          onOpenChange={changeOpen}
          finalFocus={trigger}
          variant="alert"
          title="오픈 알림 신청"
          closeLabel="오픈 알림 신청 안내 닫기"
          actions={{
            kind: 'single',
            onConfirm: () => {
              if (onApply && result === 'complete') router.refresh();
              changeOpen(false);
            },
          }}
        />
      ) : (
        <ModalDialog
          open={open}
          onOpenChange={changeOpen}
          finalFocus={trigger}
          variant="form"
          mobilePresentation="popup"
          popupClassName={styles.formPopup}
          headerProps={{ css: { borderBottom: '1px solid #eee', marginBottom: '20px' } }}
          footerProps={{
            css: {
              '& button': { width: '100%', maxWidth: 'none', height: '54px', minHeight: '54px' },
              _mobile: { '& button': { height: '44px', minHeight: '44px' } },
            },
          }}
          title="오픈 알림 신청"
          closeLabel="오픈 알림 신청 닫기"
          footer={
            <Button
              variant="primary"
              size="tall"
              fullWidth
              disabled={pending || (!!phone && !onApply)}
              onClick={apply}
            >
              {pending ? '신청 중' : '신청하기'}
            </Button>
          }
        >
          <Stack gap="8px" aria-busy={pending}>
            <Typography as="p" variant="b4" className={styles.phoneHelp}>
              알림 받을 번호
            </Typography>
            <HStack justifyContent="space-between" gap="12px">
              {phone ? (
                <Typography as="p" variant="b3B">
                  {phone}
                </Typography>
              ) : (
                <TextInput
                  aria-label="알림 받을 번호"
                  aria-invalid={visibleError === 'phone'}
                  aria-describedby={visibleError === 'phone' ? 'bondi-phone-error' : undefined}
                  placeholder="등록된 휴대폰 번호가 없습니다."
                  className={styles.phoneInput}
                  disabled
                />
              )}
              <ButtonLink variant="link" href="/mypage/profile">
                {phone ? '변경' : '번호 등록'}
              </ButtonLink>
            </HStack>
            {visibleError && (
              <Typography
                as="p"
                id="bondi-phone-error"
                role="alert"
                variant="b6"
                className={styles.error}
              >
                {visibleError === 'phone'
                  ? '휴대폰 번호를 등록한 후 신청해 주세요.'
                  : '오픈 알림 신청에 실패했습니다. 다시 시도해 주세요.'}
              </Typography>
            )}
            <Typography as="p" variant="b6" className={styles.phoneHelp}>
              {phone
                ? '※ 회원정보에 등록된 휴대폰 번호로 알림 메시지가 발송됩니다.'
                : '※ 회원정보 관리에서 휴대폰 번호를 등록해 주세요.'}
            </Typography>
          </Stack>
        </ModalDialog>
      )}
    </>
  );
}
