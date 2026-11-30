'use client';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';

import {
  Component,
  type CSSProperties,
  Fragment,
  type MouseEventHandler,
  type ReactNode,
  type Ref,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
} from 'react';
import { type Platform, usePlatform } from '@/context/platform';

import { css, cva } from 'styled-system/css';
import { Box, Flex, Grid, HStack, Stack, VStack } from 'styled-system/jsx';

import { Accordion, type AccordionEntry } from '@/components/common/atoms/Accordion';
import { Button, type ButtonIconProps, ButtonLink } from '@/components/common/atoms/Button';
import { Checkbox } from '@/components/common/atoms/Checkbox';
import { dataListBoundaryRecipe, dataListRecipe } from '@/components/common/atoms/DataList.recipe';
import { DescriptionList } from '@/components/common/atoms/DescriptionList';
import { Divider } from '@/components/common/atoms/Divider';
import { EmptyState } from '@/components/common/atoms/EmptyState';
import { Icon } from '@/components/common/atoms/Icon';
import { NumberStepper } from '@/components/common/atoms/NumberStepper';
import { SegmentedControl } from '@/components/common/atoms/SegmentedControl';
import { Toast, type ToastNotice } from '@/components/common/atoms/Toast';
import { Typography } from '@/components/common/atoms/Typography';
import { Wishlist } from '@/components/common/atoms/Wishlist';

import {
  Carousel,
  CarouselControls,
  CarouselPagination,
  CarouselViewport,
} from '@/components/common/molecules/Carousel/Carousel';
import { CarouselSection } from '@/components/common/molecules/CarouselSection';
import { ContentHeader } from '@/components/common/molecules/ContentHeader';
import { HelpTooltip } from '@/components/common/molecules/HelpTips';
import {
  ProductCard,
  type ProductCardProduct,
  ProductIdentity,
} from '@/components/common/molecules/ProductCard/ProductCard';
import { ProductDetailImage } from '@/components/common/molecules/ProductDetailImage';
import { ProductColorSelector as ColorSelector } from '@/components/common/molecules/ProductOptionSelectors/ProductColorSelector';
import { ProductSizeSelector as SizeSelector } from '@/components/common/molecules/ProductOptionSelectors/ProductSizeSelector';
import { ProductWidthSelector } from '@/components/common/molecules/ProductOptionSelectors/ProductWidthSelector';

import { SystemStatusPage } from '@/components/common/organisms/SystemStatusPage';

import { ContentLayout } from '@/components/common/layouts/ContentLayout';
import { ContentSection } from '@/components/common/layouts/ContentSection';
import { ModalDialog } from '@/components/common/layouts/ModalDialog';

import { productDetailCare } from '@/app/products/[id]/productDetailCare';
import {
  getProductDetailPresentation,
  getProductMeasurementChart,
  productDetailAnchors,
  productDetailAnchorsWithSize,
  productDetailSizeAnchor,
  type ProductDetailSpecification,
  type ProductEditorialFeature,
  type ProductTechnicalScaleData,
} from '@/app/products/[id]/productDetailPresentation';
import {
  apparelAlsoViewedProducts,
  apparelFeatures,
  getSelectedOptionsPreview,
  prepareProductDetailPreview,
  type ProductDetailPreview,
  productDetailPreviews,
  restockPhoneRequiredNotice,
} from '@/app/products/[id]/productDetailPreviews';
import { productInquiries } from '@/app/products/[id]/productInquiries';
import { productSizeOptions } from '@/app/products/[id]/productSizeOptions';
import {
  InquiryCategoryFields,
  InquiryFormActions,
  InquiryMessageFields,
} from '@/app/support/inquiries/new/_components/InquiryFormContent';
import {
  type Gender,
  genderOptions,
  guideCategories,
  type GuideChart,
  shoeGuide,
  type Unit,
} from '@/app/support/size-guide/size-guide.data';
import { InquiryCautions } from '@/components/support/InquiryCautions';
import { formatProductOptions } from '@/lib/formatProductOptions';
import {
  type Product,
  type ProductMeasurementChart,
  products,
  type ProductWidthOption,
} from '@/mocks/products';
import { type CartItem } from '@/types/cart';
const ProductDetailViewerContent = dynamic(() => import('./ProductDetailViewerContent'), {
  loading: () => <Typography role="status">상품 이미지를 불러오는 중입니다.</Typography>,
});
class ViewerContentBoundary extends Component<
  {
    children: ReactNode;
  },
  {
    failed: boolean;
  }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? (
      <Typography role="alert">
        이미지를 불러오지 못했습니다. 뷰어를 닫고 페이지를 새로고침해 주세요.
      </Typography>
    ) : (
      this.props.children
    );
  }
}
function ProductDetailGrid({ children }: { children: ReactNode }) {
  return (
    <Grid
      w="min(calc(100% - var(--layout-web-content-inline-space)), var(--layout-web-content-max-width))"
      mx="auto"
      gridTemplateColumns="minmax(0, 1016fr) minmax(340px, 484fr)"
      gap="8"
      _mobile={{ display: 'block', w: '100%' }}
    >
      {children}
    </Grid>
  );
}
type Props = {
  isViewing: boolean;
  children: ReactNode;
  footer: ReactNode;
};
/** Keep the purchasing grid contained and its footer outside the grid. */
function ProductDetailBody({ isViewing, children, footer }: Props) {
  return (
    <Box hidden={isViewing}>
      <ProductDetailGrid>{children}</ProductDetailGrid>
      {footer}
    </Box>
  );
}
const ProductDetailLayoutStyles = {
  page: css({ w: '100%', pt: '14', pb: '24', _mobile: { pt: 0 } }),
};
type ProductDetailLayoutProps = {
  viewer: ReactNode;
  isViewing: boolean;
  children: ReactNode;
  footer: ReactNode;
};
function ProductDetailLayout({ viewer, isViewing, children, footer }: ProductDetailLayoutProps) {
  return (
    <ContentLayout className={ProductDetailLayoutStyles.page}>
      {viewer}
      <ProductDetailBody isViewing={isViewing} footer={footer}>
        {children}
      </ProductDetailBody>
    </ContentLayout>
  );
}
type ProductDetailImageViewerProps = {
  images: string[];
  initialIndex: number;
  onClose: () => void;
  productName: string;
};
const viewerClose = css({
  position: 'absolute',
  top: '8',
  right: '8',
  zIndex: '2',
  _focusVisible: { outline: '2px solid var(--color-focus-ring)', outlineOffset: '2px' },
});
function ProductDetailImageViewer({
  images,
  initialIndex,
  onClose,
  productName,
}: ProductDetailImageViewerProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    closeRef.current?.focus({ preventScroll: true });
  }, []);
  return (
    <Box
      as="section"
      position="relative"
      w="100%"
      maxW="var(--layout-web-content-max-width)"
      mx="auto"
      bg="var(--color-white-000)"
      aria-label={`${productName} 상품 이미지 상세`}
      onKeyDown={(event) => {
        if (event.key === 'Escape') {
          event.stopPropagation();
          onClose();
        }
      }}
    >
      <Typography as="h1" srOnly>
        {productName} 상품 이미지
      </Typography>
      <Button
        ref={closeRef}
        aria-label="이미지 뷰어 닫기"
        className={viewerClose}
        onClick={onClose}
        variant="icon"
        size={24}
      >
        <Icon name="hoka-action-xmark-regular" size="24px" />
      </Button>
      <ViewerContentBoundary>
        <ProductDetailViewerContent
          images={images}
          initialIndex={initialIndex}
          productName={productName}
        />
      </ViewerContentBoundary>
    </Box>
  );
}
type ProductImageGridProps = {
  images: string[];
  productName: string;
  onOpenImage: (index: number) => void;
};
function ProductImageGrid({ images, productName, onOpenImage }: ProductImageGridProps) {
  return (
    <Grid aria-label="상품 이미지" gap="4" gridTemplateColumns="repeat(2, minmax(0, 1fr))">
      {images.map((image, index) => (
        <ProductDetailImage
          eager={index === 0}
          alt={`${productName} ${index + 1}`}
          key={image}
          onClick={() => onOpenImage(index)}
          src={image}
        />
      ))}
    </Grid>
  );
}
const carouselStyles = {
  dots: css({
    position: 'relative',
    zIndex: '1',
    mt: '-24px',
    pb: '16px',
    display: 'flex',
    justifyContent: 'center',
    gap: '5px',
  }),
};
type ProductImageCarouselProps = {
  images: string[];
  productName: string;
};
function ProductImageCarousel({ images, productName }: ProductImageCarouselProps) {
  return (
    <Box as="section" aria-label="상품 이미지" bg="var(--color-black-10)">
      <Carousel itemCount={images.length} loop>
        <CarouselViewport freeMode={false} mobileItemGutter={0} mode="mobile" showScrollbar={false}>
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
        <CarouselPagination className={carouselStyles.dots} label="상품 이미지 선택" />
      </Carousel>
    </Box>
  );
}
type ProductDetailGalleryProps = {
  images: string[];
  productName: string;
  onOpenImage: (index: number) => void;
};
/** 상품 이미지를 그리드 또는 캐러셀로 표시합니다. (Displays product images in a grid or carousel.) */
function ProductDetailGallery({ images, productName, onOpenImage }: ProductDetailGalleryProps) {
  const platform = usePlatform();
  if (platform === 'mobile')
    return <ProductImageCarousel images={images} productName={productName} />;
  return <ProductImageGrid onOpenImage={onOpenImage} images={images} productName={productName} />;
}
type InquiryBoardHeaderProps = {
  headingId: string;
  title: string;
  count: number;
  variant?: 'default' | 'product';
  filterDisabled?: boolean;
  excludePrivate: boolean;
  onExcludePrivateChange: (checked: boolean) => void;
  action?: ReactNode;
};
/** 문의 게시판의 제목·건수·필터 동작을 배치합니다. (Arranges the inquiry board title, count, and filter action.) */
function InquiryBoardHeader({
  headingId,
  title,
  count,
  variant = 'default',
  filterDisabled,
  excludePrivate,
  onExcludePrivateChange,
  action,
}: InquiryBoardHeaderProps) {
  return (
    <Flex
      alignItems="center"
      justifyContent="space-between"
      gap="4"
      pb={variant === 'product' ? '23px' : '5'}
      className={dataListBoundaryRecipe({ bottom: 'subtle' })}
      _mobile={
        variant === 'product'
          ? {
              display: 'grid',
              gridTemplateColumns: 'minmax(0, 1fr) auto',
              gap: '0',
              pb: '0',
              borderBottomWidth: '0',
            }
          : { flexWrap: 'wrap' }
      }
    >
      <ContentHeader
        titleAs="h3"
        title={variant === 'product' ? title : `${title}(${count})`}
        count={variant === 'product' ? count : undefined}
        countProps={{ variant: 'b1M' }}
        variant={variant === 'product' ? 'productSection' : 'standard'}
        titleProps={{
          id: headingId,
          web: variant === 'product' ? 'h10B' : 'b2',
          mo: variant === 'product' ? 'h8' : 'b2',
          weight: variant === 'product' ? undefined : 'bold',
        }}
        orientation="horizontal"
        justifyContent="flex-start"
        flexWrap="wrap"
        gap="5"
        _mobile={variant === 'product' ? { display: 'contents' } : { gap: '3' }}
        action={
          <Box
            display="contents"
            _mobile={
              variant === 'product'
                ? {
                    display: 'block',
                    gridColumn: '1 / -1',
                    order: '2',
                    mt: '16px',
                    py: '16px',
                    borderTop: '1px solid var(--color-black-20)',
                  }
                : undefined
            }
          >
            <Checkbox
              label="비밀글 제외"
              variant="filter"
              disabled={filterDisabled}
              checked={excludePrivate}
              onCheckedChange={onExcludePrivateChange}
            />
          </Box>
        }
      />
      {action}
    </Flex>
  );
}
function InquiryBoardContent({
  item,
  variant = 'default',
}: {
  item: InquiryBoardEntry;
  variant?: 'default' | 'product';
}) {
  return item.visibility === 'restricted' ? (
    <Typography as="p" variant="b6" tone={variant === 'product' ? 'subtle' : undefined}>
      비공개글은 작성자 본인만 확인할 수 있습니다.
    </Typography>
  ) : (
    <Stack gap="6">
      <Typography as="div" variant="b6">
        {item.content}
      </Typography>
      {item.answer != null && (
        <Grid
          gap={variant === 'product' ? '3' : '2'}
          borderTop={variant === 'product' ? '1px solid token(colors.black.20)' : undefined}
          pt={variant === 'product' ? '6' : undefined}
        >
          <Typography variant="b6B">답변</Typography>
          <Typography as="div" variant="b6" tone={variant === 'product' ? 'subtle' : undefined}>
            {item.answer}
          </Typography>
        </Grid>
      )}
    </Stack>
  );
}
type InquiryMetadata = {
  id: string;
  author: string;
  date: string;
  status: 'pending' | 'answered';
};
/** Restricted entries deliberately carry no private title, body, or answer. */
type InquiryBoardEntry = InquiryMetadata &
  (
    | {
        visibility: 'restricted';
      }
    | {
        visibility: 'public' | 'private';
        title: string;
        content: ReactNode;
        answer?: ReactNode;
      }
  );
