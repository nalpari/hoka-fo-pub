import Image, { getImageProps } from 'next/image';
import Link from 'next/link';

import { css } from 'styled-system/css';
import { Stack } from 'styled-system/jsx';

import { CrewWeekCarousel, type CrewWeekDay, LetsFlyKoreaTabs } from './LetsFlyKoreaControls';

const imageRoot = '/images/events/lets-fly-korea';

const allProductsUrl = 'https://hokakorea.co.kr/collection/EX2612280000011';

const styles = {
  allProductsLink: css({
    alignSelf: 'center',
    position: 'relative',
    color: 'var(--event-highlight)',
    textStyle: 'ko-common-b1S',
    fontFamily: 'var(--font-pretendard), var(--font-family-base)',
    lineHeight: '1.3',
    textBoxTrim: 'trim-both',
    textBoxEdge: 'cap alphabetic',
    textDecoration: 'underline',
    textUnderlineOffset: '0.15em',
    textDecorationSkipInk: 'none',
    _mobile: { fontSize: 'body.20' },
    _focusVisible: { outlineOffset: '6px' },
    _after: { content: '""', position: 'absolute', inset: '-15px 0' },
  }),
};

const crewWeekDays: readonly CrewWeekDay[] = [
  {
    id: 'day-1',
    label: 'DAY 1',
    title: 'The Road',
    date: '2027-01-04',
    dateLabel: '1.4 Mon',
    image: `${imageRoot}/crew-day-1.webp`,
    notificationState: 'open',
  },
  {
    id: 'day-2',
    label: 'DAY 2',
    title: 'The Trail',
    date: '2027-01-05',
    dateLabel: '1.5 Tue',
    image: `${imageRoot}/crew-day-2.webp`,
    notificationState: 'open',
  },
  {
    id: 'day-3',
    label: 'DAY 3',
    title: 'The Gore-Tex',
    date: '2027-01-06',
    dateLabel: '1.6 Wed',
    image: `${imageRoot}/crew-day-3.webp`,
    notificationState: 'open',
  },
  {
    id: 'day-4',
    label: 'DAY 4',
    title: 'The Everyday',
    date: '2027-01-07',
    dateLabel: '1.7 Thu',
    image: `${imageRoot}/crew-day-4.webp`,
    notificationState: 'open',
  },
  {
    id: 'day-5',
    label: 'DAY 5',
    title: 'The Collaboration',
    date: '2027-01-08',
    dateLabel: '1.8 Fri',
    image: `${imageRoot}/crew-day-5.webp`,
    notificationState: 'open',
  },
];

const cover = {
  width: 1920,
  sizes: '(max-width: 1200px) 1200px, 100vw',
  alt: '',
};

const benefit = {
  width: 340,
  height: 340,
  mobileHeight: 280,
  sizes: '(max-width: 1200px) 244px, (max-width: 1628px) calc((100vw - 120px) * 0.225465), 340px',
  alt: '',
};

const shopping = {
  width: 495,
  height: 495,
  mobileHeight: 280,
  sizes: '(max-width: 1200px) 352px, (max-width: 1628px) calc((100vw - 144px) / 3), 495px',
};

const artwork = {
  hero: {
    ...cover,
    desktopImage: 'hero-pc.webp',
    mobileImage: 'hero-mo.webp',
    height: 840,
    mobileHeight: 480,
  },
  intro: {
    ...cover,
    desktopImage: 'intro.webp',
    mobileImage: 'intro-mo.webp',
    height: 592,
    mobileHeight: 599,
  },
  coupon: {
    ...benefit,
    desktopImage: 'benefit-coupon-pc.webp',
    mobileImage: 'benefit-coupon-mo.webp',
  },
  service: {
    ...benefit,
    desktopImage: 'benefit-service-pc.webp',
    mobileImage: 'benefit-service-mo.webp',
  },
  gift: {
    ...shopping,
    desktopImage: 'shopping-gift.webp',
    mobileImage: 'shopping-gift-mo.webp',
    alt: '흰색과 검정색 HOKA 트레일 러닝 캡',
  },
  returns: {
    ...shopping,
    desktopImage: 'shopping-returns.webp',
    mobileImage: 'shopping-returns-mo.webp',
    alt: '',
  },
  bag: {
    ...shopping,
    desktopImage: 'shopping-bag.webp',
    mobileImage: 'shopping-bag-mo.webp',
    alt: '파란색 HOKA 쇼핑백',
  },
};

