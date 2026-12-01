'use client';

import { useSearchParams } from 'next/navigation';

import { type ReactNode, useMemo, useState } from 'react';
import { usePlatform } from '@/context/platform';

import { css } from 'styled-system/css';
import { Box, Flex, HStack, Stack, VStack } from 'styled-system/jsx';

import { Accordion } from '@/components/common/atoms/Accordion';
import { Button } from '@/components/common/atoms/Button';
import { dataListRecipe } from '@/components/common/atoms/DataList.recipe';
import { EmptyState } from '@/components/common/atoms/EmptyState';
import { FilterTabs } from '@/components/common/atoms/FilterTabs';
import { Icon } from '@/components/common/atoms/Icon';
import { Typography } from '@/components/common/atoms/Typography';

import { ContentHeader } from '@/components/common/molecules/ContentHeader';
import { SearchField } from '@/components/common/molecules/SearchField';

import {
  expandedFaqPreviewEntries,
  faqCategories,
  type FaqCategory,
  faqs,
} from '@/app/support/faq/faq.data';
import { supportNavigation } from '@/app/support/support.navigation';
import { CustomerCenterLayout } from '@/components/support/CustomerCenterLayout';

const styles = {
  categoryRail: css({
    gap: '8px',
    _mobile: { gap: '6px', px: 'var(--layout-mobile-inline-gutter)' },
  }),
  categoryItem: css({ '&&& span': { fontWeight: '400', _mobile: { fontWeight: '400' } } }),
  searchForm: css({
    justifyContent: 'center',
    alignItems: 'center',
    gap: '12px',
    pt: '6',
    _mobile: { pt: '0', gap: '8px' },
  }),
  searchField: css({
    w: '520px',
    minW: '0',
    _mobile: { w: 'auto', flex: '1' },
    '& > div': { py: '8px' },
    '&& input': { fontWeight: '400', lineHeight: 'body' },
  }),
  searchButton: css({
    flexShrink: '0',
    '--button-height': '48px',
    _mobile: { '--button-height': '42px' },
  }),
  questionMarker: css({ flexShrink: '0', w: '17px' }),
};

type Props = {
  category: FaqCategory;
  categories: FaqCategory[];
  onCategoryChange: (category: FaqCategory) => void;
};
function FaqCategoryNav({ category, categories, onCategoryChange }: Props) {
  return (
    <Box
      as="nav"
      aria-label="FAQ 카테고리"
      pt="32px"
      pb="32px"
      _mobile={{ pt: '24px', mx: 'calc(-1 * var(--layout-mobile-inline-gutter))' }}
    >
      <FilterTabs
        ariaLabel="FAQ 카테고리"
        itemClassName={() => styles.categoryItem}
        onValueChange={onCategoryChange}
        options={categories.map((item) => ({
          label: item === 'AS/품질' ? 'AS/불량' : item,
          value: item,
        }))}
        value={category}
        variant="fill"
        railClassName={styles.categoryRail}
      />
    </Box>
  );
}
type FaqSearchProps = {
  query: string;
  onQueryChange: (query: string) => void;
};
function FaqSearch({ query, onQueryChange }: FaqSearchProps) {
  return (
    <Flex
      as="form"
      role="search"
      className={styles.searchForm}
      onSubmit={(event) => event.preventDefault()}
    >
      <Box className={styles.searchField}>
        <SearchField
          as="div"
          iconPlacement="start"
          label="질문 또는 답변 검색"
          value={query}
          onValueChange={onQueryChange}
        />
      </Box>
      <Button type="submit" variant="primary" size="tall" className={styles.searchButton}>
        <Typography web="b4B" mo="b5B">
          검색
        </Typography>
      </Button>
    </Flex>
  );
}
type FaqControlsProps = {
  category: FaqCategory;
  query: string;
  categories: FaqCategory[];
  onCategoryChange: (category: FaqCategory) => void;
  onQueryChange: (query: string) => void;
};
function FaqControls({
  category,
  query,
  categories,
  onCategoryChange,
  onQueryChange,
}: FaqControlsProps) {
  return (
    <Box pt="8">
      <FaqSearch query={query} onQueryChange={onQueryChange} />
      <FaqCategoryNav
        category={category}
        categories={categories}
        onCategoryChange={onCategoryChange}
      />
    </Box>
  );
}
type FaqQuestionProps = {
  question: string;
};
function FaqQuestion({ question }: FaqQuestionProps) {
  return (
    <HStack gap="2" minW="0" alignItems="flex-start">
      <Typography as="span" variant="b2B" language="en" className={styles.questionMarker}>
        Q
      </Typography>
      <Typography as="span" variant="b3M">
        {question}
      </Typography>
    </HStack>
  );
}
type FaqAnswerProps = {
  answer: ReactNode;
};
function FaqAnswer({ answer }: FaqAnswerProps) {
  return (
    <Box bg="surface.answer" px="4" py="6" whiteSpace="pre-line">
      {typeof answer === 'string' ? (
        <Stack gap="4">
          {answer.split('\n\n').map((paragraph, index) => (
            <Stack gap="2.5" key={index}>
              {paragraph.split('\n').map((line, lineIndex) => (
                <Typography as="p" variant="b6" key={lineIndex}>
                  {line}
                </Typography>
              ))}
            </Stack>
          ))}
        </Stack>
      ) : (
        <Typography as="div" variant="b6">
          {answer}
        </Typography>
      )}
    </Box>
  );
}
type FaqListEntry = {
  id?: string;
  question: string;
  answer: ReactNode;
};
type FaqListProps = {
  entries: readonly FaqListEntry[];
  openQuestion: string | null;
  onToggle: (question: string) => void;
};
function FaqList({ entries, openQuestion, onToggle }: FaqListProps) {
  return (
    <Box as="section" aria-label="자주 묻는 질문">
      {entries.length ? (
        <Accordion
          indicator={
            <Flex as="span" w="24px" h="24px" alignItems="center" justifyContent="center">
              <Icon name="chevron-down-regular" size="16px" />
            </Flex>
          }
          className={
            dataListRecipe({
              top: 'thinSubtle',
              itemLayout: 'faqAccordion',
              columnGap: 'unchanged',
            }).root
          }
          multiple={false}
          value={openQuestion ? [openQuestion] : []}
          onValueChange={(values) => {
            const question = values[0] ?? openQuestion;
            if (question !== null) onToggle(question);
          }}
          items={entries.map((item) => ({
            value: item.id ?? item.question,
            title: <FaqQuestion question={item.question} />,
            content: <FaqAnswer answer={item.answer} />,
          }))}
        />
      ) : (
        <EmptyState layout="faq" title="검색 결과가 없습니다." />
      )}
    </Box>
  );
}

