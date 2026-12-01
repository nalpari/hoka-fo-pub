'use client';
import Image from 'next/image';
import Link from 'next/link';

import type { ReactNode } from 'react';
import { useId, useState } from 'react';

import { css } from 'styled-system/css';
import { Box, Grid, HStack, Square, Stack } from 'styled-system/jsx';

import { Badge } from '@/components/common/atoms/Badge';
import { dataListBoundaryRecipe } from '@/components/common/atoms/DataList.recipe';
import { Icon } from '@/components/common/atoms/Icon';
import { Typography } from '@/components/common/atoms/Typography';

import {
  Carousel,
  CarouselPagination,
  CarouselViewport,
} from '@/components/common/molecules/Carousel/Carousel';
import { OrderProductSummary } from '@/components/common/molecules/OrderProductSummary';

import { ModalDialog } from '@/components/common/layouts/ModalDialog';
import { modalImageContentRecipe } from '@/components/common/layouts/ModalDialog.recipe';

import { type InquiryView } from '@/app/support/inquiries/inquiry.types';

const inquiryMarker = css({ lineHeight: '1' });

function InquiryQuestion({ item, open }: { item: InquiryListItemProps['item']; open: boolean }) {
  return (
    <Grid
      as="span"
      w="full"
      minW="0"
      alignItems="center"
      columnGap="12px"
      rowGap="8px"
      gridTemplateColumns={{
        base: 'auto auto minmax(0, 1fr) auto 24px',
        _mobile: 'auto minmax(0, 1fr) 24px',
      }}
      gridTemplateAreas={{
        base: '"marker status title date toggle"',
        _mobile: '"metadata metadata metadata" "marker title toggle"',
      }}
    >
      <Box as="span" gridArea="marker">
        <Typography web="h10" mo="b2B" language="en" className={inquiryMarker} tone="primary">
          Q
        </Typography>
      </Box>
      <HStack
        as="span"
        display={{ base: 'contents', _mobile: 'flex' }}
        gap="8px"
        gridArea="metadata"
      >
        <Box as="span" gridArea="status">
          <Badge
            visual="round"
            variant={item.answered ? 'filled' : 'outlined'}
            tone={item.answered ? 'tertiary' : 'primary'}
          >
            {item.answered ? '답변완료' : '접수완료'}
          </Badge>
        </Box>
        {item.date && (
          <Box as="span" gridArea="date" pe={{ _web: '20px' }} whiteSpace="nowrap">
            <Typography as="time" dateTime={item.date} variant="b6" language="en" tone="tertiary">
              {item.date}
            </Typography>
          </Box>
        )}
      </HStack>
      <Box as="span" gridArea="title" minW="0" overflowWrap="anywhere">
        <Typography web="b3M" mo="b4M" tone="primary">
          {item.title}
        </Typography>
      </Box>
      {item.answered && (
        <Box as="span" gridArea="toggle" justifySelf="center" aria-hidden="true">
          <Icon
            name="chevron-down-regular"
            size="16px"
            style={{ transform: open ? 'rotate(180deg)' : undefined }}
          />
        </Box>
      )}
    </Grid>
  );
}

/** 답변 본문과 작성일을 표시합니다. (Displays the reply and its date.) */
function InquiryAnswer({ content, date }: { content?: ReactNode; date?: string }) {
  return (
    <Grid
      role="region"
      aria-label="문의 답변"
      gap="12px"
      mt="24px"
      px={{ base: '24px', _mobile: '16px' }}
      py={{ base: '16px', _mobile: '24px' }}
      bg="surface.answer"
      alignItems="start"
      gridTemplateColumns={{ base: 'auto minmax(0, 1fr) auto', _mobile: 'auto minmax(0, 1fr)' }}
    >
      <Typography web="h10" mo="b2B" language="en" className={inquiryMarker} tone="subtle">
        A
      </Typography>
      <Typography as="p" web="b4" mo="b6" tone="subtle">
        {content ?? '문의 내용 노출 영역 문의 내용 노출 영역 문의 내용 노출 영역'}
      </Typography>
      {date && (
        <Box
          gridColumn={{ _mobile: '1 / -1' }}
          ps={{ _web: '12px' }}
          justifySelf="end"
          whiteSpace="nowrap"
        >
          <Typography as="time" dateTime={date} variant="b6" language="en" tone="tertiary">
            {date}
          </Typography>
        </Box>
      )}
    </Grid>
  );
}