type InquiryBoardProps = {
  title: string;
  items: readonly InquiryBoardEntry[];
  action?: ReactNode;
  defaultExpandedIds?: string[];
  className?: string;
  variant?: 'default' | 'product';
  pageSize?: number;
  loadMoreSize?: number;
};
const styles = {
  trigger: css({
    textAlign: 'left',
    _focusVisible: { outline: '2px solid var(--color-focus-ring)', outlineOffset: '-2px' },
  }),
  productPanel: css({
    p: '6',
    bg: 'black.10',
    borderTop: '1px solid token(colors.black.20)',
    overflowWrap: 'anywhere',
    whiteSpace: 'pre-wrap',
  }),
  title: css({ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }),
  metadata: css({ textAlign: 'center', _mobile: { textAlign: 'left' } }),
  panel: css({
    p: '32px 20px',
    bg: 'var(--colors-surface-subtle)',
    borderTop: '1px solid var(--color-border-default)',
    overflowWrap: 'anywhere',
    whiteSpace: 'pre-wrap',
    _mobile: { p: '24px 12px' },
  }),
};
function InquirySubject({
  item,
  variant,
}: {
  item: InquiryBoardEntry;
  variant: 'default' | 'product';
}) {
  const isPrivate = item.visibility !== 'public';
  return (
    <Grid
      as="span"
      data-list-columns
      gridTemplateColumns="minmax(0, 1fr) 100px 100px 100px"
      alignItems="center"
      w="100%"
      minH={variant === 'product' ? '59px' : '60px'}
      pl={variant === 'product' ? '6' : '5'}
      pr={variant === 'product' ? '0' : '5'}
      rowGap="0"
      _mobile={{
        gridTemplateColumns: 'minmax(0, 1fr) auto auto',
        rowGap: '3',
        px: '3',
        py: '4',
      }}
    >
      <Flex
        as="span"
        alignItems="center"
        gap="2"
        minW="0"
        direction={variant === 'product' ? 'row-reverse' : 'row'}
        justifyContent={variant === 'product' ? 'flex-end' : undefined}
        _mobile={{ gridColumn: '1 / -1' }}
      >
        <Typography variant="b6" className={styles.title}>
          {item.visibility === 'restricted' ? '비공개 문의글입니다.' : item.title}
        </Typography>
        {isPrivate && <Icon name="lock-keyhole-regular" size={14} alt="" aria-hidden="true" />}
      </Flex>
      <Typography variant="b6" tone="tertiary" className={styles.metadata}>
        {item.author}
      </Typography>
      <Typography
        as="time"
        dateTime={item.date}
        variant="b6"
        tone="tertiary"
        className={styles.metadata}
      >
        {item.date}
      </Typography>
      <Typography variant="b6B" className={styles.metadata}>
        {item.status === 'answered' ? '답변완료' : variant === 'product' ? '접수' : '답변대기'}
      </Typography>
    </Grid>
  );
}
/** Shared inquiry board for product details and account inquiry history. */
function InquiryBoard({
  title,
  items,
  action,
  defaultExpandedIds,
  className,
  variant = 'default',
  pageSize,
  loadMoreSize = 16,
}: InquiryBoardProps) {
  const headingId = useId();
  const [excludePrivate, setExcludePrivate] = useState(false);
  const [shownCount, setShownCount] = useState(pageSize ?? items.length);
  const visibleItems = excludePrivate
    ? items.filter((item) => item.visibility === 'public')
    : items;
  const limit = pageSize === undefined ? visibleItems.length : shownCount;
  const displayedItems = visibleItems.slice(0, limit);
  const nextCount = Math.min(loadMoreSize, visibleItems.length - limit);
  const more =
    nextCount > 0
      ? {
          counter: { current: displayedItems.length, total: visibleItems.length },
          onLoadMore: () => setShownCount((count) => count + nextCount),
        }
      : undefined;
  return (
    <Box as="section" w="100%" minW="0" aria-labelledby={headingId} className={className}>
      <InquiryBoardHeader
        headingId={headingId}
        title={title}
        count={items.length}
        variant={variant}
        filterDisabled={variant === 'product' && items.length === 0}
        excludePrivate={excludePrivate}
        onExcludePrivateChange={(checked) => {
          setExcludePrivate(checked);
          setShownCount(pageSize ?? items.length);
        }}
        action={action}
      />
      {visibleItems.length ? (
        <Accordion
          multiple={variant === 'product'}
          defaultValue={defaultExpandedIds}
          indicator={null}
          className={
            dataListRecipe({
              top: 'unchanged',
              columnGap: 'unchanged',
              itemLayout: 'inquiryAccordion',
            }).root
          }
          triggerClassName={styles.trigger}
          panelClassName={variant === 'product' ? styles.productPanel : styles.panel}
          items={displayedItems.map((item) => ({
            value: item.id,
            title: <InquirySubject item={item} variant={variant} />,
            content: <InquiryBoardContent item={item} variant={variant} />,
          }))}
        />
      ) : (
        <EmptyState
          layout={variant === 'product' ? 'productInquiry' : 'inquiryBoard'}
          variant="plain"
          role="status"
          title={
            excludePrivate && variant !== 'product'
              ? '공개로 등록된 문의글이 없습니다.'
              : '등록된 문의글이 없습니다.'
          }
        />
      )}
      {more ? (
        <VStack mt="24px">
          <Button
            variant="plain"
            size="lg"
            onClick={more.onLoadMore}
            loadMore={{ counter: more.counter }}
          />
        </VStack>
      ) : null}
    </Box>
  );
}
function ProductInquiryAction({ initialOpen = false }: { initialOpen?: boolean }) {
  const [open, setOpen] = useState(initialOpen);
  const [detailCategory, setDetailCategory] = useState('상품상세문의');
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const triggerRef = useRef<HTMLButtonElement>(null);

  return (
    <Box w="120px" flexShrink="0">
      {!initialOpen ? (
        <Button
          ref={triggerRef}
          aria-haspopup="dialog"
          onClick={() => setOpen(true)}
          variant="secondary"
          size="short"
          fullWidth
          style={{ '--button-height': '36px', '--button-label-weight': '400' } as CSSProperties}
        >
          문의하기
        </Button>
      ) : null}
      {/* [ 개발팀 바인딩 ] 상품 상세 통합 소유자가 현재 상품 ID·문의 유형·상세 유형·제목·내용·비밀글 값을 제출과 연결합니다. 지금은 입력 및 모달 표시만 제공하며 등록 요청은 수행하지 않습니다. 요청 중 중복 제출 방지, 실패 후 입력 유지와 재시도, 성공 시 닫기와 문의 목록 갱신은 연결 소유자가 담당합니다. */}
      <ModalDialog
        title="상품 문의하기"
        closeLabel="상품 문의하기 닫기"
        variant="form"
        size="lg"
        mobilePresentation="fullscreen"
        open={open}
        onOpenChange={setOpen}
        finalFocus={
          initialOpen ? () => document.querySelector<HTMLElement>('[data-pdp-panel]') : triggerRef
        }
      >
        <form noValidate onSubmit={(event) => event.preventDefault()}>
          <Stack gap="24px">
            <InquiryCategoryFields
              category="상품"
              detailCategory={detailCategory}
              invalid={false}
              productInquiry
              onCategoryChange={() => {}}
              onDetailCategoryChange={setDetailCategory}
            />
            <InquiryMessageFields
              title={title}
              body={body}
              invalid={false}
              onTitleChange={setTitle}
              onBodyChange={setBody}
            />
            <InquiryCautions productInquiry />
            <Checkbox name="private" label="비밀글로 등록합니다." />
            <InquiryFormActions onCancel={() => setOpen(false)} />
          </Stack>
        </form>
      </ModalDialog>
    </Box>
  );
}

const board = css({ pt: '24px' });
/** 상품 문의 목록 또는 빈 영역을 표시합니다. (Displays the product inquiry list or empty region.) */
export function ProductDetailInquiryContent({
  empty = false,
  expanded = false,
}: {
  empty?: boolean;
  expanded?: boolean;
}) {
  /** [ 개발팀 바인딩 ] 현재는 준비된 표시 데이터와 고정 상태의 마크업입니다. 입력·선택·열람·열기/닫기만 로컬로 처리하며 인증·조회·저장·삭제·결제·완료 전환은 실행하지 않습니다. 실제 상품 연결 소유자가 표시 모델과 식별자·입력/선택 payload, 요청 중/실패/성공/재시도 및 응답 갱신을 별도로 구현해야 합니다. */
  return (
    <InquiryBoard
      title="상품문의"
      variant="product"
      defaultExpandedIds={
        expanded
          ? productInquiries
              .filter((entry) => entry.visibility === 'restricted')
              .slice(0, 1)
              .map((entry) => entry.id)
          : undefined
      }
      pageSize={5}
      loadMoreSize={16}
      className={board}
      items={empty ? [] : productInquiries}
      action={<ProductInquiryAction />}
    />
  );
}

const productTechSpecsStyles = {
  heading: css({
    '&&': {
      fontSize: 'heading.28',
      fontWeight: '900',
      lineHeight: '30.72px',
      _mobile: { fontSize: 'heading.22', lineHeight: 'koreanHeading' },
    },
  }),
  specificationColumn: css({ w: 'min(190px, 23%)', minW: '0', _mobile: { w: '100%' } }),
  specificationLabel: css({
    fontSize: 'body.16',
    fontWeight: '800',
    lineHeight: 'body',
    _mobile: { fontSize: 'body.18' },
    '&[lang="en"]': {
      fontSize: 'body.15',
      fontWeight: '700',
      _mobile: { fontSize: 'body.18', lineHeight: 'body' },
    },
  }),
  value: css.raw({
    '&&': { fontSize: 'body.20', lineHeight: 'body', _mobile: { fontSize: 'body.18' } },
  }),
  scaleTitle: css({
    '&&': { fontSize: 'body.20', fontWeight: '800', lineHeight: 'body' },
  }),
  scaleLabel: css({
    '&&': { fontSize: 'body.16', lineHeight: 'body', _mobile: { fontSize: 'body.13' } },
  }),
};

type ProductDetailSpecificationListProps = {
  className?: string;
  items: readonly ProductDetailSpecification[];
  gap: '4' | '8';
  /** Defaults to false to preserve the ordinary product attribute list. */
  technical?: boolean;
};

function ProductDetailSpecificationList({
  className,
  items,
  gap,
  technical = false,
}: ProductDetailSpecificationListProps) {
  return (
    <DescriptionList
      className={className}
      items={items.map((item) => ({
        descriptionProps: typeof item.value === 'string' ? undefined : { variant: undefined },
        term: (
          <HStack
            as="span"
            gap="2"
            alignItems="center"
            lang={/\p{Script=Hangul}/u.test(item.label) ? 'ko' : 'en'}
            className={technical ? productTechSpecsStyles.specificationLabel : undefined}
          >
            {item.label}
            {item.help ? (
              <HelpTooltip
                label={`${item.label} 안내`}
                text={item.help}
                variant="description"
                maxWidth={item.helpMaxWidth}
                side="bottom"
                iconColor="black.50"
                className={css({ transform: 'translateY(-1px)' })}
              />
            ) : null}
          </HStack>
        ),
        description:
          typeof item.value === 'string' ? (
            item.value
          ) : (
            <HStack as="span" gap="3" flexWrap="wrap">
              {item.value.map((value, index) => (
                <Fragment key={value}>
                  {index > 0 ? (
                    <Divider orientation="vertical" length="4" variant="strong" />
                  ) : null}
                  <Typography
                    as="span"
                    variant="b4"
                    className={technical ? css(productTechSpecsStyles.value) : undefined}
                  >
                    {value}
                  </Typography>
                </Fragment>
              ))}
            </HStack>
          ),
      }))}
      termProps={{ variant: 'b4B' }}
      descriptionProps={{ variant: 'b4', tone: undefined }}
      slotStyles={{
        root: css.raw({
          display: 'flex',
          flexDirection: 'column',
          gridTemplateColumns: 'none',
          gap,
        }),
        row: css.raw({
          display: 'flex',
          flexDirection: 'column',
          gap: '2',
          _mobile: { flexDirection: 'row', alignItems: 'center', gap: '24px' },
        }),
        description: css.raw(
          { m: '0', _mobile: { minW: '0' } },
          technical && productTechSpecsStyles.value,
        ),
      }}
    />
  );
}
type ProductTechnicalScaleBarProps = Pick<ProductTechnicalScaleData, 'level'>;
function ProductTechnicalScaleBar({ level }: ProductTechnicalScaleBarProps) {
  return (
    <Box h="8px" bg="#F5F5F5" pos="relative" aria-hidden="true">
      <Box
        pos="absolute"
        insetY="0"
        style={{ left: `${(level - 1) * 20}%` }}
        w="20%"
        bg={
          level === 1
            ? 'linear-gradient(90deg, token(colors.black.100) 0%, #F5F5F5 100%)'
            : level === 5
              ? 'linear-gradient(90deg, #F5F5F5 0%, token(colors.black.100) 100%)'
              : 'linear-gradient(90deg, #F5F5F5 0%, token(colors.black.100) 50%, #F5F5F5 100%)'
        }
      />
    </Box>
  );
}
/** Static qualitative scale; it is neither an editable Slider nor a numeric Meter. */
function ProductTechnicalScale({
  title,
  labels,
  level,
  help,
  helpMaxWidth,
}: ProductTechnicalScaleData) {
  return (
    <ContentSection
      title={title}
      headerProps={{
        titleAs: 'h3',
        titleProps: {
          variant: 'b4B',
          className: productTechSpecsStyles.scaleTitle,
        },
        orientation: 'horizontal',
        gap: '2',
        css: css.raw({ justifyContent: 'flex-start' }),
        action: help ? (
          <HelpTooltip
            label={`${title} 안내`}
            text={help}
            variant="description"
            maxWidth={helpMaxWidth}
            side="bottom"
            iconColor="black.50"
            className={css({ transform: 'translateY(-1px)' })}
          />
        ) : undefined,
      }}
      gap="3"
    >
      <ProductTechnicalScaleBar level={level} />
      <Flex justifyContent="space-between" gap="2">
        {labels.map((label) => (
          <Typography key={label} variant="b4" className={productTechSpecsStyles.scaleLabel}>
            {label}
          </Typography>
        ))}
      </Flex>
    </ContentSection>
  );
}

const productDetailMobileStyles = {
  featureHeading: css({
    _mobile: { '&&': { fontSize: 'body.18', fontWeight: '700', lineHeight: 'body' } },
  }),
};

type ProductTechSpecsProps = {
  specifications: readonly ProductDetailSpecification[];
  attributes: readonly ProductDetailSpecification[];
  scales: readonly ProductTechnicalScaleData[];
};
function ProductTechSpecs({ specifications, attributes, scales }: ProductTechSpecsProps) {
  return (
    <ContentSection
      title="Tech Specs"
      headerProps={{
        titleAs: 'h2',
        titleProps: {
          web: 'h8B',
          mo: 'h8',
          className: productTechSpecsStyles.heading,
        },
      }}
      gap="8"
    >
      <Flex
        alignItems="start"
        justifyContent="space-between"
        _mobile={{ flexDirection: 'column', gap: '10' }}
      >
        <ProductDetailSpecificationList
          className={productTechSpecsStyles.specificationColumn}
          items={specifications}
          gap="8"
          technical={scales.length > 0}
        />
        <Stack gap="8" w="min(670px, 73%)" minW="0" _mobile={{ w: '100%' }}>
          {scales.length > 0 ? (
            scales.map((scale) => <ProductTechnicalScale key={scale.title} {...scale} />)
          ) : (
            <ProductDetailSpecificationList items={attributes} gap="4" />
          )}
        </Stack>
      </Flex>
    </ContentSection>
  );
}

// Three columns in the 1016:484 detail grid, including its 32px gap and the 1200px PC canvas.
const editorialDesktopImageSizes =
  'calc(((min(calc(max(100vw, 1200px) - 110px), clamp(1532px, calc(79.375vw + 8px), 2040px)) - 32px) * 1016 / 1500 - 32px) / 3)';

const editorialStyles = {
  heading: css({ '&&': { lineHeight: '30.72px', _mobile: { lineHeight: '22px' } } }),
  apparelHeading: css({
    '&&': { lineHeight: '30.72px' },
    _mobile: { h: '24px', alignContent: 'center' },
  }),
  // A single Figma caption occupies 13px with the outer leading trimmed from its 27px line.
  apparelCaption: css({ _mobile: { marginBlock: '-7px', transform: 'none' } }),
  image: css({ display: 'block', w: '100%', h: 'auto' }),
  slide: css({
    w: 'calc((100% - 32px) / 3 + 16px)!',
    pr: '16px',
    '&:last-child': { w: 'calc((100% - 32px) / 3)!', pr: '0' },
  }),
};

