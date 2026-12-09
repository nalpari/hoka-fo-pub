'use client';

import { useRouter } from 'next/navigation';

import { useState } from 'react';

import { AddressList } from '@/components/common/organisms/Address/AddressList';

import { ModalDialog } from '@/components/common/layouts/ModalDialog';

import { MyPageFrame } from '@/app/mypage/_components/MyPageFrame';
import { initialAddresses } from '@/data/addressPreview';
import { type Address } from '@/types/mypage-address.types';

import { AddressEditor, emptyAddress, MyPageAddressDeleteDialog } from './AddressManagement';

const editPreviewAddress: Address = {
  ...initialAddresses[1],
  phone: '01066040606',
  zip: '052266',
  isDefault: true,
};

const previewPageCounter = { current: 1, total: 10 };

const editConfirmations = {
  'default-address': {
    title: '기본 배송지 변경',
    message: '선택한 배송지를 기본배송지로 설정하시겠습니까?',
    description: '기존 기본배송지는 일반 배송지로 변경됩니다.',
  },
  'cancel-edit': {
    title: '배송지 수정',
    message: '배송지 수정을 취소하시겠습니까?',
    description: '변경한 내용은 저장되지 않습니다.',
  },
};

type AddressStatePreviewProps = { items?: readonly Address[] } & (
  | { state: 'edit'; initialConfirmation?: keyof typeof editConfirmations }
  | { state: 'list' | 'empty' | 'new' | 'error' | 'delete'; initialConfirmation?: never }
);

/** [ 개발팀 바인딩 ] 현재는 준비된 표시 데이터와 고정 상태의 마크업입니다. 입력·선택·열람·열기/닫기만 로컬로 처리하며 인증·조회·저장·삭제·결제·완료 전환은 실행하지 않습니다. 기본 목록의 1/10은 시안 표기이며 더보기는 비활성입니다. 마이페이지 연동 소유자는 AddressList에 현재 배송지 모델과 ID, 다음 페이지가 있을 때만 실제 페이지 카운터와 more.onLoadMore를 전달합니다. 소유자가 요청 중 중복 호출 방지, 실패 시 기존 목록 유지와 재시도, 성공 시 최신 응답 반영과 오래된 응답 폐기를 담당합니다. 저장·삭제의 payload와 요청 상태도 연동 소유자가 관리합니다. */
/** 배송지 목록과 편집 및 알럿을 미리보기로 표시합니다. (Displays address list, editor, and confirmation previews.) */
export function AddressStatePreview({
  state,
  items,
  initialConfirmation,
}: AddressStatePreviewProps) {
  const router = useRouter();
  const [editing, setEditing] = useState(
    state !== 'delete' && state !== 'empty' && state !== 'list',
  );
  const [draft, setDraft] = useState(state === 'edit' ? editPreviewAddress : emptyAddress);
  const [deleteOpen, setDeleteOpen] = useState(state === 'delete');
  const [editingId, setEditingId] = useState<number | 'new'>(
    state === 'edit' ? editPreviewAddress.id : 'new',
  );
  const [addressOpen, setAddressOpen] = useState(false);
  // [ 개발팀 바인딩 ] initialConfirmation은 고정 확인창 시드입니다. 확인·닫기는 표시용 draft와 이동만 처리하며 기본 배송지 지정 및 저장 요청은 연동 소유자가 관리합니다.
  const [confirmationOpen, setConfirmationOpen] = useState(initialConfirmation !== undefined);
  const confirmation = initialConfirmation && editConfirmations[initialConfirmation];

  return (
    <MyPageFrame
      fillAvailable={!editing && (state === 'empty' || (items !== undefined && items.length === 0))}
      activePath="/mypage/addresses"
      breadcrumbs={[{ label: '배송지 관리' }]}
    >
      {editing ? (
        <AddressEditor
          editingId={editingId}
          draft={draft}
          fieldError={() => (state === 'error' ? '필수 항목을 입력해 주세요.' : undefined)}
          update={(key, value) => setDraft((previous) => ({ ...previous, [key]: value }))}
          onCancel={() => {
            if (state === 'new' || state === 'error') {
              router.push('/mypage/addresses');
              return;
            }

            setEditing(false);
          }}
          addressOpen={addressOpen}
          onAddressOpenChange={setAddressOpen}
        />
      ) : (
        <AddressList
          addresses={state === 'list' || state === 'delete' ? (items ?? initialAddresses) : []}
          more={
            state === 'list' && items === undefined ? { counter: previewPageCounter } : undefined
          }
          onAdd={() => {
            setDraft(emptyAddress);
            setEditingId('new');
            setEditing(true);
          }}
          onEdit={(address) => {
            setDraft(address);
            setEditingId(address.id);
            setEditing(true);
          }}
          onDelete={() => setDeleteOpen(true)}
        />
      )}
      <MyPageAddressDeleteDialog
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
        onConfirm={() => setDeleteOpen(false)}
      />
      {confirmation && (
        <ModalDialog
          variant="confirm"
          open={confirmationOpen}
          onOpenChange={(open) => {
            setConfirmationOpen(open);
            if (!open && initialConfirmation === 'default-address') {
              setDraft((previous) => ({ ...previous, isDefault: false }));
            }
          }}
          finalFocus={() => document.getElementById('address-recipient')}
          closeLabel={`${confirmation.title} 확인창 닫기`}
          title={confirmation.title}
          message={confirmation.message}
          description={confirmation.description}
          actions={{
            kind: 'confirm',
            onConfirm: () => {
              setConfirmationOpen(false);
              if (initialConfirmation === 'cancel-edit') router.push('/mypage/addresses');
            },
          }}
        />
      )}
    </MyPageFrame>
  );
}
