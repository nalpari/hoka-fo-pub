import { defineGlobalStyles } from '@pandacss/dev';

const bondi = '.hoka-event .event-campaign--bondi-10';

const mobile = `.platform-mobile ${bondi}`;

export const bondi10EventStyles = defineGlobalStyles({
  [bondi]: {
    '--bondi-lime': '#c1f500',
    '--event-cta-background': 'black',
    '--event-cta-color': 'var(--bondi-lime)',
    color: 'black',
  },
  [`${bondi} .bondi-hero`]: {
    aspectRatio: '16 / 9',
  },
  [`${bondi} .bondi-announcement`]: {
    background: 'var(--bondi-lime)',
  },
  [`${bondi} h1`]: {
    fontSize: '80px',
    lineHeight: '0.96',
  },
  [`${bondi} .bondi-kicker, ${bondi} .bondi-release`]: {
    lineHeight: '1.4',
    letterSpacing: '-0.05em',
  },
  [`${bondi} .bondi-kicker`]: { fontSize: '32px' },
  [`${bondi} .bondi-release`]: { fontSize: '24px' },
  [`${bondi} .bondi-notification`]: {
    textStyle: 'ko-common-b4S',
    lineHeight: '1.3',
    width: 'min(280px, 100%)',
  },
  [`${bondi} .bondi-benefits`]: { background: '#e8edf3' },
  [`${bondi} .bondi-benefits-heading p:first-child`]: {
    color: '#a5d200',
    minHeight: '29px',
    fontSize: '24px',
    lineHeight: '1.2',
  },
  [`${bondi} .bondi-benefits-heading h2, ${bondi} .bondi-benefits-heading p:last-child`]: {
    lineHeight: '1',
    letterSpacing: '-0.02em',
  },
  [`${bondi} .bondi-benefits-heading h2`]: {
    minHeight: '43px',
    fontSize: '36px',
  },
  [`${bondi} .bondi-benefits-heading p:last-child`]: {
    minHeight: '29px',
    fontSize: '24px',
  },
  [`${bondi} .bondi-benefit-list`]: {
    gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
  },
  [`${bondi} .bondi-benefit-card`]: {
    padding: '19px 24px',
    aspectRatio: '1',
  },
  [`${bondi} .bondi-benefit-card h3`]: {
    fontSize: 'clamp(36px, 3.125vw, 60px)',
    lineHeight: '0.96',
  },
  [`${bondi} .bondi-benefit-card p`]: {
    fontSize: 'clamp(16px, 1.25vw, 24px)',
    lineHeight: '1.2',
    letterSpacing: '-0.02em',
  },
  [`${bondi} .bondi-welcome-art`]: { width: '72%', right: '8%', bottom: '10%' },
  [`${bondi} .bondi-shipping-art`]: { width: '74%', right: '4%', bottom: '3%' },
  [`${bondi} .bondi-thank-you-art`]: { width: '64%', right: '14%', bottom: '6%' },
  [`${bondi} .bondi-birthday-art`]: { width: '63%', right: '6%', bottom: '18%' },
  [`${mobile} .bondi-hero`]: { aspectRatio: '4 / 5' },
  [`${mobile} h1`]: { fontSize: 'clamp(32px, calc((100vw - 34px) * 0.13), 44px)' },
  [`${mobile} .bondi-kicker`]: { fontSize: '20px' },
  [`${mobile} .bondi-release`]: { fontSize: '16px' },
  [`${mobile} .bondi-notification`]: {
    textStyle: 'ko-common-b6B',
    lineHeight: '1.3',
    width: 'min(240px, 100%)',
    minHeight: '40px',
  },
  [`${mobile} .bondi-benefits-content`]: { width: 'min(calc(100% - 32px), 540px)' },
  [`${mobile} .bondi-benefits-heading p:first-child`]: {
    minHeight: '18px',
    fontSize: '15px',
    lineHeight: '1',
  },
  [`${mobile} .bondi-benefits-heading h2`]: { minHeight: '26px', fontSize: '22px' },
  [`${mobile} .bondi-benefits-heading p:last-child`]: { minHeight: '19px', fontSize: '16px' },
  [`${mobile} .bondi-benefit-list`]: { gridTemplateColumns: 'minmax(0, 1fr)' },
  [`${mobile} .bondi-benefit-card`]: {
    minHeight: '280px',
    aspectRatio: 'auto',
    padding: '18px 16px',
  },
  [`${mobile} .bondi-benefit-card h3`]: { fontSize: '36px' },
  [`${mobile} .bondi-benefit-card p`]: { fontSize: '16px' },
  [`${mobile} .bondi-benefit-card:last-child p`]: { maxWidth: '14ch' },
  [`${mobile} .bondi-welcome-art`]: { width: 'min(61%, 210px)', right: '5%', bottom: '8%' },
  [`${mobile} .bondi-shipping-art`]: { width: 'min(61%, 210px)', right: '4%', bottom: '5%' },
  [`${mobile} .bondi-thank-you-art`]: { width: 'min(53%, 182px)', right: '12%', bottom: '6%' },
  [`${mobile} .bondi-birthday-art`]: { width: 'min(53%, 182px)', right: '5%', bottom: '17%' },
});
