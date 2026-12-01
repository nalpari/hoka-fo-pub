import type { ComponentProps } from 'react';

import { inquiryFormPreviews } from '@/app/support/inquiries/inquiryPreviews';
import type { InquiryFormStatePreview } from '@/app/support/inquiries/new/_components/InquiryFormStatePreview';

type FormState = ComponentProps<typeof InquiryFormStatePreview>['state'];

export const inquiryFormStates = new Map<string, FormState>([
  ...inquiryFormPreviews.map(({ href, state }): [string, FormState] => [
    href.replace('/support/inquiries/new/', ''),
    state,
  ]),
  ['preview-error', 'error'],
  ['preview-order-required', 'order-required'],
  ['preview-attachment-picker', 'attachment-picker'],
  ['preview-attachment-type', 'attachment-type'],
  ['preview-attachment-size', 'attachment-size'],
  ['preview-attachment-count', 'attachment-count'],
]);
