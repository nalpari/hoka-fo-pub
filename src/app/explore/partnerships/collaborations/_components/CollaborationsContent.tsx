'use client';

import Image from 'next/image';
import Link from 'next/link';

import { type CSSProperties, useSyncExternalStore } from 'react';
import { usePlatform } from '@/context/platform';

import { css } from 'styled-system/css';

import { Typography } from '@/components/common/atoms/Typography';

import {
  Carousel,
  CarouselControls,
  CarouselViewport,
} from '@/components/common/molecules/Carousel/Carousel';

import type {
  CollaborationArchive,
  CollaborationCampaign,
  CollaborationProduct,
} from '@/app/explore/partnerships/collaborations/collaborations.data';

const styles = {
  main: css({
    '--collaboration-gutter': '48px',
    '--collaboration-content': '1532px',
    overflowX: 'clip',
    bg: 'white',
    color: 'var(--color-text-primary)',
    _mobile: { '--collaboration-gutter': '16px' },
  }),
  inner: css({
    width: 'min(var(--collaboration-content), 100% - var(--collaboration-gutter) * 2)',
    mx: 'auto',
  }),
  title: css({
    pt: '72px',
    pb: '4px',
    _mobile: { pt: '42px', pb: '8px' },
  }),
  navigation: css({
    position: 'sticky',
    top: 'var(--layout-site-header-height)',
    zIndex: 2,
    bg: 'white',
    mb: '52px',
    _mobile: { position: 'static', mb: '8px' },
  }),
  navigationList: css({
    display: 'flex',
    gap: '8px',
    py: '20px',
    listStyle: 'none',
    overflowX: 'auto',
    scrollbarWidth: 'none',
    _mobile: { gap: '6px', py: '16px' },
  }),
  navigationLink: css({
    display: 'inline-flex',
    alignItems: 'center',
    px: '16px',
    minH: '36px',
    whiteSpace: 'nowrap',
    borderRadius: '50px',
    bg: '#F7F7F9',
    '&[aria-current]': { bg: 'black', color: 'white' },
    _focusVisible: { outline: '2px solid currentColor', outlineOffset: '-3px' },
    _mobile: { minH: '30px', px: '14px' },
  }),
  campaign: css({
    display: 'grid',
    gridTemplateAreas: '"info info info" "first product second"',
    gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
    columnGap: '16px',
    rowGap: '48px',
    pb: '96px',
    scrollMarginTop: 'calc(var(--layout-site-header-height) + 76px + 16px)',
    _mobile: {
      gridTemplateAreas: '"first" "second" "info" "product"',
      gridTemplateColumns: 'minmax(0, 1fr)',
      rowGap: '8px',
      pb: '72px',
      scrollMarginTop: 'var(--layout-site-header-height)',
    },
  }),
  campaignInfo: css({
    gridArea: 'info',
    display: 'grid',
    alignContent: 'start',
    justifyItems: 'start',
    gap: '32px',
    _mobile: { gap: '24px', pt: '8px', pb: '32px' },
  }),
  campaignCopy: css({
    display: 'grid',
    gap: '16px',
    _mobile: { gap: '12px' },
  }),
  description: css({ maxWidth: 'var(--collaboration-description-width)' }),
  english: css({
    fontFamily: 'en',
    letterSpacing: '0',
  }),
  collectionLink: css({
    display: 'grid',
    _focusVisible: { outline: '2px solid currentColor', outlineOffset: '3px' },
  }),
  collection: css({
    textDecoration: 'underline',
    textUnderlineOffset: '2px',
    _web: { textBoxTrim: 'trim-both', textBoxEdge: 'cap alphabetic' },
  }),
  campaignPhoto: css({
    display: 'block',
    width: '100%',
    height: 'auto',
    aspectRatio: '500 / 560',
    objectFit: 'cover',
    _mobile: { width: 'calc(100% + 32px)', maxW: 'none', mx: '-16px' },
  }),
  firstPhoto: css({ gridArea: 'first' }),
  secondPhoto: css({ gridArea: 'second' }),
  product: css({
    gridArea: 'product',
    display: 'grid',
    gridTemplateRows: 'minmax(0, 1fr) auto',
    minW: '0',
    position: 'relative',
    aspectRatio: '500 / 560',
    bg: '#F7F7F9',
    _mobile: { display: 'block', aspectRatio: 'auto', bg: 'transparent' },
  }),
  productViewport: css({
    height: '100%',
    _mobile: { height: 'auto' },
  }),
  productSlideWidth: css({ _mobile: { width: 'min(253px, 100%)!' } }),
  productGap: css({
    _mobile: { '& .swiper-slide + .swiper-slide': { marginInlineStart: '10px' } },
  }),
  productSlide: css({
    display: 'grid',
    width: '100%',
    height: '100%',
    gridTemplateRows: 'minmax(0, 1fr) auto',
    justifyItems: 'center',
    alignItems: 'end',
    pb: '12px',
    _mobile: { gridTemplateRows: 'auto auto', gap: '12px', pb: '0', justifyItems: 'start' },
  }),
  productPhoto: css({
    display: 'grid',
    placeItems: 'center',
    width: '100%',
    height: '100%',
    minH: 0,
    _mobile: { aspectRatio: '1', bg: '#F7F7F9' },
  }),
  productImage: css({
    display: 'block',
    width: '88.2%',
    height: 'auto',
    maxH: '100%',
    minH: 0,
    objectFit: 'contain',
    alignSelf: 'center',
    mixBlendMode: 'multiply',
  }),
  productControls: css({
    justifyContent: 'center',
    pb: '24px',
    _mobile: { display: 'none' },
  }),
  archive: css({
    display: 'grid',
    gap: '40px',
    pb: '96px',
    scrollMarginTop: 'calc(var(--layout-site-header-height) + 76px + 16px)',
    _mobile: { gap: '14px', pb: '72px', scrollMarginTop: 'var(--layout-site-header-height)' },
  }),
  archiveHeader: css({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  }),
  archiveControls: css({ _mobile: { display: 'none' } }),
  archiveSlide: css({
    width: 'min(500px, (100% - 32px) / 3)!',
    pr: '16px',
    boxSizing: 'content-box',
    '&:last-child': { pr: '0' },
    _mobile: { width: 'min(253px, 100%)!', pr: '0' },
  }),
  archiveItem: css({
    display: 'grid',
    gap: '16px',
    _mobile: { gap: '8px' },
  }),
  archiveImage: css({
    display: 'block',
    width: '100%',
    height: 'auto',
  }),
};