function ProductDetailEditorial({
  apparel,
  features,
}: {
  apparel: boolean;
  features: readonly (Omit<ProductEditorialFeature, 'description'> & { description?: string })[];
}) {
  const platform = usePlatform();
  const isCarousel = platform === 'web' && features.length > 3;
  const cards = features.map((feature) => (
    <Stack as="article" key={feature.title} gap="6" minW="0">
      <Image
        sizes={platform === 'mobile' ? 'calc(100vw - 32px)' : editorialDesktopImageSizes}
        src={feature.image}
        alt={feature.title}
        width={328}
        height={411}
        loading="lazy"
        className={editorialStyles.image}
      />
      <ContentHeader
        title={feature.title}
        titleAs="h3"
        titleProps={{
          web: 'h10',
          mo: apparel ? 'b3E' : 'h8',
          className: apparel
            ? editorialStyles.apparelCaption
            : productDetailMobileStyles.featureHeading,
        }}
        description={feature.description}
        descriptionProps={{ variant: 'b6' }}
        gap="2"
      />
    </Stack>
  ));
  const section = (
    <ContentSection
      title="Why you’ll love it"
      headerProps={{
        titleAs: 'h2',
        titleProps: {
          web: 'h8B',
          mo: 'h7B',
          className: apparel ? editorialStyles.apparelHeading : editorialStyles.heading,
        },
        orientation: 'horizontal',
        action: isCarousel ? <CarouselControls /> : undefined,
      }}
      gap="8"
      minW="0"
      _mobile={{ gap: '4' }}
    >
      {isCarousel ? (
        <CarouselViewport mode="web" slideClassName={editorialStyles.slide} showScrollbar={false}>
          {cards}
        </CarouselViewport>
      ) : (
        <Grid
          gridTemplateColumns="repeat(3, minmax(0, 1fr))"
          gap="4"
          _mobile={{ gridTemplateColumns: '1fr', gap: '12' }}
        >
          {cards}
        </Grid>
      )}
    </ContentSection>
  );

  return isCarousel ? <Carousel itemCount={features.length}>{section}</Carousel> : section;
}

type ProductDetailAnchor = {
  id: string;
  label: string;
};
const navigation = css({
  pos: 'sticky',
  top: 'var(--layout-site-header-height)',
  zIndex: '5',
  display: 'grid',
  gridTemplateColumns: 'repeat(3, 1fr)',
  borderBottom: '1px solid var(--color-black-20)',
  bg: 'var(--hoka-white)',
});

const link = css({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  textAlign: 'center',
  py: '5',
  color: 'inherit',
  textDecoration: 'none',
  borderBottom: '2px solid transparent',
  '&[aria-current="location"]': { borderBottomColor: 'var(--color-black-100)' },
  _focusVisible: { outline: '2px solid var(--color-focus-ring)' },
});

const productDetailNavigationLabel = css({
  '&&': {
    fontSize: 'body.16',
    lineHeight: 'body',
    letterSpacing: 'korean',
    _mobile: { fontSize: 'body.14', lineHeight: 'body' },
  },
});

type ProductDetailNavigationProps = {
  ref?: Ref<HTMLElement>;
  items: readonly ProductDetailAnchor[];
  activeId?: string;
};
/** The measured native nav keeps its HTMLElement ref contract. */
function ProductDetailNavigation({ ref, items, activeId }: ProductDetailNavigationProps) {
  return (
    <nav
      ref={ref}
      aria-label="상품 상세 정보"
      className={navigation}
      style={{ gridTemplateColumns: `repeat(${items.length}, minmax(0, 1fr))` }}
    >
      {items.map((item) => (
        <a
          key={item.id}
          href={`#${item.id}`}
          className={link}
          aria-current={activeId === item.id ? 'location' : undefined}
        >
          <Typography
            web="b4"
            mo="b6"
            language="ko"
            weight={activeId === item.id ? 'semibold' : 'regular'}
            className={productDetailNavigationLabel}
          >
            {item.label}
          </Typography>
        </a>
      ))}
    </nav>
  );
}
type ProductDetailScrollSpyProps = {
  items: readonly ProductDetailAnchor[];
  children: ReactNode;
};
function ProductDetailScrollSpy({ items, children }: ProductDetailScrollSpyProps) {
  const [activeSection, setActiveSection] = useState(items[0]?.id);
  const [navigationHeight, setNavigationHeight] = useState(64);
  const rootRef = useRef<HTMLDivElement>(null);
  const navigationRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const root = rootRef.current;
    const navigation = navigationRef.current;
    if (!root || !navigation) return;
    const sections = items.map(({ id }) => root.querySelector<HTMLElement>(`#${id}`));
    let frame = 0;
    const update = () => {
      frame = 0;
      const boundary = navigation.getBoundingClientRect().bottom + 24;
      let current = items[0]?.id;
      sections.forEach((section, index) => {
        if (section && section.getBoundingClientRect().top <= boundary + 1) {
          current = items[index].id;
        }
      });
      setActiveSection(current);
    };
    const scheduleUpdate = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const observer = new ResizeObserver(() => {
      setNavigationHeight(navigation.getBoundingClientRect().height);
      scheduleUpdate();
    });
    observer.observe(navigation);
    observer.observe(root);
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);
    scheduleUpdate();
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      cancelAnimationFrame(frame);
    };
  }, [items]);
  const layoutStyle = {
    '--product-detail-nav-height': `${navigationHeight}px`,
  } as CSSProperties;
  return (
    <Stack gap="10" ref={rootRef} style={layoutStyle}>
      <ProductDetailNavigation ref={navigationRef} items={items} activeId={activeSection} />
      {children}
    </Stack>
  );
}
/** Shared geometry for the feature's IMC and external review integration slots. */
function ProductDetailPlaceholder({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <Grid
      className={className}
      gap="normal"
      placeItems="center"
      aspectRatio="2 / 1"
      bg="var(--color-black-10)"
      p="8"
      textAlign="center"
    >
      <Typography web="h10B" mo="h8">
        {children}
      </Typography>
    </Grid>
  );
}
type ProductDetailReviewsProps = {
  count: number;
  id: string;
  className?: string;
  children?: ReactNode;
};
/** 상품 리뷰 섹션의 제목·건수와 내용을 구성합니다. (Composes the product review heading, count, and content.) */
function ProductDetailReviews({ count, id, className, children }: ProductDetailReviewsProps) {
  return (
    <ContentSection
      id={id}
      className={className}
      title="리뷰"
      headerProps={{
        titleAs: 'h2',
        count,
        countProps: { variant: 'b1M' },
        variant: 'productSection',
        titleProps: { web: 'h10B', mo: 'h8' },
      }}
      gap="6"
    >
      {children ?? <ProductDetailPlaceholder>크리마 영역 · 가로 1016px</ProductDetailPlaceholder>}
    </ContentSection>
  );
}
const deliveryStyles = {
  list: css({ listStyleType: 'decimal', pl: '4' }),
  precautions: css({ listStyleType: 'disc', pl: '4' }),
  link: css({
    color: 'text.primary',
    textDecoration: 'underline',
    textUnderlineOffset: '3px',
    alignSelf: 'flex-start',
    _focusVisible: { outline: '2px solid', outlineOffset: '4px' },
  }),
};

function ProductDetailDeliveryContent() {
  return (
    <Stack gap="5" py="6" wordBreak="keep-all" overflowWrap="anywhere" _mobile={{ py: '4' }}>
      <ContentSection
        as="section"
        title="배송"
        gap="2"
        headerProps={{ titleAs: 'h3', titleProps: { variant: 'b5B' } }}
      >
        <Typography as="ol" variant="b8" className={deliveryStyles.list}>
          <li>전상품 무료배송됩니다.</li>
          <li>
            결제일로부터 1~5일 이내 CJ 대한통운을 통해 출고됩니다. (*주말 및 공휴일 제외)
            <br />
            단, 지역 및 택배사 사정에 따라 배송이 지연될 수 있습니다.
          </li>
        </Typography>
      </ContentSection>
      <ContentSection
        as="section"
        title="반품"
        gap="2"
        headerProps={{ titleAs: 'h3', titleProps: { variant: 'b5B' } }}
      >
        <Typography as="ol" variant="b8" className={deliveryStyles.list}>
          <li>상품 수령 후 7일 이내 마이페이지 &gt; 주문/배송조회에서 반품 신청이 가능합니다.</li>
          <li>반품 신청 후 2~3일 이내 CJ 대한통운에서 상품을 수거합니다.</li>
          <li>
            단순 변심으로 인한 반품 배송비 5,000원(최초 배송비 포함)은 고객 부담이며, 상품 불량 및
            오배송의 경우 호카에서 부담합니다.
          </li>
          <li>반품 상품 검수 완료 후 결제하신 수단으로 환불이 진행됩니다.</li>
          <li>
            별도의 상품 교환 서비스를 제공하지 않습니다. 교환을 원하실 경우 기존 상품 반품 후
            재구매해 주시기 바랍니다.
          </li>
        </Typography>
      </ContentSection>
      <ContentSection
        as="section"
        title="반품 주의 사항"
        gap="2"
        headerProps={{ titleAs: 'h3', titleProps: { variant: 'b5B' } }}
      >
        <Stack gap="0">
          <Typography as="p" variant="b8">
            다음과 같은 경우에는 반품이 불가능합니다.
          </Typography>
          <Typography as="ul" variant="b8" className={deliveryStyles.precautions}>
            <li>상품 수령일로부터 7일이 지난 경우</li>
            <li>
              상품을 사용하거나 상품 및 구성품(신발 박스, 택, 라벨, 포장재 등)이 분실·훼손된 경우
            </li>
            <li>사은품이 분실·훼손되었거나 언더웨어 패키지 스티커를 개봉한 경우</li>
            <li>기타 관련 법령에 따라 청약 철회가 제한되는 경우</li>
          </Typography>
        </Stack>
      </ContentSection>
      <Link href="/support/after-sales" className={deliveryStyles.link}>
        <Typography variant="b8">
          배송 및 반품 상세 안내 바로 가기<span aria-hidden="true">↗</span>
        </Typography>
      </Link>
    </Stack>
  );
}

// [ 개발팀 바인딩 ] 상세 연결 소유자가 현재 상품의 productKind를 전달합니다. 관리 문구는 유형별 고정 표시 데이터이며 조회 요청이나 추가 상태는 없습니다. 상품 교체 시 현재 유형으로 다시 표시하고, 유형이 없는 기존 상품은 신발 안내를 표시합니다.
function ProductDetailCareContent({ productKind = 'footwear' }: Pick<Product, 'productKind'>) {
  return (
    <Stack gap="5" py={{ base: '6', _mobile: '4' }} wordBreak="keep-all" overflowWrap="anywhere">
      {productDetailCare[productKind].map(({ title, instructions }) => (
        <ContentSection
          key={title}
          as="section"
          title={title}
          gap="2"
          headerProps={{ titleAs: 'h3', titleProps: { variant: 'b5B' } }}
        >
          <Typography as="ol" variant="b7" className={deliveryStyles.list}>
            {instructions.map((instruction) => (
              <li key={instruction}>{instruction}</li>
            ))}
          </Typography>
        </ContentSection>
      ))}
    </Stack>
  );
}

/** 상품 고시 정보를 이름과 값의 목록으로 표시합니다. (Displays product specifications as a list of labels and values.) */
function ProductDetailNoticeTable({ items }: { items: readonly ProductDetailSpecification[] }) {
  return (
    <DescriptionList
      items={items.map(({ label, value, note }) => ({
        id: label,
        term: (
          <>
            <Typography variant="b6B">{label}</Typography>
            {note ? <Typography variant="b6">{note}</Typography> : null}
          </>
        ),
        description: (
          <Typography variant="b6">
            {typeof value === 'string' ? value : value.join(' | ')}
          </Typography>
        ),
      }))}
      termProps={{ variant: 'b6' }}
      descriptionProps={{ variant: 'b6', tone: 'inherit' }}
      slotStyles={{
        root: css.raw({
          display: 'flex',
          flexDirection: 'column',
          gap: '0',
          bg: 'black.10',
          mb: '8',
        }),
        row: css.raw({
          display: 'grid',
          gridTemplateColumns: '28.5% minmax(0, 1fr)',
          gap: '0',
          minH: '60px',
          borderBottom: '1px solid token(colors.black.20)',
          _last: { borderBottom: 'none' },
        }),
        term: css.raw({
          display: 'flex',
          flexDirection: 'column',
          gap: '0',
          px: '6',
          py: '5',
          alignItems: 'start',
        }),
        description: css.raw({
          display: 'flex',
          flexDirection: 'column',
          gap: '0',
          px: '6',
          py: '5',
          minW: '0',
          overflowWrap: 'anywhere',
        }),
      }}
    />
  );
}
const root = css({ borderTop: '1px solid var(--color-black-20)' });
const item = css({ borderBottom: '1px solid var(--color-black-20)' });
const ProductDetailSupportSectionsTrigger = css({ minH: '77px' });
/** 상품 고시·배송·관리 안내 섹션을 구성합니다. (Composes product specification, delivery, and care sections.) */
function ProductDetailSupportSections({
  productKind,
  specifications,
}: Pick<Product, 'productKind'> & {
  specifications: readonly ProductDetailSpecification[];
}) {
  return (
    <Accordion
      className={root}
      indicatorSize="16px"
      itemClassName={item}
      triggerClassName={ProductDetailSupportSectionsTrigger}
      items={[
        {
          value: 'notice',
          title: (
            <Typography variant="b4B" mo="b6B">
              상품 고시 정보
            </Typography>
          ),
          content: <ProductDetailNoticeTable items={specifications} />,
        },
        {
          value: 'delivery',
          title: (
            <Typography variant="b4B" mo="b6B">
              배송 및 반품
            </Typography>
          ),
          content: <ProductDetailDeliveryContent />,
        },
        {
          value: 'care',
          title: (
            <Typography variant="b4B" mo="b6B">
              관리 방법
            </Typography>
          ),
          content: <ProductDetailCareContent productKind={productKind} />,
        },
      ]}
    />
  );
}
const destination = css({
  scrollMarginTop:
    'calc(var(--layout-site-header-height) + var(--product-detail-nav-height, 0px) + 24px)',
});
const measurementTableStyles = {
  table: css({
    w: '100%',
    tableLayout: 'fixed',
    borderCollapse: 'separate',
    borderSpacing: '0',
    textAlign: 'center',
    whiteSpace: 'nowrap',
    '& th, & td': {
      h: '52px',
      borderRight: '1px solid var(--color-black-20)',
      borderBottom: '1px solid var(--color-black-20)',
      verticalAlign: 'middle',
      _mobile: { h: '46px' },
    },
    '& tr > :first-child': { borderLeft: '1px solid var(--color-black-20)' },
    '& thead th': { borderTop: '1px solid var(--color-black-20)' },
    '& thead th, & tbody tr:nth-child(even) > *': { bg: 'black.10' },
    '& tbody tr:nth-child(odd) > *': { bg: 'white' },
    _mobile: {
      '&[data-column-layout="narrow"] col:first-child': { w: '85.75px' },
      '&[data-column-layout="scroll"]': { minW: 'var(--measurement-table-min-width)' },
      '&[data-column-layout="scroll"] tr > :first-child': { pos: 'sticky', left: '0', zIndex: '1' },
    },
  }),
  unit: css({ textAlign: 'right', color: '#777777' }),
};