type FaqContentProps =
  | { previewEmpty?: false; previewExpanded?: boolean }
  | { previewEmpty: true; previewExpanded?: never };

/** [ 개발팀 바인딩 ] previewExpanded는 1973:16070의 질문·본문과 초기 펼침을 재현하는 표시 fixture입니다. 기본 FAQ 데이터는 유지하며 검색·분류·펼침만 로컬로 처리합니다. 실제 FAQ 연결 소유자가 항목 ID·질문·본문과 조회 상태를 제공해야 하며 이 미리보기는 요청·성공·실패를 실행하지 않습니다. */
/** 자주 묻는 질문의 분류와 펼침 상태를 관리합니다. (Manages FAQ categories and expanded answers.) */
export function RouteContent({ previewEmpty = false, previewExpanded = false }: FaqContentProps) {
  const fromMyPage = useSearchParams().get('from') === 'mypage';
  const platform = usePlatform();
  const sourceEntries = previewExpanded ? expandedFaqPreviewEntries : faqs;
  const [category, setCategory] = useState<FaqCategory>('전체');
  const [query, setQuery] = useState(previewEmpty ? '검색 결과 없음' : '');
  const [shown, setShown] = useState(10);
  const [open, setOpen] = useState<string | null | undefined>(
    previewExpanded ? 'preview-member-benefits' : undefined,
  );
  const openQuestion = open === undefined ? (platform === 'web' ? faqs[0].question : null) : open;
  const entries = useMemo(
    () =>
      previewEmpty
        ? []
        : sourceEntries.filter(
            (item) =>
              (category === '전체' || item.category === category) &&
              `${item.question} ${item.answer}`.toLowerCase().includes(query.toLowerCase()),
          ),
    [category, query, previewEmpty, sourceEntries],
  );
  const displayed = entries.slice(0, shown);
  const more =
    shown < entries.length
      ? {
          counter: { current: displayed.length, total: entries.length },
          onLoadMore: () => setShown((count) => count + 10),
        }
      : undefined;
  const changeCategory = (next: FaqCategory) => {
    setCategory(next);
    setShown(10);
    setOpen(null);
  };
  return (
    <CustomerCenterLayout
      className={css({ _mobile: { pb: '72px' } })}
      header={
        <ContentHeader
          title="FAQs"
          titleAs="h1"
          titleProps={{ web: 'h6', mo: 'h7' }}
        />
      }
      activePath="/support/faq"
      groups={supportNavigation}
      breadcrumbItems={[
        { label: 'Home', href: '/' },
        fromMyPage
          ? { label: '마이페이지', href: '/mypage' }
          : { label: '고객센터', href: '/support' },
        { label: 'FAQs' },
      ]}
      footer={
        more ? (
          <VStack className={dataListRecipe().loadMore}>
            <Button
              variant="plain"
              size="lg"
              onClick={more.onLoadMore}
              loadMore={{ counter: more.counter }}
            />
          </VStack>
        ) : null
      }
    >
      <FaqControls
        category={category}
        query={query}
        categories={faqCategories}
        onCategoryChange={changeCategory}
        onQueryChange={(value) => {
          setQuery(value);
          setShown(10);
        }}
      />
      {
        <FaqList
          entries={previewEmpty ? [] : displayed}
          openQuestion={openQuestion}
          onToggle={(question) => setOpen(openQuestion === question ? null : question)}
        />
      }
    </CustomerCenterLayout>
  );
}
