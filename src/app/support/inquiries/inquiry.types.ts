import type { ReactNode } from 'react';
export type InquiryView = {
  id: string;
  title: string;
  answered: boolean;
  date: string;
  category: string;
  body: ReactNode;
  answer?: ReactNode;
  answerDate?: string;
  order?: {
    number: string;
    date: string;
    href?: string;
    products: readonly { id: string; name: string; image: string; optionText: string }[];
  };
  attachments?: readonly {
    name: string;
    kind: 'image' | 'document';
    previewUrl?: string;
  }[];
};
