/** [ 개발팀 바인딩 ] Our Impact 라우트가 영어 문구, 이미지와 연결 목적지를 준비해 본문에 전달합니다. 캠페인·보고서는 외부 링크로 연결되며 CMS 조회나 제출 요청은 없습니다. */
export const ourImpact = {
  title: 'Together for Better',
  intro:
    'At HOKA, we embrace challenges with determined optimism. Because we know better is in all of us.',
  hero: {
    desktop: { src: '/images/our-impact/hero-desktop.jpg', width: 2880, height: 1576 },
    mobile: { src: '/images/our-impact/hero-mobile.jpg', width: 751, height: 1622 },
  },
  stories: [
    {
      image: {
        src: '/images/our-impact/lets-move-forward.webp',
        alt: 'Woman running outside wearing HOKA shoes.',
      },
      paragraphs: [
        'Let’s move toward a world that is better for people and the planet—and leave behind anything that gets in the way.',
      ],
      desktopImage: 'right',
    },
    {
      image: {
        src: '/images/our-impact/better-is-a-journey.webp',
        alt: 'Group of people running wearing HOKA shoes.',
      },
      paragraphs: [
        'Better is a journey we all lace up for wholeheartedly. Together, in unison— one communal stride.',
      ],
      desktopImage: 'left',
    },
    {
      image: {
        src: '/images/our-impact/move-towards-better.webp',
        alt: 'Man running down a trail.',
      },
      paragraphs: [
        'Because on the journey to better for all, none of us will ever quit.',
        'Let’s all move towards better.',
      ],
      desktopImage: 'right',
    },
  ],
  report: {
    introduction:
      'We believe better requires a holistic and sustainable mindset. Sustainability encompasses everything we do at HOKA. It’s not just about sustaining the environment. It’s how we work with each other. How we make decisions for our business. How our customers feel the impact of our actions. It is something we all do together. Transparency matters to us which is why we publish our annual',
    link: {
      label: 'Creating Change: Corporate Responsibility and Sustainability Report',
      href: 'https://www.deckers.com/responsibility',
    },
    conclusion:
      'that provides the latest information on our goals, progress and impact of our efforts.',
  },
  topics: [
    {
      title: 'Better for People',
      href: 'https://www.hoka.com/en/us/hoka-people/',
      image: {
        src: '/images/our-impact/better-for-people.webp',
        alt: 'Woman outside looking at camera.',
      },
    },
    {
      title: 'Better for the Planet',
      href: 'https://www.hoka.com/en/us/hoka-sustainability/',
      image: {
        src: '/images/our-impact/better-for-the-planet.webp',
        alt: 'Person standing near a lake.',
      },
    },
  ],
} as const;

export type OurImpact = typeof ourImpact;
