'use client';

import Image from 'next/image';

import { Box, Grid } from 'styled-system/jsx';

import {
  Carousel,
  CarouselPagination,
  CarouselViewport,
} from '@/components/common/molecules/Carousel/Carousel';
import { ProductDetailImage } from '@/components/common/molecules/ProductDetailImage';

import { pdpStyles } from './pdp.recipe';

type ProductDetailViewerGalleryProps = { images: string[]; productName: string };

function ProductDetailViewerGallery({ images, productName }: ProductDetailViewerGalleryProps) {
  return (
    <Grid minW="0" w="100%" alignContent="start" gap="0">
      <CarouselViewport
        className={pdpStyles.viewer.carousel}
        freeMode={false}
        showScrollbar={false}
      >
        {images.map((image, index) => (
          <Box w="100%" key={image}>
            <ProductDetailImage
              eager={index === 0}
              alt={`${productName} ${index + 1}`}
              src={image}
            />
          </Box>
        ))}
      </CarouselViewport>
      <CarouselPagination className={pdpStyles.viewer.pagination} label="상품 이미지 선택" />
    </Grid>
  );
}

type Props = { images: string[]; initialIndex: number; productName: string };

/** 확대 이미지 선택과 표시를 담당하는 지연 로딩 갤러리입니다. (Displays the deferred gallery for selecting and viewing enlarged images.) */
export default function ProductDetailViewerContent({ images, initialIndex, productName }: Props) {
  return (
    <Carousel initialIndex={initialIndex} itemCount={images.length} loop>
      <Grid gridTemplateColumns="100px minmax(0, 1fr)" alignItems="start" gap="4" pb="10">
        <CarouselPagination
          className={pdpStyles.viewer.thumbnails}
          label="상품 이미지 미리보기"
          renderItem={(index, isActive, select) => (
            <button
              aria-label={`${index + 1}번 이미지 선택`}
              aria-pressed={isActive}
              key={images[index]}
              onClick={() => select(index)}
              type="button"
              className={pdpStyles.viewer.thumbnailButton}
            >
              <Image
                width={88}
                height={88}
                sizes="88px"
                alt=""
                src={images[index]}
                className={pdpStyles.viewer.thumbnailImage}
              />
            </button>
          )}
        />
        <ProductDetailViewerGallery images={images} productName={productName} />
      </Grid>
    </Carousel>
  );
}
