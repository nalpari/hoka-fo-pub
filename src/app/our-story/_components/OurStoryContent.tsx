'use client';

import { getImageProps } from 'next/image';

import { type CSSProperties, type ReactNode, useEffect, useRef, useState } from 'react';

import { css, cx } from 'styled-system/css';

import type { OurStory, Placement, StoryLayer, StoryPhoto } from '@/app/our-story/ourStory.data';

const mobile = '@media (max-width: 768px)';

const reducedMotion = '@media (prefers-reduced-motion: reduce)';

const assetRoot = '/images/our-story/';

const styles = {
  story: css({
    position: 'relative',
    '--story-unit': '1vw',
    height: 'calc(883vw - var(--story-offset, 138px))',
    overflow: 'clip',
    bg: 'white',
    color: '#2a2a38',
    fontFamily: 'en',
    // The scene uses the shared site's minimum desktop canvas between 1025px and 1199px.
    '@media (min-width: 1025px) and (max-width: 1199px)': {
      '--story-unit': '1cqw',
      containerType: 'inline-size',
      height: 'calc(8.83 * max(100vw, var(--layout-web-min-width)) - var(--story-offset, 138px))',
    },
    [mobile]: { height: 'calc(4116vw + 3px - var(--story-offset, 102px))' },
    [reducedMotion]: {
      display: 'grid',
      gap: '24px',
      p: '24px',
      height: 'auto',
    },
  }),
  srOnly: css({
    position: 'absolute',
    width: '1px',
    height: '1px',
    overflow: 'hidden',
    clipPath: 'inset(50%)',
    whiteSpace: 'nowrap',
  }),
  layer: css({
    position: 'absolute',
    left: 'calc(var(--story-unit) * var(--desktop-x))',
    top: 'calc(var(--story-unit) * var(--desktop-y) - var(--story-offset, 138px))',
    width: 'calc(var(--story-unit) * var(--desktop-width))',
    transform: 'translateY(calc(var(--story-scroll, 0px) * (1 - var(--desktop-depth))))',
    [mobile]: {
      left: 'calc(var(--story-unit) * var(--mobile-x))',
      top: 'calc(var(--story-unit) * var(--mobile-y) - var(--story-offset, 102px))',
      width: 'calc(var(--story-unit) * var(--mobile-width))',
      transform: 'translateY(calc(var(--story-scroll, 0px) * (1 - var(--mobile-depth))))',
    },
    [reducedMotion]: {
      position: 'relative',
      left: 'auto',
      top: 'auto',
      width: 'min(100%, 740px)',
      mx: 'auto',
      transform: 'none',
    },
  }),
  desktopOnly: css({ [mobile]: { display: 'none' } }),
  mobileOnly: css({
    display: 'none',
    [mobile]: {
      display: 'inline-block',
      transform: 'scaleX(var(--story-copy-fit, 1))',
      transformOrigin: 'left',
    },
    [reducedMotion]: { transform: 'none' },
  }),
  lines: css({ whiteSpace: 'pre', [reducedMotion]: { whiteSpace: 'pre-line' } }),
  image: css({ display: 'block', width: '100%', height: 'auto' }),
  loading: css({
    position: 'absolute',
    inset: '0 0 auto',
    zIndex: 3,
    pointerEvents: 'none',
    transition: 'opacity 1.3s ease',
    '[data-story-ready] &': { opacity: 0 },
    [reducedMotion]: { display: 'none' },
  }),
  rounded: css({
    overflow: 'hidden',
    borderRadius: '2%',
    [mobile]: { borderRadius: '5%' },
  }),
  leftRound: css({
    overflow: 'hidden',
    borderStartStartRadius: '2%',
    borderEndStartRadius: '2%',
    [mobile]: { borderStartStartRadius: '5%', borderEndStartRadius: '5%' },
  }),
  rightRound: css({
    overflow: 'hidden',
    borderStartEndRadius: '2%',
    borderEndEndRadius: '2%',
    [mobile]: { borderStartEndRadius: '5%', borderEndEndRadius: '5%' },
  }),
  jump: css({ borderEndEndRadius: '7.3px' }),
  video: css({
    aspectRatio: '948 / 1166',
    width: '100%',
    display: 'block',
    bg: '#152632',
  }),
  videoButton: css({
    position: 'absolute',
    right: '10px',
    bottom: '10px',
    display: 'grid',
    placeItems: 'center',
    width: '28px',
    height: '28px',
    borderRadius: '50%',
    border: 0,
    bg: 'black',
    color: 'white',
    cursor: 'pointer',
    _focusVisible: { outline: '2px solid white', outlineOffset: '2px' },
    _before: {
      content: '""',
      width: '0',
      height: '0',
      borderStyle: 'solid',
      borderWidth: '5px 0 5px 8px',
      borderColor: 'transparent transparent transparent white',
    },
    '&[aria-label="Pause video"]::before': {
      width: '9px',
      height: '11px',
      borderWidth: '0 3px',
      borderColor: 'white',
    },
  }),
  optimism: css({
    textAlign: 'center',
    color: 'black',
    fontSize: 'calc(2.3 * var(--story-unit))',
    fontWeight: '500',
    lineHeight: 'calc(2.6 * var(--story-unit))',
    [mobile]: {
      fontSize: 'calc(8.83 * var(--story-unit))',
      lineHeight: 'calc(9.43 * var(--story-unit))',
      letterSpacing: 'calc(0.34 * var(--story-unit))',
    },
    [reducedMotion]: { fontSize: '32px', lineHeight: '1.15' },
  }),
  optimismArtwork: css({
    width: '83.33%',
    mx: 'auto',
    mt: 'calc(0.37 * var(--story-unit))',
    [mobile]: { width: '91%', mt: 'calc(0.18 * var(--story-unit))' },
    [reducedMotion]: { width: 'min(85%, 320px)', mt: '8px' },
  }),
  mountain: css({ overflow: 'hidden' }),
  gradient: css({
    position: 'absolute',
    top: 0,
    left: '-10%',
    width: '100%',
    opacity: '0.95',
    transform: 'translateX(var(--gradient-x, -80%))',
    [mobile]: {
      top: 0,
      left: 0,
      height: '100%',
      transform: 'translateY(calc(var(--gradient-y, 0) * var(--story-unit)))',
    },
    [reducedMotion]: { display: 'none' },
  }),
  maskArtwork: css({ width: '100%', height: '100%', objectFit: 'fill' }),
  origins: css({
    color: 'white',
    fontSize: 'calc(1.65 * var(--story-unit))',
    lineHeight: 'calc(1.9 * var(--story-unit))',
    fontWeight: '500',
    '& > p:not(:last-child)': { mb: '16px' },
    [mobile]: {
      '--story-copy-fit': '0.93',
      fontSize: 'calc(6.67 * var(--story-unit))',
      lineHeight: 'calc(7.33 * var(--story-unit))',
      '& > p:not(:last-child)': { mb: '5.33px' },
    },
    [reducedMotion]: { color: '#2a2a38', fontSize: '20px', lineHeight: '1.25' },
  }),
  originsSecond: css({
    paddingLeft: 'calc(9 * var(--story-unit))',
    paddingTop: 'calc(1.2 * var(--story-unit))',
    [mobile]: { paddingLeft: '0', paddingTop: 'calc(6.07 * var(--story-unit))' },
    [reducedMotion]: { padding: '16px 0 0' },
  }),
  true: css({
    paddingLeft: 'calc(27 * var(--story-unit))',
    paddingTop: 'calc(1.2 * var(--story-unit))',
    fontSize: 'calc(2.3 * var(--story-unit))',
    lineHeight: 'calc(3.05 * var(--story-unit))',
    [mobile]: {
      paddingLeft: '0',
      paddingTop: 'calc(9 * var(--story-unit))',
      fontSize: 'calc(8.67 * var(--story-unit))',
      lineHeight: 'calc(7.33 * var(--story-unit))',
    },
    [reducedMotion]: { padding: '16px 0 0', fontSize: '28px' },
  }),
  pursuits: css({
    fontSize: 'calc(1.69 * var(--story-unit))',
    lineHeight: 'calc(2 * var(--story-unit))',
    [mobile]: {
      '--story-copy-fit': '0.89',
      fontSize: 'calc(6.56 * var(--story-unit))',
      lineHeight: 'calc(7.52 * var(--story-unit))',
    },
    [reducedMotion]: { fontSize: '20px', lineHeight: '1.25' },
  }),
  alsoTrue: css({
    fontSize: 'calc(2.31 * var(--story-unit))',
    lineHeight: 'calc(1.46 * var(--story-unit))',
    fontWeight: '500',
    mt: 'calc(4.31 * var(--story-unit))',
    paddingLeft: 'calc(23.85 * var(--story-unit))',
    [mobile]: {
      fontSize: 'calc(8.8 * var(--story-unit))',
      lineHeight: 'calc(1.52 * var(--story-unit))',
      mt: 'calc(13.28 * var(--story-unit))',
      paddingLeft: '0',
    },
    [reducedMotion]: { fontSize: '28px', mt: '16px', paddingLeft: '0' },
  }),
  today: css({
    color: 'black',
    fontSize: 'calc(2.42 * var(--story-unit))',
    fontWeight: '600',
    lineHeight: 'calc(3.63 * var(--story-unit))',
    [mobile]: {
      fontSize: 'calc(11 * var(--story-unit))',
      lineHeight: 'calc(16.5 * var(--story-unit))',
    },
    [reducedMotion]: { fontSize: '28px' },
  }),
  todayCopy: css({
    fontSize: 'calc(1.38 * var(--story-unit))',
    lineHeight: 'calc(1.85 * var(--story-unit))',
    fontWeight: '400',
    paddingTop: 'calc(2.55 * var(--story-unit))',
    [mobile]: {
      '--story-copy-fit': '0.86',
      fontSize: 'calc(6.4 * var(--story-unit))',
      lineHeight: 'calc(7.67 * var(--story-unit))',
      paddingTop: 'calc(7.73 * var(--story-unit))',
    },
    [reducedMotion]: { fontSize: '20px', lineHeight: '1.25', paddingTop: '8px' },
  }),
  closing: css({
    fontSize: 'calc(1.62 * var(--story-unit))',
    lineHeight: 'calc(1.9 * var(--story-unit))',
    '& > p + p': { mt: 'calc(1.9 * var(--story-unit))' },
    [mobile]: {
      '--story-copy-fit': '0.96',
      fontSize: 'calc(6.53 * var(--story-unit))',
      lineHeight: 'calc(7.35 * var(--story-unit))',
      '& > p + p': { mt: 'calc(7.35 * var(--story-unit))' },
    },
    [reducedMotion]: { fontSize: '20px', lineHeight: '1.25', '& > p + p': { mt: '16px' } },
  }),
  gear: css({
    fontWeight: '500',
    [mobile]: { fontSize: 'calc(7 * var(--story-unit))' },
    [reducedMotion]: { fontSize: '22px' },
  }),
  zoom: css({
    overflow: 'hidden',
    [mobile]: { borderRadius: '5%' },
    '& img': {
      transform: 'scale(var(--story-hands-scale, 1))',
      [reducedMotion]: { transform: 'none' },
    },
  }),
  reveal: css({
    transition: 'opacity 1.3s ease',
    '&[data-story-visible="false"]': { opacity: 0 },
    [reducedMotion]: { transition: 'none', '&[data-story-visible="false"]': { opacity: 1 } },
  }),
  revealMobile: css({
    '@media (min-width: 769px)': { '&[data-story-visible="false"]': { opacity: 1 } },
  }),
  shoe: css({ transitionDuration: '1.8s' }),
  fadeOnEnter: css({
    transition: 'opacity 1.3s ease',
    '&[data-story-visible="true"]': { opacity: 0 },
    [reducedMotion]: { transition: 'none', '&[data-story-visible="true"]': { opacity: 1 } },
  }),
  bridge: css({
    '& img': { height: '290px' },
    '@media (max-width: 1024px)': { '& img': { height: '480px' } },
    '@media (min-width: 1440px)': { '& img': { height: '10px' } },
    '@media (min-width: 1800px)': { '& img': { height: '100px' } },
    '@media (min-width: 2100px)': { '& img': { height: '10px' } },
    [mobile]: { zIndex: 0 },
    [reducedMotion]: { display: 'none' },
  }),
  starburst: css({ zIndex: 1, [reducedMotion]: { display: 'none' } }),
  logo: css({ zIndex: 2 }),
};