function InquiryOrder({ order }: { order: NonNullable<InquiryView['order']> }) {
  return (
    <Stack as="section" aria-label="주문 상품" gap="24px">
      <Stack gap="8px">
        <Typography web="b4M" mo="b6M">
          {order.date}
        </Typography>
        <HStack gap="4px">
          <Typography variant="b6" tone="tertiary">
            주문번호
          </Typography>
          {order.href ? (
            <Typography as={Link} href={order.href} underline variant="b6" tone="tertiary">
              {order.number}
            </Typography>
          ) : (
            <Typography variant="b6" tone="tertiary">
              {order.number}
            </Typography>
          )}
        </HStack>
      </Stack>
      <Stack gap="16px">
        {order.products.map((product) => (
          <OrderProductSummary
            key={product.id}
            variant="inquiry"
            image={product.image}
            name={product.name}
            optionText={product.optionText}
          />
        ))}
      </Stack>
    </Stack>
  );
}

type InquiryAttachment = {
  name: string;
  kind: 'image' | 'document';
  previewUrl?: string;
};
const imagePreview = modalImageContentRecipe();

type InquiryAttachmentPreviewProps = {
  attachments: readonly InquiryAttachment[];
  initialIndex: number;
  onClose: () => void;
};
/** 문의 첨부파일을 미리보기로 탐색합니다. (Lets users browse inquiry attachment previews.) */
function InquiryAttachmentPreview({
  attachments,
  initialIndex,
  onClose,
}: InquiryAttachmentPreviewProps) {
  return (
    <ModalDialog
      variant="image"
      open
      onOpenChange={(open) => !open && onClose()}
      title="첨부파일 미리보기"
      closeLabel="첨부파일 미리보기 닫기"

      mobilePresentation="bottomSheet"
    >
      <Carousel itemCount={attachments.length} initialIndex={initialIndex}>
        <div className={imagePreview.root}>
          <CarouselViewport
            mode="mobile"
            mobileItemGutter={0}
            freeMode={false}
            showScrollbar={false}
          >
            {attachments.map((attachment) => (
              <div key={attachment.name} className={imagePreview.slide}>
                <div className={imagePreview.frame}>
                  {attachment.previewUrl ? (
                    <Image
                      unoptimized
                      src={attachment.previewUrl}
                      width={240}
                      height={240}
                      alt={attachment.name}
                      className={imagePreview.image}
                    />
                  ) : (
                    <Icon
                      name={attachment.kind === 'document' ? 'file-pdf-solid' : 'image-solid'}
                      size="40px"
                      color="black.20"
                    />
                  )}
                </div>
              </div>
            ))}
          </CarouselViewport>
          <CarouselPagination
            className={imagePreview.pagination}
            label="첨부파일 선택"
            renderItem={(index, isActive, select) => (
              <button
                key={index}
                type="button"
                aria-label={`${index + 1}번 이미지`}
                aria-pressed={isActive}
                className={imagePreview.paginationItem}
                onClick={() => select(index)}
              />
            )}
          />
        </div>
      </Carousel>
    </ModalDialog>
  );
}
/** 문의 첨부파일 목록과 파일 미리보기를 관리합니다. (Lists inquiry attachments and manages their preview.) */
function InquiryReadAttachments({
  attachments,
  initialIndex,
}: {
  attachments: readonly InquiryAttachment[];
  initialIndex?: number;
}) {
  const [previewIndex, setPreviewIndex] = useState<number | null>(initialIndex ?? null);
  if (!attachments.length) return null;
  return (
    <>
      <Stack as="section" aria-label="첨부파일" gap={{ base: '2', _mobile: '3' }} m="0">
        <Typography
          variant="b7"
          className={css({ display: 'none', _mobile: { display: 'block' } })}
        >
          첨부파일
        </Typography>
        <Box
          as="ul"
          display="flex"
          flexDirection={{ base: 'column', _mobile: 'row' }}
          flexWrap={{ base: 'nowrap', _mobile: 'wrap' }}
          gap="2"
          m="0"
          p="0"
          listStyleType="none"
        >
          {attachments.map((attachment, index) => (
            <li key={`${attachment.name}-${index}`}>
              <button
                type="button"
                onClick={() => setPreviewIndex(index)}
                aria-label={`${attachment.name} 미리보기`}
                className={css({
                  display: 'flex',
                  flexDirection: { base: 'row', _mobile: 'column' },
                  alignItems: { base: 'center', _mobile: 'flex-start' },
                  gap: { base: '3', _mobile: '1' },
                  w: { base: '100%', _mobile: '52px' },
                  p: '0',
                  border: '0',
                  bg: 'transparent',
                  textAlign: 'left',
                  cursor: 'pointer',
                  _focusVisible: {
                    outline: '2px solid var(--color-focus-ring)',
                    outlineOffset: '2px',
                  },
                })}
              >
                <Square
                  as="span"
                  size={{ base: '10', _mobile: '12' }}
                  bg="black.10"
                  border="1px solid token(colors.black.40)"
                  aria-hidden="true"
                />
                <Typography
                  variant="b8"
                  tone="tertiary"
                  className={css({
                    overflowWrap: 'anywhere',
                    _mobile: {
                      w: '12',
                      overflow: 'hidden',
                      whiteSpace: 'nowrap',
                      textOverflow: 'ellipsis',
                    },
                  })}
                >
                  {attachment.name}
                </Typography>
              </button>
            </li>
          ))}
        </Box>
      </Stack>
      {previewIndex !== null && (
        <InquiryAttachmentPreview
          attachments={attachments}
          initialIndex={previewIndex}
          onClose={() => setPreviewIndex(null)}
        />
      )}
    </>
  );
}
export type InquiryListItemProps = {
  item: Pick<InquiryView, 'id' | 'title' | 'answered'> &
    Partial<Pick<InquiryView, 'body' | 'answer' | 'date' | 'answerDate' | 'attachments' | 'order'>>;
  attachments?: readonly InquiryAttachment[];
  initialAttachmentIndex?: number;
  defaultOpen?: boolean;
};
/** [ 개발팀 바인딩 ] 목록 소유자가 문의 ID, 작성일, 답변 작성일, 주문 및 상품 표시 모델을 제공합니다. 주문 상세 링크는 연결된 href를 사용합니다. 제목 버튼은 문의 본문·첨부·주문 상품만 접고 펼치며, 답변 완료 항목은 전달받은 답변과 답변일을 계속 표시합니다. 첨부 열람은 로컬 UI입니다. */
/** 문의 한 건의 질문과 답변 및 첨부파일을 표시합니다. (Displays one inquiry with its answer and attachments.) */
export function InquiryListItem({
  item,
  attachments = [],
  initialAttachmentIndex,
  defaultOpen = item.answered,
}: InquiryListItemProps) {
  const [questionOpen, setQuestionOpen] = useState(defaultOpen);
  const questionId = useId();
  const question = <InquiryQuestion item={item} open={questionOpen} />;
  return (
    <Stack
      as="article"
      gap="0"
      py="4"
      className={dataListBoundaryRecipe({ bottom: 'subtle' })}
      _first={{ pt: '0' }}
      _last={{ borderBottom: '0', pb: '0' }}
    >
      {item.answered ? (
        <button
          type="button"
          aria-label={`${item.title} 문의 내용 ${questionOpen ? '접기' : '펼치기'}`}
          aria-expanded={questionOpen}
          aria-controls={questionId}
          onClick={() => setQuestionOpen((open) => !open)}
          className={css({
            display: 'block',
            w: '100%',
            p: '0',
            border: '0',
            bg: 'transparent',
            textAlign: 'left',
            cursor: 'pointer',
            _focusVisible: {
              outline: '2px solid var(--color-focus-ring)',
              outlineOffset: '2px',
            },
          })}
        >
          {question}
        </button>
      ) : (
        question
      )}
      <Box
        id={item.answered ? questionId : undefined}
        role={item.answered ? 'region' : undefined}
        aria-label={item.answered ? '문의 내용' : undefined}
        hidden={item.answered && !questionOpen}
      >
        <Typography
          as="p"
          web="b4"
          mo="b6"
          tone="primary"
          className={css({ mt: { base: '16px', _mobile: '12px' } })}
        >
          {item.body ?? '문의 내용 노출 영역 문의 내용 노출 영역 문의 내용 노출 영역'}
        </Typography>
        {(attachments.length > 0 || item.order) && (
          <Stack
            gap="24px"
            mt="24px"
            p={{ base: '24px', _mobile: '0 28px 24px' }}
            border={{ base: '1px solid token(colors.black.20)', _mobile: '0' }}
          >
            <InquiryReadAttachments
              attachments={attachments}
              initialIndex={initialAttachmentIndex}
            />
            {item.order && (
              <Box
                borderTop={attachments.length ? '1px solid token(colors.black.20)' : undefined}
                pt={attachments.length ? '24px' : undefined}
              >
                <InquiryOrder order={item.order} />
              </Box>
            )}
          </Stack>
        )}
      </Box>
      {item.answered && <InquiryAnswer content={item.answer} date={item.answerDate} />}
    </Stack>
  );
}
export const desktopPreviewAttachments: readonly InquiryAttachment[] = [
  { name: 'IMG_7899.JPG', kind: 'image' },
  { name: 'IMG_ekkefei003.JPG', kind: 'image' },
  { name: 'IMG_55559KKKKK.PDF', kind: 'document' },
  { name: 'IMG_55559KKKKK.JPG', kind: 'image' },
];
export const mobilePreviewAttachments: readonly InquiryAttachment[] = [
  { name: 'IMG_78901.JPG', kind: 'image' },
  { name: 'IMG_78902.JPG', kind: 'image' },
  { name: 'IMG_78903.JPG', kind: 'image' },
  { name: 'IMG_78904.JPG', kind: 'image' },
  { name: 'IMG_78905.JPG', kind: 'image' },
  { name: 'IMG_78906.JPG', kind: 'image' },
  { name: 'IMG_78907.JPG', kind: 'image' },
  { name: 'IMG_78908.JPG', kind: 'image' },
];
