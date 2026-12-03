import Image, { getImageProps } from 'next/image';

import { css, cx } from 'styled-system/css';

import type { OurImpact } from '@/app/our-impact/ourImpact.data';

const handheld = '@media (max-width: 767px)';

const portraitHero = '(max-width: 991px)';

const heroSizes = '(min-width: 1025px) and (max-width: 1199px) 1200px, 100vw';

const storySizes =
  '(max-width: 767px) 100vw, (min-width: 1025px) and (max-width: 1199px) 600px, 50vw';

const cardSizes =
  '(max-width: 767px) calc(100vw - 32px), (min-width: 1920px) 752px, (min-width: 1440px) calc((100vw - 304px) / 2), (min-width: 1200px) calc((100vw - 232px) / 2), (min-width: 1025px) 584px, calc((100vw - 160px) / 2)';

const styles = {
  impact: css({
    '--impact-gutter': '72px',
    color: 'black',
    fontFamily: 'en',
    '@media (min-width: 1080px)': { '--impact-gutter': '108px' },
    '@media (min-width: 1440px)': { '--impact-gutter': '144px' },
    '@media (min-width: 1920px)': { '--impact-gutter': '192px' },
    [handheld]: { '--impact-gutter': '16px' },
  }),
  contentWidth: css({
    w: 'full',
    maxW: '1905px',
    mx: 'auto',
    px: 'var(--impact-gutter)',
  }),
  hero: css({
    position: 'relative',
    isolation: 'isolate',
    display: 'flex',
    alignItems: 'center',
    minH: '56.25vw',
    color: 'white',
    bg: '#484439',
    '@media (max-width: 991px)': { minH: 'calc(100vw * 16 / 9)' },
    '@media (min-width: 1025px) and (max-width: 1199px)': { minH: '675px' },
  }),
  heroImage: css({
    position: 'absolute',
    inset: 0,
    zIndex: -1,
    w: 'full',
    h: 'full',
    objectFit: 'cover',
    objectPosition: 'left top',
  }),
  heroContent: css({
    pt: '16px',
    '@media (min-width: 1080px)': { w: '41.6667%' },
  }),
  title: css({
    fontSize: '52px',
    lineHeight: '48px',
    fontWeight: '700',
    '& + p': { mt: '24px' },
    '@media (max-width: 319px)': { fontSize: '48px' },
  }),
  intro: css({
    fontSize: '22px',
    lineHeight: '28px',
    fontWeight: '500',
    [handheld]: { fontSize: '20.5px' },
  }),
  actions: css({
    display: 'flex',
    flexWrap: 'wrap',
    gap: '22px',
    mt: '24px',
    py: '10px',
    [handheld]: { flexDirection: 'column', gap: '26px', py: '8px' },
  }),
  heroLink: css({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
    minH: '44px',
    w: '180px',
    maxW: 'full',
    px: '12px',
    border: '1px solid #2a2a38',
    borderRadius: '4px',
    bg: '#f7f7f9',
    color: '#2a2a38',
    fontSize: '12px',
    lineHeight: '18px',
    fontWeight: '700',
    _hover: { bg: '#e5e5e8' },
    _focusVisible: { outline: '2px solid #0077b8', outlineOffset: '2px' },
    [handheld]: { w: '297px', '& + &': { ml: '-4px' } },
  }),
  story: css({
    display: 'grid',
    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
    gridTemplateAreas: '"image copy"',
    bg: '#f7f7f9',
    [handheld]: { gridTemplateColumns: 'minmax(0, 1fr)', gridTemplateAreas: '"image" "copy"' },
  }),
  storyReverse: css({
    '@media (min-width: 768px)': { gridTemplateAreas: '"copy image"' },
  }),
  storyImage: css({
    gridArea: 'image',
    position: 'relative',
    aspectRatio: '9 / 10',
  }),
  storyCopy: css({
    gridArea: 'copy',
    display: 'flex',
    alignItems: 'center',
    minH: '100%',
    px: '10%',
    fontSize: '21px',
    lineHeight: '28px',
    fontWeight: '300',
    [handheld]: { aspectRatio: '9 / 10', px: '5%', py: '40px', fontSize: '22px' },
  }),
  storyParagraphs: css({
    pb: '2px',
    '& > p + p': { mt: '28px' },
  }),
  reportAndTopics: css({ bg: '#ebebeb' }),
  report: css({
    py: '150px',
    px: '15%',
    fontSize: '29px',
    lineHeight: '36px',
    fontWeight: '500',
    [handheld]: { px: '11%', fontSize: '18px', fontWeight: '600' },
  }),
  reportLink: css({
    color: '#0077b8',
    _hover: { textDecoration: 'underline' },
    _focusVisible: { outline: '2px solid #0077b8', outlineOffset: '2px' },
  }),
  topics: css({
    display: 'grid',
    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
    columnGap: '16px',
    pt: '80px',
    pb: '80px',
    [handheld]: { gridTemplateColumns: 'minmax(0, 1fr)', rowGap: '16px', pb: '96px' },
  }),
  topic: css({ textAlign: 'center' }),
  topicImage: css({
    position: 'relative',
    aspectRatio: '1 / 1',
  }),
  topicTitle: css({
    w: '93px',
    mt: '16px',
    mx: 'auto',
    fontSize: '24px',
    lineHeight: '28px',
    fontWeight: '500',
    '[data-impact-topic]:first-child &': { w: '80px' },
    [handheld]: { w: 'full', mt: '12px', '[data-impact-topic]:first-child &': { w: 'full' } },
  }),
  topicLink: css({
    display: 'inline-block',
    mt: '16px',
    color: 'black',
    fontSize: '14px',
    lineHeight: '21px',
    fontWeight: '500',
    _hover: { textDecoration: 'underline' },
    _focusVisible: { outline: '2px solid #0077b8', outlineOffset: '3px' },
  }),
};