function layerStyle({ desktop, mobile: handheld = desktop }: StoryLayer): CSSProperties {
  function variables(prefix: string, { x, y, width, depth }: Placement) {
    return {
      [`--${prefix}-x`]: x,
      [`--${prefix}-y`]: y,
      [`--${prefix}-width`]: width,
      [`--${prefix}-depth`]: depth,
    };
  }

  return { ...variables('desktop', desktop), ...variables('mobile', handheld) };
}

function Layer({
  placement,
  className,
  children,
  effect,
}: {
  placement: StoryLayer;
  className?: string;
  children: ReactNode;
  effect?: 'mountain' | 'zoom';
}) {
  return (
    <div
      className={cx(styles.layer, className)}
      data-story-effect={effect}
      style={layerStyle(placement)}
    >
      {children}
    </div>
  );
}

function Art({
  image,
  mobileImage,
  alt = '',
  sizes,
  mobileSizes = sizes,
  className,
  eager = false,
}: Pick<StoryPhoto, 'image' | 'mobileImage' | 'alt' | 'eager'> & {
  sizes: string;
  mobileSizes?: string;
  className?: string;
}) {
  const { file, ...dimensions } = image;
  const { props } = getImageProps({
    ...dimensions,
    src: assetRoot + file,
    alt,
    sizes,
    className: cx(styles.image, className),
    loading: eager ? 'eager' : 'lazy',
  });

  const handheld = mobileImage
    ? getImageProps({
        src: assetRoot + mobileImage.file,
        width: mobileImage.width,
        height: mobileImage.height,
        alt,
        sizes: mobileSizes,
      }).props
    : undefined;

  return (
    <picture>
      {handheld && (
        <source
          media="(max-width: 768px)"
          srcSet={handheld.srcSet}
          sizes={mobileSizes}
          width={mobileImage?.width}
          height={mobileImage?.height}
        />
      )}
      {/* getImageProps supplies the Next.js optimized sources within this art-directed picture. */}
      <img {...props} />
    </picture>
  );
}

