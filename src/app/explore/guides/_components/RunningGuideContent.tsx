import Image from 'next/image';
import Link from 'next/link';

import { cx } from 'styled-system/css';

import { Typography } from '@/components/common/atoms/Typography';

import { guideFactLabels, type RunningGuide } from '@/app/explore/guides/running-guides.data';

import { runningGuideStyles as styles } from './running-guide.recipe';
import { RunningGuideHeroImage } from './RunningGuideHeroImage';

const defaultProductLinks = ['women', 'men'] as const;

const productLinkLabels = {
  women: '여성 보러가기',
  men: '남성 보러가기',
};

/**
 * [ 개발팀 바인딩 ] 라우트가 가이드 문구·유형·상품별 비교 표시 자료를 전달합니다.
 * 상품 데이터가 노출할 성별 링크를 관리하며, 빈 배열이면 이동 없이 표시합니다.
 * CTA는 퍼블리싱용 활동·성별 목록 링크입니다. 상품 연동 시 카탈로그 소유자가 상품별 실제 목적지를 전달합니다.
 */
/** 로드·트레일 러닝화 가이드와 유형별 상품 비교를 표시합니다. (Displays a running shoe guide and comparisons by shoe type.) */
export function RunningGuideContent({ guide }: { guide: RunningGuide }) {
  const { activity, groups } = guide;
  const trail = activity === 'trail-running';
  const catalogRows = [groups.slice(0, 2), groups.slice(2)].filter((row) => row.length > 0);
  const listingHref = `/products?activity=${activity}`;

  return (
    <main className={styles.main}>
      <section
        aria-labelledby="guide-title"
        className={styles.hero}
        data-trail={trail || undefined}
      >
        <div className={styles.heroCopy}>
          <div className={styles.heroTitles}>
            <Typography as="p" web="h7" mo="b3B">
              {guide.label}
            </Typography>
            <Typography
              as="h1"
              id="guide-title"
              language="en"
              lang="en"
              web="d3"
              mo="h4B"
              className={styles.heroTitle}
            >
              {guide.title}
            </Typography>
          </div>
          <Typography as="p" web="b1" mo="b6" className={styles.lineBreaks}>
            {guide.introduction}
          </Typography>
        </div>
        <RunningGuideHeroImage
          desktopImage={guide.desktopImage}
          mobileImage={guide.mobileImage}
          heroAlt={guide.heroAlt}
        />
      </section>

      <section
        aria-labelledby="guide-types"
        className={styles.types}
        data-trail={trail || undefined}
      >
        <div className={styles.typesInner}>
          <Typography as="h2" id="guide-types" web="h1B" mo="h5B" className={styles.typesTitle}>
            {guide.typesTitle}
          </Typography>
          <div className={styles.purposes}>
            {guide.purposes.map((purpose) => (
              <div
                key={purpose.label}
                className={styles.purpose}
                data-paired={purpose.groups.length > 1 || undefined}
              >
                <Typography as="p" web="h10" mo="b4B" className={styles.purposeLabel}>
                  {purpose.label}
                </Typography>
                <div
                  className={cx(
                    styles.purposeEntries,
                    purpose.groups.length > 1 && styles.pairedPurposeEntries,
                  )}
                >
                  {groups
                    .filter(({ id }) => purpose.groups.includes(id))
                    .map((group) => (
                      <div key={group.id} className={styles.purposeEntry}>
                        <Typography as="p" web="h4" mo="h6">
                          {group.shoeType}
                        </Typography>
                        <Typography as="p" web="b2" mo="b4" className={styles.typeDescription}>
                          {group.summary}
                        </Typography>
                      </div>
                    ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className={styles.groups} data-trail={trail || undefined}>
        {catalogRows.map((row) => (
          <div key={row[0].id} className={styles.groupRow}>
            {row.map((group) => (
              <section
                key={group.id}
                aria-labelledby={`guide-${group.id}`}
                className={styles.group}
                data-group={group.id}
                data-columns={group.products.length}
              >
                <header className={styles.groupHeader}>
                  <Typography
                    as="h2"
                    id={`guide-${group.id}`}
                    language="en"
                    lang="en"
                    web="h1B"
                    mo="h3B"
                  >
                    {group.title}
                  </Typography>
                  <Typography
                    as="p"
                    web="b3"
                    mo="b5"
                    className={cx(
                      styles.groupDescription,
                      trail && group.id === 'race' && styles.trailRaceDescription,
                    )}
                  >
                    {group.description}{' '}
                    <Typography
                      as="span"
                      web="b3B"
                      mo={group.mobileTypeRegular ? 'b5' : 'b5B'}
                      className={cx(
                        styles.groupType,
                        group.id === 'daily-trail' && styles.trailDailyGroupType,
                      )}
                    >
                      {group.shoeType}
                    </Typography>
                  </Typography>
                </header>
                <div className={styles.carousel}>
                  {group.products.map((product) => (
                    <article key={product.name} className={styles.product}>
                      <div className={styles.productCard}>
                        <div className={styles.productMedia}>
                          <Image
                            src={`/images/running-guides/${product.image}`}
                            alt={product.comingSoon ? '출시 예정' : ''}
                            fill
                            sizes={
                              group.products.length === 1
                                ? '(max-width: 1024px) calc(100vw - 32px), 298px'
                                : '298px'
                            }
                            className={cx(
                              styles.productImage,
                              !product.comingSoon &&
                                product.imageHasBackdrop &&
                                styles.catalogImage,
                              product.comingSoon === 'silhouette' && styles.productSilhouette,
                            )}
                          />
                          {product.comingSoon === 'silhouette' && (
                            <Typography
                              as="span"
                              language="en"
                              web="h8B"
                              mo="h8B"
                              aria-hidden
                              className={styles.comingSoonLabel}
                            >
                              COMING SOON
                            </Typography>
                          )}
                        </div>
                        <div className={styles.productSummary}>
                          <Typography as="h3" language="en" web="h8B" mo="h6B">
                            {product.name}
                          </Typography>
                          <Typography as="p" web="b4" mo="b6" className={styles.lineBreaks}>
                            {product.description}
                          </Typography>
                          <div className={styles.productActions}>
                            {(product.links ?? defaultProductLinks).map((gender) => (
                              <Link
                                key={gender}
                                href={`${listingHref}&gender=${gender}`}
                                className={styles.productLink}
                              >
                                <Typography web="b4S" mo="b6S">
                                  {productLinkLabels[gender]}
                                </Typography>
                              </Link>
                            ))}
                          </div>
                        </div>
                      </div>
                      <dl className={styles.facts}>
                        {[...product.facts, product.weight, product.drop].map((value, index) => (
                          <div key={guideFactLabels[index]} className={styles.fact}>
                            <Typography as="dt" web="b6" mo="b8" className={styles.factLabel}>
                              {guideFactLabels[index]}
                            </Typography>
                            <Typography as="dd" web="b4" mo="b6">
                              {value}
                            </Typography>
                          </div>
                        ))}
                      </dl>
                    </article>
                  ))}
                </div>
              </section>
            ))}
          </div>
        ))}
      </div>
    </main>
  );
}