function ImpactHero({ impact }: { impact: OurImpact }) {
  const { hero, intro, title, topics } = impact;
  const { props: desktop } = getImageProps({
    ...hero.desktop,
    alt: '',
    sizes: heroSizes,
    fetchPriority: 'high',
    className: styles.heroImage,
  });
  const { props: mobile } = getImageProps({ ...hero.mobile, alt: '', sizes: '100vw' });

  return (
    <header className={styles.hero}>
      <picture>
        <source
          media={portraitHero}
          srcSet={mobile.srcSet}
          sizes="100vw"
          width={hero.mobile.width}
          height={hero.mobile.height}
        />
        {/* getImageProps supplies the Next.js optimized image within this art-directed picture. */}
        <img {...desktop} />
      </picture>
      <div className={styles.contentWidth}>
        <div className={styles.heroContent}>
          <a href={topics[0].href}>
            <h1 className={styles.title}>{title}</h1>
            <p className={styles.intro}>{intro}</p>
          </a>
          <div className={styles.actions}>
            {topics.map((topic) => (
              <a key={topic.href} className={styles.heroLink} href={topic.href}>
                {topic.title}
              </a>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}

/** 공식 Our Impact 캠페인 본문과 관련 페이지 링크를 표시합니다. (Displays the official Our Impact campaign content and related links.) */
export function OurImpactContent({ impact }: { impact: OurImpact }) {
  return (
    <article className={styles.impact} lang="en" aria-label="Our Impact">
      <ImpactHero impact={impact} />

      {impact.stories.map((story) => (
        <div
          className={cx(styles.story, story.desktopImage === 'right' && styles.storyReverse)}
          key={story.image.src}
        >
          <div className={styles.storyImage}>
            <Image {...story.image} fill sizes={storySizes} />
          </div>
          <div className={styles.storyCopy}>
            <div className={styles.storyParagraphs}>
              {story.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      ))}

      <div className={styles.reportAndTopics}>
        <p className={styles.report}>
          {impact.report.introduction}{' '}
          <a
            className={styles.reportLink}
            href={impact.report.link.href}
            target="_blank"
            rel="noreferrer"
          >
            {impact.report.link.label}
          </a>{' '}
          {impact.report.conclusion}
        </p>
        <div className={cx(styles.contentWidth, styles.topics)}>
          {impact.topics.map((topic) => (
            <section className={styles.topic} data-impact-topic key={topic.href}>
              <div className={styles.topicImage}>
                <Image {...topic.image} fill sizes={cardSizes} />
              </div>
              <h2 className={styles.topicTitle}>{topic.title}</h2>
              <a
                className={styles.topicLink}
                href={topic.href}
                aria-label={`Learn More: ${topic.title}`}
              >
                Learn More
              </a>
            </section>
          ))}
        </div>
      </div>
    </article>
  );
}
