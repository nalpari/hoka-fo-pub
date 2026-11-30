import type { MembershipSummaryDisplay } from '@/components/membership/rewards-data';

export const accountRewardPreview = {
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

const downgradeSummary = {
  name: accountRewardPreview.name,
  tier: 'ELITE',
  tierInitial: 'E',
  purchaseAmount: '280,000',
  tierProgress: {
    percent: 28,
    label: '720,000원 구매 시 ELITE 등급 유지!',
    labelSize: 'compact',
    currentAmount: '280,000',
    targetAmount: '1,000,000',
  },
} satisfies MembershipSummaryDisplay;

const eliteSummary = {
  name: accountRewardPreview.name,
  tier: 'ELITE',
  tierInitial: 'E',
  purchaseAmount: '1,000,000',
  tierProgress: { percent: 100, currentAmount: '1,000,000', targetAmount: '1,000,000' },
} satisfies MembershipSummaryDisplay;

const advancedTier = 'ADVANCED';

export const rewardsPreviews = [
  {
    state: 'upgrade-scheduled',
    label: '상향 예정',
    display: {
      ...accountRewardPreview,
      purchaseAmount: '320,000',
      tierProgress: {
        percent: 100,
        label: '0원 구매시 등급 업!',
        currentAmount: '320,000',
        targetAmount: '300,000',
        notice: `12월 3일 ${advancedTier}로 변경될 예정이에요.`,
      },
    },
  },
  {
    state: 'maintained',
    label: '유지',
    display: {
      name: accountRewardPreview.name,
      tier: advancedTier,
      tierInitial: 'A',
      purchaseAmount: '320,000',
      tierProgress: {
        percent: 32,
        label: '680,000원 구매시 등급 업!',
        currentAmount: '320,000',
        targetAmount: '1,000,000',
        notice: `12월 3일에도 ${advancedTier} 등급이 유지될 예정이에요.`,
      },
    },
  },
  {
    state: 'downgrade-risk',
    label: '하락 위험',
    display: {
      ...downgradeSummary,
      tierProgress: {
        ...downgradeSummary.tierProgress,
        notice: '말일까지 720,000원 더 구매 확정하면 현재 등급이 유지돼요.',
      },
    },
  },
  {
    state: 'downgrade-scheduled',
    label: '하락 예정',
    display: {
      ...downgradeSummary,
      tierProgress: {
        ...downgradeSummary.tierProgress,
        notice: '12월 3일 RUNNER으로 변경될 예정이에요.',
      },
    },
  },
  {
    state: 'elite-achieved',
    label: 'ELITE 달성',
    display: {
      ...eliteSummary,
      tierProgress: {
        ...eliteSummary.tierProgress,
        label: 'ELITE 달성!',
      },
    },
  },
  {
    state: 'elite-maintained',
    label: 'ELITE 유지',
    display: {
      ...eliteSummary,
      tierProgress: {
        ...eliteSummary.tierProgress,
        percent: 30,
        label: '현재 ELITE 등급 혜택을 이용 중이에요!',
        labelSize: 'compact',
        currentAmount: '300,000',
      },
    },
  },
] satisfies { state: string; label: string; display: MembershipSummaryDisplay }[];
