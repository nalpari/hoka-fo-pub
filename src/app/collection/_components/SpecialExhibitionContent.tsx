'use client';

import { useLayoutEffect, useRef, useState } from 'react';
import { usePlatform } from '@/context/platform';

import { cx } from 'styled-system/css';
import { Box, Flex, Grid, Stack } from 'styled-system/jsx';

import { Button } from '@/components/common/atoms/Button';
import { Typography } from '@/components/common/atoms/Typography';

import {
  listingCardOptions,
  ProductCard,
} from '@/components/common/molecules/ProductCard/ProductCard';

import { catalogHeading } from '@/components/catalog/catalogHeading.recipe';

import { collectionStyles } from './Collection.recipe';
import type { SpecialExhibitionCategory } from './specialExhibition.data';

type SpecialExhibitionContentProps = {
  categories: readonly SpecialExhibitionCategory[];
  heroImage?: { desktopSrc: string; mobileSrc?: string; alt: string };
};

// [ 개발팀 바인딩 ] 기획전 통합 소유자가 조회·갱신한 BO 대표 이미지 URL과 대체 텍스트를 heroImage로 전달합니다.
// 모바일 전용 이미지가 없으면 PC URL을 사용하며, 미전달 시 퍼블리싱 준비 영역을 표시합니다.
// categories의 각 상품에 activityLabels를 지정합니다. 빈 배열이면 활동을 숨기고 생략하면 상품의 use를 사용합니다.
/** 기획전 카테고리와 상품의 판매 상태를 표시합니다. (Displays exhibition categories and product availability.) */
export function SpecialExhibitionContent({ categories, heroImage }: SpecialExhibitionContentProps) {
  const platform = usePlatform();
  const tabsRef = useRef<HTMLDivElement>(null);
  const sectionsRef = useRef<HTMLDivElement>(null);
  const [activeCategory, setActiveCategory] = useState<string>();
  const selectedCategory = categories.some(({ id }) => id === activeCategory)
    ? activeCategory
    : categories[0]?.id;

  useLayoutEffect(() => {
    const tabs = tabsRef.current;
    const list = sectionsRef.current;
    if (!tabs || !list || !list.childElementCount) return;

    const sections = Array.from(list.children);
    let observer: IntersectionObserver;
    const alignSections = () => {
      // 첫 제목의 자연스러운 여백까지 포함해 클릭과 스크롤 감지에 같은 기준선을 씁니다.
      const offset =
        parseFloat(getComputedStyle(tabs).top) +
        tabs.getBoundingClientRect().height +
        parseFloat(getComputedStyle(list).paddingTop);
      list.style.setProperty('--collection-anchor-offset', `${offset}px`);

      // 스크롤 위치가 정수로 반올림돼도 도착한 제목이 감지되도록 1px 안쪽을 관찰합니다.
      const marker = Math.min(Math.ceil(offset) + 1, window.innerHeight - 1);
      observer?.disconnect();
      observer = new IntersectionObserver(
        (entries) => {
          const current = entries.find((entry) => entry.isIntersecting);
          if (current) setActiveCategory(current.target.id);
        },
        { rootMargin: `-${marker}px 0px ${marker + 1 - window.innerHeight}px 0px` },
      );
      sections.forEach((section) => observer.observe(section));
    };

    alignSections();
    const resizeObserver = new ResizeObserver(alignSections);
    resizeObserver.observe(tabs, { box: 'border-box' });
    window.addEventListener('resize', alignSections);
    return () => {
      observer.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener('resize', alignSections);
      list.style.removeProperty('--collection-anchor-offset');
    };
  }, [categories, platform]);

  const moveToCategory = (id: string) => {
    setActiveCategory(id);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <main>
      <section aria-label="기획전 대표 이미지" className={collectionStyles.hero}>
        {heroImage ? (
          // BO supplies URLs without dimensions. Keep the image in flow on both platforms.
          <img
            alt={heroImage.alt}
            className={collectionStyles.heroImage}
            src={
              platform === 'mobile'
                ? (heroImage.mobileSrc ?? heroImage.desktopSrc)
                : heroImage.desktopSrc
            }
          />
        ) : (
          <Typography as="p" web="h10" mo="h8">
            기획전 이미지 영역
          </Typography>
        )}
      </section>

      <Stack css={collectionStyles.body}>
        <Box css={collectionStyles.titleRegion}>
          <Typography as="h1" className={catalogHeading}>
            Winter Trail Collection
          </Typography>
        </Box>

        <Box ref={tabsRef} css={collectionStyles.tabsBar}>
          <Flex css={collectionStyles.tabs}>
            {categories.map((category) => {
              const selected = selectedCategory === category.id;
              return (
                <Button
                  aria-controls={category.id}
                  aria-pressed={selected}
                  className={cx(collectionStyles.tab, selected && collectionStyles.activeTab)}
                  key={category.id}
                  onClick={() => moveToCategory(category.id)}
                  type="button"
                  variant="unstyled"
                >
                  {category.title}
                </Button>
              );
            })}
          </Flex>
        </Box>

        <Stack ref={sectionsRef} css={collectionStyles.categories}>
          {categories.map((category) => (
            <section id={category.id} key={category.id} className={collectionStyles.category}>
              <Stack css={collectionStyles.categoryContent}>
                <Typography as="h2" className={collectionStyles.categoryHeading} web="h9B" mo="h8B">
                  {category.title}
                </Typography>
                <Grid css={collectionStyles.products}>
                  {category.products.map((product) => (
                    <ProductCard
                      href={`/products/${product.id}`}
                      key={product.id}
                      activityLabels={product.activityLabels}
                      options={listingCardOptions}
                      product={product}
                      soldOut={product.listingSoldOut}
                      soldOutPresentation="tile"
                      variant="listing"
                    />
                  ))}
                </Grid>
              </Stack>
            </section>
          ))}
        </Stack>
      </Stack>
    </main>
  );
}
