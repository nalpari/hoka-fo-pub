'use client';

import Image from 'next/image';

import { Box, Grid } from 'styled-system/jsx';

import {
  Carousel,
  CarouselPagination,
  CarouselViewport,
} from '@/components/common/molecules/Carousel/Carousel';
import { useCarousel } from '@/components/common/molecules/Carousel/CarouselContext';
import { ProductDetailImage } from '@/components/common/molecules/ProductDetailImage';

import { pdpStyles } from './pdp.recipe';

function ProductDetailViewerThumbnails({ images }: { images: string[] }) {
  const { activeIndex, goToSlide } = useCarousel();

  return (
    <Box role="group" aria-label="상품 이미지 미리보기" className={pdpStyles.viewer.thumbnails}>
      {images.map((image, index) => (
        <button
          aria-label={`${index + 1}번 이미지 선택`}
          aria-pressed={index === activeIndex}
          disabled={images.length === 1}
          key={image}
          onClick={() => goToSlide(index)}
          type="button"
          className={pdpStyles.viewer.thumbnailButton}
        >
          <Image
            width={88}
            height={88}
            sizes="100px"
            alt=""
            src={image}
            className={pdpStyles.viewer.thumbnailImage}
          />
        </button>
      ))}
    </Box>
  );
}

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

// [ 개발팀 바인딩 ] 상품 상세에서 선택한 색상의 확대용 이미지 목록과 클릭한 위치를 images와 initialIndex로 전달합니다.
// 뷰어는 같은 목록으로 미리보기와 확대 이미지를 표시하며 별도 조회를 하지 않습니다.
type Props = { images: string[]; initialIndex: number; productName: string };

/** 확대 이미지 선택과 표시를 담당하는 지연 로딩 갤러리입니다. (Displays the deferred gallery for selecting and viewing enlarged images.) */
export default function ProductDetailViewerContent({ images, initialIndex, productName }: Props) {
  return (
    <Carousel initialIndex={initialIndex} itemCount={images.length} loop>
      <Grid gridTemplateColumns="100px minmax(0, 1fr)" alignItems="start" gap="4" pb="10">
        <ProductDetailViewerThumbnails images={images} />
        <ProductDetailViewerGallery images={images} productName={productName} />
      </Grid>
    </Carousel>
  );
}
