'use client';

import { usePlatform } from '@/context/platform';

import { css } from 'styled-system/css';
import { Stack } from 'styled-system/jsx';

import { ButtonLink } from '@/components/common/atoms/Button';
import { Typography } from '@/components/common/atoms/Typography';

import { OrderRecommendations } from '@/components/common/organisms/OrderRecommendations';

import { mobileOrderRecommendations, orderRecommendations } from '@/mocks/orderRecommendations';

const thankYouTitle = css({ lineHeight: '1.2' });

/** 주문 접수 완료 안내와 추천 상품을 표시합니다. (Displays order completion and recommended products.) */
export function CheckoutComplete() {
  const recommendations =
    usePlatform() === 'mobile' ? mobileOrderRecommendations : orderRecommendations;
  return (
    <Stack gap={{ base: '24', _mobile: '16' }}>
      {/* 주문완료 안내 */}
      <Stack
        as="section"
        alignItems="center"
        alignSelf="center"
        w={{ base: '500px', _mobile: 'calc(100% - 32px)' }}
        pt="0"
        gap="8"
        textAlign="center"
      >
        <Stack alignItems="center" gap="4">
          <Typography as="p" web="b2" mo="b3" className={thankYouTitle}>
            구매해 주셔서 감사합니다.
          </Typography>
          <Typography as="p" web="b4" mo="b6">
            주문이 정상적으로 접수되었습니다.
            <br />
            앞으로도 만족스러운 서비스로 보답하겠습니다.
          </Typography>
        </Stack>
        <ButtonLink
          href="/mypage/orders"
          variant="primary"
          size="tall"
          fullWidth
          className={css({ w: { base: '180px', _mobile: '100%' } })}
        >
          주문내용 확인하기
        </ButtonLink>
      </Stack>
      {/* 추천 상품 */}
      <OrderRecommendations items={recommendations} layout="carousel" title="추천 상품" />
    </Stack>
  );
}
