import Image from 'next/image';

import type { ReactNode } from 'react';

import { css, cx } from 'styled-system/css';
import { Box, Flex, Stack } from 'styled-system/jsx';

import { Typography } from '@/components/common/atoms/Typography';

import { ContentHeader } from '@/components/common/molecules/ContentHeader';

import { ContentSection } from '@/components/common/layouts/ContentSection';

const imageRoot = '/images/events/membership';

const koreanCopy = 'var(--font-pretendard), var(--font-family-base)';

// [ 개발팀 바인딩 ] 이벤트 담당자가 제공하는 고정 표시 자료다. 등급 판정과 쿠폰 지급은 이 화면에서 처리하지 않는다.
const membership = {
  signupUrl: 'https://hokakorea.co.kr/signup?from=header',
  period: '2027.01.01 – 01.31',
  photo: `${imageRoot}/hero.webp`,
  gifts: [
    {
      title: '등급 부스팅 혜택',
      image: `${imageRoot}/welcome.webp`,
      descriptionPrefix: 'ADVANCED',
      description: ' 등급을 부여해드립니다.',
      benefit: '7% 할인 쿠폰, 무료 반품 쿠폰 2장 지급',
    },
    {
      titlePrefix: 'A/S 1',
      title: '만원 혜택',
      image: `${imageRoot}/service.webp`,
      descriptionPrefix: 'A/S 1',
      description: '만원 혜택을 제공해드립니다.',
    },
  ],
  coupons: [
    { title: '신규 가입 쿠폰', amount: '5%' },
    { title: '첫 구매 감사 쿠폰', amount: '10,000' },
    { title: '생일 축하 쿠폰', amount: '10,000' },
    { title: '전 상품', benefit: '무료 배송' },
    { title: 'Crew Only', benefit: '전용 상품 구매', lang: 'en' },
  ],
  tiers: [
    {
      name: 'RUNNER',
      requirement: '회원 가입 즉시',
      color: 'var(--color-off-white-100)',
      rewards: [
        { label: '5% 할인 쿠폰', frequency: '분기 별 1회 지급' },
        { label: '무료 반품 쿠폰 1장', frequency: '연 1회 지급' },
      ],
    },
    {
      name: 'ADVANCED',
      requirement: '구매 금액 30만원 이상',
      color: 'var(--hoka-yellow)',
      rewards: [
        { label: '7% 할인 쿠폰', frequency: '분기 별 1회 지급' },
        { label: '무료 반품 쿠폰 2장', frequency: '분기 별 1회 지급' },
      ],
    },
    {
      name: 'ELITE',
      requirement: '구매 금액 100만원 이상',
      color: 'var(--hoka-brand)',
      rewards: [
        { label: '10% 할인 쿠폰', frequency: '분기 별 1회 지급' },
        { label: '무료 반품 쿠폰 3장', frequency: '분기 별 1회 지급' },
        { label: '스페셜 래플 응모 기회 제공' },
      ],
    },
  ],
};

