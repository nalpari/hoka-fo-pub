import Image from 'next/image';

import { Suspense } from 'react';

import { Bondi10LoginAction, Bondi10Notification } from './Bondi10Notification';
import { Bondi10Video } from './Bondi10Video';

const benefitArtSizes = '(max-width: 1024px) 210px, (min-width: 1920px) 370px, 20vw';

/** 본디10 발매 영상, 멤버십 혜택과 알림 신청을 표시합니다. (Displays the Bondi 10 release video, membership benefits and notification action.) */
export function Bondi10Event({
  campaignId,
  releaseDate,
  releaseLabel,
}: {
  campaignId: string;
  releaseDate: string;
  releaseLabel: string;
}) {
  return (
    <article className="event-campaign event-campaign--bondi-10" aria-labelledby="bondi-10-title">
      <header>
        <Bondi10Video />
        <div className="bondi-announcement d_grid justify-items_center ta_center px_16px gap_48px mobile:gap_32px py_96px mobile:py_72px">
          <div className="bondi-announcement-copy d_grid justify-items_center ta_center gap_32px mobile:gap_20px">
            <p className="bondi-kicker ff_ko fw_700">모든 기준을 다시 쓰다.</p>
            <h1 className="fw_900" id="bondi-10-title" lang="en">
              BONDI 10
              <br />
              COMING SOON
            </h1>
            <p className="bondi-release ff_ko fw_700">
              <time className="ff_en ls_0" dateTime={releaseDate} lang="en">
                {releaseLabel}
              </time>{' '}
              발매 예정
            </p>
          </div>
          <Suspense fallback={<Bondi10LoginAction />}>
            <Bondi10Notification campaignId={campaignId} />
          </Suspense>
        </div>
      </header>

      <section
        className="bondi-benefits py_96px mobile:py_72px"
        aria-labelledby="bondi-benefits-title"
      >
        <div className="event-frame bondi-benefits-content d_grid gap_40px">
          <header className="bondi-benefits-heading d_grid justify-items_center ta_center gap_12px">
            <p className="d_grid ac_center fw_700" lang="en">
              HOKA Crew Benefits
            </p>
            <h2 className="d_grid ac_center ff_ko fw_900" id="bondi-benefits-title">
              호카 멤버십 혜택
            </h2>
            <p className="d_grid ac_center ff_ko fw_400">
              지금 호카 멤버십에 가입하고 혜택을 누려보세요.
            </p>
          </header>
          <ul className="bondi-benefit-list d_grid p_0 li-s_none gap_24px mobile:gap_16px">
            <li className="bondi-benefit-card pos_relative d_grid ac_start bx-s_border-box bg_white.0 gap_24px mobile:gap_16px">
              <h3 className="fw_900" lang="en">
                Welcome!
                <br />
                Coupon
              </h3>
              <p className="ff_ko fw_700">신규 가입 할인 쿠폰</p>
              <Image
                className="bondi-welcome-art pos_absolute d_block h_auto"
                src="/images/events/bondi-10/welcome.webp"
                width={357}
                height={200}
                alt="신규 가입 7% 할인 쿠폰"
                sizes={benefitArtSizes}
              />
            </li>
            <li className="bondi-benefit-card pos_relative d_grid ac_start bx-s_border-box bg_white.0 gap_24px mobile:gap_16px">
              <h3 className="fw_900" lang="en">
                Free
                <br />
                Shipping
              </h3>
              <p className="ff_ko fw_700">무료 배송 혜택</p>
              <Image
                className="bondi-shipping-art pos_absolute d_block h_auto"
                src="/images/events/bondi-10/shipping.webp"
                width={367}
                height={280}
                alt=""
                sizes={benefitArtSizes}
              />
            </li>
            <li className="bondi-benefit-card pos_relative d_grid ac_start bx-s_border-box bg_white.0 gap_24px mobile:gap_16px">
              <h3 className="fw_900" lang="en">
                Special
                <br />
                Coupons
              </h3>
              <p className="ff_ko fw_700">첫 구매 감사 쿠폰, 생일 축하 쿠폰</p>
              <Image
                className="bondi-thank-you-art pos_absolute d_block h_auto"
                src="/images/events/bondi-10/thank-you.webp"
                width={316}
                height={195}
                alt="첫 구매 감사 10,000원 쿠폰"
                sizes={benefitArtSizes}
              />
              <Image
                className="bondi-birthday-art pos_absolute d_block h_auto"
                src="/images/events/bondi-10/birthday.webp"
                width={312}
                height={186}
                alt="생일 축하 10,000원 쿠폰"
                sizes={benefitArtSizes}
              />
            </li>
          </ul>
        </div>
      </section>
    </article>
  );
}
