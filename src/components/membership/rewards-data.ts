import type { IconAssetName } from '@/components/common/atoms/Icon';

import type { OverviewView } from '@/types/mypage-display';

export type MembershipSummaryDisplay = Pick<
  OverviewView,
  'name' | 'tier' | 'tierInitial' | 'purchaseAmount' | 'tierProgress'
>;

// 회원등급 화면의 공통 표시 예시입니다.
export const rewardPreview = {
  name: '박연진',
  tier: 'RUNNER',
  tierInitial: 'R',
  purchaseAmount: '100,000',
  tierProgress: {
    percent: 33,
    label: '200,000원 구매시 등급 업!',
    currentAmount: '100,000',
    targetAmount: '300,000',
    notice: '200,000원 더 구매 확정하면 ADVANCED가 돼요.',
  },
} satisfies MembershipSummaryDisplay;

export type MembershipBenefitsDisplay = {
  tiers: readonly {
    name: string;
    initial: string;
    requirement: string;
    benefits: readonly { title: string }[];
  }[];
  memberPerks?: readonly (string | { title: string; icon: IconAssetName })[];
  commonBenefits: readonly {
    title: string;
    description: string;
    accountMobile?: {
      titleLines?: readonly [string, string];
      description?: string;
      validity: string;
    };
  }[];
  notices?: readonly string[];
};

export const tiers = [
  {
    name: 'ELITE',
    initial: 'E',
    requirement: '구매 금액 100만원 이상',
    benefits: [
      { title: '10% 할인 쿠폰(*분기별 1회 지급)', detail: '' },
      { title: '무료 반품 쿠폰 3장(*연 1회 지급)', detail: '' },
      { title: '스페셜 래플 응모 기회 제공', detail: '' },
    ],
  },
  {
    name: 'ADVANCED',
    initial: 'A',
    requirement: '구매 금액 30만원 이상',
    benefits: [
      { title: '7% 할인 쿠폰(*분기별 1회 지급)', detail: '' },
      { title: '무료 반품 쿠폰 2장(*연 1회 지급)', detail: '' },
    ],
  },
  {
    name: 'RUNNER',
    initial: 'R',
    requirement: '회원 가입 즉시',
    benefits: [
      {
        title: '5% 할인 쿠폰(*분기별 1회 지급)',
        detail: '',
      },
      {
        title: '무료 반품 쿠폰 1장(*연 1회 지급)',
        detail: '',
      },
    ],
  },
] as const;

export const commonBenefits = [
  {
    title: '신규 가입 쿠폰 10% 쿠폰',
    description: '가입 즉시 발급, 유효 기간 1년 / 최초 1회 지급, 재가입 시 지급 불가',
    accountMobile: {
      description: '가입 즉시 발급 / 최초 1회 지급, 재가입 시 지급 불가',
      validity: '유효 기간 1년',
    },
  },
  {
    title: '첫 구매 감사 1만원 쿠폰',
    description: '구매 확정 후 24시간 내 발급, 유효 기간 3개월 / 최초 1회 지급',
    accountMobile: {
      description: '구매 확정 후 24시간 내 발급 / 최초 1회 지급',
      validity: '유효 기간 3개월',
    },
  },
  {
    title: '생일 축하 1만원 쿠폰',
    description: '생일 당일 발급, 유효 기간 6개월',
    accountMobile: { description: '생일 당일 발급', validity: '유효 기간 6개월' },
  },
  {
    title: '카카오 친구 5천원 쿠폰',
    description: 'HOKA 카카오 친구 추가 시 발급, 유효 기간 6개월 / 최초 1회 지급',
    accountMobile: {
      description: 'HOKA 카카오 친구 추가 시 발급 / 최초 1회 지급',
      validity: '유효 기간 6개월',
    },
  },
] as const;

export const membershipBenefitsPreview: MembershipBenefitsDisplay = {
  tiers,
  memberPerks: [
    { title: '멤버 전용 상품 구매 가능', icon: 'user-hair-solid' },
    { title: '무료배송', icon: 'truck-solid' },
  ],
  commonBenefits,
  notices: [
    '회원 등급은 매월 3일, 전월 말일을 기준으로 최근 1년 간의 구매 확정 건에 대한 결제 금액을 기준으로 산정됩니다.',
    '구매 금액은 쿠폰 할인 적용 후 실제 결제한 금액을 기준으로 산정됩니다.',
    '등급 산정 이후 반품이 발생한 경우, 해당 반품 금액은 구매 금액에서 차감 반영됩니다.',
    '등급 쿠폰은 분기별 3일에 발행됩니다. (1, 4, 7, 10월)',
    '쿠폰 유효 기간 및 세부 사용조건은 쿠폰 별로 상이할 수 있으므로 반드시 각 쿠폰 유의사항에서 확인 부탁드립니다.',
  ],
};
