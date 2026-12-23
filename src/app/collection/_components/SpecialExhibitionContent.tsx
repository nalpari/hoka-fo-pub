'use client';

import { useEffect, useState } from 'react';
import { usePlatform } from '@/context/platform';

import { cx } from 'styled-system/css';
import { Box, Flex, Grid, Stack } from 'styled-system/jsx';

import { Button } from '@/components/common/atoms/Button';
import { Typography } from '@/components/common/atoms/Typography';

import { ProductCard } from '@/components/common/molecules/ProductCard/ProductCard';

import { catalogHeading } from '@/components/catalog/catalogHeading.recipe';

import { collectionStyles } from './Collection.recipe';
import type { SpecialExhibitionCategory } from './specialExhibition.data';

type SpecialExhibitionContentProps = {
  categories: readonly SpecialExhibitionCategory[];
  heroImage?: { desktopSrc: string; mobileSrc?: string; alt: string };
};

// [ 개발팀 바인딩 ] 기획전 통합 소유자가 조회·갱신한 BO 대표 이미지 URL과 대체 텍스트를 heroImage로 전달합니다.
// 모바일 전용 이미지가 없으면 PC URL을 사용하며, 미전달 시 퍼블리싱 준비 영역을 표시합니다.
/** 기획전 카테고리와 상품의 판매 상태를 표시합니다. (Displays exhibition categories and product availability.) */
export function SpecialExhibitionContent({ categories, heroImage }: SpecialExhibitionContentProps) {
  const platform = usePlatform();
  const [activeCategory, setActiveCategory] = useState<string>();
  const selectedCategory = categories.some(({ id }) => id === activeCategory)
    ? activeCategory
    : categories[0]?.id;

  useEffect(() => {
    const sections = categories
      .map(({ id }) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        const firstVisible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((first, second) => first.boundingClientRect.top - second.boundingClientRect.top)[0];
        if (firstVisible) setActiveCategory(firstVisible.target.id);
      },
      { rootMargin: '-25% 0px -65%', threshold: 0 },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [categories]);

  const moveToCategory = (id: string) => {
    setActiveCategory(id);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <main>
      <section aria-label="기획전 대표 이미지" className={collectionStyles.hero}>
        {heroImage ? (
          // BO supplies URLs without dimensions. The mobile image's intrinsic height sizes the section.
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

        <Box css={collectionStyles.tabsBar}>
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

        <Stack css={collectionStyles.categories}>
          {categories.map((category) => (
            <section id={category.id} key={category.id} className={collectionStyles.category}>
              <Stack css={collectionStyles.categoryContent}>
                <Typography as="h2" className={collectionStyles.categoryHeading} web="h9B" mo="h8B">
                  {category.title}
                </Typography>
                <Grid css={collectionStyles.products}>
                  {category.products.map((product) => (
                    <ProductCard
                      thumbnailSpacing="exhibition"
                      href={`/products/${product.id}`}
                      key={product.id}
                      options={['promotion', 'like', 'colors']}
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
