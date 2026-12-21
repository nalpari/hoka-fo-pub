import { defineConfig } from '@pandacss/dev';

import { bondi10HtmlStyles } from './src/styles/bondi10Html';
import { collaborationsHtmlStyles } from './src/styles/collaborationsHtml';
import { eventHtmlStyles } from './src/styles/eventHtml';
import { letsFlyKoreaHtmlStyles } from './src/styles/letsFlyKoreaHtml';
import { typographyTextStyles, typographyTokens } from './src/styles/typography';

export default defineConfig({
  // The existing global stylesheet already owns the project reset.
  preflight: false,
  include: ['./src/**/*.{ts,tsx,js,jsx}'],
  globalCss: {
    ...collaborationsHtmlStyles,
    ...eventHtmlStyles,
    ...letsFlyKoreaHtmlStyles,
    ...bondi10HtmlStyles,
  },
  staticCss: {
    css: [
      { properties: { textStyle: Object.keys(typographyTextStyles) } },
      // BO HTML uses literal class names and is outside Panda's source extraction.
      {
        properties: {
          alignContent: ['center', 'start'],
          alignItems: ['baseline', 'center'],
          aspectRatio: ['1'],
          background: ['black.100', 'white.0'],
          boxSizing: ['border-box'],
          display: ['block', 'contents', 'flex', 'grid', 'inline-block'],
          flexWrap: ['wrap'],
          fontFamily: ['en', 'ko'],
          fontWeight: ['400', '700', '900'],
          gap: ['4px', '8px', '12px', '14px', '16px', '20px', '24px', '32px', '40px', '48px'],
          height: ['auto'],
          justifyContent: ['space-between'],
          justifyItems: ['center'],
          justifySelf: ['center'],
          letterSpacing: ['0'],
          listStyle: ['none'],
          objectFit: ['cover'],
          padding: ['0'],
          paddingBlock: ['48px', '96px'],
          paddingInline: ['16px'],
          position: ['absolute', 'relative'],
          textAlign: ['center'],
          width: ['100%'],
        },
      },
      {
        conditions: ['mobile'],
        properties: {
          display: ['flex', 'grid'],
          gap: ['16px', '20px', '32px'],
          paddingBlock: ['72px'],
          position: ['relative'],
        },
      },
      { conditions: ['web'], properties: { display: ['contents', 'grid'] } },
    ],
  },
  patterns: {
    extend: {
      contentFrame: {
        description:
          'Central desktop content width with caller-owned mobile width and positioning.',
        properties: {
          mobileWidth: { type: 'property', value: 'width' },
        },
        transform(props) {
          const { mobileWidth, ...styles } = props;

          return {
            w: 'min(calc(100% - var(--layout-web-content-inline-space)), var(--layout-web-content-max-width))',
            ...(mobileWidth !== undefined ? { _mobile: { w: mobileWidth } } : {}),
            ...styles,
          };
        },
      },
    },
  },
  conditions: {
    extend: {
      // The platform provider adds this class for viewport selection or explicit previews.
      mobile: '.platform-mobile &',
      web: '.platform-web &',
      wideDesktop: '@media (min-width: 2240px)',
      ultraWideDesktop: '@media (min-width: 2560px)',
    },
  },
  theme: {
    extend: {
      textStyles: typographyTextStyles,
      semanticTokens: {
        colors: {
          text: {
            primary: { value: '{colors.black.100}' },
            inverse: { value: '{colors.white.0}' },
            subtle: { value: '{colors.black.60}' },
            tertiary: { value: '{colors.black.50}' },
          },
          surface: {
            default: { value: '#fff' },
            subtle: { value: '#f3f3f3' },
            answer: { value: '{colors.black.10}' },
          },
          bg: {
            disabled: { value: '{colors.black.40}' },
          },
          border: {
            default: { value: '#d8d8d8' },
            tertiary: { value: '{colors.black.40}' },
            strong: { value: '#111' },
          },
          accent: { value: '{colors.red.80}' },
          error: { value: '#CC0000' },
          focus: {
            default: { value: '#000' },
          },
          icon: {
            default: { value: '{colors.black.100}' },
            inverse: { value: '{colors.white.0}' },
            disabled: { value: '{colors.black.40}' },
          },
          action: {
            primary: {
              default: { value: '{colors.black.100}' },
              hover: { value: '{colors.black.60}' },
              foreground: { value: '{colors.white.0}' },
              disabled: { value: '{colors.black.40}' },
            },
            secondary: {
              default: { value: '{colors.white.0}' },
              hover: { value: '{colors.black.60}' },
              foreground: { value: '{colors.black.100}' },
              hoverForeground: { value: '{colors.white.0}' },
            },
            focus: { value: '{colors.border.tertiary}' },
            brand: { value: '{colors.blue.100}' },
          },
        },
      },
      tokens: {
        sizes: {
          formField: { value: '60px' },
        },
        aspectRatios: {
          media: {
            productThumbnail: { value: '371 / 428' },
            oneByOne: { value: '1 / 1' },
            twoByOne: { value: '2 / 1' },
            threeByTwo: { value: '3 / 2' },
            fourByOne: { value: '4 / 1' },
            fourByThree: { value: '4 / 3' },
            fourByFive: { value: '4 / 5' },
            fiveByFour: { value: '5 / 4' },
            sixteenByNine: { value: '16 / 9' },
            eightByThree: { value: '8 / 3' },
          },
        },
        colors: {
          black: {
            100: { value: '#000000' },
            60: { value: '#4D4D4D' },
            50: { value: '#777777' },
            40: { value: '#B3B3B3' },
            20: { value: '#E9EAEB' },
            10: { value: '#F7F7F9' },
          },
          white: { 0: { value: '#FFFFFF' } },
          blue: { 100: { value: '#009DFF' } },
          citrus: { 100: { value: '#E1FF04' } },
          mossGreen: { 100: { value: '#5E661F' } },
          offWhite: { 100: { value: '#E8EDF3' } },
          red: { 100: { value: '#A60000' }, 80: { value: '#E10F00' } },
          headerBorder: { value: '#E9EAEB' },
          footerDivider: { value: '#F7F7F9' },
          sale: { value: '{colors.red.80}' },
        },
        shadows: {
          1: { value: '0 4px 4px 0 rgba(0, 0, 0, 0.16)' },
          2: { value: '0 4px 16px 0 rgba(0, 0, 0, 0.16)' },
          3: {
            value:
              '0 12px 12px -8px rgba(0, 0, 0, 0.2), 0 24px 36px 4px rgba(0, 0, 0, 0.14), 0 8px 48px 8px rgba(0, 0, 0, 0.12)',
          },
        },
        fonts: {
          ...typographyTokens.fonts,
          mono: { value: "'The Future HOKA Mono', monospace" },
          story: { value: "'New Spirit', 'The Future HOKA', sans-serif" },
        },
        fontSizes: typographyTokens.fontSizes,
        fontWeights: typographyTokens.fontWeights,
        lineHeights: {
          hoka: { value: '1' },
          koreanHeading: { value: '1.2' },
          body: { value: '1.5' },
        },
        letterSpacings: {
          korean: { value: '-0.02em' },
          mono: { value: '0.1em' },
        },
      },
    },
  },
  jsxFramework: 'react',
  outdir: 'styled-system',
});