const styles = {
  campaign: css({
    '--section-space': 'clamp(96px, 100vw / 12, 160px)',
    '--event-cta-background': 'var(--hoka-brand)',
    '--event-cta-color': 'black',
    '--event-cta-hover': '#5bbfff',
    color: 'black.100',
    wordBreak: 'keep-all',
    overflowWrap: 'anywhere',
    _web: { '& .event-frame': { width: 'min(calc(100% - 96px), 1532px)' } },
    _mobile: { '--section-space': '72px' },
  }),
  hero: css({
    position: 'relative',
    isolation: 'isolate',
    aspectRatio: '1920 / 980',
    containerType: 'inline-size',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-end',
    color: 'white.0',
    _mobile: {
      aspectRatio: 'auto',
      height: 'clamp(390px, 110vw, 580px)',
      padding: '0 20px 36px',
      alignItems: 'flex-end',
      justifyContent: 'flex-start',
      _after: {
        content: '""',
        position: 'absolute',
        inset: '0',
        zIndex: '-1',
        background: 'linear-gradient(transparent 46%, rgba(0,0,0,.78))',
      },
    },
  }),
  photo: css({ objectFit: 'cover', zIndex: '-1', _mobile: { objectPosition: '77% top' } }),
  bird: css({
    position: 'absolute',
    height: 'auto',
    top: '6.633%',
    right: '3.385%',
    width: '9.224%',
    _mobile: { width: 'clamp(64px, 16%, 120px)', top: '24px', right: '20px' },
  }),
  welcome: css({
    fontSize: '4.0625cqw',
    fontWeight: '900',
    lineHeight: '0.96',
    letterSpacing: '0',
    _mobile: { fontSize: 'clamp(40px, 12cqw, 64px)' },
  }),
  welcomeDescription: css({
    fontSize: 'max(16px, 1.04167cqw)',
    fontWeight: '700',
    lineHeight: '1.5',
    letterSpacing: '-0.02em',
    _mobile: { fontSize: '16px' },
  }),
  koreanCopy: css({ _web: { fontFamily: koreanCopy } }),
  alignBaseline: css({ _web: { position: 'relative', bottom: '1px' } }),
  celebration: css({
    textStyle: 'en-wide-d3',
    minHeight: '70px',
    display: 'grid',
    alignItems: 'center',
    color: 'blue.100',
    _mobile: { textStyle: 'en-compact-h3B', minHeight: '0', textWrap: 'balance' },
  }),
  period: css({
    textStyle: 'en-wide-h6',
    minHeight: '38px',
    display: 'grid',
    alignItems: 'center',
    color: 'blue.100',
    _mobile: { textStyle: 'en-compact-h6', minHeight: '0' },
  }),
  heading: css({
    display: 'grid',
    alignItems: 'center',
    minHeight: '48px',
    fontWeight: '900',
    fontSize: '40px',
    lineHeight: '1',
    letterSpacing: '-0.02em',
    textAlign: 'center',
    textWrap: 'balance',
    _mobile: { fontSize: '24px', lineHeight: '1.2', minHeight: '0' },
  }),
  gifts: css({
    display: 'grid',
    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
    gap: '24px',
    listStyle: 'none',
    _mobile: { gridTemplateColumns: '1fr', width: 'min(100%, 680px)', alignSelf: 'center' },
  }),
  gift: css({
    display: 'grid',
    gridTemplateColumns: '45.093% minmax(0, 1fr)',
    alignItems: 'center',
    background: 'offWhite.100',
    color: 'black.100',
    containerType: 'inline-size',
    _mobile: { '@media (max-width: 559px)': { gridTemplateColumns: '1fr' } },
  }),
  giftImage: css({ width: '100%', height: 'auto' }),
  giftTitle: css({
    fontSize: 'clamp(22px, 4.25cqw, 32px)',
    fontWeight: '900',
    letterSpacing: '-0.02em',
    lineHeight: '1.2',
    _mobile: { fontSize: '22px' },
  }),
  giftPrefix: css({ letterSpacing: '0' }),
  giftBody: css({
    fontSize: 'clamp(16px, 2.66cqw, 20px)',
    lineHeight: '1.5',
    letterSpacing: '-0.02em',
    _web: { wordSpacing: '0.025em' },
    _mobile: { fontSize: '16px' },
  }),
  giftBenefit: css({
    fontSize: 'clamp(14px, 2.13cqw, 16px)',
    lineHeight: '1.5',
    letterSpacing: '-0.02em',
    _web: { wordSpacing: '0.025em' },
    _mobile: { fontSize: '14px' },
  }),
  benefitDivider: css({ paddingInline: '8px' }),
  signup: css({
    width: 'min(280px, 100%)',
    alignSelf: 'center',
    textStyle: 'ko-common-b4S',
    lineHeight: '1.3',
  }),
  disclosure: css({
    width: 'min(100%, 960px)',
    alignSelf: 'center',
    color: 'var(--notice-color, var(--color-black-50))',
    textAlign: 'left',
    '&[open]': {
      borderTop: '1px solid var(--notice-line, var(--color-black-40))',
      pt: '24px',
      gap: '24px',
    },
    '&:not([open]) > summary': { mx: 'auto' },
  }),
  toggle: css({
    textStyle: 'ko-common-b4S',
    lineHeight: '1.3',
    height: '0.6875em',
    textBoxTrim: 'trim-both',
    textBoxEdge: 'cap alphabetic',
    _web: { fontFamily: koreanCopy, textUnderlineOffset: '3px', textDecorationSkipInk: 'none' },
  }),
  giftNotes: css({ textStyle: 'ko-common-b6', _web: { fontFamily: koreanCopy } }),
  notes: css({
    textStyle: 'ko-common-b6',
    listStyle: 'none',
    _web: { fontFamily: koreanCopy },
    '& > li': { paddingLeft: '10px', textIndent: '-10px', _before: { content: '"- "' } },
  }),
  coupons: css({
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: '60px 24px',
    maxWidth: '1430.35px',
    width: '100%',
    mx: 'auto',
    listStyle: 'none',
    _mobile: { gap: '16px', maxWidth: '760px' },
  }),
  coupon: css({
    width: 'calc((100% - 48px) / 3)',
    aspectRatio: '460.78 / 209.09',
    position: 'relative',
    background: 'url("/images/events/membership/coupon-shape.png") center / 100% 100% no-repeat',
    containerType: 'inline-size',
    textAlign: 'center',
    color: 'white.0',
    _mobile: {
      width: 'min(100%, 380px)',
      '@media (min-width: 640px)': { width: 'calc((100% - 16px) / 2)' },
    },
  }),
  couponTitle: css({
    position: 'absolute',
    width: '100%',
    top: '19.61%',
    transform: 'translateY(-50%)',
    color: 'blue.100',
    fontSize: 'clamp(15px, 4.78cqw, 22px)',
    fontWeight: '600',
    lineHeight: '1',
    letterSpacing: '-0.02em',
    '&[lang="en"]': { fontWeight: '500', letterSpacing: '0' },
  }),
  couponValue: css({
    position: 'absolute',
    width: '100%',
    top: '51.89%',
    _web: { top: '52.25%' },
    transform: 'translateY(-50%)',
    fontSize: 'min(14.33cqw, 66px)',
    fontWeight: '700',
    lineHeight: '1',
    '&[lang="ko"]': {
      _web: { top: '50.93%' },
      fontSize: 'min(10.86cqw, 50px)',
      letterSpacing: '-0.02em',
      fontWeight: '800',
    },
  }),
  couponLogo: css({
    position: 'absolute',
    width: '28.355%',
    height: 'auto',
    top: '80.15%',
    left: '35.76%',
  }),
  tiers: css({
    display: 'grid',
    gridTemplateColumns: 'repeat(3,minmax(0,1fr))',
    gap: '25px',
    listStyle: 'none',
    _mobile: {
      gridTemplateColumns: '1fr',
      gap: '20px',
      width: 'min(100%, 494px)',
      alignSelf: 'center',
    },
  }),
  tier: css({
    background: 'black.10',
    borderRadius: '10px',
    overflow: 'hidden',
    containerType: 'inline-size',
  }),
  tierLogo: css({ width: '20.65cqw', height: 'auto' }),
  tierName: css({
    fontSize: 'min(8.1cqw, 40px)',
    fontWeight: '900',
    lineHeight: '1',
    _mobile: { fontSize: 'clamp(22px, 8cqw, 32px)' },
  }),
  requirement: css({
    fontSize: 'clamp(16px, 4.05cqw, 20px)',
    lineHeight: '1.5',
    fontWeight: '700',
    letterSpacing: '-0.02em',
    _web: { fontFamily: koreanCopy },
  }),
  reward: css({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '8px',
    background: 'black.100',
    minHeight: 'calc(100cqw * 104 / 494)',
    px: '6.7265%',
    position: 'relative',
    fontSize: 'clamp(16px, 4.05cqw, 20px)',
    fontWeight: '700',
    lineHeight: '1',
    letterSpacing: '-0.02em',
    '&::before, &::after': {
      content: '""',
      position: 'absolute',
      width: '16px',
      height: '16px',
      borderRadius: '50%',
      background: 'black.10',
      top: 'calc(50% - 8px)',
    },
    _before: { left: '-8px' },
    _after: { right: '-8px' },
    _web: { pb: '2px', wordSpacing: '0.015em' },
    _mobile: { minHeight: '72px', py: '12px', lineHeight: '1.2' },
  }),
  frequency: css({
    fontSize: 'clamp(12px,2.834cqw,14px)',
    fontWeight: '500',
    whiteSpace: 'nowrap',
    _web: { fontFamily: koreanCopy, wordSpacing: 'normal', pt: '2px', pr: '1px' },
  }),
};

