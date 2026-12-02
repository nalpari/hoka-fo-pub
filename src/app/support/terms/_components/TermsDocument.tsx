import { Stack } from 'styled-system/jsx';

import { LegalDocument } from '@/components/common/molecules/LegalDocument';

import { PrivacyPolicy } from '@/data/legal/PrivacyPolicy';
import { TermsOfUse } from '@/data/legal/TermsOfUse';

/** 푸터에서 선택한 약관 원문을 표시합니다. (Displays the legal document selected from the footer.) */
export function TermsDocument({ privacy }: { privacy: boolean }) {
  return (
    <Stack minW="0" pt={{ base: '10', _mobile: '6' }}>
      <article aria-label={privacy ? '개인정보 처리방침 내용' : '이용 약관 내용'}>
        <LegalDocument>{privacy ? <PrivacyPolicy /> : <TermsOfUse />}</LegalDocument>
      </article>
    </Stack>
  );
}
