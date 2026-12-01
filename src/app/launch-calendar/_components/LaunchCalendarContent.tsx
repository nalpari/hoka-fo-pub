'use client';

import Image from 'next/image';
import Link from 'next/link';

import { usePlatform } from '@/context/platform';

import { Box, Flex, Grid, HStack, Stack } from 'styled-system/jsx';

import { Button, ButtonLink } from '@/components/common/atoms/Button';
import { EmptyState } from '@/components/common/atoms/EmptyState';
import { Typography } from '@/components/common/atoms/Typography';

import { ContentHeader } from '@/components/common/molecules/ContentHeader';

import { ContentLayout } from '@/components/common/layouts/ContentLayout';

import {
  type LaunchCalendarItem,
  launchCalendarItems,
  launchCalendarMobileItems,
  type LaunchCalendarMode,
  launchCalendarTabs,
} from '@/app/launch-calendar/launchCalendar.data';

import { launchCalendarStyles as styles } from './LaunchCalendar.recipe';

function LaunchCalendarCard({
  item,
  eager,
  compact = false,
  feed = false,
}: {
  item: LaunchCalendarItem;
  eager: boolean;
  compact?: boolean;
  feed?: boolean;
}) {
  const platform = usePlatform();
  const imageScale = item.crop.width / 100;
  const notified = item.action === 'notified';
  const notify = item.action === 'notify' || notified;
  const disabled = notified || item.action === 'sold-out';
  const label = notified ? '신청 완료' : notify ? '알림 신청' : disabled ? 'Sold Out' : '구매하기';

  return (
    <Stack as="article" css={compact ? styles.compactCard : styles.card}>
      <Box as="figure" css={compact ? styles.compactMedia : styles.media}>
        <Link
          href={item.href}
          aria-label={`${item.name} 런칭 상세 보기`}
          className={styles.mediaLink}
        >
          <Box
            css={styles.crop}
            style={{
              left: `${item.crop.left}%`,
              top: `${item.crop.top}%`,
              width: `${item.crop.width}%`,
              height: `${item.crop.height}%`,
            }}
          >
            <Image
              src={item.image}
              alt={item.name}
              fill
              loading={eager ? 'eager' : 'lazy'}
              sizes={
                platform === 'mobile'
                  ? `calc(${compact ? '48vw' : '100vw'} * ${imageScale})`
                  : `(min-width: 1920px) ${Math.ceil(432 * imageScale)}px, (min-width: 1200px) calc((100vw - 192px) * ${imageScale / 4}), ${Math.ceil(252 * imageScale)}px`
              }
              style={{ objectFit: item.imageFit }}
            />
          </Box>
          {item.dateLabel && !compact && (
            <Typography as="span" variant="b1M" language="en" className={styles.dateOverlay}>
              {item.dateLabel}
            </Typography>
          )}
        </Link>
      </Box>
      <Flex css={compact ? styles.compactCardInformation : styles.cardInformation}>
        <Stack css={styles.cardCopy}>
          {item.releaseLabel && (
            <Typography
              as="p"
              variant="b4"
              language="ko"
              className={feed ? styles.feedRelease : styles.release}
            >
              {item.releaseLabel.split(/([\p{Script=Latin}\d]+(?::\d+)*)/u).map((part, index) =>
                index % 2 === 0 ? (
                  part
                ) : (
                  <span key={index} className={styles.releaseLatin}>
                    {part}
                  </span>
                ),
              )}
            </Typography>
          )}
          <ContentHeader
            title={item.name}
            titleAs="h2"
            titleProps={{
              web: 'h9B',
              mo: 'h6B',
              language: 'en',
              className: feed ? styles.feedProductName : styles.productName,
            }}
            description={item.priceLabel}
            descriptionProps={{ variant: 'b4M', mo: 'b6M' }}
            css={styles.productHeading}
          />
        </Stack>
        {item.action === 'buy' ? (
          <ButtonLink
            href={item.href}
            variant="primary"
            size={platform === 'mobile' ? 'short' : 'tall'}
            className={styles.action}
            style={styles.actionButton(platform === 'mobile', compact, true)}
          >
            <Typography web="b4S" mo="b5S" language="ko">
              {label}
            </Typography>
          </ButtonLink>
        ) : (
          <Button
            type="button"
            variant="primary"
            size={platform === 'mobile' ? 'short' : 'tall'}
            className={styles.action}
            disabled={disabled}
            iconLeft={notify ? (notified ? 'check-regular' : 'bell-regular') : undefined}
            iconSize={18}
            iconColor={notified ? 'black.40' : 'white'}
            aria-label={`${item.name} ${label}`}
            style={styles.actionButton(platform === 'mobile', compact, false)}
          >
            {label}
          </Button>
        )}
      </Flex>
    </Stack>
  );
}

