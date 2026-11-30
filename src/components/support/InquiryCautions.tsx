'use client';

import { css } from 'styled-system/css';
import { Box, HStack, Stack } from 'styled-system/jsx';

import { Accordion } from '@/components/common/atoms/Accordion';
import { Typography } from '@/components/common/atoms/Typography';

const cautions = [
  '특정 상품에 대한 문의는 상품 정보 상세 페이지를 이용해 주시기 바랍니다.',
  '등록된 문의는 수정 및 삭제가 불가능합니다.',
  '1:1 문의에 주소, 연락처 등 개인정보 및 계좌정보를 남기실 경우, 질문이 삭제될 수 있습니다.',
  '계좌정보는 MY > 계정관리 > 환불계좌관리에 등록해 주시기 바랍니다.',
];

const productCautions = [
  '욕설, 비방, 거래 글, 분쟁 유발, 명예훼손, 허위 사실 유포, 타 쇼핑몰 언급, 광고성 등의 부적절한 게시글은 금지합니다.',
  '주문번호, 연락처, 계좌번호 등의 개인 정보 관련 내용은 공개되지 않도록 비밀글로 문의해 주시기 바랍니다.',
];

const trigger = css({
  px: '0',
  py: '0',
  minH: '24px',
  textAlign: 'left',
});

const panel = css({ pt: '3' });

/** 문의 유형에 맞는 유의사항을 표시합니다. (Displays cautions for the current inquiry type.) */
export function InquiryCautions({ productInquiry = false }: { productInquiry?: boolean }) {
  const items = productInquiry ? productCautions : cautions;
  const content = (
    <Stack as="ul" gap="0" listStyleType="none">
      {items.map((item) => (
        <HStack as="li" key={item} alignItems="flex-start" gap="1">
          <Typography
            as="span"
            variant={productInquiry ? 'b8' : 'b6'}
            mo={productInquiry ? undefined : 'b7'}
            tone="tertiary"
            aria-hidden="true"
          >
            -
          </Typography>
          <Typography
            variant={productInquiry ? 'b8' : 'b6'}
            mo={productInquiry ? undefined : 'b7'}
            tone="tertiary"
          >
            {item}
          </Typography>
        </HStack>
      ))}
    </Stack>
  );

  if (!productInquiry) {
    return (
      <Stack
        as="section"
        aria-label="유의사항"
        borderTop="1px solid token(colors.black.20)"
        pt="5"
        gap="4"
      >
        <Typography as="h2" variant="b6B" tone="tertiary">
          유의사항
        </Typography>
        {content}
      </Stack>
    );
  }

  return (
    <Box borderTop="1px solid token(colors.black.20)" pt="5">
      <Accordion
        defaultValue={['cautions']}
        indicatorColor="var(--color-text-primary)"
        multiple={false}
        triggerClassName={trigger}
        panelClassName={panel}
        items={[
          {
            value: 'cautions',
            title: (
              <Typography variant="b6M" tone="primary">
                유의사항
              </Typography>
            ),
            content,
          },
        ]}
      />
    </Box>
  );
}
