import { css } from 'styled-system/css';
import { Box, Grid, Stack } from 'styled-system/jsx';

import { ButtonLink } from '@/components/common/atoms/Button';
import { Icon } from '@/components/common/atoms/Icon';
import { Typography } from '@/components/common/atoms/Typography';

import { ContentHeader } from '@/components/common/molecules/ContentHeader';

import { ContentSection } from '@/components/common/layouts/ContentSection';

const styles = {
  mobileLineBreak: css({ display: 'none', _mobile: { display: 'block' } }),
};

const messages = {
  'not-found': {
    title: '요청하신 페이지를 찾을 수 없습니다.',
    description: (
      <>
        존재하지 않거나, 사용할 수 없는 페이지입니다.
        <br />
        주소가 정확한지 다시 확인해 주세요.
      </>
    ),
  },
  maintenance: {
    title: '시스템 점검중입니다.',
    description: (fullScreen: boolean) => (
      <>
        보다 안정적인 환경을 제공하기 위해 {fullScreen && <br className={styles.mobileLineBreak} />}
        서비스를 점검 중입니다.
        <br />
        이용에 불편을 드려 죄송합니다.
      </>
    ),
  },
  unavailable: {
    title: '현재 서비스 제공 상태가 원활하지 않습니다.',
    description: (
      <>
        이용에 불편을 드려 죄송합니다.
        <br />
        잠시 후 다시 이용해 주세요.
      </>
    ),
  },
} as const;

export type SystemStatusPageProps = {
  status: keyof typeof messages;
  maintenance?: { schedule: string; reason?: string };
  /** 뷰포트 전체를 사용하는 독립 상태 화면입니다. 기본값은 false입니다. */
  fullScreen?: boolean;
};

/** 서비스 오류와 점검 안내를 표시합니다 (Shared error presentation. Maintenance schedule data belongs to the caller). */
export function SystemStatusPage({
  status,
  maintenance,
  fullScreen = false,
}: SystemStatusPageProps) {
  const message = messages[status];
  const description =
    status === 'maintenance'
      ? messages.maintenance.description(fullScreen)
      : messages[status].description;
  const notFound = status === 'not-found';
  const fullScreenMaintenance = fullScreen && status === 'maintenance';
  const fillBelowHeader = fullScreen && status !== 'maintenance';

  return (
    <ContentSection
      as="main"
      data-fill-available={fillBelowHeader || undefined}
      gap={notFound ? { base: '8', _mobile: '6' } : '8'}
      css={notFound ? { '--line-heights-body': '1.5' } : undefined}
      alignItems="center"
      flex={fillBelowHeader ? '1' : undefined}
      minH={fullScreen && !fillBelowHeader ? '100svh' : '412px'}
      justifyContent="center"
      py="16"
      px={notFound ? '4' : '3'}
      textAlign="center"
      color="black.100"
      _mobile={{
        minH: fullScreen
          ? fillBelowHeader
            ? 'auto'
            : '100svh'
          : 'calc(100svh - var(--layout-site-header-height) - var(--layout-promotion-banner-height))',
        py: '8',
      }}
      header={
        <Stack alignItems="center" gap={notFound ? { base: '6', _mobile: '8' } : '8'} w="100%">
          <Icon name="triangle-exclamation-solid" size={48} color="black.100" />
          <ContentHeader
            gap={notFound ? { base: '3', _mobile: '4' } : '4'}
            titleAs="h1"
            title={message.title}
            titleProps={{ web: 'b2M', mo: 'b3M' }}
            description={description}
            descriptionProps={{ variant: fullScreenMaintenance ? 'b3' : 'b6' }}
            w="100%"
            maxW="520px"
          />
        </Stack>
      }
      footer={
        status !== 'maintenance' ? (
          <Box w="100%" maxW="180px" _mobile={notFound ? { maxW: 'none' } : undefined}>
            <ButtonLink href="/" variant="primary" size={notFound ? 'tall' : 'short'} fullWidth>
              {fullScreen ? '메인 페이지로 가기' : '홈으로'}
            </ButtonLink>
          </Box>
        ) : undefined
      }
    >
      {fullScreenMaintenance && maintenance && (
        <Typography as="p" variant="b6" className={css({ mt: '10px' })}>
          {maintenance.schedule}
        </Typography>
      )}
      {status === 'maintenance' && !fullScreenMaintenance && maintenance && (
        <Grid
          as="dl"
          gridTemplateColumns="auto minmax(0, 1fr)"
          columnGap="4"
          rowGap="3"
          w="500px"
          maxW="100%"
          p="6"
          bg="black.10"
          textAlign="left"
        >
          <Typography as="dt" variant="b6M">
            일시
          </Typography>
          <Typography as="dd" variant="b6">
            {maintenance.schedule}
          </Typography>
          {maintenance.reason && (
            <>
              <Typography as="dt" variant="b6M">
                내용
              </Typography>
              <Typography as="dd" variant="b6">
                {maintenance.reason}
              </Typography>
            </>
          )}
        </Grid>
      )}
    </ContentSection>
  );
}