function Photo({
  photo,
  className,
  reveal,
}: {
  photo: StoryPhoto;
  className?: string;
  reveal?: 'enter' | 'shoe';
}) {
  const { desktop, mobile: handheld, mobileHidden, zoom, edge, fadeOnEnter, translucent } = photo;
  const frame = { left: styles.leftRound, right: styles.rightRound, square: undefined };

  return (
    <Layer
      placement={photo}
      effect={zoom ? 'zoom' : undefined}
      className={cx(
        mobileHidden && styles.desktopOnly,
        zoom && styles.zoom,
        edge ? frame[edge] : styles.rounded,
        className,
      )}
    >
      <div
        className={cx(
          reveal && styles.reveal,
          reveal === 'shoe' && styles.revealMobile,
          reveal === 'shoe' && styles.shoe,
          fadeOnEnter && styles.fadeOnEnter,
        )}
        data-story-reveal={reveal || (fadeOnEnter ? 'fade' : undefined)}
        style={translucent === undefined ? undefined : { opacity: translucent }}
      >
        <Art
          {...photo}
          sizes={`(max-width: 768px) ${handheld?.width ?? desktop.width}vw, ${desktop.width}vw`}
          mobileSizes={`${handheld?.width ?? desktop.width}vw`}
        />
      </div>
    </Layer>
  );
}