// [ 개발팀 바인딩 ] items 미전달 시 mode별 시안 fixture를 사용하며, 전달된 items는 현재 props를 그대로 읽습니다. items=[]는 조회 완료된 빈 목록의 표시 계약이며 pending/실패를 뜻하지 않습니다. 빈 상태 URL은 이 배열을 명시적으로 전달합니다. 탭은 독립 URL의 일반 탐색이고, 알림 신청은 미연결 표시이며 클릭으로 완료 상태를 만들지 않습니다. 실제 목록/알림 요청과 대상 ID·pending/실패/재시도·최신 응답 갱신은 런칭 캘린더 통합 소유자의 책임입니다.
/** 시안에 준비된 런칭 목록과 독립 URL 탭을 표시합니다. (Displays prepared launch listings and independently addressable tabs.) */
export function LaunchCalendarContent({
  mode = 'feed',
  items,
}: {
  mode?: LaunchCalendarMode;
  items?: readonly LaunchCalendarItem[];
}) {
  const platform = usePlatform();
  const displayItems =
    items ?? (platform === 'mobile' ? launchCalendarMobileItems[mode] : launchCalendarItems[mode]);
  const empty = displayItems.length === 0;
  const grouped = platform === 'mobile' && mode === 'upcoming';
  const groups = new Map<string, LaunchCalendarItem[]>();
  for (const item of displayItems) {
    const date = item.dateLabel ?? '';
    const entries = groups.get(date) ?? [];
    entries.push(item);
    groups.set(date, entries);
  }

  return (
    <ContentLayout className={styles.layout(empty, mode === 'feed')}>
      <Stack css={empty ? styles.emptyBody : styles.body}>
        <Stack as="header" css={styles.header}>
          <ContentHeader
            title="Launch Calendar"
            titleAs="h1"
            titleProps={{
              web: empty ? 'h2B' : 'h1B',
              mo: 'h5B',
              language: 'en',
              className: empty
                ? styles.emptyHeading
                : mode === 'feed'
                  ? styles.feedTitle
                  : undefined,
            }}
          />
          <HStack as="nav" aria-label="런칭 캘린더 목록" css={styles.tabs}>
            {launchCalendarTabs.map((tab) => (
              <ButtonLink
                key={tab.mode}
                href={tab.href}
                aria-current={mode === tab.mode ? 'page' : undefined}
                variant={mode === tab.mode ? 'primary' : 'secondary'}
                size="short"
                style={platform === 'mobile' ? styles.mobileTabButton : undefined}
                className={styles.tab}
              >
                <Typography variant="b4M" language="en" className={styles.tabLabel}>
                  {tab.label}
                </Typography>
              </ButtonLink>
            ))}
          </HStack>
        </Stack>
        {empty ? (
          <EmptyState
            layout="launch"
            variant="page"
            title={
              mode === 'upcoming' ? '출시 예정인 상품이 없습니다.' : '등록된 런칭 일정이 없습니다.'
            }
            description="새로운 런칭 소식을 준비하고 있습니다. 조금만 기다려 주세요."
          />
        ) : grouped ? (
          <Stack css={styles.dateGroups} aria-label="런칭 상품">
            {[...groups].map(([date, entries]) => (
              <Stack key={date} css={styles.dateGroup}>
                {date && (
                  <ContentHeader
                    title={date}
                    titleAs="h2"
                    css={styles.dateHeading}
                    titleProps={{
                      variant: 'b4B',
                      className: styles.date,
                    }}
                  />
                )}
                <Stack css={styles.dateCards}>
                  {entries.map((item, index) => (
                    <LaunchCalendarCard key={item.id} item={item} eager={index < 2} compact />
                  ))}
                </Stack>
              </Stack>
            ))}
          </Stack>
        ) : (
          <Grid css={styles.grid} aria-label="런칭 상품">
            {displayItems.map((item, index) => (
              <LaunchCalendarCard
                key={item.id}
                item={item}
                eager={index < 4}
                feed={mode === 'feed'}
              />
            ))}
          </Grid>
        )}
      </Stack>
    </ContentLayout>
  );
}