function ProductMeasurementSection({ chart }: { chart: ProductMeasurementChart }) {
  const platform = usePlatform();
  const headingId = useId();
  const unitId = useId();
  const columnCount = chart.sizes.length + 1;
  const columnLayout = columnCount <= 3 ? 'narrow' : columnCount >= 6 ? 'scroll' : 'even';
  const scrollable = platform === 'mobile' && columnLayout === 'scroll';
  const tableStyle = {
    '--measurement-table-min-width': String(columnCount * 66) + 'px',
  } as CSSProperties;

  return (
    <ContentSection
      as="section"
      id={productDetailSizeAnchor.id}
      className={destination}
      title={productDetailSizeAnchor.label}
      headerProps={{ titleProps: { id: headingId, web: 'h9B', mo: 'h8B', language: 'ko' } }}
      minW="0"
      gap="6"
      _mobile={{ gap: '4' }}
    >
      <Stack gap="4" minW="0">
        <Box
          overflowX="auto"
          role={scrollable ? 'region' : undefined}
          aria-label={scrollable ? '사이즈 실측표 가로 스크롤' : undefined}
          tabIndex={scrollable ? 0 : undefined}
        >
          <table
            aria-labelledby={headingId}
            aria-describedby={unitId}
            className={measurementTableStyles.table}
            data-column-layout={columnLayout}
            style={tableStyle}
          >
            <colgroup>
              <col />
              <col span={chart.sizes.length} />
            </colgroup>
            <thead>
              <tr>
                <th scope="col">
                  <Typography web="b6S" mo="b7S" language="ko">
                    사이즈
                  </Typography>
                </th>
                {chart.sizes.map((size) => (
                  <th key={size} scope="col">
                    <Typography web="b6M" mo="b7M">
                      {size}
                    </Typography>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {chart.rows.map(({ label, valuesCm }) => (
                <tr key={label}>
                  <th scope="row">
                    <Typography web="b6S" mo="b7S" language="ko">
                      {label}
                    </Typography>
                  </th>
                  {chart.sizes.map((size, index) => (
                    <td key={size}>
                      <Typography web="b6" mo="b7" language="en">
                        {valuesCm[index]}
                      </Typography>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </Box>
        <Typography
          as="p"
          id={unitId}
          className={measurementTableStyles.unit}
          web="b6"
          mo="b7"
          language="ko"
        >
          단위:{' '}
          <Typography web="b6" mo="b7" language="en">
            cm
          </Typography>
        </Typography>
      </Stack>
    </ContentSection>
  );
}

const apparelEditorialImc = css({ _mobile: { mt: '6' } });

function ProductDetailSections({
  product,
  inquiriesEmpty = false,
  inquiriesExpanded,
  apparel = false,
}: {
  product: Product;
  inquiriesEmpty?: boolean;
  inquiriesExpanded?: boolean;
  apparel?: boolean;
}) {
  /** [ 개발팀 바인딩 ] 현재는 준비된 표시 데이터와 고정 상태의 마크업입니다. 입력·선택·열람·열기/닫기만 로컬로 처리하며 인증·조회·저장·삭제·결제·완료 전환은 실행하지 않습니다. 실제 상품 연결 소유자가 표시 모델과 식별자·입력/선택 payload, 요청 중/실패/성공/재시도 및 응답 갱신을 별도로 구현해야 합니다. */
  const presentation = getProductDetailPresentation(product);
  const footwear = !apparel && product.productKind !== 'accessories';
  const features = apparel ? apparelFeatures : presentation.features;
  const measurementChart = getProductMeasurementChart(product);
  const anchors = measurementChart ? productDetailAnchorsWithSize : productDetailAnchors;
  return (
    <ProductDetailScrollSpy items={anchors}>
      <Stack gap="96px" _mobile={{ gap: '12' }}>
        <Stack id="product-details" className={destination} gap="96px" _mobile={{ gap: '12' }}>
          {footwear && (
            <ProductTechSpecs
              specifications={presentation.specifications}
              attributes={presentation.attributes}
              scales={presentation.scales}
            />
          )}
          {features.length > 0 && <ProductDetailEditorial apparel={apparel} features={features} />}
        </Stack>
        <ProductDetailPlaceholder className={apparel ? apparelEditorialImc : undefined}>
          상세페이지 영역 (이미지세트 &amp; IMC)
        </ProductDetailPlaceholder>
        {measurementChart && <ProductMeasurementSection chart={measurementChart} />}
        <ProductDetailReviews
          id="product-reviews"
          className={destination}
          count={product.reviewCount}
        />
        <Stack id="product-inquiries" className={destination} gap="24px">
          <ProductDetailInquiryContent empty={inquiriesEmpty} expanded={inquiriesExpanded} />
          <ProductDetailSupportSections
            productKind={product.productKind}
            specifications={
              footwear
                ? presentation.notice
                : presentation.notice.filter(
                    (entry) => entry.label === '컬러' || entry.label === '스타일코드',
                  )
            }
          />
        </Stack>
      </Stack>
    </ProductDetailScrollSpy>
  );
}
type ProductDetailMediaProps = {
  mobileActions?: ReactNode;
  inquiriesEmpty?: boolean;
  inquiriesExpanded?: boolean;
  apparel?: boolean;
  images: string[];
  productName: string;
  onOpenImage: (index: number) => void;
  product: Product;
};
function ProductDetailMedia({
  mobileActions,
  images,
  productName,
  onOpenImage,
  product,
  inquiriesEmpty,
  inquiriesExpanded,
  apparel,
}: ProductDetailMediaProps) {
  const platform = usePlatform();
  return (
    <Flex minW="0" direction="column" gap="96px">
      <Box position="relative">
        <ProductDetailGallery onOpenImage={onOpenImage} images={images} productName={productName} />
        {platform === 'mobile' && (
          <Box position="absolute" top="16px" right="16px" zIndex="2">
            {mobileActions}
          </Box>
        )}
      </Box>
      {platform === 'web' && (
        <ProductDetailSections
          product={product}
          inquiriesEmpty={inquiriesEmpty}
          inquiriesExpanded={inquiriesExpanded}
          apparel={apparel}
        />
      )}
    </Flex>
  );
}
type ProductColorSelectorProps = {
  colors: string[];
  gallery: string[];
  colorThumbnails?: Product['colorThumbnails'];
  value: string;
  onValueChange: (color: string) => void;
  apparelMobile?: boolean;
};

const apparelColorLabel = css({ '&&': { lineHeight: '1.3' } });
/** 상품의 컬러 이미지와 갤러리 대체 이미지를 공통 선택 UI에 전달합니다. (Prepares product color images and gallery fallbacks for the shared selector.) */
function ProductColorSelector({
  colors,
  gallery,
  colorThumbnails,
  value,
  onValueChange,
  apparelMobile = false,
}: ProductColorSelectorProps) {
  const options = colorThumbnails?.length
    ? colorThumbnails.map((option) => ({
        id: option.label,
        label: option.label,
        image: option.image,
      }))
    : colors.map((color, index) => ({
        id: color,
        label: color,
        image: gallery[index % gallery.length],
      }));
  return (
    <ColorSelector
      options={options}
      value={value}
      onValueChange={onValueChange}
      selectedLabelProps={
        apparelMobile ? { language: 'ko', className: apparelColorLabel } : undefined
      }
    />
  );
}
/**
 * [ 개발팀 바인딩 ]
 * 상품 상세 연결 소유자가 전달한 Product.gender로 의류 성별 안내표를 선택하며 신발은 남녀 공용 표를 표시합니다.
 * Product.sizeGuide가 'socks'이면 고객센터 용품 표의 공용 사이즈 구간을 표시합니다.
 * 고객센터와 공유하는 신발·의류·양말 치수표는 준비된 표시 데이터이며, 열기와 단위 전환은 조회 없이 처리합니다.
 * 신발 팝업은 공용 표의 한국 사이즈·발길이·남녀 US 열을 표시하며 의류는 상품 성별의 표를 사용합니다. 운영 치수표 승인과 갱신은 연결 소유자가 담당합니다.
 */
const sizeGuideGenders = {
  "Men's": 'men',
  "Women's": 'women',
  'All Gender': 'unisex',
} satisfies Record<NonNullable<Product['gender']>, Gender>;

const apparelSizeGuide =
  guideCategories.find(({ value }) => value === 'apparel') ??
  guideCategories.find(({ value }) => value === 'tops');

const socksSizeGuide = guideCategories.find(({ value }) => value === 'accessories');

type ProductSizeGuideKind = 'footwear' | 'apparel' | 'socks';

const sizeGuideStyles = {
  compactPopup: css({ '--modal-size-guide-width': '640px' }),
  table: css({
    borderCollapse: 'collapse',
    tableLayout: 'fixed',
    w: '100%',
    textAlign: 'center',
    fontFamily: 'ko',
    fontSize: 'body.14',
    lineHeight: 'body',
    letterSpacing: 'korean',
    '& th, & td': { border: '1px solid #E9EAEB', h: '52px', px: '4px', fontWeight: '400' },
    '& thead th': { bg: '#F5F5F7', fontWeight: '600' },
    '& tbody tr:nth-child(even)': { bg: '#F5F5F7' },
    _mobile: { fontSize: 'body.12', '& th, & td': { h: '46px', px: '2px' } },
  }),
  apparelTable: css({
    '& th, & td': { fontSize: 'body.12' },
    '& tbody td:nth-child(-n+2)': { fontWeight: '600' },
    _mobile: { '& th, & td': { fontSize: 'body.10' } },
  }),
  measurementImage: css({ w: '100%', h: 'auto', borderRadius: '4px' }),
};

const shoeGuideUnitOptions = shoeGuide.units.map((unit) => ({ value: unit, label: unit }));

const apparelFitDescriptions = [
  {
    title: '핏티드 (Fitted)',
    description:
      '몸에 가깝게 밀착되지만, 과도하게 조이지 않고 편안하게 몸을 감싸는 스타일입니다. 맞춤복을 입은 듯 깔끔한 실루엣을 연출하며, 활동 시 움직임이 자유롭습니다.',
  },
  {
    title: '슬림핏 (Slim)',
    description:
      '몸에 밀착되는 핏으로, 신체 치수 대비 여유분이 보다 적어 몸의 라인을 그대로 따라갑니다. 압박감이 강한 것은 아니지만, 몸에 착 달라붙는 착용감을 선사합니다.',
  },
  {
    title: '스탠다드핏 (Standard)',
    description:
      '가장 클래식한 핏으로, 너무 타이트하지도 너무 헐렁하지도 않은 이상적인 균형을 갖추고 있습니다. ‘클래식’ 또는 ‘레귤러’ 핏이라고도 불립니다.',
  },
  {
    title: '릴렉스핏 (Relaxed)',
    description:
      '여유롭고 넉넉한 핏입니다. 몸을 조이지 않는 편안한 착용감을 제공하며, 다른 옷 위에 겹쳐 입기에도 좋습니다.',
  },
  {
    title: '오버핏 (Oversized)',
    description:
      '전체적으로 넉넉하고 여유로운 실루엣입니다. 만약 몸에 더 딱 맞는 스타일을 선호하신다면, 한 사이즈 작게 선택하시는 것을 추천합니다.',
  },
];

function ProductSizeGuideChart({
  guideKind,
  chart,
  gender,
  unit,
  onUnitChange,
}: {
  guideKind: ProductSizeGuideKind;
  chart: GuideChart;
  gender: Gender;
  unit: Unit;
  onUnitChange: (unit: Unit) => void;
}) {
  const headingId = useId();
  const apparel = guideKind === 'apparel';
  const socks = guideKind === 'socks';
  const title = socks
    ? (socksSizeGuide?.chartTitle ?? '양말 사이즈 차트')
    : apparel
      ? `${gender === 'unisex' ? '남녀 공용' : genderOptions.find((option) => option.value === gender)?.label} 의류`
      : '신발 표준 사이즈';
  const headers = socks
    ? chart.headers
    : apparel
      ? ['US 사이즈', '한국 사이즈', '가슴 둘레', '허리 둘레', '엉덩이 둘레']
      : ['발길이', '한국(mm)', '미국(남)', '미국(여)'];
  const rows =
    guideKind !== 'footwear'
      ? chart.rows
      : shoeGuide.charts.unisex[unit].rows.map(([kr, length, us]) => [
          length,
          kr,
          ...us.split('/'),
        ]);
  const measurement = apparelSizeGuide?.measurement;

  return (
    <Stack minW="0" gap="40px" _mobile={{ gap: '40px' }}>
      <Stack gap="4">
        <HStack justify="space-between">
          <Typography id={headingId} as="h3" variant="b4B">
            {title}
          </Typography>
          {!socks && (
            <SegmentedControl
              ariaLabel={apparel ? '치수 단위' : '발길이 단위'}
              variant="compactPill"
              onValueChange={onUnitChange}
              options={shoeGuideUnitOptions}
              value={unit}
            />
          )}
        </HStack>
        <Box role="region" aria-labelledby={headingId} tabIndex={0}>
          <table
            aria-label={socks ? title : `${title} 치수표 (${unit})`}
            className={[sizeGuideStyles.table, apparel && sizeGuideStyles.apparelTable]
              .filter(Boolean)
              .join(' ')}
          >
            <thead>
              <tr>
                {headers.map((header) => (
                  <th key={header} scope="col">
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row[1]}>
                  {row.map((value, index) =>
                    socks && index === 0 ? (
                      <th key={index} scope="row">
                        {value}
                      </th>
                    ) : (
                      <td key={index}>{value}</td>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </Box>
      </Stack>
      {apparel && measurement && (
        <>
          <Stack gap="4">
            <Stack gap="2">
              <Typography as="h3" variant="b4B">
                측정 방법
              </Typography>
              <Typography as="p" variant="b6">
                측정한 치수를 사이즈표와 비교해 가장 알맞은 사이즈를 선택해 주세요.
              </Typography>
            </Stack>
            <Grid
              gridTemplateColumns="1fr 1fr"
              gap="6"
              _mobile={{ gridTemplateColumns: '1fr', gap: '6' }}
            >
              <Image
                src={
                  gender === 'women'
                    ? '/images/size-guide/tops-women.png'
                    : '/images/size-guide/tops-men.png'
                }
                alt="가슴·허리·엉덩이 둘레 측정 위치"
                width={gender === 'women' ? 552 : 344}
                height={gender === 'women' ? 432 : 258}
                sizes="(max-width: 1024px) calc(100vw - 32px), 340px"
                className={sizeGuideStyles.measurementImage}
              />
              <Stack as="ol" listStyleType="none" gap="6" py="4" _mobile={{ py: '0' }}>
                {measurement.steps.map((step, index) => (
                  <Stack as="li" gap="2" key={step}>
                    <Typography variant="b6B">
                      {index + 1}. {['가슴 둘레', '허리 둘레', '엉덩이 둘레'][index]}
                    </Typography>
                    <Typography as="p" variant="b6">
                      {step}
                    </Typography>
                  </Stack>
                ))}
              </Stack>
            </Grid>
          </Stack>
          <Stack gap="4">
            <Typography as="h3" variant="b4B">
              Fit Guide
            </Typography>
            <Grid gridTemplateColumns="1fr 1fr" gap="4" _mobile={{ gridTemplateColumns: '1fr' }}>
              {apparelFitDescriptions.map(({ title: fitTitle, description }) => (
                <Stack key={fitTitle} gap="2" p="4" bg="#F5F5F7" borderRadius="4px">
                  <Typography as="h4" variant="b6B">
                    {fitTitle}
                  </Typography>
                  <Typography as="p" variant="b6">
                    {description}
                  </Typography>
                </Stack>
              ))}
            </Grid>
          </Stack>
        </>
      )}
    </Stack>
  );
}

type ProductSizeSelectorProps = {
  selectedWidth?: ProductWidthOption;
  guideKind: ProductSizeGuideKind;
  initialSizeGuideOpen?: boolean;
  sizes?: readonly string[];
  guideGender?: Gender;
  value: string;
  error: string;
  onValueChange: (size: string) => void;
};
/** 상품 재고 선택지와 사이즈 가이드·오류 안내를 조합합니다. (Composes product availability, size guidance, and validation feedback.) */
function ProductSizeSelector({
  selectedWidth,
  guideKind,
  initialSizeGuideOpen = false,
  sizes,
  guideGender,
  value,
  error,
  onValueChange,
}: ProductSizeSelectorProps) {
  const [guideOpen, setGuideOpen] = useState(initialSizeGuideOpen);
  const [guideUnit, setGuideUnit] = useState<Unit>('cm');
  const guideButton = useRef<HTMLButtonElement>(null);
  const guide =
    guideKind === 'socks' ? socksSizeGuide : guideKind === 'apparel' ? apparelSizeGuide : shoeGuide;
  const chart = guideGender ? guide?.charts[guideGender]?.[guideUnit] : undefined;

  return (
    <>
      <SizeSelector
        mobileColumns={guideKind === 'apparel' ? 4 : undefined}
        action={
          chart ? (
            <Button
              ref={guideButton}
              variant="link"
              size="md"
              aria-haspopup="dialog"
              onClick={() => {
                setGuideUnit('cm');
                setGuideOpen(true);
              }}
              iconLeft="ruler-horizontal-regular"
              iconSize="16px"
            >
              사이즈 가이드
            </Button>
          ) : null
        }
        allowSoldOutSelection
        error={error}
        errorVariant="b6M"
        options={productSizeOptions(selectedWidth, sizes)}
        value={value}
        onValueChange={onValueChange}
        // 1차 제외: 사이즈 추천
        // description={
        //   <Typography as="p" variant="body4" tone="tertiary">
        //     사이즈 추천: 정사이즈
        //   </Typography>
        // }
      />
      {guideGender && chart && (
        <ModalDialog
          title="사이즈 가이드"
          variant="sizeGuide"
          popupClassName={guideKind === 'apparel' ? undefined : sizeGuideStyles.compactPopup}
          closeLabel="사이즈 가이드 닫기"
          open={guideOpen}
          onOpenChange={setGuideOpen}
          finalFocus={guideButton}
          mobilePresentation="bottomSheet"
        >
          <ProductSizeGuideChart
            guideKind={guideKind}
            chart={chart}
            gender={guideGender}
            unit={guideUnit}
            onUnitChange={setGuideUnit}
          />
        </ModalDialog>
      )}
    </>
  );
}
function productWidthOptions(product: Product, color: string): ProductWidthOption[] {
  return (
    product.colorOptions?.find((option) => option.color === color)?.widths ?? [
      {
        label: product.width,
        sizes: product.sizes,
        soldOut: product.soldOut,
      },
    ]
  );
}
type ProductVariantSelectorsProps = {
  apparel?: boolean;
  initialSizeGuideOpen?: boolean;
  /** Defaults to true; the inline mobile panel displays its colour control above the identity. */
  showColor?: boolean;
  product: Product;
  gallery: string[];
  color: string;
  width: string;
  size: string;
  error: string;
  onColorChange: (color: string) => void;
  onWidthChange: (width: string) => void;
  onSizeChange: (size: string) => void;
};
/** 상품별 옵션 데이터와 변경 콜백을 선택 영역에 연결합니다. (Connects product option data and callbacks to the selectors.) */
function ProductVariantSelectors({
  product,
  gallery,
  color,
  width,
  size,
  error,
  onColorChange,
  onWidthChange,
  onSizeChange,
  apparel,
  initialSizeGuideOpen,
  showColor = true,
}: ProductVariantSelectorsProps) {
  const widthOptions = productWidthOptions(product, color);
  const accessories = product.productKind === 'accessories';
  const socks = accessories && product.sizeGuide === 'socks';
  const selected =
    widthOptions.find((option) => option.label === width && !option.isSoldOut) ??
    widthOptions.find((option) => !option.isSoldOut);
  return (
    <>
      <Stack gap="10">
        {!apparel && !accessories && (
          <ProductWidthSelector
            onValueChange={onWidthChange}
            options={widthOptions.map((option) => option.label)}
            soldOutOptions={widthOptions
              .filter((option) => option.isSoldOut)
              .map(({ label }) => label)}
            value={width}
          />
        )}
        {showColor && (
          <ProductColorSelector
            colors={product.colors}
            colorThumbnails={product.colorThumbnails}
            gallery={gallery}
            onValueChange={onColorChange}
            value={color}
          />
        )}
        <ProductSizeSelector
          guideKind={socks ? 'socks' : apparel ? 'apparel' : 'footwear'}
          initialSizeGuideOpen={initialSizeGuideOpen}
          sizes={apparel || accessories ? selected?.sizes : undefined}
          error={error}
          onValueChange={onSizeChange}
          selectedWidth={selected}
          guideGender={
            socks
              ? 'unisex'
              : !accessories && product.gender
                ? sizeGuideGenders[product.gender]
                : undefined
          }
          value={size}
        />
      </Stack>
    </>
  );
}
/** [ 개발팀 바인딩 ] 상품 상세 통합 소유자가 현재 Product.detailTitle/detailDescription을 상품별로 전달합니다. 섹션명은 고정이며 미제공 제목을 다른 상품 문구로 대체하지 않습니다. 현재는 준비된 표시 데이터만 사용하고 조회 API는 없습니다. 늦은 응답·재조회 결과의 교체와 오류/재시도는 통합 소유자가 관리하며, 이 영역은 전달된 현재 본문을 다시 측정하고 본문이 바뀌면 접힌 상태로 표시합니다. */
type ProductInformationProps = {
  apparel: boolean;
  id?: string;
  sections: readonly {
    title?: string;
    content: string;
    formatContent?: (content: string) => ReactNode;
  }[];
  specifications: readonly {
    label: string;
    collapsedLabel?: string;
    value: ReactNode;
  }[];
};

// These Figma text layers trim the outer leading while retaining the line spacing inside paragraphs.
const productInformationTrim = css.raw({
  textBoxTrim: 'trim-both',
  textBoxEdge: 'cap alphabetic',
});

const productInformationPreviewLines = 4;

const productInformationStyles = {
  apparel: css({ '--product-information-description-line-height': '24px' }),
  root: css({
    '& :is(h2, h3, p, dt, dd, button span)': { color: 'black.100', transform: 'none' },
    '& h2': { translate: '0 0.5px', _mobile: { translate: '0 -0.5px' } },
    '& :is(dt, dd)': { _mobile: { translate: '0 -0.5px' } },
  }),
  subtitle: css(productInformationTrim, {
    '&&': { lineHeight: '1.3' },
    translate: '0 -0.5px',
    _mobile: { translate: '0 0.5px' },
  }),
  apparelSubtitle: css({ '&&': { _mobile: { fontSize: '17px' } } }),
  description: css(productInformationTrim, {
    wordBreak: 'keep-all',
    overflowWrap: 'anywhere',
    translate: '0 -0.5px',
    _mobile: {
      '&&': { lineHeight: 'var(--product-information-description-line-height, 23px)' },
      translate: '0 0.5px',
    },
  }),
  clampedDescription: css({
    lineClamp: productInformationPreviewLines,
    // Keep glyphs that extend past the trimmed text box visible.
    '&&': { overflow: 'clip', overflowClipMargin: '3px' },
  }),
  // Keep the English font's metrics from changing the mobile Korean line spacing.
  modelSuffix: css({ '&&': { transform: 'none', _mobile: { lineHeight: '1' } } }),
  // Preserve the group height after removing the extra leading in the mixed-font lines.
  mixedDescription: css({ _mobile: { mb: '1px' } }),
  expandedMixedDescription: css({ _mobile: { mb: '2px' } }),
  feature: css({
    translate: '0 -1px',
    _mobile: {
      translate: 'none',
      '& h3': { translate: '0 -1.5px' },
      '& p': { translate: '0 -0.5px' },
    },
  }),
  keepTogether: css({ whiteSpace: 'nowrap', _mobile: { whiteSpace: 'normal' } }),
  toggleButton: css({
    '&&': { textUnderlineOffset: '2px' },
    translate: '0 -0.5px',
    '&[aria-expanded="true"]': { translate: '0 -1.5px', _mobile: { translate: '0 -0.5px' } },
  }),
  toggle: css(productInformationTrim, { display: 'block', '&&': { lineHeight: '1.3' } }),
};

const productInformationTitleProps = {
  web: 'b4B',
  mo: 'b5B',
  language: 'ko',
  className: productInformationStyles.subtitle,
} as const;

const productInformationDescriptionProps = {
  web: 'b4',
  mo: 'b5',
  language: 'ko',
  className: productInformationStyles.description,
} as const;

function formatCliftonDescription(content: string) {
  return content.split(/(11 GTX|착용할 수 있고,)/).map((part, index) => {
    if (part === '11 GTX') {
      return (
        <Typography
          key={index}
          as="span"
          variant="b5"
          language="en"
          className={productInformationStyles.modelSuffix}
        >
          {part}
        </Typography>
      );
    }
    if (part === '착용할 수 있고,') {
      return (
        <span key={index} className={productInformationStyles.keepTogether}>
          {part}
        </span>
      );
    }
    return part;
  });
}

/** 상품 설명 섹션과 규격 정보를 의미 있는 목록으로 표시합니다. (Displays product description sections and specifications as a semantic list.) */
function ProductInformation({ apparel, id, sections, specifications }: ProductInformationProps) {
  const [description, ...features] = sections;
  const [expansion, setExpansion] = useState<{ content: string; expanded: boolean } | null>(null);
  const expanded = expansion?.content === description?.content && expansion?.expanded === true;
  const [overflows, setOverflows] = useState<boolean | null>(null);
  const descriptionRoot = useRef<HTMLDivElement>(null);
  const contentId = useId();
  const titleProps = apparel
    ? {
        ...productInformationTitleProps,
        className: `${productInformationTitleProps.className} ${productInformationStyles.apparelSubtitle}`,
      }
    : productInformationTitleProps;
  const descriptionProps = {
    ...productInformationDescriptionProps,
    mo: apparel ? ('b4' as const) : productInformationDescriptionProps.mo,
    className: [
      productInformationDescriptionProps.className,
      !expanded && productInformationStyles.clampedDescription,
      description?.formatContent &&
        (expanded
          ? productInformationStyles.expandedMixedDescription
          : productInformationStyles.mixedDescription),
    ]
      .filter(Boolean)
      .join(' '),
  };
  const descriptionContent = description?.content
    ? (description.formatContent?.(description.content) ?? description.content)
    : null;

  useEffect(() => {
    const root = descriptionRoot.current;
    const paragraph = root?.querySelector('p');
    if (!root || !paragraph || !description?.content) {
      setOverflows(false);
      return;
    }
    let active = true;
    const measure = () => {
      if (!active) return;
      const lineHeight = Number.parseFloat(getComputedStyle(paragraph).lineHeight);
      setOverflows(paragraph.scrollHeight > lineHeight * productInformationPreviewLines + 1);
    };
    const observer = new ResizeObserver(measure);
    observer.observe(root);
    observer.observe(paragraph);
    window.addEventListener('resize', measure);
    document.fonts.addEventListener('loadingdone', measure);
    void document.fonts.ready.then(measure);
    measure();
    return () => {
      active = false;
      observer.disconnect();
      window.removeEventListener('resize', measure);
      document.fonts.removeEventListener('loadingdone', measure);
    };
  }, [description?.content]);

  return (
    <ContentSection
      as="section"
      gap="6"
      px="8"
      pt="8"
      pb="10"
      bg="var(--color-black-10)"
      className={[productInformationStyles.root, apparel && productInformationStyles.apparel]
        .filter(Boolean)
        .join(' ')}
      _mobile={{ px: '4', py: '8', w: 'calc(100% + 32px)', ml: '-16px' }}
      css={{
        '--product-information-label-width': '80px',
        _mobile: { '--product-information-label-width': '76px' },
      }}
      id={id}
      title="상품 정보"
      headerProps={{
        titleAs: 'h2',
        titleProps: {
          web: 'h10B',
          mo: apparel ? 'h7B' : 'h8B',
        },
      }}
    >
      <Stack gap="10">
        <Stack gap="6" _mobile={{ gap: '7' }} alignItems="start">
          <Stack id={contentId} gap="6" _mobile={{ gap: '7' }} w="100%" ref={descriptionRoot}>
            {description?.title ? (
              <ContentHeader
                gap="5"
                titleAs="h3"
                title={description.title}
                titleProps={titleProps}
                description={descriptionContent}
                descriptionProps={descriptionProps}
              />
            ) : description?.content ? (
              <Typography as="p" {...descriptionProps}>
                {descriptionContent}
              </Typography>
            ) : null}
            {(expanded || overflows === false) &&
              features.map((section) => (
                <ContentHeader
                  gap="5"
                  className={productInformationStyles.feature}
                  key={section.title}
                  titleAs="h3"
                  title={section.title}
                  titleProps={productInformationTitleProps}
                  description={section.content}
                  descriptionProps={productInformationDescriptionProps}
                />
              ))}
          </Stack>
          {description && overflows && (
            <Button
              variant="link"
              colorway="black"
              size="md"
              className={productInformationStyles.toggleButton}
              aria-expanded={expanded}
              aria-controls={contentId}
              onClick={() => setExpansion({ content: description.content, expanded: !expanded })}
            >
              <Typography as="span" variant="b6S" className={productInformationStyles.toggle}>
                {expanded ? '닫기' : '더 보기'}
              </Typography>
            </Button>
          )}
        </Stack>
        <DescriptionList
          items={specifications.map(({ label, collapsedLabel, value }) => ({
            term: expanded ? label : (collapsedLabel ?? label),
            description: value,
          }))}
          labelWidth="var(--product-information-label-width)"
          termProps={{
            web: 'b5S',
            mo: 'b6S',
            language: 'ko',
          }}
          descriptionProps={{ web: 'b5', mo: 'b6', language: 'ko' }}
          slotStyles={{
            root: css.raw({ columnGap: '3', rowGap: '6', alignItems: 'center' }),
            term: css.raw(productInformationTrim, { '&&': { lineHeight: '1.3' } }),
            description: productInformationTrim,
          }}
        />
      </Stack>
    </ContentSection>
  );
}
const ProductPurchaseActionsRoot = cva({
  base: {
    gridTemplateColumns: '1fr 1fr',
  },
  variants: {
    withWishlist: {
      true: { gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr) 48px' },
    },
    placement: {
      inline: { _mobile: { display: 'none' } },
      sheet: {},
      fixed: {
        display: 'none',
        _mobile: {
          position: 'fixed',
          right: '0',
          bottom: '0',
          left: '0',
          zIndex: '20',
          display: 'grid',
          px: '4',
          pt: '4',
          pb: '8',
          boxShadow: 'inset 0 1px 0 var(--color-black-20)',
          bg: 'var(--color-white-000)',
          '& > button': { minH: '44px' },
        },
      },
    },
  },
});
// [ 개발팀 바인딩 ] 구매/장바구니/입고알림 CTA는 상태 확인용 표시입니다. 요청·검증·장바구니 변경·완료 이동은 연결하지 않으며 실제 연결은 상품상세 통합 소유자가 담당합니다.
type ProductPurchaseActionsProps = {
  onOpenOptions?: () => void;
  onRequestRestock?: MouseEventHandler<HTMLButtonElement>;
  restock?: boolean;
} & (
  { placement: 'inline'; wishlist?: ReactNode } | { placement: 'fixed' | 'sheet'; wishlist?: never }
);

function ProductPurchaseActions({
  placement,
  restock,
  onOpenOptions,
  onRequestRestock,
  wishlist,
}: ProductPurchaseActionsProps) {
  const platform = usePlatform();
  return (
    <Grid
      className={ProductPurchaseActionsRoot({ placement, withWishlist: Boolean(wishlist) })}
      gap="2"
    >
      <Button
        disabled={restock}
        onClick={onOpenOptions}
        style={
          restock
            ? ({
                '--button-disabled-bg': 'var(--color-black-20)',
                '--button-disabled-color': 'var(--color-black-40)',
              } as CSSProperties)
            : undefined
        }
        variant="secondary"
        labelStyle="purchase"
        fullWidth
        size={platform === 'mobile' ? 'short' : 'tall'}
      >
        {restock ? '품절' : '장바구니'}
      </Button>
      <Button
        variant="primary"
        labelStyle="purchase"
        fullWidth
        size={platform === 'mobile' ? 'short' : 'tall'}
        onClick={restock ? onRequestRestock : onOpenOptions}
      >
        {restock ? '입고 알림 신청하기' : '구매하기'}
      </Button>
      {wishlist}
    </Grid>
  );
}
type ProductDetailContentProps = {
  initialSizeGuideOpen?: boolean;
  onRequestRestock?: MouseEventHandler<HTMLButtonElement>;
  apparel?: boolean;
  restock?: boolean;
  product: Product;
  gallery: string[];
  color: string;
  width: string;
  size: string;
  error: string;
  selectedOptions: ReactNode;
  wish: boolean;
  onWishChange: () => void;
  onColorChange: (color: string) => void;
  onWidthChange: (width: string) => void;
  onSizeChange: (size: string) => void;
};
/** [ 개발팀 바인딩 ] 현재는 준비된 표시 데이터와 고정 상태의 마크업입니다. 입력·선택·열람·열기/닫기만 로컬로 처리하며 인증·조회·저장·삭제·결제·완료 전환은 실행하지 않습니다. 실제 상품 연결 소유자가 표시 모델과 식별자·입력/선택 payload, 요청 중/실패/성공/재시도 및 응답 갱신을 별도로 구현해야 합니다. */
/** 상품 상세의 선택 정보와 콘텐츠를 배치합니다. (Arranges product detail selections and content.) */
function ProductDetailContent({
  initialSizeGuideOpen,
  product,
  gallery,
  color,
  width,
  size,
  error,
  selectedOptions,
  wish,
  onWishChange,
  onColorChange,
  onWidthChange,
  onSizeChange,
  onRequestRestock,
  apparel = false,
  restock,
}: ProductDetailContentProps) {
  const isClifton = product.styleCode === 'HOKADFG34S';
  const platform = usePlatform();
  return (
    <Stack gap="10">
      <ProductVariantSelectors
        showColor={platform === 'web'}
        apparel={apparel}
        initialSizeGuideOpen={initialSizeGuideOpen}
        color={color}
        error={error}
        gallery={gallery}
        onColorChange={onColorChange}
        onSizeChange={onSizeChange}
        onWidthChange={onWidthChange}
        product={product}
        size={size}
        width={width}
      />
      {selectedOptions}
      <ProductPurchaseActions
        restock={restock}
        onRequestRestock={onRequestRestock}
        placement="inline"
        wishlist={
          platform === 'web' ? (
            <Wishlist
              active={wish}
              ariaLabel="관심상품"
              size="48px"
              iconSize="18px"
              className={css({
                border: '1px solid var(--color-black-100)',
                borderRadius: '52px',
                bg: 'var(--color-white-000)',
              })}
              onActiveChange={onWishChange}
            />
          ) : undefined
        }
      />
      <ProductInformation
        apparel={apparel}
        id="product-information"
        sections={[
          {
            title: product.detailTitle,
            content: product.detailDescription ?? '',
            formatContent: isClifton ? formatCliftonDescription : undefined,
          },
          ...(isClifton
            ? [
                {
                  title: '새로운 특징',
                  content:
                    '앞발과 발등 부분의 드롭이 커지고 착화감이 개선된 새로운 라스트를 만나보실 수 있습니다. 또한 업그레이드된 러그 디자인으로 접지력을 더욱 강화했습니다.',
                },
              ]
            : []),
        ]}
        specifications={[
          ...(isClifton
            ? [
                { label: '신발 유형', value: '안정화' },
                { label: '추천 활동', value: '로드 러닝, 워킹, 라이프 스타일' },
                {
                  label: '러닝 용도',
                  collapsedLabel: platform === 'web' ? '러닝 유형' : undefined,
                  value: product.runningType,
                },
              ]
            : apparel
              ? [{ label: '추천 활동', value: '데일리 러닝, 트레일 러닝' }]
              : [
                  { label: '컬러', value: color },
                  { label: '스타일코드', value: product.styleCode },
                  ...(product.productKind === 'accessories'
                    ? []
                    : [{ label: '발볼 넓이', value: width }]),
                ]),
        ]}
      />
    </Stack>
  );
}
type ShareButtonProps = Omit<ButtonIconProps, 'children' | 'variant'>;
/** Reusable share action with a platform-sized icon. */
function ShareButton({
  'aria-label': ariaLabel = '공유하기',
  size = '38px',
  ...props
}: ShareButtonProps) {
  const platform = usePlatform();
  return (
    <Button variant="icon" {...props} aria-label={ariaLabel} size={size}>
      <Icon name="arrow-up-from-bracket-regular" size={platform === 'mobile' ? '20px' : '22px'} />
    </Button>
  );
}

type ProductDetailHeaderActionsProps = {
  initialShareOpen?: boolean;
  product: Product;
  wish: boolean;
  onWishChange: () => void;
};

function ProductDetailHeaderActions({
  initialShareOpen = false,
  product,
  wish,
  onWishChange,
}: ProductDetailHeaderActionsProps) {
  const platform = usePlatform();
  const [shareOpen, setShareOpen] = useState(initialShareOpen);
  const shareTrigger = useRef<HTMLButtonElement>(null);
  const [copyPending, setCopyPending] = useState(false);
  const [shareNotice, setShareNotice] = useState<ToastNotice | null>(null);
  const nextNoticeId = useRef(0);
  const dismissShareNotice = useCallback((id: number) => {
    setShareNotice((current) => (current?.id === id ? null : current));
  }, []);

  async function copyProductLink() {
    if (copyPending) return;
    setCopyPending(true);
    setShareNotice(null);
    const id = ++nextNoticeId.current;
    try {
      await navigator.clipboard.writeText(
        new URL(`/products/${product.id}`, window.location.origin).href,
      );
      if (id === nextNoticeId.current) {
        setShareNotice({ id, text: '링크가 복사되었습니다.' });
      }
    } catch {
      if (id === nextNoticeId.current) {
        setShareNotice({ id, text: '링크를 복사하지 못했습니다.' });
      }
    } finally {
      setCopyPending(false);
    }
  }

  return (
    <>
      {platform === 'mobile' && (
        <HStack gap="16px">
          <ShareButton ref={shareTrigger} size="24px" onClick={() => setShareOpen(true)} />
          <Wishlist
            active={wish}
            ariaLabel="관심상품"
            iconSize="20px"
            onActiveChange={onWishChange}
          />
        </HStack>
      )}
      {/* [ 개발팀 바인딩 ] 공유 액션 컴포넌트는 모바일 갤러리 상단·PC 상세 헤더에 한 번만 배치됩니다. 공유 팝업과 복사 상태는 해당 컴포넌트가 소유합니다. URL 복사는 현재 상품 ID의 상세 주소를 복사하고 완료 후에만 토스트를 표시합니다. 실패 시 팝업을 유지해 재시도하며 pending 중 중복 복사를 막습니다. 카카오톡은 표시 전용 미연결 버튼이며, 실제 공유 SDK·상품 ID/제목/이미지/URL 전달과 요청 결과 처리는 상품 상세 통합 소유자가 연결해야 합니다. */}
      <ModalDialog
        title="공유하기"
        closeLabel="공유하기 닫기"
        variant="selection"
        mobilePresentation="bottomSheet"
        open={shareOpen}
        onOpenChange={setShareOpen}
        finalFocus={shareTrigger}
      >
        <Grid gridTemplateColumns="repeat(2, minmax(0, 1fr))" gap="8px">
          <Button social={{ provider: 'kakao' }} iconLeft="kakao" type="button">
            카카오톡 공유하기
          </Button>
          <Button
            variant="secondary"
            type="button"
            iconLeft="link-simple"
            iconSize={18}
            loading={copyPending}
            onClick={copyProductLink}
          >
            URL 복사
          </Button>
        </Grid>
        <Toast notice={shareNotice} onDismiss={dismissShareNotice} />
      </ModalDialog>
    </>
  );
}

type ProductDetailHeaderProps = {
  initialShareOpen?: boolean;
  product: Product;
  wish: boolean;
  onWishChange: () => void;
};
function ProductDetailHeader({
  product,
  wish,
  onWishChange,
  initialShareOpen,
}: ProductDetailHeaderProps) {
  const platform = usePlatform();
  return (
    <VStack as="header" alignItems="start" gap="5" _mobile={{ gap: '6' }}>
      <ProductIdentity
        variant="detail"
        name={product.name}
        promotion={product.promotion}
        price={product.price}
        originalPrice={product.originalPrice}
        discountLabel={product.discountLabel}
      />
      {platform === 'web' && (
        <ProductDetailHeaderActions
          initialShareOpen={initialShareOpen}
          onWishChange={onWishChange}
          product={product}
          wish={wish}
        />
      )}
    </VStack>
  );
}
const ProductAfterSalesContactsStyles = {
  link: css({ textDecoration: 'underline', textUnderlineOffset: '3px' }),
};
const serviceUrl = 'https://service.joy-works.co.kr/';
function AfterSalesContact({
  title,
  descriptions,
  link,
}: {
  title: string;
  descriptions: readonly string[];
  link: ReactNode;
}) {
  return (
    <Grid
      gridTemplateColumns="minmax(140px, 1fr) 2fr"
      gap="6"
      pb="8"
      borderBottom="1px solid var(--color-black-20)"
      _mobile={{ gridTemplateColumns: '1fr', gap: '3', pb: '6' }}
    >
      <ContentHeader title={title} titleAs="h4" titleProps={{ variant: 'b8B' }} gap="0" />
      <Stack gap="3">
        {descriptions.map((description) => (
          <Typography as="p" variant="b8" key={description}>
            {description}
          </Typography>
        ))}
        <Typography variant="b8">{link}</Typography>
      </Stack>
    </Grid>
  );
}
function AfterSalesAction({
  title,
  description,
  href,
  label,
}: {
  title: string;
  description: string;
  href: string;
  label: string;
}) {
  return (
    <Grid
      gridTemplateColumns="minmax(0, 1fr) auto"
      alignItems="center"
      gap="4"
      _mobile={{ gridTemplateColumns: '1fr', justifyItems: 'start' }}
    >
      <ContentHeader
        gap="2"
        titleAs="h4"
        title={title}
        titleProps={{ variant: 'b8B' }}
        description={description}
        descriptionProps={{ variant: 'b8' }}
      />
      <ButtonLink href={href} variant="secondary" size="short">
        {label}
      </ButtonLink>
    </Grid>
  );
}
function ProductAfterSalesContacts() {
  return (
    <Stack gap="8" border="1px solid var(--color-black-20)" p="8" _mobile={{ p: '4' }}>
      <AfterSalesContact
        title="HOKA 온라인 스토어"
        descriptions={[
          '온라인 주문·배송·교환·반품 관련 문의',
          '상담 채널과 운영시간은 고객센터에서 확인해 주세요.',
        ]}
        link={
          <Link className={ProductAfterSalesContactsStyles.link} href="/support">
            고객센터 안내
          </Link>
        }
      />
      <AfterSalesContact
        title="HOKA A/S 접수"
        descriptions={['조이웍스 A/S 온라인 신청서', '상품 수선 접수 및 진행 관련 문의']}
        link={
          <a
            className={ProductAfterSalesContactsStyles.link}
            href={serviceUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            A/S 온라인 접수 (새 창)
          </a>
        }
      />
      <AfterSalesAction
        title="FAQs"
        description="자주 묻는 질문의 답변을 찾아보세요."
        href="/support/faq"
        label="자주 묻는 질문 찾기"
      />
      <AfterSalesAction
        title="1:1 문의"
        description="문의 내용을 남겨 주시면 확인 후 답변해 드리겠습니다."
        href="/support/inquiries/new"
        label="1:1 문의하기"
      />
    </Stack>
  );
}
const steps = [
  {
    title: '온라인 접수',
    description: 'A/S 신청서를 작성하고 구매 정보와 상품 상태를 전달해 주세요.',
  },
  {
    title: '상품 발송',
    description: '접수 안내에 따라 수선이 필요한 상품을 보내 주세요.',
  },
  {
    title: '상품 확인 및 판정',
    description: '접수된 상품의 상태와 수선 가능 여부를 확인합니다.',
  },
  {
    title: '수선 진행',
    description: '판정 결과와 비용 등 안내 내용을 확인한 뒤 수선이 진행됩니다.',
  },
  {
    title: '완료 안내 및 발송',
    description: '처리가 완료되면 안내 후 상품을 보내 드립니다.',
  },
] as const;
function ProductAfterSalesProcess() {
  return (
    <ContentSection
      gap="6"
      title="A/S 처리 절차"
      headerProps={{
        gap: '6',
        titleAs: 'h4',
        titleProps: { web: 'h10', mo: 'h8' },
        description: (
          <>
            온라인 신청 후 접수 안내에 따라 상품을 발송해 주세요. 수선 가능 여부와 비용, 처리 일정은
            상품 확인 후 안내됩니다.
          </>
        ),
        descriptionProps: { variant: 'b8' },
      }}
    >
      <Grid
        as="ol"
        gridTemplateColumns="repeat(6, minmax(0, 1fr))"
        gap="10 4"
        listStyle="none"
        m="0"
        py="10"
        px="0"
        className={dataListBoundaryRecipe({ top: 'thickSubtle', bottom: 'muted' })}
        _mobile={{
          gridTemplateColumns: '1fr',
          '& > li, & > li:nth-child(4), & > li:nth-child(5)': { gridColumn: 'auto' },
        }}
        css={{
          '& > li': { gridColumn: 'span 2', textAlign: 'center', alignItems: 'center' },
          '& > li:nth-child(4)': { gridColumn: '2 / 4' },
          '& > li:nth-child(5)': { gridColumn: '4 / 6' },
        }}
      >
        {steps.map((step, index) => (
          <Stack as="li" gap="3" key={step.title}>
            <Typography variant="b6M">STEP {index + 1}</Typography>
            <Typography variant="b8B">{step.title}</Typography>
            <Typography as="p" variant="b8">
              {step.description}
            </Typography>
          </Stack>
        ))}
      </Grid>
    </ContentSection>
  );
}
const questions = [
  {
    question: 'A/S 기간은 어느 정도 소요될까요?',
    answer:
      '상품 상태와 수선 내용, 부자재 수급에 따라 처리 기간이 달라질 수 있습니다. 예상 일정은 접수 시 A/S 담당자에게 확인해 주세요.',
  },
  {
    question: '무상 또는 유상 수선 여부는 어떻게 확인하나요?',
    answer:
      '구매 정보와 상품 상태를 확인한 후 안내받으실 수 있습니다. 신청 시 구매 내역과 수선이 필요한 부분의 사진을 준비해 주세요. 비용과 수선 가능 여부는 접수 후 판정 결과에 따라 안내됩니다.',
  },
  {
    question: '상품의 수선을 맡기고 싶어요!',
    answer:
      'HOKA A/S 온라인 접수 페이지에서 신청해 주세요. 구매처에 따라 접수 방법이 다를 수 있으므로, 매장이나 다른 판매처에서 구매한 상품은 먼저 구매처에 문의해 주세요.',
  },
];
function ProductAfterSalesQuestions() {
  return (
    <Grid
      gridTemplateColumns="160px minmax(0, 1fr)"
      gap="8"
      _mobile={{ gridTemplateColumns: '1fr', gap: '6' }}
    >
      <ContentHeader
        title="궁금하신 점이 있으세요?"
        titleAs="h4"
        titleProps={{ web: 'h10B', mo: 'h8' }}
        gap="0"
      />
      <Stack gap="8">
        {questions.map(({ question, answer }) => (
          <Box key={question} pb="8" borderBottom="1px solid var(--color-black-20)">
            <ContentHeader
              gap="4"
              titleAs="h5"
              title={<>Q. {question}</>}
              titleProps={{ variant: 'b6B' }}
              description={<>{answer}</>}
              descriptionProps={{ variant: 'b8' }}
            />
          </Box>
        ))}
      </Stack>
    </Grid>
  );
}
function ProductDetailAfterSalesContent() {
  return (
    <Stack gap="10" pt="6">
      <Typography as="p" variant="b8">
        HOKA 상품에 이상이 있거나 수선이 필요한 경우 구매처 또는 A/S 접수 창구로 문의해 주세요.
        <br />
        A/S 관련 문의는 고객센터 또는 1:1 문의를 이용해 주세요.
      </Typography>
      <ProductAfterSalesContacts />
      <ProductAfterSalesProcess />
      <ProductAfterSalesQuestions />
    </Stack>
  );
}
const wrapper = css({
  borderBottom: '1px solid var(--color-black-20)',
  py: '6',
  _mobile: { py: '4' },
});
const items: AccordionEntry[] = [
  {
    value: 'inquiry',
    title: (
      <Typography web="h10" mo="h8">
        상품 문의
      </Typography>
    ),
    content: <ProductDetailInquiryContent />,
  },
  {
    value: 'delivery',
    title: (
      <Typography web="h10" mo="h8">
        배송 및 반품
      </Typography>
    ),
    content: <ProductDetailDeliveryContent />,
  },
  {
    value: 'after-sales',
    title: (
      <Typography web="h10" mo="h8">
        A/S 안내
      </Typography>
    ),
    content: <ProductDetailAfterSalesContent />,
  },
];
function ProductDetailSupport({
  inquiriesEmpty = false,
  productKind,
}: Pick<Product, 'productKind'> & { inquiriesEmpty?: boolean }) {
  const supportItems = inquiriesEmpty
    ? items.map((item) =>
        item.value === 'inquiry'
          ? { ...item, content: <ProductDetailInquiryContent empty /> }
          : item,
      )
    : items;
  return (
    <Box as="section" aria-label="상품 안내" borderTop="1px solid var(--color-black-20)">
      <Accordion
        indicatorSize="13px"
        items={[
          ...supportItems,
          {
            value: 'care',
            title: (
              <Typography web="h10" mo="h8">
                관리 방법
              </Typography>
            ),
            content: <ProductDetailCareContent productKind={productKind} />,
          },
        ]}
        defaultValue={inquiriesEmpty ? ['inquiry'] : undefined}
        multiple={false}
        itemClassName={wrapper}
      />
    </Box>
  );
}
function ProductDetailSupportRegion({
  platform,
  inquiriesEmpty,
  productKind,
}: Pick<Product, 'productKind'> & {
  platform: Platform;
  inquiriesEmpty?: boolean;
}) {
  const currentPlatform = usePlatform();
  return (
    <Box
      id={currentPlatform === 'mobile' ? 'product-inquiries' : undefined}
      className={destination}
      display={platform === 'mobile' ? 'none' : undefined}
      _mobile={{ display: platform === 'mobile' ? 'block' : 'none' }}
    >
      <ProductDetailSupport inquiriesEmpty={inquiriesEmpty} productKind={productKind} />
    </Box>
  );
}
type ProductDetailPanelProps = {
  initialSizeGuideOpen?: boolean;
  onRequestRestock?: MouseEventHandler<HTMLButtonElement>;
  initialShareOpen?: boolean;
  apparel?: boolean;
  restock?: boolean;
  inquiriesExpanded?: boolean;
  revised?: boolean;
  inquiriesEmpty?: boolean;
  product: Product;
  gallery: string[];
  color: string;
  width: string;
  size: string;
  error: string;
  selectedOptions: ReactNode;
  wish: boolean;
  onColorChange: (color: string) => void;
  onWidthChange: (width: string) => void;
  onSizeChange: (size: string) => void;
  onWishChange: () => void;
};
/** 상품 상세의 선택 정보와 콘텐츠를 배치합니다. (Arranges product detail selections and content.) */
function ProductDetailPanel({
  initialShareOpen,
  initialSizeGuideOpen,
  product,
  gallery,
  color,
  width,
  size,
  error,
  selectedOptions,
  wish,
  onColorChange,
  onWidthChange,
  onSizeChange,
  onWishChange,
  onRequestRestock,
  inquiriesEmpty,
  inquiriesExpanded,
  apparel,
  restock,
  revised,
}: ProductDetailPanelProps) {
  const platform = usePlatform();
  return (
    <Box
      as="article"
      data-pdp-panel=""
      tabIndex={-1}
      pos="sticky"
      top="calc(var(--layout-site-header-height) + 32px)"
      alignSelf="start"
      maxH="calc(100dvh - var(--layout-site-header-height) - 48px)"
      overflowY="auto"
      overscrollBehavior="contain"
      scrollbarWidth="thin"
      px="0"
      _mobile={{ position: 'static', maxH: 'none', overflowY: 'visible', px: '4', pt: '3' }}
    >
      <Stack gap="10" _mobile={{ gap: '8' }}>
        <Stack gap="6">
          {platform === 'mobile' && (
            <Box css={{ '& > section': { flexDirection: 'column-reverse', gap: '4px' } }}>
              <ProductColorSelector
                apparelMobile={apparel}
                colors={product.colors}
                colorThumbnails={product.colorThumbnails}
                gallery={gallery}
                onValueChange={onColorChange}
                value={color}
              />
            </Box>
          )}
          <ProductDetailHeader
            initialShareOpen={initialShareOpen}
            onWishChange={onWishChange}
            product={product}
            wish={wish}
          />
        </Stack>
        <ProductDetailContent
          apparel={apparel}
          initialSizeGuideOpen={initialSizeGuideOpen}
          restock={restock}
          onRequestRestock={onRequestRestock}
          selectedOptions={selectedOptions}
          wish={wish}
          onWishChange={onWishChange}
          color={color}
          error={error}
          gallery={gallery}
          onColorChange={onColorChange}
          onSizeChange={onSizeChange}
          onWidthChange={onWidthChange}
          product={product}
          size={size}
          width={width}
        />
        {platform === 'mobile' &&
          (revised || getProductMeasurementChart(product) ? (
            <ProductDetailSections
              product={product}
              inquiriesEmpty={inquiriesEmpty}
              inquiriesExpanded={inquiriesExpanded}
              apparel={apparel}
            />
          ) : (
            <ProductDetailSupportRegion
              platform="mobile"
              inquiriesEmpty={inquiriesEmpty}
              productKind={product.productKind}
            />
          ))}
      </Stack>
    </Box>
  );
}
const ProductDetailRecommendStyles = {
  section: css({
    '--layout-web-content-max-width': '1776px',
    '--layout-web-content-inline-space': '144px',
    '& h2': { fontSize: 'heading.36' },
    _mobile: { '& h2': { fontSize: 'var(--pdp-rail-heading-size, 22px)' } },
  }),
  mobileSlide: css({
    w: 'calc(var(--pdp-rail-card-width, 160px) + var(--carousel-item-gutter) + var(--carousel-item-gutter))!',
    '& > *': { w: '100%' },
  }),
  alsoViewed: css({
    '--pdp-rail-card-width': '151px',
    '--pdp-rail-heading-size': '20px',
    '&& > div': { rowGap: '16px' },
    '&& .card': { gap: '8px' },
    '&& .card__content': { px: '0' },
    '&& .card :is([data-product-name], [data-product-gender], [data-product-price] span)': {
      fontSize: '14px',
      lineHeight: '18.2px',
      transform: 'none',
    },
    '&& :is([data-product-gender], [data-product-price] span)': { fontWeight: '500' },
    '&& :is([data-product-name], [data-product-price] span > span)': { fontWeight: '600' },
    '&& [data-product-price]': { mt: '4px' },
  }),
  alsoViewedRail: css({ '&& .swiper-wrapper': { px: '11px' } }),
};
type ProductDetailRecommendationProduct = ProductCardProduct & { href?: string | null };

type ProductDetailRecommendProps = {
  products: readonly ProductDetailRecommendationProduct[];
  title?: string;
  compactCards?: boolean;
};

function ProductDetailRecommend({
  products,
  title = '추천 상품',
  compactCards = false,
}: ProductDetailRecommendProps) {
  const platform = usePlatform();
  const isWeb = platform === 'web';
  return (
    <CarouselSection
      className={[
        ProductDetailRecommendStyles.section,
        compactCards && ProductDetailRecommendStyles.alsoViewed,
      ]
        .filter(Boolean)
        .join(' ')}
      desktopCenteredItemCount={5}
      desktopItemGutter={8}
      itemCount={products.length}
      mobileItemGutter={5}
      platform={platform}
      mobileRail="bleed"
      railClassName={compactCards ? ProductDetailRecommendStyles.alsoViewedRail : undefined}
      slideClassName={isWeb ? undefined : ProductDetailRecommendStyles.mobileSlide}
      spacing="compact"
      title={title}
      titleVariant="h4B"
      mobileTitleVariant={compactCards ? 'h8B' : 'h8'}
    >
      {products.map((product) => (
        <ProductCard
          key={product.id}
          href={product.href}
          product={product}
          variant={compactCards ? 'listing' : 'showcase'}
        />
      ))}
    </CarouselSection>
  );
}
/** Owns the recommendation regions' leading space, common interval, and platform visibility. */
function ProductDetailRecommendations({
  products,
  alsoViewed,
}: {
  products: Product[];
  alsoViewed?: readonly ProductDetailRecommendationProduct[];
}) {
  return (
    <Stack mt="24" gap="24" _mobile={{ mt: '10', gap: '10' }}>
      <ProductDetailRecommend products={products} />
      {alsoViewed?.length ? (
        <ProductDetailRecommend
          compactCards
          products={alsoViewed}
          title="다른 고객이 함께 본 상품"
        />
      ) : null}
    </Stack>
  );
}
type ProductDetailFooterProps = {
  onOpenOptions?: () => void;
  onRequestRestock?: MouseEventHandler<HTMLButtonElement>;
  restock?: boolean;
  recommendations: Product[];
  alsoViewed?: readonly ProductDetailRecommendationProduct[];
};

/** Composes recommendations and the mobile fixed purchase controls without extra DOM. */
function ProductDetailFooter({
  alsoViewed,
  recommendations,
  restock,
  onOpenOptions,
  onRequestRestock,
}: ProductDetailFooterProps) {
  const platform = usePlatform();
  return (
    <>
      <ProductDetailRecommendations
        products={recommendations}
        alsoViewed={platform === 'mobile' ? alsoViewed : undefined}
      />
      {platform === 'mobile' && (
        <ProductPurchaseActions
          restock={restock}
          placement="fixed"
          onOpenOptions={onOpenOptions}
          onRequestRestock={onRequestRestock}
        />
      )}
    </>
  );
}
// [ 개발팀 바인딩 ] unitPrice는 인계 화면의 준비된 금액 표시값입니다. 수량/옵션 조작으로 행 금액이나 합계를 계산하지 않으며 실제 견적·합계 표시값은 통합 소유자가 전달해야 합니다.
type ProductSelectedOptionsProps = {
  items: readonly (CartItem & { amount?: number })[];
  unitPrice: number;
  previewTotal?: number;
  onQuantityChange: (index: number, quantity: number) => void;
  onRemove: (index: number) => void;
};
/** 선택 옵션의 수량 조작과 준비된 금액을 표시합니다. (Displays local selected-option quantities and prepared amounts.) */
function ProductSelectedOptions({
  items,
  unitPrice,
  onQuantityChange,
  onRemove,
  previewTotal,
}: ProductSelectedOptionsProps) {
  if (!items.length) return null;
  return (
    <Stack gap="0" aria-label="선택한 상품 옵션">
      <Box
        as="ul"
        m="0"
        p="0"
        listStyleType="none"
        className={
          dataListRecipe({
            top: 'unchanged',
            columnGap: 'unchanged',
            itemLayout: 'selectedOptions',
          }).root
        }
      >
        {items.map((item, index) => {
          const label = formatProductOptions(item);
          return (
            <li key={JSON.stringify([item.id, item.color, item.width, item.size])}>
              <Stack data-list-option>
                <Flex
                  data-list-controls
                  rowGap="3"
                  alignItems="center"
                  justifyContent="space-between"
                >
                  <Typography variant="b6" language="en">
                    {label}
                  </Typography>
                  <Button
                    variant="icon"
                    aria-label={`${label} 삭제`}
                    size="24px"
                    onClick={() => onRemove(index)}
                  >
                    <Icon name="xmark-regular" size={18} />
                  </Button>
                </Flex>
                <Flex
                  data-list-controls
                  rowGap="3"
                  alignItems="center"
                  justifyContent="space-between"
                >
                  <NumberStepper
                    ariaLabel={`${label} 수량`}
                    min={1}
                    value={item.quantity}
                    onChange={(quantity) => onQuantityChange(index, quantity)}
                  />
                  <Typography variant="b4M" language="en">
                    {(item.amount ?? unitPrice).toLocaleString('ko-KR')}
                    <Typography web="b4B" mo="b7B" language="ko">
                      원
                    </Typography>
                  </Typography>
                </Flex>
              </Stack>
            </li>
          );
        })}
      </Box>
      <HStack
        justifyContent="space-between"
        py="5"
        className={dataListBoundaryRecipe({ top: 'thickSubtle' })}
        aria-live="polite"
      >
        <Typography web="b4B" mo="b6B" language="ko">
          {previewTotal === undefined ? '합계' : '총 3개'}
        </Typography>
        <HStack alignItems="baseline" gap="0.5">
          <Typography web="b3M" mo="b4M" language="en">
            {(previewTotal ?? unitPrice).toLocaleString()}
          </Typography>
          <Typography web="b3B" mo="b4B" language="ko">
            원
          </Typography>
        </HStack>
      </HStack>
    </Stack>
  );
}

const maxProductSheet = css({
  _mobile: { maxH: 'calc(100dvh - 92px)' },
});

type RouteContentProps = {
  preview?: ProductDetailPreview;
  // [ 개발팀 바인딩 ] PDP 통합 소유자가 현재 카카오 가입 회원에게 등록된 휴대폰 번호가 없다고 확인한 경우에만 전달합니다.
  // 입고알림 CTA에서 번호 등록 안내를 열고, 확인 시 onEditProfile을 호출합니다. 회원정보 갱신 후 이 옵션을 다시 판단하며 안내에서 신청 요청은 실행하지 않습니다.
  restockPhoneRegistration?: { onEditProfile: () => void };
};

/** 상품 옵션과 입고알림 선택 및 이미지 열람을 로컬로 표시합니다. (Displays local product-option and restock selections and image viewing.) */
export function RouteContent({ preview, restockPhoneRegistration }: RouteContentProps) {
  const platform = usePlatform();
  const router = useRouter();
  const catalogue = products;
  const { id } = useParams<{
    id: string;
  }>();
  /** [ 개발팀 바인딩 ] 현재는 준비된 표시 데이터와 고정 상태의 마크업입니다. 입력·선택·열람·열기/닫기만 로컬로 처리하며 인증·조회·저장·삭제·결제·완료 전환은 실행하지 않습니다. 실제 상품 연결 소유자가 표시 모델과 식별자·입력/선택 payload, 요청 중/실패/성공/재시도 및 응답 갱신을 별도로 구현해야 합니다. */
  const baseProduct = catalogue.find((item) => item.id === (preview ? 'shoe-1' : id));
  const product = baseProduct && prepareProductDetailPreview(baseProduct, preview);
  const apparel = product?.productKind === 'apparel';
  const accessories = product?.productKind === 'accessories';
  const revised = baseProduct?.id === 'shoe-1';
  const allSoldOut = preview === 'sold-out';
  const optionsPreview = preview === 'options-selected' || preview === 'options-scroll';
  // [ 개발팀 바인딩 ] 처음부터 열린 안내는 직접 URL용 fixture입니다. PDP 통합 소유자가 상품·옵션 ID와 수량으로 요청을 연결하고 결과에 맞는 안내를 열며, 처리 중 중복을 막고 실패 시 선택을 유지해 재시도하거나 성공 시 장바구니를 갱신합니다.
  const previewEntry = productDetailPreviews.find(({ state }) => state === preview);
  const previewNotice = previewEntry && 'notice' in previewEntry ? previewEntry.notice : undefined;
  const notice =
    previewNotice ?? (restockPhoneRegistration ? restockPhoneRequiredNotice : undefined);
  const phoneRequired = notice === restockPhoneRequiredNotice;
  const [noticeOpen, setNoticeOpen] = useState(!!previewNotice);
  const noticeTrigger = useRef<HTMLButtonElement | null>(null);
  const onRequestRestock: MouseEventHandler<HTMLButtonElement> | undefined = phoneRequired
    ? (event) => {
        noticeTrigger.current = event.currentTarget;
        setNoticeOpen(true);
      }
    : undefined;
  const inquiriesEmpty = revised && preview !== undefined && preview !== 'inquiries-expanded';
  const inquiriesExpanded = preview === 'inquiries-expanded';
  const initialColor = product?.colorThumbnails?.[0]?.label ?? product?.colors[0] ?? '';
  const [color, setColor] = useState(initialColor);
  const [requestedWidth, setWidth] = useState('');
  const [restockSize, setRestockSize] = useState(
    preview === 'restock' ||
      preview === 'restock-confirm' ||
      preview === 'restock-complete' ||
      preview === 'restock-phone-required'
      ? '300'
      : '',
  );
  const [selectedSize, setSelectedSize] = useState(preview === 'apparel' ? 'M' : '');
  const [selectedItems, setSelectedItems] = useState<(CartItem & { amount?: number })[]>(() =>
    getSelectedOptionsPreview(preview).map((option) => ({
      ...option,
      id: 'shoe-1',
      width: 'Regular',
    })),
  );
  const [optionsOpen, setOptionsOpen] = useState(optionsPreview);
  const returnFocus = useRef<HTMLElement | null>(null);
  const [wish, setWish] = useState(false);
  const error = preview === 'selection-required' ? '사이즈를 선택해주세요.' : '';
  const [viewerIndex, setViewerIndex] = useState<number | null>(null);
  const viewerOrigin = useRef<{
    element: HTMLElement | null;
    scrollY: number;
  } | null>(null);
  const selectedColor = product?.colorThumbnails?.find((option) => option.label === color);
  const gallery = selectedColor
    ? selectedColor.galleryImages?.length
      ? selectedColor.galleryImages
      : apparel && color === initialColor && product?.galleryImages
        ? product.galleryImages
        : [selectedColor.image]
    : product?.galleryImages?.length
      ? product.galleryImages
      : product
        ? [product.primaryImage, product.hoverImage]
        : [];
  const recommendationCandidates = catalogue.filter((item) => item.id !== product?.id);
  const recommendations = recommendationCandidates.slice(0, 6);
  // [ 개발팀 바인딩 ] 두 레일은 별도 표시 목록입니다. 의류 미리보기의 함께 본 상품은 시안의 전용 표시 데이터이며 상세 URL과 열람 이력을 연결하지 않습니다. 통합 소유자가 실제 상품 ID와 상세 URL을 포함한 조회 결과를 공급하고 로딩·오류·재시도와 서버 응답 교체를 처리합니다.
  const alsoViewed = preview === 'apparel' ? apparelAlsoViewedProducts : undefined;
  // PC/MO는 문의 영역의 DOM 소유자가 달라 hydration 후 현재 fragment 대상을 찾습니다.
  useEffect(() => {
    if (preview && window.location.hash === '#product-inquiries') {
      document.getElementById('product-inquiries')?.scrollIntoView({ block: 'start' });
    }
  }, [preview, platform]);
  if (!product) return <SystemStatusPage status="not-found" />;

  // [ 개발팀 바인딩 ] 통합 소유자가 색상별 발볼과 isSoldOut을 공급합니다. 이 화면에서는 현재 옵션에서 선택 가능한 발볼을 표시하고 구매·재고 요청을 실행하지 않습니다.
  const availableWidths = productWidthOptions(product, color).filter((option) => !option.isSoldOut);
  const selectedWidth =
    availableWidths.find((option) => option.label === requestedWidth) ?? availableWidths[0];
  const width = apparel || accessories ? '' : (selectedWidth?.label ?? '');
  const restock = allSoldOut || !!restockSize;
  const onQuantityChange = (index: number, quantity: number) => {
    if (!Number.isSafeInteger(quantity) || quantity < 1) return;
    setSelectedItems((items) =>
      items.map((item, itemIndex) => (itemIndex === index ? { ...item, quantity } : item)),
    );
  };
  const onRemove = (index: number) => {
    setSelectedItems((items) => items.filter((_, itemIndex) => itemIndex !== index));
  };
  const selectedOptions = !restock && (
    <ProductSelectedOptions
      items={selectedItems}
      unitPrice={product.price}
      previewTotal={optionsPreview ? 720000 : undefined}
      onQuantityChange={onQuantityChange}
      onRemove={onRemove}
    />
  );
  const onColorChange = (nextColor: string) => {
    setRestockSize('');
    setColor(nextColor);
    setSelectedSize('');
    setWidth('');
  };
  const onWidthChange = (nextWidth: string) => {
    if (!availableWidths.some((option) => option.label === nextWidth)) return;
    setRestockSize('');
    setWidth(nextWidth);
  };
  const onSizeChange = (nextSize: string) => {
    if (!selectedWidth?.sizes.includes(nextSize)) return;
    if (selectedWidth.soldOut.includes(nextSize)) {
      setRestockSize(nextSize);
      return;
    }
    setRestockSize('');
    if (apparel || accessories) setSelectedSize(nextSize);
    setSelectedItems((items) => {
      const matches = (item: CartItem) =>
        item.color === color && item.width === width && item.size === nextSize;
      return items.some(matches)
        ? items.map((item) => (matches(item) ? { ...item, quantity: item.quantity + 1 } : item))
        : [...items, { id: product.id, color, width, size: nextSize, quantity: 1 }];
    });
  };
  return (
    <ProductDetailLayout
      isViewing={viewerIndex !== null}
      viewer={
        viewerIndex !== null && (
          <ProductDetailImageViewer
            images={gallery}
            productName={product.name}
            initialIndex={viewerIndex}
            onClose={() => {
              setViewerIndex(null);
              requestAnimationFrame(() => {
                viewerOrigin.current?.element?.focus({ preventScroll: true });
                window.scrollTo({ top: viewerOrigin.current?.scrollY ?? 0, behavior: 'instant' });
              });
            }}
          />
        )
      }
      footer={
        <ProductDetailFooter
          restock={restock}
          recommendations={recommendations}
          alsoViewed={alsoViewed}
          onRequestRestock={onRequestRestock}
          onOpenOptions={
            revised
              ? () => {
                  returnFocus.current =
                    document.activeElement instanceof HTMLElement ? document.activeElement : null;
                  setOptionsOpen(true);
                }
              : undefined
          }
        />
      }
    >
      <ProductDetailMedia
        mobileActions={
          platform === 'mobile' ? (
            <ProductDetailHeaderActions
              initialShareOpen={preview === 'share'}
              product={product}
              wish={wish}
              onWishChange={() => setWish(!wish)}
            />
          ) : undefined
        }
        inquiriesEmpty={inquiriesEmpty}
        inquiriesExpanded={inquiriesExpanded}
        apparel={apparel}
        key={`${product.id}-${color}`}
        images={gallery}
        product={product}
        productName={product.name}
        onOpenImage={(index) => {
          viewerOrigin.current = {
            element: document.activeElement as HTMLElement | null,
            scrollY: window.scrollY,
          };
          setViewerIndex(index);
          window.scrollTo({ top: 0, behavior: 'instant' });
        }}
      />
      <ProductDetailPanel
        initialShareOpen={preview === 'share'}
        initialSizeGuideOpen={preview === 'socks-size-guide'}
        inquiriesEmpty={inquiriesEmpty}
        inquiriesExpanded={inquiriesExpanded}
        apparel={apparel}
        restock={restock}
        onRequestRestock={onRequestRestock}
        revised={revised}
        selectedOptions={platform === 'web' || !revised ? selectedOptions : null}
        color={color}
        error={error}
        gallery={gallery}
        onColorChange={onColorChange}
        onSizeChange={onSizeChange}
        onWidthChange={onWidthChange}
        onWishChange={() => setWish(!wish)}
        product={product}
        size={restockSize || selectedSize}
        width={width}
        wish={wish}
      />
      {preview === 'inquiry-form' ? <ProductInquiryAction initialOpen /> : null}
      {notice && (
        <ModalDialog
          variant={notice.variant}
          open={noticeOpen}
          onOpenChange={setNoticeOpen}
          finalFocus={() =>
            noticeTrigger.current?.isConnected
              ? noticeTrigger.current
              : document.querySelector<HTMLElement>('[data-pdp-panel]')
          }
          title="상품구매"
          closeLabel="상품구매 안내 닫기"
          message={notice.message}
          description={
            'nextStep' in notice ? (
              <span className={css({ wordBreak: 'keep-all' })}>
                {notice.description}
                <br />
                {notice.nextStep}
              </span>
            ) : (
              notice.description
            )
          }
          {...(phoneRequired
            ? {
                footer: (
                  <>
                    <Button
                      variant="primary"
                      fullWidth
                      onClick={() => {
                        setNoticeOpen(false);
                        if (restockPhoneRegistration) {
                          restockPhoneRegistration.onEditProfile();
                        } else {
                          router.push('/mypage/profile/preview-edit');
                        }
                      }}
                    >
                      확인
                    </Button>
                    <Button variant="secondary" fullWidth onClick={() => setNoticeOpen(false)}>
                      취소
                    </Button>
                  </>
                ),
              }
            : {
                actions: {
                  kind: notice.variant === 'confirm' ? 'confirm' : 'single',
                  onConfirm: () => setNoticeOpen(false),
                } as const,
              })}
        />
      )}
      {platform === 'mobile' && revised && (
        <ModalDialog
          variant="selection"
          open={optionsOpen}
          onOpenChange={setOptionsOpen}
          finalFocus={() =>
            returnFocus.current ?? document.querySelector<HTMLElement>('[data-pdp-panel]')
          }
          title="상품 옵션"
          closeLabel="상품 옵션 닫기"
          mobilePresentation="bottomSheet"
          scrollable={preview === 'options-scroll'}
          popupClassName={preview === 'options-scroll' ? maxProductSheet : undefined}
          footer={
            <ProductPurchaseActions
              restock={restock}
              placement="sheet"
              onRequestRestock={onRequestRestock}
            />
          }
        >
          <Stack gap="6">
            {(!optionsPreview || !selectedItems.length) && (
              <ProductVariantSelectors
                apparel={apparel}
                product={product}
                gallery={gallery}
                color={color}
                width={width}
                size={restockSize || selectedSize}
                error={error}
                onColorChange={onColorChange}
                onWidthChange={onWidthChange}
                onSizeChange={onSizeChange}
              />
            )}
            {selectedOptions}
          </Stack>
        </ModalDialog>
      )}
    </ProductDetailLayout>
  );
}