const campaignPhotoSizes =
  '(max-width: 1200px) 357px, (max-width: 1628px) calc((100vw - 128px) / 3), 500px';

function subscribeToHash(onChange: () => void) {
  window.addEventListener('hashchange', onChange);
  return () => window.removeEventListener('hashchange', onChange);
}

function currentHash() {
  return window.location.hash.slice(1);
}

function CollaborationNavigation({ campaigns }: { campaigns: readonly CollaborationCampaign[] }) {
  const hash = useSyncExternalStore(subscribeToHash, currentHash, () => '');
  const destinations = [
    ...campaigns.map(({ id, partner }) => ({ id, name: partner })),
    { id: 'archive', name: 'Archive' },
  ];
  const selectedId = destinations.find(({ id }) => id === hash)?.id ?? destinations[0].id;

  return (
    <nav aria-label="협업 컬렉션" className={styles.navigation}>
      <ul className={`${styles.inner} ${styles.navigationList}`}>
        {destinations.map(({ id, name }) => (
          <li key={id}>
            <a
              aria-current={selectedId === id ? 'location' : undefined}
              className={styles.navigationLink}
              href={`#${id}`}
            >
              <Typography variant="b4" mo={selectedId === id ? 'b8B' : 'b8'} language="en">
                {name}
              </Typography>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function CampaignProducts({
  products,
  partner,
}: {
  products: readonly CollaborationProduct[];
  partner: string;
}) {
  const platform = usePlatform();
  const mobile = platform === 'mobile';

  return (
    <div aria-label={`${partner} 상품`} className={styles.product} role="group">
      <Carousel itemCount={products.length}>
        <CarouselViewport
          className={`${styles.productViewport} ${styles.productGap}`}
          freeMode={mobile}
          mode={platform}
          mobileItemGutter={0}
          showScrollbar={false}
          slideClassName={styles.productSlideWidth}
        >
          {products.map(({ desktopImage, mobileImage, name }) => (
            <div className={styles.productSlide} key={desktopImage}>
              <div className={styles.productPhoto}>
                <Image
                  alt=""
                  className={styles.productImage}
                  width={441}
                  height={358}
                  sizes={mobile ? '223px' : campaignPhotoSizes}
                  src={mobile ? mobileImage : desktopImage}
                />
              </div>
              <Typography web="h10B" mo="h8B" language="en">
                {name}
              </Typography>
            </div>
          ))}
        </CarouselViewport>
        <CarouselControls className={styles.productControls} iconSize={40} />
      </Carousel>
    </div>
  );
}

function CampaignSection({
  campaign,
  showCollectionButton,
}: {
  campaign: CollaborationCampaign;
  showCollectionButton: boolean;
}) {
  const mobile = usePlatform() === 'mobile';
  const { collectionHref, description, descriptionWidth, id, partner, photos, products } = campaign;
  const [firstPhoto, secondPhoto] = photos;
  const photoSizes = mobile ? '100vw' : campaignPhotoSizes;
  const headingId = `${id}-title`;
  return (
    <section aria-labelledby={headingId} className={styles.campaign} id={id}>
      <div className={styles.campaignInfo}>
        <div className={styles.campaignCopy}>
          <Typography as="h2" id={headingId} web="h1B" mo="h7B" language="en">
            HOKA x {partner}
          </Typography>
          <Typography
            as="p"
            className={styles.description}
            language="ko"
            style={
              { '--collaboration-description-width': `${descriptionWidth}px` } as CSSProperties
            }
            variant="b4"
          >
            {description.split(/([A-Za-z]+)/).map((part, index) =>
              index % 2 === 0 ? (
                part
              ) : (
                <span className={styles.english} key={index} lang="en">
                  {part}
                </span>
              ),
            )}
          </Typography>
        </div>
        {showCollectionButton && (
          <Link className={styles.collectionLink} href={collectionHref}>
            <Typography className={styles.collection} web="b4M" mo="b6M">
              컬렉션 보러가기
            </Typography>
          </Link>
        )}
      </div>
      <Image
        alt=""
        className={`${styles.campaignPhoto} ${styles.firstPhoto}`}
        width={mobile ? 375 : 500}
        height={mobile ? 420 : 560}
        sizes={photoSizes}
        src={mobile ? firstPhoto.mobileImage : firstPhoto.desktopImage}
      />
      <Image
        alt=""
        className={`${styles.campaignPhoto} ${styles.secondPhoto}`}
        width={mobile ? 375 : 500}
        height={mobile ? 420 : 560}
        sizes={photoSizes}
        src={mobile ? secondPhoto.mobileImage : secondPhoto.desktopImage}
      />
      <CampaignProducts partner={partner} products={products} />
    </section>
  );
}

function CollaborationArchiveList({ archives }: { archives: readonly CollaborationArchive[] }) {
  const platform = usePlatform();
  const isMobile = platform === 'mobile';
  const items = isMobile ? archives.filter(({ mobile }) => mobile !== false) : archives;

  return (
    <section aria-labelledby="archive-title" className={styles.archive} id="archive">
      <Carousel itemCount={items.length}>
        <div className={styles.archiveHeader}>
          <Typography as="h2" id="archive-title" web="h1B" mo="h7B" language="en">
            Archive
          </Typography>
          <CarouselControls className={styles.archiveControls} />
        </div>
        <CarouselViewport
          mode={platform}
          showScrollbar={false}
          slideClassName={styles.archiveSlide}
        >
          {items.map(({ desktopImage, id, mobileImage, name }) => (
            <figure className={styles.archiveItem} key={id}>
              <Image
                alt=""
                className={styles.archiveImage}
                width={500}
                height={666}
                sizes={isMobile ? '253px' : campaignPhotoSizes}
                src={isMobile ? mobileImage : desktopImage}
              />
              <Typography as="figcaption" web="b3" mo="b6" language="en">
                {name}
              </Typography>
            </figure>
          ))}
        </CarouselViewport>
      </Carousel>
    </section>
  );
}

type CollaborationsContentProps = {
  campaigns: readonly CollaborationCampaign[];
  archives: readonly CollaborationArchive[];
  /** 컬렉션 CTA 표시 여부입니다. 기본값은 true입니다. */
  showCollectionButton?: boolean;
};

/**
 * 협업 캠페인과 이전 컬렉션을 표시합니다. (Displays collaboration campaigns and their archive.)
 *
 * [ 개발팀 바인딩 ] 라우트가 고정 캠페인·제품·아카이브 표시 데이터를 전달합니다.
 * 운영 연결 시 라우트에서 캠페인 ID, 제품, collectionHref와 사진·상품·Archive 항목별
 * desktopImage, mobileImage를 준비합니다. 화면은 현재 플랫폼의 이미지 경로를 선택합니다.
 * CTA가 보이는 상태에서는 collectionHref로 이동합니다. 확인용 fixture는 공통 기획전 목록을 엽니다.
 */
export function CollaborationsContent({
  campaigns,
  archives,
  showCollectionButton = true,
}: CollaborationsContentProps) {
  return (
    <main className={styles.main} data-collaborations-page>
      <div className={`${styles.inner} ${styles.title}`}>
        <Typography as="h1" web="h1B" mo="h5B" language="en">
          Collaborations
        </Typography>
      </div>
      <CollaborationNavigation campaigns={campaigns} />
      <div className={styles.inner}>
        {campaigns.map((campaign) => (
          <CampaignSection
            campaign={campaign}
            key={campaign.id}
            showCollectionButton={showCollectionButton}
          />
        ))}
        <CollaborationArchiveList archives={archives} />
      </div>
    </main>
  );
}
