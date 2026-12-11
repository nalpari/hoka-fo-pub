import Image from 'next/image';

import { cx } from 'styled-system/css';

import {
  type Course,
  type utmbImages,
  utmbInfoCards,
  type utmbVideo,
} from '@/app/explore/partnerships/utmb/utmb.data';

import { utmbContentStyles as styles } from './utmb.recipe';
import { UtmbBannerImage } from './UtmbBannerImage';
import { UtmbCourseGuide } from './UtmbCourseGuide';

type UtmbContentProps = {
  images: typeof utmbImages;
  video: typeof utmbVideo;
  courses: readonly [Course, ...Course[]];
};

/**
 * [ 개발팀 바인딩 ] UTMB 라우트가 플랫폼별 이미지, 확인된 영상 정보, 코스별 표시 지표를 준비합니다.
 * 영상은 YouTube 임베드에서 재생하며 코스 탭은 전달받은 데이터의 표시만 전환합니다.
 */
/** HOKA와 UTMB 파트너십의 소개, 영상, 코스 정보를 표시합니다. (Displays the HOKA and UTMB partnership, film, and course information.) */
export function UtmbContent({ images, video, courses }: UtmbContentProps) {
  return (
    <main className={styles.main}>
      <div className={styles.hero}>
        <UtmbBannerImage {...images.hero} alt="HOKA × UTMB World Series" eager />
      </div>
      <div className={styles.partner}>
        <p className={styles.partnerLabel}>
          <span className={styles.partnerLabelBrand}>UTMB</span> 공식 파트너, 호카
        </p>
        <h1 className={styles.heading}>
          전 세계 트레일러너들의 꿈의 무대,
          <br />
          <span className={styles.latin}>UTMB</span>에 호카가 함께합니다.
        </h1>
      </div>
      <section className={styles.videoSection} aria-labelledby="utmb-story-heading">
        <iframe
          className={styles.video}
          src={video.embedUrl}
          title={video.title}
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          allow="encrypted-media; picture-in-picture"
          allowFullScreen
        />
        <div className={styles.story}>
          <h2 id="utmb-story-heading" lang="en" className={styles.storyHeading}>
            Come run the world
          </h2>
          <div className={styles.body}>
            <div className={styles.storyParagraphs}>
              <p>
                2003년 프랑스 샤모니에서 시작된 <span className={styles.latin}>UTMB</span> 몽블랑은
                세계 트레일러닝을 대표하는 대회이자, 전 세계 트레일러너들이 모여 경쟁하는{' '}
                <strong>
                  <span className={styles.latin}>UTMB</span> 월드 시리즈 파이널의 무대입니다.
                </strong>
                <br />
                호카와 <span className={styles.latin}>UTMB</span> 몽블랑은 모두 프랑스 알프스에서
                시작되어, 산을 달리는 짜릿함과 도전의 가치를 공유해 왔습니다.
              </p>
              <p>
                <strong>
                  호카는 <span className={styles.latin}>UTMB</span> 몽블랑의 공식 파트너
                </strong>
                로서 전 세계 트레일러닝 커뮤니티를 연결하고, 한계에 도전하는 러너들과 함께합니다.
              </p>
            </div>
          </div>
        </div>
      </section>
      <UtmbCourseGuide courses={courses} />
      <div className={styles.cards}>
        {utmbInfoCards.map(({ id, subtitle, title, description }) => {
          const isIndex = id === 'utmb-index';

          return (
            <article key={id} className={cx(styles.card, isIndex && styles.indexCard)}>
              <header className={styles.cardHeader}>
                <p lang="en" className={styles.cardEyebrow}>
                  {subtitle}
                </p>
                <h2 className={styles.cardTitle}>
                  {isIndex && (
                    <>
                      <span className={styles.cardTitleBrand}>UTMB</span>{' '}
                    </>
                  )}
                  {title}
                </h2>
              </header>
              <Image
                alt=""
                src={`/images/utmb/${id}.webp`}
                width={isIndex ? 270 : 219}
                height={isIndex ? 65 : 207}
                className={isIndex ? styles.indexImage : styles.stonesImage}
              />
              <p className={cx(styles.body, isIndex ? styles.indexCopy : styles.stonesCopy)}>
                {description}
              </p>
            </article>
          );
        })}
      </div>
      <div className={styles.ending}>
        <UtmbBannerImage {...images.ending} alt="" />
        <div className={styles.endingCopy}>
          <div className={styles.endingKorean}>
            <p>
              단 일주일, 샤모니는 전 세계 트레일 러닝의 중심지가 됩니다.
              <br />
              <span className={styles.partnerLabelBrand}>100</span>개국 이상에서 모인 러너들이{' '}
              <span className={styles.partnerLabelBrand}>8</span>개의 레이스에 참가해 일생일대의
              도전에 나섭니다.
            </p>
            <p className={styles.endingLastLine}>
              누군가는 새로운 역사를 쓰기 위해 또 누군가는 자신의 한계에 맞서기 위해 이 곳에
              모입니다.
            </p>
          </div>
          <p lang="en" className={styles.endingEnglish}>
            For one unforgettable week, Chamonix becomes the center of the trail running world.
            Eight races draw runners from more than 100 countries to take on the challenge of a
            lifetime. Some come to make history. Others come to discover what they&apos;re capable
            of.
          </p>
        </div>
      </div>
    </main>
  );
}
