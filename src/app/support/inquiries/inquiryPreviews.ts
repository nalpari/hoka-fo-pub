/** 같은 화면 상태의 PC·모바일 시안은 하나의 반응형 URL을 공유합니다. */
export const inquiryListPreviews = [
  {
    label: '접수완료',
    href: '/support/inquiries/preview-pending',
    state: 'pending',
  },
  {
    label: '답변완료',
    href: '/support/inquiries/preview-answered',
    state: 'answered',
  },
  {
    label: '접수완료 · 첨부파일',
    href: '/support/inquiries/preview-pending-attachments',
    state: 'pending-attachments',
  },
  {
    label: '답변완료 · 첨부파일',
    href: '/support/inquiries/preview-answered-attachments',
    state: 'answered-attachments',
  },
  {
    label: '답변완료 · 첨부파일 및 주문상품',
    href: '/support/inquiries/preview-attachments',
    state: 'attachments',
  },
  {
    label: '첨부파일 미리보기',
    href: '/support/inquiries/preview-attachment',
    state: 'attachment-preview',
  },
] as const;

export const inquiryFormPreviews = [
  {
    label: '작성 취소 안내',
    href: '/support/inquiries/new/preview-cancel',
    state: 'cancel',
  },
  {
    label: '주문상품 조회 전',
    href: '/support/inquiries/new/preview-order-lookup',
    state: 'order-lookup',
  },
  {
    label: '주문상품 선택 후',
    href: '/support/inquiries/new/preview-order-selected',
    state: 'order-selected',
  },
] as const;