function CampaignPicture({ name }: { name: keyof typeof artwork }) {
  const { desktopImage, mobileImage, width, height, mobileHeight, sizes, alt } = artwork[name];
  const isCover = name === 'hero' || name === 'intro';
  const mobileWidth = isCover ? 375 : 343;
  const { props: mobile } = getImageProps({
    src: `${imageRoot}/${mobileImage}`,
    alt,
    width: mobileWidth,
    height: mobileHeight,
    sizes: isCover ? '100vw' : 'calc(100vw - 32px)',
  });

  return (
    <picture className={isCover ? 'event-cover' : 'event-art'}>
      <source
        media="(max-width: 1024px)"
        srcSet={mobile.srcSet ?? mobile.src}
        sizes={mobile.sizes}
        width={mobileWidth}
        height={mobileHeight}
      />
      <Image
        src={`${imageRoot}/${desktopImage}`}
        width={width}
        height={height}
        alt={alt}
        sizes={sizes}
        className={isCover ? undefined : 'd_block w_100% h_auto'}
        loading={name === 'hero' ? 'eager' : 'lazy'}
        fetchPriority={name === 'hero' ? 'high' : undefined}
      />
    </picture>
  );
}

/** 공식몰 오픈 혜택과 날짜별 크루 위크를 표시합니다. (Displays the store opening benefits and Crew Week schedule.) */
export function LetsFlyKoreaEvent() {
  return (
    <article
      className="event-campaign event-campaign--lets-fly-korea"
      aria-labelledby="lets-fly-korea-title"
    >
      <header className="event-opening pos_relative">
        <div className="event-hero pos_relative">
          <CampaignPicture name="hero" />
          <h1 className="fw_900 pos_absolute" id="lets-fly-korea-title" lang="en">
            Let’s
            <br />
            fly
            <br />
            Korea
          </h1>
          <Image
            className="event-bird pos_absolute h_auto"
            src="/images/events/lets-fly-korea/bird.svg"
            width={178}
            height={52}
            alt=""
          />
          <Image
            className="event-logo pos_absolute h_auto"
            src="/images/events/lets-fly-korea/hoka.svg"
            width={219}
            height={60}
            alt="HOKA"
          />
          <span className="event-stamp pos_absolute" lang="en">
            01.01 GRAND OPEN
          </span>
          <span className="event-country pos_absolute" lang="en">
            HOKA KOREA
          </span>
        </div>
        <div className="event-intro pos_relative d_grid">
          <CampaignPicture name="intro" />
          <div className="event-story d_grid">
            <p>
              더 높이, 더 멀리.
              <br />
              한계를 넘어온 <span lang="en">HOKA</span>가 한국에서 새로운 여정을 시작합니다.
            </p>
            <p>
              <span lang="en">2027</span>년 <span lang="en">1</span>월 <span lang="en">1</span>일,
              <br className="event-mobile-break" /> 새롭게 문을 여는 <span lang="en">HOKA</span>{' '}
              공식 온라인 스토어.
              <br />
              호카의 혁신적인 제품 라인업과 새로운 멤버십,
              <br />
              그리고 오픈을 기념하는 특별한 혜택을 만나보세요.
            </p>
          </div>
          <div className="event-celebration d_grid gap_32px mobile:gap_16px">
            <h2 className="fw_900" lang="en">
              Grand Opening
              <br className="event-mobile-break" /> Celebration
            </h2>
            <p className="event-period fw_700" lang="en">
              2027.01.01 – 01.31
            </p>
            <p>
              <span lang="en">HOKA</span> 공식 온라인 스토어의 새로운 시작을 기념하여
              <br />
              1월 한 달간 특별한 혜택을 선보입니다.
            </p>
          </div>
        </div>
      </header>
      <LetsFlyKoreaTabs />

      <div className="event-frame event-sections d_grid">
        <section className="event-section d_grid" aria-labelledby="crew-benefit-title">
          <h2 className="event-heading fw_900" id="crew-benefit-title" lang="en">
            HOKA Crew
            <br />
            Benefit
          </h2>
          <div className="event-benefits d_grid">
            <article className="event-benefit d_grid ac_start">
              <CampaignPicture name="coupon" />
              <div className="event-copy d_grid gap_24px">
                <div className="event-description d_grid">
                  <h3 className="fw_900">등급 부스팅 혜택</h3>
                  <p>
                    호카 공식 온라인스토어 가입 즉시
                    <br />
                    <span lang="en">ADVANCED</span> 등급을 부여해드립니다.
                  </p>
                  <p className="event-reward">
                    <strong>혜택</strong> | 7% 할인 쿠폰, 무료 반품 쿠폰 2장 지급
                  </p>
                </div>
                <Link className="event-cta" href="/signup">
                  회원가입 바로가기
                </Link>
              </div>
              <div className="event-note">
                <p>
                  <strong>유의사항</strong> | 호카 멤버십 등급 유지 기간은 1년입니다.
                  <br className="event-mobile-break" /> 1년 뒤 구매 금액 충족 미달 시 등급은 하향
                  조정됩니다.
                </p>
              </div>
            </article>
            <article className="event-benefit d_grid ac_start">
              <CampaignPicture name="service" />
              <div className="event-copy d_grid gap_24px">
                <div className="event-description d_grid">
                  <h3 className="fw_900">
                    <span lang="en">A/S 1</span>만원 혜택
                  </h3>
                  <p>
                    호카 공식 온라인스토어 가입 즉시
                    <br />
                    <span lang="en">A/S 1</span>만원 혜택을 제공해드립니다.
                  </p>
                </div>
                <Link className="event-cta" href="/signup">
                  회원가입 바로가기
                </Link>
              </div>
              <div className="event-note d_grid">
                <p>
                  <strong>사용방법</strong> | 1.1~1.31까지 A/S 접수 시, 유상 수선으로 판별 되면
                  <br className="event-mobile-break" /> 자동 1만원 할인 적용 후 추가 차액 A/S 센터
                  결제 진행
                </p>
                <p>
                  <strong>접수 상세</strong> | 1:1 문의 게시판에서 문의유형 [A/S 1만원 혜택 접수
                  전용]<span className="event-pc-break"> </span>선택 후 구매 증빙 자료 첨부 시 접수
                  완료
                </p>
                <p>
                  <strong>적용대상상품</strong> | 호카 공식 온라인스토어 구매 건,
                  <br className="event-mobile-break" /> 2027년 이전 구매한 호카 정품
                </p>
                <p>
                  <strong>유의사항</strong> | 가품 및 병행수입은 혜택 적용 불가.
                  <br className="event-mobile-break" /> 구매 증빙은 1:1
                  <span className="event-mobile-break"> </span>문의 게시판 접수 시 첨부파일에 이미지
                  등록 필요.
                  <br className="event-mobile-break" /> (27년 이전 구매 내역 캡처본(ex. 네이버 결제
                  내역 등)
                  <br className="event-mobile-break" /> or 호카 정품워런티 캡처본)
                </p>
              </div>
            </article>
          </div>
        </section>
        <section className="event-section d_grid" aria-labelledby="shopping-benefits-title">
          <h2 className="event-heading fw_900" id="shopping-benefits-title" lang="en">
            Shopping
            <br />
            Benefits
          </h2>
          <div className="event-shopping d_grid">
            <article className="d_grid ac_start">
              <CampaignPicture name="gift" />
              <div className="event-copy d_grid gap_24px">
                <div className="event-description d_grid">
                  <h3 className="fw_900">
                    <span lang="en">HOKA</span> 트레일 러닝 캡 증정
                  </h3>
                  <p>
                    호카 공식 온라인스토어에서 구매하신 크루들에게
                    <br />
                    <span lang="en">HOKA</span> 트레일 러닝 캡{' '}
                    <span className="event-price">
                      *판매가 <span lang="en">59,900</span>원
                    </span>
                    을<br />
                    선착순으로 증정해드립니다.
                  </p>
                </div>
                <Link className="event-cta" href="/products?category=hats">
                  상품 바로가기
                </Link>
                <div className="event-note">
                  <p>
                    <strong>내용</strong> | 실결제금액 기준 25만원 이상 구매 시 증정. 선착순
                    3,000명(컬러 랜덤)
                  </p>
                  <p>
                    <strong>적용기간</strong> | <span lang="en">27. 1. 1 - 27. 1. 13</span>
                  </p>
                </div>
              </div>
            </article>
            <article className="d_grid ac_start">
              <CampaignPicture name="returns" />
              <div className="event-description d_grid">
                <h3 className="fw_900">무료 반품</h3>
                <p>
                  호카 공식 온라인스토어에서 주문 시,
                  <br />
                  무료 반품 혜택을 제공해드립니다.
                </p>
              </div>
            </article>
            <article className="d_grid ac_start">
              <CampaignPicture name="bag" />
              <div className="event-description d_grid">
                <h3 className="fw_900">쇼핑백 증정</h3>
                <p>
                  호카 공식 온라인스토어에서 주문 시,
                  <br />
                  쇼핑백을 함께 제공해드립니다.
                </p>
              </div>
            </article>
          </div>
        </section>
        <section className="event-section d_grid" aria-labelledby="crew-week-title">
          <header className="event-week-heading d_grid gap_24px">
            <h2 className="fw_900" id="crew-week-title" lang="en">
              HOKA Crew Week :<br />
              The First <small className="d_inline-block fw_700">1.4 Mon - 1.8 Fri</small>
            </h2>
            <div className="event-week-summary d_grid">
              <h3 className="fw_900">호카 크루 위크 사전 안내</h3>
              <p>
                호카 공식 온라인스토어 그랜드 오픈을 기념하여
                <br className="event-mobile-break" /> 단 5일간, 호카 크루 위크를
                <br className="event-pc-break" /> 진행합니다.
                <br className="event-mobile-break" /> 호카의 크루가 되어 매일 달라지는 혜택을
                누려보세요.
              </p>
            </div>
          </header>
          <Stack gap="72px">
            <CrewWeekCarousel days={crewWeekDays} />
            <a className={styles.allProductsLink} href={allProductsUrl}>
              전체 상품 보러가기
            </a>
          </Stack>
        </section>
      </div>
    </article>
  );
}
