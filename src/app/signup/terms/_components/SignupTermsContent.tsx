'use client';
import { css } from 'styled-system/css';
import { Box, HStack, Stack } from 'styled-system/jsx';

import { Button } from '@/components/common/atoms/Button';
import { Checkbox } from '@/components/common/atoms/Checkbox';
import { Divider } from '@/components/common/atoms/Divider';
import { StatusMessage } from '@/components/common/atoms/StatusMessage';
import { Typography } from '@/components/common/atoms/Typography';

import { LegalDocument } from '@/components/common/molecules/LegalDocument';

import { AccountPageLayout } from '@/components/common/layouts/AccountPageLayout';
import { ModalDialog } from '@/components/common/layouts/ModalDialog';
import { modalTermsContentRecipe } from '@/components/common/layouts/ModalDialog.recipe';

import { CollectionConsent } from '@/data/legal/CollectionConsent';
import { MarketingConsent } from '@/data/legal/MarketingConsent';
import { TermsOfUse } from '@/data/legal/TermsOfUse';
import { ThirdPartyConsent } from '@/data/legal/ThirdPartyConsent';

const signupTerms = [
  { label: '호카 온라인 이용약관', required: true, Document: TermsOfUse },
  { label: '개인정보 수집 및 이용 안내', required: true, Document: CollectionConsent },
  { label: '개인정보 제3자 제공 동의', required: true, Document: ThirdPartyConsent },
  {
    label: '마케팅 목적의 개인정보 수집 및 이용 동의',
    required: false,
    Document: MarketingConsent,
  },
] as const;

const termsLink = css({ flexShrink: '0', '--button-padding-x': '0px' });
type SignupTermsAgreementListProps = {
  channels?: readonly string[];
  fixedErrors?: boolean;
  agreements: boolean[];
  notice: string;
  onAllChange: (checked: boolean) => void;
  onChange: (index: number, checked: boolean) => void;
  onDetail: (index: number | null) => void;
};
function SignupTermsAgreementList(props: SignupTermsAgreementListProps) {
  const terms = signupTerms;
  return (
    <Stack gap="4">
      <Checkbox
        variant="consent"
        checked={props.agreements.every(Boolean)}
        onCheckedChange={props.onAllChange}
        label={
          <>
            <Typography variant="b6M">모든 약관을 확인하고 전체동의 합니다</Typography>
          </>
        }
      />
      <Divider variant="strong" w="full" />
      <Stack gap="4" pb="6" borderBottom="1px solid var(--color-black-20)">
        {terms.map((term, index) => (
          <HStack key={index} gap="2" justify="space-between" alignItems="center">
            <Checkbox
              variant="consent"
              checked={!!props.agreements[index]}
              onCheckedChange={(checked) => props.onChange(index, checked)}
              required={term.required}
              invalid={Boolean(
                props.notice && term.required && (props.fixedErrors || !props.agreements[index]),
              )}
              label={
                <>
                  <Typography variant="b6">
                    {term.required ? '[필수]' : '(선택)'} {term.label}
                  </Typography>
                </>
              }
            />
            <Button
              variant="link"
              size="md"
              className={termsLink}
              onClick={() => props.onDetail(index)}
              aria-label={`${term.required ? '[필수]' : '(선택)'} ${term.label} 자세히 보기`}
            >
              자세히 보기
            </Button>
          </HStack>
        ))}
      </Stack>
      {Boolean(props.channels?.length) && (
        <Stack gap="4" pt="2" pb="6" borderBottom="1px solid var(--color-black-20)">
          <Typography as="h2" variant="b4S">
            마케팅 정보 수신 동의
          </Typography>
          {props.channels?.map((channel, index) => (
            <Checkbox
              key={channel}
              variant="consent"
              checked={props.agreements[terms.length + index]}
              onCheckedChange={(checked) => props.onChange(terms.length + index, checked)}
              label={
                <Typography variant="b6">
                  (선택) HOKA Korea의 {channel}
                  {index === 1 ? '를' : '을'} 수신합니다.
                </Typography>
              }
            />
          ))}
        </Stack>
      )}
    </Stack>
  );
}
function SignupTermsDetail({
  selected,
  onClose,
}: {
  selected: (typeof signupTerms)[number] | null;
  onClose: () => void;
}) {
  const classes = modalTermsContentRecipe();
  return (
    <ModalDialog
      variant="terms"
      open={selected !== null}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
      title={selected?.label}
      closeLabel="약관 닫기"
      mobilePresentation="fullscreen"
      actions={{ kind: 'single', onConfirm: onClose }}
    >
      {selected && (
        <article className={classes.document} tabIndex={0} aria-label={selected.label}>
          <LegalDocument>
            <selected.Document />
          </LegalDocument>
        </article>
      )}
    </ModalDialog>
  );
}

type SignupTermsContentProps = {
  channels?: readonly string[];
  fixedErrors?: boolean;
  agreements: boolean[];
  detail: number | null;
  notice: string;
  onAllChange: (checked: boolean) => void;
  onChange: (index: number, checked: boolean) => void;
  onDetail: (index: number | null) => void;
  onCancel?: () => void;
  onNext?: () => void;
};
/** 회원가입 약관 목록과 상세 다이얼로그를 화면으로 구성합니다. (Composes the signup terms list and detail dialogs into the page content.) */
export function SignupTermsContent(props: SignupTermsContentProps) {
  const terms = signupTerms;
  const selected = props.detail === null ? null : terms[props.detail];
  return (
    <AccountPageLayout
      title="약관동의"
      actions={
        <>
          <Button variant="secondary" fullWidth onClick={props.onCancel}>
            취소
          </Button>
          <Button variant="primary" fullWidth onClick={props.onNext}>
            {props.channels?.length ? '다음' : '확인'}
          </Button>
        </>
      }
      outsideContent={
        <SignupTermsDetail selected={selected ?? null} onClose={() => props.onDetail(null)} />
      }
    >
      <Box>
        <SignupTermsAgreementList
          channels={props.channels}
          fixedErrors={props.fixedErrors}
          agreements={props.agreements}
          notice={props.notice}
          onAllChange={props.onAllChange}
          onChange={props.onChange}
          onDetail={props.onDetail}
        />
        <Box pt="2">
          {props.notice ? <StatusMessage tone="error">{props.notice}</StatusMessage> : null}
        </Box>
      </Box>
    </AccountPageLayout>
  );
}