function Lines({ desktop, mobile: handheld }: { desktop: string[]; mobile: string[] }) {
  return (
    <>
      <span className={styles.desktopOnly}>{desktop.join('\n')}</span>
      <span className={styles.mobileOnly}>{handheld.join('\n')}</span>
    </>
  );
}

/** 공식 Our Story 본문과 반응형 스크롤 효과를 표시합니다. (Renders the official Our Story content and responsive scroll effects.) */
export function OurStoryContent({ story }: { story: OurStory }) {
  const scene = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const manuallyPaused = useRef(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const root = scene.current;
    const media = video.current;
    if (!root || !media) return;

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mountain = root.querySelector<HTMLElement>('[data-story-effect="mountain"]');
    const hands = root.querySelector<HTMLElement>('[data-story-effect="zoom"]');
    const reveals = Array.from(root.querySelectorAll<HTMLElement>('[data-story-reveal]'));
    let frame = 0;

    function update() {
      frame = 0;
      if (!root || motion.matches) return;

      const offset = `${root.getBoundingClientRect().top + window.scrollY}px`;
      if (root.style.getPropertyValue('--story-offset') !== offset) {
        root.style.setProperty('--story-offset', offset);
      }
      root.style.setProperty('--story-scroll', `${window.scrollY}px`);
      const viewport = window.innerHeight;
      const mountainY = mountain?.getBoundingClientRect().top ?? viewport;
      const handsY = hands?.getBoundingClientRect().top ?? viewport;

      const horizontal =
        mountainY <= 10 ? -33 : mountainY >= viewport ? -80 : (-80 * mountainY) / viewport - 33;
      // The mobile mountain artwork begins below its scene origin. The mask moves in
      // viewport-width units, independently of the tall artwork's own height.
      const mobileMountainY = mountainY - window.innerWidth * 1.24;
      const vertical =
        window.scrollY === 0 ? 0 : Math.min(100, Math.max(0, (mobileMountainY + 51) / 4 + 100));
      root.style.setProperty('--gradient-x', `${horizontal}%`);
      root.style.setProperty('--gradient-y', String(vertical));
      if (handsY > 0 && handsY < viewport) {
        root.style.setProperty('--story-hands-scale', String(1 + (1 - handsY / viewport) * 0.2));
      }

      for (const element of reveals) {
        const revealInset = element.dataset.storyReveal === 'shoe' ? 250 : 200;
        const visible = String(element.getBoundingClientRect().top < viewport - revealInset);
        if (element.dataset.storyVisible !== visible) element.dataset.storyVisible = visible;
      }
    }

    function schedule() {
      if (!frame) frame = window.requestAnimationFrame(update);
    }

    function onMotionChange() {
      if (motion.matches) media?.pause();
      else resumeVideo();
      schedule();
    }

    function resumeVideo() {
      if (!motion.matches && !manuallyPaused.current && !document.hidden && media?.paused) {
        void media.play().catch(() => {});
      }
    }

    const resize = new ResizeObserver(schedule);
    resize.observe(root);
    schedule();
    root.dataset.storyReady = '';
    resumeVideo();
    motion.addEventListener('change', onMotionChange);
    document.addEventListener('visibilitychange', resumeVideo);
    window.addEventListener('scroll', schedule, { passive: true });
    return () => {
      window.cancelAnimationFrame(frame);
      resize.disconnect();
      motion.removeEventListener('change', onMotionChange);
      document.removeEventListener('visibilitychange', resumeVideo);
      window.removeEventListener('scroll', schedule);
    };
  }, []);

  function toggleVideo() {
    const media = video.current;
    if (!media) return;
    manuallyPaused.current = !media.paused;
    if (media.paused) void media.play().catch(() => {});
    else media.pause();
  }

  return (
    <article className={styles.story} lang="en" ref={scene}>
      <h1 className={styles.srOnly}>Our Story</h1>
      <div className={styles.loading} aria-hidden="true">
        <Art image={{ file: 'loading.jpg', width: 1000, height: 1000 }} sizes="100vw" eager />
      </div>
      <Photo photo={story.jump} className={styles.jump} />
      <Layer placement={story.video} className={styles.rounded}>
        <video
          aria-label="Sunset timelapse"
          className={styles.video}
          ref={video}
          src={assetRoot + story.video.file}
          poster={assetRoot + 'ocean-poster.webp'}
          playsInline
          muted
          loop
          preload="metadata"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        />
        <button
          aria-label={playing ? 'Pause video' : 'Play video'}
          className={styles.videoButton}
          type="button"
          onClick={toggleVideo}
        />
      </Layer>
      <Layer placement={story.mountain} className={styles.mountain} effect="mountain">
        <Art image={story.mountain.image} mobileImage={story.mountain.mobileImage} sizes="100vw" />
        <div className={styles.gradient}>
          <Art
            image={story.mountain.gradient}
            mobileImage={story.mountain.mobileGradient}
            sizes="120vw"
            mobileSizes="150vw"
            className={styles.maskArtwork}
          />
        </div>
      </Layer>
      <Photo photo={story.openingRunners} />
      <Layer placement={story.optimism} className={styles.optimism}>
        <p>
          Everything we do
          <br />
          is rooted in
        </p>
        <Art
          image={story.optimism.image}
          sizes="(max-width: 768px) 78vw, 20vw"
          alt="Optimism"
          className={styles.optimismArtwork}
          eager
        />
      </Layer>
      <Layer placement={story.origins} className={cx(styles.origins, styles.lines)}>
        <p className={cx(styles.reveal, styles.revealMobile)} data-story-reveal>
          <Lines {...story.origins.paragraphs[0]} />
        </p>
        <p
          className={cx(styles.originsSecond, styles.reveal, styles.revealMobile)}
          data-story-reveal
        >
          <Lines {...story.origins.paragraphs[1]} />
        </p>
        <p className={cx(styles.true, styles.reveal, styles.revealMobile)} data-story-reveal>
          True.
        </p>
      </Layer>
      <Photo photo={story.shoe} reveal="shoe" />
      <Photo photo={story.hills} />
      <Photo photo={story.cliff} />
      <Layer placement={story.pursuits} className={cx(styles.pursuits, styles.lines)}>
        <p className={styles.reveal} data-story-reveal>
          <Lines {...story.pursuits.paragraph} />
        </p>
        <p className={cx(styles.alsoTrue, styles.reveal)} data-story-reveal>
          Also true.
        </p>
      </Layer>
      {story.athletics.map((photo) => (
        <Photo key={photo.image.file} photo={photo} />
      ))}
      <Layer placement={story.today} className={cx(styles.today, styles.lines)}>
        <p className={styles.reveal} data-story-reveal>
          Today,
        </p>
        <p className={cx(styles.todayCopy, styles.reveal)} data-story-reveal>
          <Lines {...story.today.paragraph} />
        </p>
      </Layer>
      {story.movement.map((photo) => (
        <Photo key={photo.image.file} photo={photo} />
      ))}
      <Layer placement={story.closing}>
        <div className={cx(styles.closing, styles.lines, styles.reveal)} data-story-reveal>
          {story.closing.paragraphs.map((paragraph) => (
            <p key={paragraph.desktop[0]}>
              <Lines {...paragraph} />
            </p>
          ))}
          <p className={styles.gear}>Come on, gear up.</p>
        </div>
      </Layer>
      {story.ending.map((photo) => (
        <Photo key={photo.image.file} photo={photo} />
      ))}
      <Photo photo={story.bridge} className={styles.bridge} />
      <Photo photo={story.starburst} className={styles.starburst} />
      <Photo photo={story.logo} className={styles.logo} reveal="enter" />
    </article>
  );
}
