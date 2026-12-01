'use client';

import { useEffect, useState } from 'react';

import { cx } from 'styled-system/css';
import { Box, Flex, Grid, Stack } from 'styled-system/jsx';

import { Button } from '@/components/common/atoms/Button';
import { Typography } from '@/components/common/atoms/Typography';

import { ProductCard } from '@/components/common/molecules/ProductCard/ProductCard';

import { catalogHeading } from '@/components/catalog/catalogHeading.recipe';

import { collectionStyles } from './Collection.recipe';
import { specialExhibitionCategories } from './specialExhibition.data';

/** 기획전의 앵커 카테고리와 고정 상품 목록을 표시합니다. (Displays anchored categories and fixed product listings for a special exhibition.) */
export function SpecialExhibitionContent() {
  const [activeCategory, setActiveCategory] = useState(specialExhibitionCategories[0].id);

  useEffect(() => {
    const sections = specialExhibitionCategories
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
  }, []);

  const moveToCategory = (id: string) => {
    setActiveCategory(id);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <main>
      <section aria-label="기획전 대표 이미지" className={collectionStyles.hero}>
        <Typography as="p" web="h10" mo="h8">
          기획전 이미지 영역
        </Typography>
      </section>

      <Stack css={collectionStyles.body}>
        <Box css={collectionStyles.titleRegion}>
          <Typography as="h1" className={catalogHeading}>
            Winter Trail Collection
          </Typography>
        </Box>

        <Box css={collectionStyles.tabsBar}>
          <Flex css={collectionStyles.tabs}>
            {specialExhibitionCategories.map((category) => {
              const selected = activeCategory === category.id;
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
          {specialExhibitionCategories.map((category) => (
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
                      options={['promotion', 'like', 'colors']}
                      product={product}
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