function Notice({ titleId, children }: { titleId: string; children: ReactNode }) {
  return (
    <details data-disclosure="" className={styles.disclosure}>
      <summary data-disclosure-toggle="" aria-describedby={titleId} className={styles.toggle}>
        <span data-disclosure-label="closed">안내사항 보기</span>
        <span data-disclosure-label="open">안내사항 닫기</span>
      </summary>
      <div data-disclosure-panel="">{children}</div>
    </details>
  );
}

const benefitHeading = { id: 'membership-gifts', className: styles.heading };

const introCopy = { web: 'b2', mo: 'b4', className: styles.koreanCopy } as const;

/** 신규 크루 가입 혜택과 멤버십 등급별 혜택을 소개합니다. (Introduces welcome offers and benefits by membership tier.) */
export function MembershipEvent() {
  return (
    <article aria-labelledby="membership-title" className={styles.campaign}>
      <header className={styles.hero}>
        {/* 키비주얼과 혜택 이미지는 미리 압축한 WebP를 그대로 사용해 재압축을 피한다. */}
        <Image
          src={membership.photo}
          alt=""
          fill
          loading="eager"
          unoptimized
          className={styles.photo}
        />
        <Image
          src={`${imageRoot}/bird.png`}
          alt=""
          width={532}
          height={152}
          unoptimized
          className={styles.bird}
        />
        <ContentHeader
          width={{ base: '31.19792%', _mobile: '100%' }}
          gap={{ base: '1.66667cqw', _mobile: '16px' }}
          titleAs="h1"
          title={
            <>
              Welcome,
              <br />
              HOKA Crew!
            </>
          }
          titleProps={{ id: 'membership-title', lang: 'en', className: styles.welcome }}
          description="1월에만 누릴 수 있는 특별한 가입 혜택"
          descriptionProps={{
            className: cx(styles.welcomeDescription, styles.koreanCopy, styles.alignBaseline),
          }}
        />
      </header>

      <Box
        bg="black.100"
        color="white.0"
        css={{
          '--notice-color': 'var(--color-black-20)',
          '--notice-line': 'rgb(255 255 255 / 50%)',
        }}
      >
        <ContentSection
          className="event-frame"
          textAlign="center"
          py={{ base: 'clamp(112px, 9.375vw, 180px)', _mobile: '80px' }}
          gap={{ base: '32px', _mobile: '20px' }}
          title="Grand Opening Celebration"
          headerProps={{
            gap: { base: '32px', _mobile: '20px' },
            titleProps: { lang: 'en', className: styles.celebration },
            description: membership.period,
            descriptionProps: { className: styles.period },
          }}
        >
          <Typography as="p" {...introCopy}>
            호카 코리아 공식 온라인 스토어 오픈!
            <br />
            <Typography web="b2S" mo="b4S" className={styles.koreanCopy}>
              1월 신규 크루만을 위한 특별한 선물
            </Typography>
          </Typography>
        </ContentSection>
        <ContentSection
          as="section"
          className="event-frame"
          pb="var(--section-space)"
          gap={{ base: '40px', _mobile: '28px' }}
          title="1월, 신규 크루만을 위한 혜택"
          headerProps={{ titleProps: benefitHeading }}
          footer={
            <Notice titleId={benefitHeading.id}>
              <Stack gap="21px" className={styles.giftNotes}>
                <div>
                  <strong>등급 부스팅 안내사항</strong>
                  <ul className={styles.notes}>
                    <li>
                      2027년 1월 1일부터 1월 31일까지 호카 공식 온라인 스토어에 신규 가입한 고객을
                      대상으로 합니다.
                    </li>
                    <li>
                      가입 즉시 ADVANCED 등급이 부여되며, 7% 할인 쿠폰과 무료 반품 쿠폰 2장이
                      제공됩니다.
                    </li>
                    <li>
                      멤버십 등급 유지 기간은 1년이며, 유지 기간 종료 후 등급별 구매 금액 기준을
                      충족하지 않을 경우 등급이 하향 조정됩니다.
                    </li>
                  </ul>
                </div>
                <div>
                  <strong>A/S 1만원 쿠폰 안내사항</strong>
                  <ul className={styles.notes}>
                    <li>
                      2027년 1월 1일부터 1월 31일까지 호카 공식 온라인 스토어에 가입한 고객을
                      대상으로 합니다.
                    </li>
                    <li>
                      2027년 1월 1일부터 1월 31일까지 접수 된 A/S건이 유상 수선으로 판정될 경우 수선
                      비용에서 1만원이 자동 할인됩니다.
                    </li>
                    <li>
                      별도의 쿠폰 적용 절차 없이 혜택이 제공되며, 할인 후 발생하는 차액은 A/S
                      센터에서 결제하시면 됩니다.
                    </li>
                    <li>
                      호카 공식 스토어(온라인·오프라인)에서 구매한 정품에 한해 적용되며, 2027년 이전
                      구매 제품도 혜택을 받으실 수 있습니다.
                    </li>
                    <li>가품 및 병행수입 제품은 A/S가 불가합니다.</li>
                    <li>
                      <strong>접수 상세 :</strong> 1:1 문의 게시판에서 문의유형 [A/S 1만원 혜택 접수
                      전용] 선택 후 구매 증빙 자료 첨부 시 접수 완료
                      <br />
                      (구매 증빙은 1:1 문의 게시판 접수 시 첨부파일에 이미지 등록 필요(27년 이전
                      구매 내역 캡처본(ex.네이버 결제 내역 등) or 호카 정품워런티 캡처본)
                    </li>
                  </ul>
                </div>
              </Stack>
            </Notice>
          }
        >
          <ul className={styles.gifts}>
            {membership.gifts.map((gift) => (
              <li key={gift.title} className={styles.gift}>
                <Image
                  src={gift.image}
                  width={680}
                  height={680}
                  alt=""
                  className={styles.giftImage}
                  unoptimized
                />
                <Stack gap="12px" padding={{ base: '20px 3% 20px 7.73%', _mobile: '20px' }}>
                  <ContentHeader
                    titleAs="h3"
                    title={
                      <>
                        {gift.titlePrefix && (
                          <span lang="en" className={styles.giftPrefix}>
                            {gift.titlePrefix}
                          </span>
                        )}
                        {gift.title}
                      </>
                    }
                    titleProps={{
                      className: cx(styles.giftTitle, !gift.titlePrefix && styles.alignBaseline),
                    }}
                    gap="12px"
                    description={
                      <>
                        호카 공식 온라인스토어 가입 즉시
                        <br />
                        <span lang="en" className={styles.giftPrefix}>
                          {gift.descriptionPrefix}
                        </span>
                        {gift.description}
                      </>
                    }
                    descriptionProps={{ className: cx(styles.giftBody, styles.alignBaseline) }}
                  />
                  {gift.benefit && (
                    <Typography as="p" className={styles.giftBenefit}>
                      <strong>혜택</strong>
                      <span className={styles.benefitDivider}>|</span>
                      {gift.benefit}
                    </Typography>
                  )}
                </Stack>
              </li>
            ))}
          </ul>
          <a href={membership.signupUrl} className={`event-cta ${styles.signup}`}>
            회원가입 바로가기
          </a>
        </ContentSection>
      </Box>

      <Box bg="black.10">
        <ContentSection
          as="section"
          className="event-frame"
          py="var(--section-space)"
          gap={{ base: '40px', _mobile: '28px' }}
          title="가입만 해도 누릴 수 있는 5가지 혜택"
          headerProps={{ titleProps: { id: 'membership-coupons', className: styles.heading } }}
        >
          <Stack gap={{ base: '60px', _mobile: '32px' }}>
            <ul className={styles.coupons}>
              {membership.coupons.map((coupon) => (
                <li key={coupon.title} className={styles.coupon}>
                  <Typography as="p" lang={coupon.lang} className={styles.couponTitle}>
                    {coupon.title}
                  </Typography>
                  <Typography
                    as="p"
                    lang={coupon.amount ? 'en' : 'ko'}
                    className={styles.couponValue}
                  >
                    {coupon.amount ?? coupon.benefit}
                  </Typography>
                  <Image
                    src={`${imageRoot}/coupon-logo.png`}
                    alt="MEMBERSHIP"
                    width={523}
                    height={64}
                    sizes="131px"
                    className={styles.couponLogo}
                  />
                </li>
              ))}
            </ul>
            <Notice titleId="membership-coupons">
              <Stack gap="16px">
                <Typography as="strong" variant="b4B">
                  안내사항
                </Typography>
                <ul className={styles.notes}>
                  <li>
                    <strong>멤버 전용 상품 구매</strong> : 호카 멤버십 회원에 한해 멤버 전용 상품을
                    구매하실 수 있습니다.
                  </li>
                  <li>
                    <strong>무료 배송</strong> : 호카 멤버십 회원에게 전 상품 무료 배송 혜택이
                    제공됩니다.
                  </li>
                  <li>
                    <strong>신규 가입 5% 할인 쿠폰</strong> : 회원가입 즉시 발급되며, 발급일로부터
                    1년간 사용 가능합니다. 최초 가입 시 1회에 한해 지급되며, 재가입 시에는 지급되지
                    않습니다.
                  </li>
                  <li>
                    <strong>첫 구매 감사 1만원 쿠폰</strong> : 첫 구매 확정 후 24시간 이내에
                    발급되며, 발급일로부터 3개월간 사용 가능합니다. 최초 1회에 한해 지급됩니다.
                  </li>
                  <li>
                    <strong>생일 축하 1만원 쿠폰</strong> : 생일 당일 발급되며, 발급일로부터 6개월간
                    사용 가능합니다.
                  </li>
                  <li>
                    <strong>카카오톡 채널 친구 추가 5천원 쿠폰</strong> : 호카 공식 카카오톡 채널
                    친구 추가 시 발급되며, 발급일로부터 6개월간 사용 가능합니다. 최초 1회에 한해
                    지급됩니다.
                  </li>
                </ul>
              </Stack>
            </Notice>
          </Stack>
        </ContentSection>
      </Box>

      <ContentSection
        as="section"
        className="event-frame"
        py="var(--section-space)"
        gap={{ base: '40px', _mobile: '28px' }}
        title="호카와 함께할수록 더 커지는 혜택"
        headerProps={{
          textAlign: 'center',
          gap: { base: '24px', _mobile: '16px' },
          titleProps: { id: 'membership-tiers', className: cx(styles.heading, styles.koreanCopy) },
          description: (
            <>
              최근 1년간의 구매 내역을 반영하여
              <br />
              매월 3일 새로운 멤버십 등급이 산정됩니다.
            </>
          ),
          descriptionProps: introCopy,
        }}
      >
        <Stack gap={{ base: '60px', _mobile: '32px' }}>
          <ul className={styles.tiers}>
            {membership.tiers.map((tier) => (
              <li key={tier.name} className={styles.tier} style={{ color: tier.color }}>
                <Flex
                  as="header"
                  justifyContent="space-between"
                  alignItems="start"
                  gap="4px"
                  color="black.100"
                  style={{ backgroundColor: tier.color }}
                  px="5.668%"
                  pt="5.061%"
                  pb="4.656%"
                >
                  <ContentHeader
                    titleAs="h3"
                    gap="12px"
                    title={tier.name}
                    titleProps={{ lang: 'en', className: styles.tierName }}
                    description={tier.requirement}
                    descriptionProps={{ className: styles.requirement }}
                  />
                  <Image
                    src={`${imageRoot}/tier-logo.png`}
                    alt="MEMBERSHIP"
                    width={408}
                    height={158}
                    sizes="102px"
                    className={styles.tierLogo}
                  />
                </Flex>
                <Stack as="ul" listStyleType="none" gap="16px" px="4.8583%" py="8.0972%">
                  {tier.rewards.map((reward) => (
                    <li key={reward.label} className={styles.reward}>
                      {reward.label}
                      {reward.frequency && (
                        <Typography className={styles.frequency}>{reward.frequency}</Typography>
                      )}
                    </li>
                  ))}
                </Stack>
              </li>
            ))}
          </ul>
          <Notice titleId="membership-tiers">
            <Stack gap="16px">
              <Typography as="strong" variant="b4B">
                안내사항
              </Typography>
              <ul className={styles.notes}>
                <li>
                  회원 등급은 매월 3일, 전월 말일을 기준으로 최근 1년 간의 구매 확정 건에 대한 결제
                  금액을 기준으로 산정됩니다.
                </li>
                <li>구매 금액은 쿠폰 할인 적용 후 실제 결제한 금액을 기준으로 산정됩니다.</li>
                <li>
                  등급 산정 이후 반품이 발생한 경우, 해당 반품 금액은 구매 금액에서 차감 반영됩니다.
                </li>
                <li>등급 쿠폰은 분기별 3일에 발행됩니다. (1, 4, 7, 10월)</li>
                <li>
                  쿠폰 유효기간 및 세부 사용조건은 쿠폰 별로 상이할 수 있으므로 반드시 각 쿠폰
                  유의사항에서 확인 부탁드립니다.
                </li>
              </ul>
            </Stack>
          </Notice>
        </Stack>
      </ContentSection>
    </article>
  );
}
