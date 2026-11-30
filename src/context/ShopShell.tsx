'use client';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';

import { Dialog } from '@base-ui/react/dialog';
import { Drawer } from '@base-ui/react/drawer';
import {
  type AnchorHTMLAttributes,
  type ComponentPropsWithoutRef,
  type ComponentType,
  type CSSProperties,
  type HTMLAttributes,
  type MouseEventHandler,
  type ReactNode,
  type Ref,
  type RefObject,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import { type Platform, PlatformProvider, usePlatform } from '@/context/platform';
import { ShopPreviewContext } from '@/context/ShopPreviewContext';
import { useRecentSearches } from '@/hooks/useRecentSearches';
import { useScrollPin } from '@/lib/useScrollPin';

import { css, cva, cx } from 'styled-system/css';
import {
  Box,
  Circle,
  Flex,
  Grid,
  HStack,
  Square as ImportedSquare,
  type SquareProps,
  Stack,
  VStack,
  Wrap,
} from 'styled-system/jsx';

import { Accordion, type AccordionEntry } from '@/components/common/atoms/Accordion';
import { BackToTop } from '@/components/common/atoms/BackToTop';
import { Button, ButtonLink } from '@/components/common/atoms/Button';
import { Divider } from '@/components/common/atoms/Divider';
import { Icon, type IconAssetName } from '@/components/common/atoms/Icon';
import { StatusMessage } from '@/components/common/atoms/StatusMessage';
import { TextInput } from '@/components/common/atoms/TextInput';
import { Typography, type TypographyTone } from '@/components/common/atoms/Typography';

import {
  Carousel,
  CarouselControls,
  CarouselViewport,
} from '@/components/common/molecules/Carousel/Carousel';
import { useCarousel } from '@/components/common/molecules/Carousel/CarouselContext';
import { SearchField } from '@/components/common/molecules/SearchField';

import { SearchHeader } from '@/components/common/organisms/Search/SearchHeader';

import { ContentSection } from '@/components/common/layouts/ContentSection';

import { type FooterGroup, footerGroups, socials } from '@/data/footerData';
import { type HeaderPromotionItem, headerPromotionItems } from '@/data/headerPromotionData';
import { type MegaMenu, type MegaMenuPromo, megaMenus } from '@/data/megaMenu';
import {
  autocompleteSearches,
  popularSearches,
  previewRecentSearches,
  suggestedSearches,
} from '@/data/searchOverlayData';
import { supportContactHours, supportContacts } from '@/data/supportContacts';

const styles = {
  viewport: css({ position: 'fixed', inset: 0, zIndex: 100 }),
  backdrop: css({ position: 'fixed', inset: 0, zIndex: 100, bg: 'transparent' }),
  popup: css({
    position: 'fixed',
    inset: 0,
    display: 'flex',
    flexDirection: 'column',
    overflowY: 'auto',
    overscrollBehavior: 'contain',
    bg: 'var(--color-white-000)',
    color: 'var(--color-text-primary)',
  }),
};
type MenuDrawerFrameProps = {
  children: ReactNode;
  close: () => void;
  popupRef: RefObject<HTMLDivElement | null>;
  initialFocusRef: RefObject<HTMLButtonElement | null>;
};
function MenuDrawerFrame({ children, close, popupRef, initialFocusRef }: MenuDrawerFrameProps) {
  return (
    <Drawer.Root open onOpenChange={(open) => !open && close()} swipeDirection="left">
      <Drawer.Portal>
        <Drawer.Backdrop className={styles.backdrop} />
        <Drawer.Viewport className={`${styles.viewport} platform-mobile`}>
          <Drawer.Popup
            ref={popupRef}
            initialFocus={initialFocusRef}
            aria-label="전체 메뉴"
            className={styles.popup}
          >
            {children}
          </Drawer.Popup>
        </Drawer.Viewport>
      </Drawer.Portal>
    </Drawer.Root>
  );
}
const authLink = css({
  whiteSpace: 'nowrap',
  '&&': {
    color: 'var(--hoka-black)',
  },
});
type HeaderAuthLinkProps = {
  onNavigate?: () => void;
};
function HeaderAuthLink({ onNavigate }: HeaderAuthLinkProps) {
  return (
    <HStack gap="1.5" alignItems="center">
      <Link href="/login" className={authLink} onClick={onNavigate}>
        <Typography variant="b4">로그인</Typography>
      </Link>
      <Divider orientation="vertical" length="4" color="var(--hoka-black)" />
      <Link href="/signup" className={authLink} onClick={onNavigate}>
        <Typography variant="b4">회원가입</Typography>
      </Link>
    </HStack>
  );
}
const MenuDrawerHeaderStyles = {
  close: css({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    p: 0,
    cursor: 'pointer',
    _focusVisible: { outline: '2px solid currentColor!', outlineOffset: '3px!' },
  }),
};
type MenuDrawerHeaderProps = {
  close: () => void;
  isLoggedIn: boolean;
  closeButtonRef: RefObject<HTMLButtonElement | null>;
};
function MenuDrawerHeader({ close, isLoggedIn, closeButtonRef }: MenuDrawerHeaderProps) {
  return (
    <HStack
      gap="0"
      justifyContent="space-between"
      minH="58px"
      flexShrink={0}
      px="4"
      borderBottom="1px solid {colors.black.20}"
    >
      {isLoggedIn ? (
        <HStack gap="3">
          <Icon name="hoka-user-regular" size="18px" aria-hidden="true" />
          <HStack gap="4px">
            <Typography variant="b4">
              <Typography variant="b4S">김호카</Typography>님
            </Typography>
            <ButtonLink href="/mypage" variant="link" size="md" onNavigate={close}>
              <Typography variant="b4">마이페이지</Typography>
            </ButtonLink>
          </HStack>
        </HStack>
      ) : (
        <HStack gap="3">
          <Icon
            name="hoka-user-regular"
            size="18px"
            className={css({ transform: 'translateY(-1px)' })}
            aria-hidden="true"
          />
          <HeaderAuthLink onNavigate={close} />
        </HStack>
      )}
      <Button
        variant="icon"
        ref={closeButtonRef}
        size={18}
        className={MenuDrawerHeaderStyles.close}
        aria-label="메뉴 닫기"
        onClick={close}
      >
        <Icon name="xmark-regular" size="18px" aria-hidden="true" />
      </Button>
    </HStack>
  );
}
const MenuDrawerGroupsStyles = {
  accordion: css({ '& h3': { m: 0 } }),
  group: css({ minH: '50px' }),
  panel: css({ pt: '4', pb: '6' }),
  subLink: css({
    display: 'flex',
    alignItems: 'center',
    pl: '4',
    color: 'inherit',
    textDecoration: 'none',
  }),
  sale: css({ color: '#ff0000' }),
  indicator: css({
    position: 'relative',
    display: 'block',
    w: '16px',
    h: '16px',
    _before: {
      content: '""',
      position: 'absolute',
      left: '2px',
      top: '7px',
      w: '13px',
      h: '1.5px',
      bg: 'currentColor',
    },
    _after: {
      content: '""',
      position: 'absolute',
      left: '8px',
      top: '1px',
      w: '1.5px',
      h: '13px',
      bg: 'currentColor',
    },
    'button[aria-expanded="true"] &': { _after: { display: 'none' } },
  }),
};
type MenuDrawerGroupsProps = {
  columns: readonly MegaMenu['columns'][number][];
  onNavigate: () => void;
};
/** 모바일 메뉴의 카테고리 그룹과 하위 링크를 표시합니다. (Displays mobile menu category groups and their links.) */
function MenuDrawerGroups({ columns, onNavigate }: MenuDrawerGroupsProps) {
  const groups = columns.filter((column) => !column.to);
  return (
    <>
      <Accordion
        multiple={false}
        className={MenuDrawerGroupsStyles.accordion}
        triggerClassName={MenuDrawerGroupsStyles.group}
        panelClassName={MenuDrawerGroupsStyles.panel}
        defaultValue={groups[0] ? [groups[0].title] : []}
        indicator={<span className={MenuDrawerGroupsStyles.indicator} />}
        items={groups.map((column) => ({
          value: column.title,
          title: (
            <Typography
              web={/[가-힣]/.test(column.title) ? 'h4B' : 'h2B'}
              mo={/[가-힣]/.test(column.title) ? 'h8' : 'h7B'}
            >
              {column.title}
            </Typography>
          ),
          content: (
            <Stack as="ul" gap="24px" listStyleType="none" p="0" m="0">
              {column.items.map((item) => (
                <li key={item.to + item.label}>
                  <Link
                    className={cx(
                      MenuDrawerGroupsStyles.subLink,
                      item.label === 'Sale' && MenuDrawerGroupsStyles.sale,
                    )}
                    href={item.to}
                    onClick={onNavigate}
                  >
                    <Typography variant="b4" weight={item.label === 'Sale' ? 'medium' : undefined}>
                      {item.label}
                    </Typography>
                  </Link>
                </li>
              ))}
            </Stack>
          ),
        }))}
      />
      {columns
        .filter((column) => column.to)
        .map((column) => (
          <Link
            key={column.title}
            href={column.to!}
            onClick={onNavigate}
            className={css({
              display: 'flex',
              alignItems: 'center',
              minH: '50px',
              color: 'inherit',
              textDecoration: 'none',
            })}
          >
            <Typography web="h10B" mo="h8">
              {column.title}
            </Typography>
          </Link>
        ))}
    </>
  );
}
const row = cva({
  base: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    w: '100%',
    py: '4',
    color: 'inherit',
    textDecoration: 'none',
    textAlign: 'left',
  },
  variants: {
    button: {
      true: {
        px: 0,
        border: 0,
        bg: 'transparent',
        cursor: 'pointer',
        _focusVisible: { outline: '2px solid currentColor', outlineOffset: '3px' },
      },
    },
  },
});
type ShoppingMenuItem =
  | {
      type: 'link';
      id: string;
      label: string;
      href: string;
      showChevron: boolean;
    }
  | {
      type: 'category';
      id: string;
      label: string;
      menu: MegaMenu;
    };
type MenuDrawerShoppingLinksProps = {
  menus: readonly MegaMenu[];
  onSelectMenu: (menu: MegaMenu) => void;
  onNavigate: () => void;
};

const menuDrawerShoppingStyles = {
  categoryLabel: css({ fontFamily: 'ko', fontWeight: 'extrabold' }),
};

/** 모바일 메뉴의 쇼핑 관련 바로가기를 표시합니다. (Displays shopping shortcuts in the mobile menu.) */
function MenuDrawerShoppingLinks({
  menus,
  onSelectMenu,
  onNavigate,
}: MenuDrawerShoppingLinksProps) {
  const items: ShoppingMenuItem[] = [
    { type: 'link', id: 'best', label: 'Best', href: '/products?sort=popular', showChevron: false },
    ...menus.map((menu): ShoppingMenuItem => ({
      type: 'category',
      id: menu.id,
      label: menu.label,
      menu,
    })),
  ];
  return (
    <nav aria-label="쇼핑 메뉴">
      <Stack as="ul" gap="0" listStyleType="none" p="0" m="0">
        {items.map((item) => {
          const content = (
            <>
              <Typography
                web={/[가-힣]/.test(item.label) ? 'h4B' : 'h2B'}
                mo={/[가-힣]/.test(item.label) ? 'h8' : 'h7B'}
                className={
                  item.type === 'category' ? menuDrawerShoppingStyles.categoryLabel : undefined
                }
              >
                {item.label}
              </Typography>
              {item.type === 'category' || item.showChevron ? (
                <Icon name="chevron-right-solid" size="14px" aria-hidden="true" />
              ) : null}
            </>
          );
          return (
            <li key={`${item.type}:${item.id}`}>
              {item.type === 'link' ? (
                <Link className={row()} href={item.href} onClick={onNavigate}>
                  {content}
                </Link>
              ) : (
                <Button
                  variant="unstyled"
                  type="button"
                  data-mobile-menu={item.id}
                  className={row({ button: true })}
                  onClick={() => onSelectMenu(item.menu)}
                >
                  {content}
                </Button>
              )}
            </li>
          );
        })}
      </Stack>
    </nav>
  );
}
type MegaMenuADProps = MegaMenuPromo & {
  onClick?: () => void;
  presentation?: 'desktop' | 'mobile';
  className?: string;
};
/** 메가 메뉴의 프로모션 링크와 텍스트를 표시합니다. (Displays a promotional link and copy in the mega menu.) */
function MegaMenuAD({
  to,
  imageSrc,
  title,
  onClick,
  presentation = 'desktop',
  className,
}: MegaMenuADProps) {
  const isMobile = presentation === 'mobile';
  return (
    <Link
      href={to}
      onClick={onClick}
      className={cx(
        css({
          display: 'block',
          w: isMobile ? '100%' : '358px',
          aspectRatio: isMobile ? '1' : undefined,
          color: isMobile ? 'var(--color-white-000)' : undefined,
          textDecoration: isMobile ? 'none' : undefined,
          overflow: isMobile ? 'hidden' : undefined,
          _focusVisible: {
            '& > [data-mega-menu-ad-card]': {
              outline: '2px solid var(--hoka-black)',
              outlineOffset: '3px',
            },
          },
        }),
        className,
      )}
    >
      <ImportedSquare
        pos="relative"
        overflow="hidden"
        data-mega-menu-ad-card
        size={isMobile ? '100%' : '358px'}
      >
        <Image
          className={css({ display: 'block', w: '100%', h: '100%', objectFit: 'cover' })}
          src={imageSrc}
          alt=""
          fill
          sizes={isMobile ? 'calc(100vw - 32px)' : '358px'}
        />
        <VStack
          alignItems="flex-start"
          justifyContent="flex-end"
          pos="absolute"
          w="100%"
          h="100%"
          left="0"
          bottom="0"
          bgPosition="center"
          bgRepeat="no-repeat"
          bgSize="cover"
          css={{ '&&': { color: 'var(--hoka-white)' } }}
          gap={isMobile ? '20px' : '16px'}
          p={isMobile ? '32px 24px' : '36px 24px'}
          bgImage="linear-gradient(180deg, rgba(0,0,0,0) 70%, rgba(0,0,0,0.2) 95%)"
        >
          <Typography
            as={isMobile ? 'h2' : 'h3'}
            web="h8B"
            mo="h5B"
            className={css({ m: 0 })}
          >
            {title}
          </Typography>
          <Typography
            variant={isMobile ? 'b6' : 'b4M'}
            className={css({
              textDecoration: 'underline',
              textDecorationStyle: 'solid',
              textUnderlineOffset: isMobile ? '3px' : '2px',
            })}
          >
            자세히 보기
          </Typography>
        </VStack>
      </ImportedSquare>
    </Link>
  );
}
type MenuDrawerBaseProps = {
  menus: readonly MegaMenu[];
  onSelectMenu: (menu: MegaMenu) => void;
  onNavigate: () => void;
};
function MenuDrawerBase({ menus, onSelectMenu, onNavigate }: MenuDrawerBaseProps) {
  return (
    <Stack gap="56px">
      <MenuDrawerShoppingLinks menus={menus} onSelectMenu={onSelectMenu} onNavigate={onNavigate} />
      <MegaMenuAD {...menus[0].promo} presentation="mobile" onClick={onNavigate} />
    </Stack>
  );
}
const MenuDrawerBackButtonStyles = {
  button: css({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-start',
    w: '100%!',
    pt: '32px',
    pb: '16px',
    px: 0,
    textDecoration: 'none',
    textAlign: 'left',
    cursor: 'pointer',
    _focusVisible: { outline: '2px solid currentColor!', outlineOffset: '3px!' },
  }),
  backIcon: css({ transform: 'rotate(180deg)' }),
};
type MenuDrawerBackButtonProps = {
  label: string;
  onBack: () => void;
  buttonRef: RefObject<HTMLButtonElement | null>;
};
function MenuDrawerBackButton({ label, onBack, buttonRef }: MenuDrawerBackButtonProps) {
  return (
    <Button
      variant="icon"
      ref={buttonRef}
      size="auto"
      className={MenuDrawerBackButtonStyles.button}
      onClick={onBack}
      aria-label={label + ', 전체 메뉴로 돌아가기'}
    >
      <Flex alignItems="center" justifyContent="flex-start" gap="4px">
        <Icon
          name="chevron-right-solid"
          size="24px"
          className={MenuDrawerBackButtonStyles.backIcon}
          aria-hidden="true"
        />
        <Typography web="h2B" mo="h7B">
          {label}
        </Typography>
      </Flex>
    </Button>
  );
}
type MenuDrawerNavigationProps = {
  activeMenu: MegaMenu | null;
  menus: readonly MegaMenu[];
  onSelectMenu: (menu: MegaMenu) => void;
  onBack: () => void;
  onNavigate: () => void;
  backButtonRef: RefObject<HTMLButtonElement | null>;
};
function MenuDrawerNavigation({
  activeMenu,
  menus,
  onSelectMenu,
  onBack,
  onNavigate,
  backButtonRef,
}: MenuDrawerNavigationProps) {
  return (
    <Box flex="1 0 auto" px="4" pt={activeMenu ? '0' : '16px'} pb={activeMenu ? '32px' : '48px'}>
      {activeMenu ? (
        <nav aria-label={activeMenu.label + ' 상세 메뉴'}>
          <MenuDrawerBackButton
            label={activeMenu.label}
            onBack={onBack}
            buttonRef={backButtonRef}
          />
          <MenuDrawerGroups
            key={activeMenu.id}
            columns={activeMenu.columns}
            onNavigate={onNavigate}
          />
        </nav>
      ) : (
        <MenuDrawerBase menus={menus} onSelectMenu={onSelectMenu} onNavigate={onNavigate} />
      )}
    </Box>
  );
}
const utilityItems = [
  { label: '마이페이지', to: '/mypage', icon: 'user-solid' },
  { label: 'HOKA 멤버십', to: '/support/member-benefits', icon: 'circle-star-solid' },
  { label: '주문/배송 조회', to: '/mypage/orders', icon: 'box-solid' },
  { label: '매장 찾기', to: '/support/store', icon: 'location-dot-solid' },
  { label: '고객센터', to: '/support', icon: 'comments-solid' },
] as const;

const menuDrawerUtilityLabel = css({ lineHeight: '18.2px' });

function MenuDrawerUtilityLinks({ onNavigate }: { onNavigate: () => void }) {
  return (
    <Box
      as="nav"
      aria-label="고객 지원 메뉴"
      flexShrink="0"
      px="4"
      pt="8"
      pb="calc(32px + env(safe-area-inset-bottom))"
      bg="var(--color-black-100)"
      color="var(--color-text-inverse)"
    >
      <Stack as="ul" gap="1" listStyleType="none" p="0" m="0">
        {utilityItems.map((item) => (
          <li key={item.to}>
            <Link
              href={item.to}
              onClick={onNavigate}
              className={css({
                display: 'flex',
                alignItems: 'center',
                gap: '2',
                minH: '9',
                color: 'inherit',
                textDecoration: 'none',
              })}
            >
              <Flex
                as="span"
                w="24px"
                h="24px"
                flexShrink="0"
                alignItems="center"
                justifyContent="flex-start"
              >
                <Icon name={item.icon} size={16} color="black.10" aria-hidden="true" />
              </Flex>
              <Typography variant="b6S" className={menuDrawerUtilityLabel}>
                {item.label}
              </Typography>
            </Link>
          </li>
        ))}
      </Stack>
    </Box>
  );
}
type MenuDrawerProps = {
  close: () => void;
  isLoggedIn?: boolean;
};
/** 모바일 메뉴의 탐색과 닫기 동작을 구성합니다 (Displays the menu drawer composition). */
function MenuDrawer({ close, isLoggedIn = true }: MenuDrawerProps) {
  const [activeMenu, setActiveMenu] = useState<MegaMenu | null>(null);
  const popupRef = useRef<HTMLDivElement>(null);
  const backRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const previousMenuRef = useRef<MegaMenu['id'] | null>(null);
  useLayoutEffect(() => {
    if (!previousMenuRef.current) return;
    popupRef.current?.scrollTo({ top: 0 });
    if (activeMenu) {
      backRef.current?.focus();
    } else {
      popupRef.current
        ?.querySelector<HTMLButtonElement>('[data-mobile-menu="' + previousMenuRef.current + '"]')
        ?.focus();
    }
  }, [activeMenu]);
  const openMenu = (menu: MegaMenu) => {
    previousMenuRef.current = menu.id;
    setActiveMenu(menu);
  };
  return (
    <MenuDrawerFrame close={close} popupRef={popupRef} initialFocusRef={closeRef}>
      <MenuDrawerHeader close={close} isLoggedIn={isLoggedIn} closeButtonRef={closeRef} />
      <MenuDrawerNavigation
        activeMenu={activeMenu}
        menus={megaMenus}
        onSelectMenu={openMenu}
        onBack={() => setActiveMenu(null)}
        onNavigate={close}
        backButtonRef={backRef}
      />
      <MenuDrawerUtilityLinks onNavigate={close} />
    </MenuDrawerFrame>
  );
}
const FooterBrandLogoStyles = {
  logo: css({
    display: 'block',
    w: '104px',
    h: 'auto',
    objectFit: 'contain',
    _mobile: { w: '115px' },
  }),
};
function FooterBrandLogo() {
  return (
    <Image
      className={FooterBrandLogoStyles.logo}
      src="/images/footer/hoka-footer-brand-fly.svg"
      alt="HOKA — Fly Human Fly"
      width={124}
      height={24}
      sizes="(max-width: 1024px) 115px, 104px"
    />
  );
}
// Panda patterns keep div attributes in their generated types even when using as="a".
const Square = ImportedSquare as ComponentType<
  Omit<SquareProps, keyof AnchorHTMLAttributes<HTMLAnchorElement> | 'as'> &
    AnchorHTMLAttributes<HTMLAnchorElement> & {
      as: 'a';
    }
>;
const socialLink = css({
  color: 'var(--color-text-inverse)',
  flexShrink: '0',
  transition: 'border-color 0.15s ease, background-color 0.15s ease',
  _hover: {
    borderColor: 'color-mix(in srgb, var(--color-white-000) 80%, transparent)',
    backgroundColor: 'color-mix(in srgb, var(--color-white-000) 12%, transparent)',
  },
  _focusVisible: {
    outline: '2px solid currentColor',
    outlineOffset: '2px',
  },
});
const socialIcon = css({
  display: 'block',
  width: '24px',
  height: '24px',
  objectFit: 'contain',
  flexShrink: '0',
  filter: 'brightness(0) invert(1)',
});
type SocialIconLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  label: string;
  file: 'instagram.svg' | 'youtube.svg' | 'x.svg';
  href?: string;
};
/** 소셜 채널 링크를 아이콘으로 표시합니다 (Displays the social icon link composition). */
const socialIconNames = {
  'instagram.svg': 'instagram',
  'youtube.svg': 'youtube',
  'x.svg': 'x',
} as const;

function SocialIconLink({ label, file, href = '#', className, ...props }: SocialIconLinkProps) {
  return (
    <Square
      as="a"
      size="24px"
      {...props}
      href={href}
      className={[socialLink, className].filter(Boolean).join(' ')}
      aria-label={label}
      title={label}
    >
      <Icon name={socialIconNames[file]} size={24} alt={label} className={socialIcon} />
    </Square>
  );
}
function FooterSocialLinks() {
  return (
    <Flex justifyContent="flex-start" alignItems="center" gap="4">
      {socials.map((social) => (
        <SocialIconLink key={social.label} {...social} />
      ))}
    </Flex>
  );
}
function FooterBrandSocial() {
  return (
    <Stack
      alignItems="flex-start"
      gap="22px"
      _mobile={{
        flexDirection: 'row-reverse',
        alignItems: 'center',
        justifyContent: 'space-between',
        w: '100%',
      }}
    >
      <FooterBrandLogo />
      <FooterSocialLinks />
    </Stack>
  );
}
const FooterLocaleSelectorsStyles = {
  link: css({
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    _hover: { textDecoration: 'underline' },
  }),
  flag: css({
    display: 'block',
    w: '16px',
    h: '12px',
    flexShrink: 0,
  }),
  arrow: css({
    w: '12px',
    h: '12px',
    pos: 'relative',
    top: '1px',
  }),
  label: css({ _mobile: { lineHeight: '15.6px' } }),
};
function FooterLocaleSelectors() {
  return (
    <Link href="/locales" className={FooterLocaleSelectorsStyles.link}>
      <Image
        className={FooterLocaleSelectorsStyles.flag}
        src="/images/flag/kr.svg"
        alt="대한민국"
        width={16}
        height={12}
      />
      <HStack gap="0">
        <Typography variant="b8" tone="inverse" className={FooterLocaleSelectorsStyles.label}>
          Visit our international sites
        </Typography>
        <Icon
          name="chevron-right"
          size={16}
          color="black.10"
          className={FooterLocaleSelectorsStyles.arrow}
          alt=""
          width={16}
          height={16}
        />
      </HStack>
    </Link>
  );
}
function FooterBrand() {
  return (
    <Stack
      gridArea="brand"
      _mobile={{ gap: '9' }}
      alignItems="flex-start"
      justifyContent="space-between"
    >
      <FooterBrandSocial />
      <FooterLocaleSelectors />
    </Stack>
  );
}
const FooterLegalLinksStyles = {
  heading: css({
    fontSize: '17px',
    fontWeight: 'black',
    lineHeight: '25.5px',
    _mobile: { fontSize: 'body.15', lineHeight: '22.5px' },
  }),
  meta: css({
    fontFamily: 'ko',
    fontSize: 'body.14',
    lineHeight: 'body',
    letterSpacing: 'korean',
    _mobile: { fontSize: 'body.12' },
    '& span > span, & span > a, & p': { fontSize: 'inherit' },
    '& h3, & p, & span, & a, & div': { textBoxTrim: 'trim-both', textBoxEdge: 'cap alphabetic' },
  }),
  row: css({
    flexWrap: 'wrap',
    alignItems: 'baseline',
    gap: '4',
  }),
  privacy: css({ fontWeight: 'medium' }),
  businessLink: css({
    fontWeight: 'medium',
    textDecoration: 'underline',
    textUnderlineOffset: '4px',
  }),
};
/** [ 개발팀 바인딩 ] 현재는 준비된 표시 데이터와 고정 상태의 마크업입니다. 입력·선택·열람·열기/닫기만 로컬로 처리하며 인증·조회·저장·삭제·결제·완료 전환은 실행하지 않습니다. 실제 공통 셸 연결 소유자가 표시 모델과 식별자·입력/선택 payload, 요청 중/실패/성공/재시도 및 응답 갱신을 별도로 구현해야 합니다. */
function FooterLegalLinks() {
  const platform = usePlatform();
  return (
    <Stack
      as="section"
      gridArea="legal"
      aria-label="사업자 정보"
      gap={platform === 'mobile' ? '5' : '22px'}
    >
      <Typography
        as="h3"
        web="b4B"
        mo="b5B"
        tone="inverse"
        className={FooterLegalLinksStyles.heading}
      >
        ㈜ 이랜드글로벌스포츠
      </Typography>
      <Stack gap={platform === 'mobile' ? '12px' : '18px'} className={FooterLegalLinksStyles.meta}>
        <Flex className={FooterLegalLinksStyles.row}>
          <Link href="/support/terms">서비스이용약관</Link>
          <Link href="/support/terms?tab=privacy" className={FooterLegalLinksStyles.privacy}>
            개인정보처리방침
          </Link>
        </Flex>
        <Stack gap="2">
          {supportContacts.map((contact) => (
            <Typography as="p" key={contact.headingId}>
              고객센터 ({contact.title}) :{' '}
              <Typography as="a" href={contact.phoneHref} variant="b8" tone="inverse">
                {contact.phone}
              </Typography>
            </Typography>
          ))}
          <Typography as="p">
            {supportContactHours.operatingHoursTitle} {supportContactHours.operatingHours} (
            {supportContactHours.lunchBreak})
          </Typography>
          <Typography as="p">{supportContactHours.closedDays}</Typography>
        </Stack>
        <Flex className={FooterLegalLinksStyles.row}>
          <Typography as="span">
            통신판매 신고번호 :{' '}
            <Typography variant="b8" tone="inverse">
              0000-0000-0000
            </Typography>
          </Typography>
        </Flex>
        <div>주소 : 서울특별시 금천구 가산디지털1로 159</div>
        <Flex
          className={FooterLegalLinksStyles.row}
          _mobile={{
            w: '100%',
            maxW: '343px',
            gap: '0',
            justifyContent: 'space-between',
            flexWrap: 'nowrap',
            whiteSpace: 'nowrap',
          }}
        >
          <Typography as="span">대표이사 : 조동주</Typography>
          <Typography as="span">
            사업자 등록번호 :{' '}
            <Typography variant="b8" tone="inverse">
              156-88-01028
            </Typography>
          </Typography>
          <Link
            href="https://www.ftc.go.kr/bizCommPop.do?wrkr_no=1568801028"
            target="_blank"
            rel="noreferrer"
            className={FooterLegalLinksStyles.businessLink}
          >
            사업자정보확인
          </Link>
        </Flex>
        <Flex className={FooterLegalLinksStyles.row}>
          <Typography as="span">개인정보보호책임자 : 김태위</Typography>
          <Typography as="span">
            대표이메일 :{' '}
            <Typography as="a" href="mailto:webmaster@hoka.com" variant="b8" tone="inverse">
              webmaster@hoka.com
            </Typography>
          </Typography>
        </Flex>
        <Typography as="p" variant="b8" tone="inverse">
          호스팅 서비스 제공자 : ㈜쓰리탑
        </Typography>
        <Typography as="p" variant="b8" tone="inverse">
          © 2027 Deckers Brands
        </Typography>
      </Stack>
    </Stack>
  );
}
const FooterNavigationLinksStyles = {
  link: css({ color: 'var(--color-black-10)' }),
  webEnglishLabel: css({ lineHeight: '18.2px' }),
};
type FooterNavigationLinksProps = {
  links: FooterGroup['links'];
  platform: Platform;
};
function FooterNavigationLinks({ links, platform }: FooterNavigationLinksProps) {
  return (
    <VStack
      as="ul"
      alignItems="flex-start"
      gap={platform === 'mobile' ? '2' : '10px'}
      m={0}
      p={0}
      listStyle="none"
    >
      {links.map((link) => (
        <li key={link.label}>
          <Link href={link.to} className={FooterNavigationLinksStyles.link}>
            <Typography
              variant="b6"
              tone="inverse"
              className={
                platform === 'web' && !/\p{Script=Hangul}/u.test(link.label)
                  ? FooterNavigationLinksStyles.webEnglishLabel
                  : undefined
              }
            >
              {link.label}
            </Typography>
          </Link>
        </li>
      ))}
    </VStack>
  );
}
const FooterNavigationWebStyles = {
  title: css({
    fontWeight: 'black',
    lineHeight: '26px',
    textBoxTrim: 'trim-both',
    textBoxEdge: 'cap alphabetic',
  }),
};
function FooterNavigationWeb() {
  return (
    <Box display="contents">
      {footerGroups.map((group) => (
        <Flex
          direction="column"
          gap="20px"
          gridRow={1}
          alignSelf="start"
          css={{
            '&:nth-child(1)': { gridColumn: 1 },
            '&:nth-child(2)': { gridColumn: 3 },
            '&:nth-child(3)': { gridColumn: 5 },
            '&:nth-child(4)': { gridColumn: 7 },
          }}
          key={group.title}
        >
          <Typography
            as="h3"
            variant="b3B"
            tone="inverse"
            className={FooterNavigationWebStyles.title}
          >
            {group.title}
          </Typography>
          <FooterNavigationLinks links={group.links} platform="web" />
        </Flex>
      ))}
    </Box>
  );
}
const footerAccordionStyles = {
  title: css({
    fontWeight: 'black',
    lineHeight: '20.8px',
    textBoxTrim: 'none',
    textBoxEdge: 'cap alphabetic',
  }),
  panel: css({ pt: '0', pl: '7', pb: '4' }),
};
function FooterAccordionNavigation() {
  const items: AccordionEntry[] = footerGroups.map((group) => ({
    value: group.title,
    title: (
      <HStack py="5">
        <Typography variant="b4B" tone="inverse" className={footerAccordionStyles.title}>
          {group.title}
        </Typography>
      </HStack>
    ),
    content: <FooterNavigationLinks links={group.links} platform="mobile" />,
  }));
  return (
    <Box
      borderTop="1px solid var(--color-border-tertiary)"
      borderBottom="1px solid var(--color-border-tertiary)"
    >
      <Accordion
        items={items}
        indicatorColor="var(--color-black-10)"
        panelClassName={footerAccordionStyles.panel}
        multiple
      />
    </Box>
  );
}
/** 푸터 탐색을 열 배치 또는 아코디언으로 구성합니다. (Composes footer navigation as columns or an accordion.) */
function FooterNavigation() {
  const platform = usePlatform();
  return (
    <Grid
      as="section"
      gridArea="navigation"
      gridTemplateColumns="subgrid"
      gap={0}
      _mobile={{ display: 'block', gridTemplateColumns: 'none' }}
      aria-label="Footer navigation"
    >
      {platform === 'web' ? <FooterNavigationWeb /> : <FooterAccordionNavigation />}
    </Grid>
  );
}
function FooterContent() {
  return (
    <Grid
      gridTemplateColumns="max-content repeat(5, minmax(0, 1fr) max-content)"
      gridTemplateAreas={
        '"brand . navigation navigation navigation navigation navigation navigation navigation . legal"'
      }
      gap={0}
      w="100%"
      maxW="var(--layout-web-content-max-width)"
      mx="auto"
      _mobile={{
        gridTemplateColumns: 'minmax(0, 1fr)',
        gridTemplateAreas: '"navigation" "legal" "brand"',
        gap: '9',
      }}
    >
      <FooterBrand />
      <FooterNavigation />
      <FooterLegalLinks />
    </Grid>
  );
}
/** 사이트 안내 링크와 사업자 정보를 표시합니다 (Displays the site footer composition). */
function SiteFooter() {
  return (
    <Wrap
      as="footer"
      minW="var(--layout-web-min-width)"
      py="96px"
      px="var(--layout-web-content-gutter)"
      _mobile={{ p: '36px 16px', minW: 0 }}
      bg="black.100"
      color="black.10"
    >
      <FooterContent />
    </Wrap>
  );
}
type SearchDialogProps = {
  children: ReactNode;
  onClose: () => void;
  compact?: boolean;
  hasRecentSearches: boolean;
};
function SearchDialog({
  children,
  onClose,
  compact = false,
  hasRecentSearches,
}: SearchDialogProps) {
  const platform = usePlatform();
  const [panel, setPanel] = useState<HTMLDivElement | null>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const [desktopHost, setDesktopHost] = useState<HTMLDivElement | null>(null);
  useLayoutEffect(() => {
    if (platform !== 'web') return;
    const frame = panel?.offsetParent;
    const anchor = frame?.querySelector<HTMLElement>('[data-search-panel-anchor]');
    if (!panel || !frame || !anchor) return;
    const alignToCart = () => {
      const right = frame.getBoundingClientRect().right - anchor.getBoundingClientRect().right;
      panel.style.setProperty('--search-panel-right', `${right}px`);
      const top = `${frame.getBoundingClientRect().bottom}px`;
      panel.style.setProperty('--search-panel-top', top);
      backdropRef.current?.style.setProperty('--search-backdrop-top', top);
    };
    alignToCart();
    const observer = new ResizeObserver(alignToCart);
    observer.observe(frame);
    observer.observe(anchor);
    const tools = anchor.parentElement;
    if (tools) observer.observe(tools);
    window.addEventListener('resize', alignToCart);
    window.addEventListener('scroll', alignToCart, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', alignToCart);
      window.removeEventListener('scroll', alignToCart);
    };
  }, [platform, panel]);
  if (platform === 'web') {
    return (
      <Dialog.Root
        open
        modal={false}
        onOpenChange={(open, details) => {
          if (open) return;
          const target =
            details.reason === 'focus-out' && details.event instanceof FocusEvent
              ? details.event.relatedTarget
              : details.event.target;
          if (
            (details.reason === 'outside-press' || details.reason === 'focus-out') &&
            target instanceof Element &&
            target.closest('#header-search-control')
          ) {
            details.cancel();
            return;
          }
          onClose();
        }}
      >
        <Box
          ref={backdropRef}
          pos="fixed"
          inset="var(--search-backdrop-top, var(--layout-site-header-height)) 0 0"
          zIndex="0"
          bg="rgba(0, 0, 0, 0.2)"
          onClick={onClose}
        />
        <div ref={setDesktopHost}>
          {desktopHost ? (
            <Dialog.Portal container={desktopHost}>
              <Dialog.Popup
                ref={setPanel}
                id="site-search-panel"
                aria-label="검색"
                initialFocus={false}
                finalFocus={false}
                render={
                  <Box
                    pos="absolute"
                    top="100%"
                    right="var(--search-panel-right, max(var(--layout-web-content-gutter), calc((100% - var(--layout-web-content-max-width)) / 2)))"
                    w={compact ? '544px' : hasRecentSearches ? '1024px' : '544px'}
                    maxW="min(calc(100vw - 48px), calc(100% - var(--search-panel-right, 24px) - 24px))"
                    maxH="calc(100dvh - var(--search-panel-top, var(--layout-site-header-height)))"
                    overflowY="auto"
                    bg="white.0"
                    zIndex="1"
                  />
                }
              >
                {children}
              </Dialog.Popup>
            </Dialog.Portal>
          ) : null}
        </div>
      </Dialog.Root>
    );
  }
  return (
    <Dialog.Root open onOpenChange={(open) => !open && onClose()}>
      <Dialog.Portal>
        <Dialog.Backdrop
          className={css({ pos: 'fixed', inset: '0', zIndex: '100', bg: 'rgba(0, 0, 0, 0.2)' })}
        />
        <Dialog.Popup
          id="site-search-panel"
          aria-label="검색"
          className={css({
            pos: 'fixed',
            inset: '0',
            zIndex: '100',
            bg: 'white.0',
            overflowY: 'auto',
          })}
        >
          {children}
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
type SearchFormProps = {
  query: string;
  onQueryChange: (query: string) => void;
  onSearch: () => void;
  error?: string;
};
function SearchForm({ query, onQueryChange, onSearch, error = '' }: SearchFormProps) {
  /** [ 개발팀 바인딩 ] 현재는 준비된 표시 데이터와 고정 상태의 마크업입니다. 입력·선택·열람·열기/닫기만 로컬로 처리하며 인증·조회·저장·삭제·결제·완료 전환은 실행하지 않습니다. 실제 공통 셸 연결 소유자가 표시 모델과 식별자·입력/선택 payload, 요청 중/실패/성공/재시도 및 응답 갱신을 별도로 구현해야 합니다. */
  const mobile = usePlatform() === 'mobile';
  return (
    <Box
      as="form"
      id="site-search-form"
      role="search"
      _mobile={{ px: '16px', pt: '32px', pb: '16px' }}
      onSubmit={(event) => {
        event.preventDefault();
        onSearch();
      }}
    >
      <SearchField
        as="div"
        label="검색어"
        value={query}
        onValueChange={onQueryChange}
        onSearch={onSearch}
        iconPlacement="start"
        rootStyles={css.raw({
          borderColor: error ? 'red.80' : 'black.100',
          display: mobile ? 'flex' : 'none',
        })}
        inputProps={{
          autoFocus: true,
          'aria-invalid': Boolean(error),
          'aria-describedby': error ? 'site-search-error' : undefined,
          type: 'search',
          autoComplete: 'off',
        }}
        inputStyles={css.raw({
          '&&': { outline: 'none!', '&::-webkit-search-cancel-button': { display: 'none' } },
        })}
      />
      <Button variant="unstyled" type="submit" hidden aria-label="검색 실행" />
      {error ? (
        <Box p={{ base: '32px', _mobile: '8px 0 0' }}>
          <StatusMessage tone="error" textProps={{ tone: 'accent' }} id="site-search-error">
            {error}
          </StatusMessage>
        </Box>
      ) : null}
    </Box>
  );
}
type SearchKeywordButtonProps = {
  query: string;
  onNavigateSearch: (query: string) => void;
};
function SearchKeywordButton({ query, onNavigateSearch }: SearchKeywordButtonProps) {
  return (
    <ButtonLink
      href={`/search?q=${encodeURIComponent(query)}&scope=${encodeURIComponent('전체')}`}
      variant="plain"
      size="lg"
      onMouseDown={(event) => event.preventDefault()}
      onNavigate={() => onNavigateSearch(query)}
    >
      <Typography variant="b4" className={css({ display: 'block' })}>
        {query}
      </Typography>
    </ButtonLink>
  );
}
type RecentSearchItemProps = {
  query: string;
  onNavigateSearch: (query: string) => void;
  onRemove: (query: string) => void;
};
function RecentSearchItem({ query, onNavigateSearch, onRemove }: RecentSearchItemProps) {
  const platform = usePlatform();

  return (
    <HStack as="li" gap="2" _mobile={{ justifyContent: 'space-between' }}>
      <HStack gap="2">
        <Icon name="timer-regular" size={18} />
        <SearchKeywordButton query={query} onNavigateSearch={onNavigateSearch} />
      </HStack>
      <Button
        variant="icon"
        aria-label={query + ' 삭제'}
        onClick={() => onRemove(query)}
        size="18px"
        shape="square"
      >
        <Icon name="xmark-regular" size={platform === 'mobile' ? '18px' : '14px'} />
      </Button>
    </HStack>
  );
}
type RecentSearchesProps = {
  recentSearches: readonly string[];
  onNavigateSearch: (query: string) => void;
  onRemove: (query: string) => void;
  onClear: () => void;
};
function RecentSearches({
  recentSearches,
  onNavigateSearch,
  onRemove,
  onClear,
}: RecentSearchesProps) {
  if (recentSearches.length === 0) return null;
  return (
    <ContentSection
      as="section"
      flex="1"
      aria-labelledby="recent-search-title"
      gap={{ base: '6', _mobile: '4' }}
      title="최근 검색어"
      headerProps={{
        orientation: 'horizontal',
        gap: '16px',
        css: css.raw({
          justifyContent: 'flex-start',
          _mobile: { justifyContent: 'space-between' },
        }),
        titleAs: 'h3',
        titleProps: { web: 'h10B', mo: 'h7B', id: 'recent-search-title' },
        action: (
          <Button variant="link" size="md" onClick={onClear}>
            전체삭제
          </Button>
        ),
      }}
    >
      <Stack as="ul" gap="16px" m="0" py="8px" px="0" listStyleType="none">
        {recentSearches.map((recent) => (
          <RecentSearchItem
            key={recent}
            query={recent}
            onNavigateSearch={onNavigateSearch}
            onRemove={onRemove}
          />
        ))}
      </Stack>
    </ContentSection>
  );
}
type RecommendedSearchesProps = {
  queries: readonly string[];
  onSearch: (query: string) => void;
};
function RecommendedSearches({ queries, onSearch }: RecommendedSearchesProps) {
  return (
    <ContentSection
      as="section"
      aria-labelledby="recommended-search-title"
      gap={{ base: '6', _mobile: '4' }}
      title="추천 검색어"
      headerProps={{
        titleAs: 'h3',
        titleProps: { web: 'h10B', mo: 'h7B', id: 'recommended-search-title' },
      }}
    >
      <Flex as="ul" flexWrap="wrap" gap="8px 4px" pb="2" listStyleType="none">
        {queries.map((query) => (
          <li key={query}>
            <Button
              variant="chip"
              style={{ '--button-label-size': '14px' } as CSSProperties}
              onClick={() => onSearch(query)}
            >
              <Typography
                variant="b6"

                className={css({ display: 'block', lineHeight: 'body' })}
              >
                {query}
              </Typography>
            </Button>
          </li>
        ))}
      </Flex>
    </ContentSection>
  );
}
type PopularSearchesProps = {
  queries: readonly string[];
  onNavigateSearch: (query: string) => void;
};
function PopularSearches({ queries, onNavigateSearch }: PopularSearchesProps) {
  return (
    <ContentSection
      as="section"
      aria-labelledby="popular-search-title"
      gap={{ base: '6', _mobile: '4' }}
      title="인기 검색어"
      headerProps={{
        titleAs: 'h3',
        titleProps: { web: 'h10B', mo: 'h7B', id: 'popular-search-title' },
      }}
    >
      <Grid
        as="ol"
        gridAutoFlow="column"
        gridTemplateRows="repeat(5, auto)"
        gridTemplateColumns="1fr 1fr"
        listStyleType="none"
        gap="12px 16px"
        _mobile={{ gap: '16px', py: '8px' }}
      >
        {queries.map((query, index) => (
          <HStack as="li" key={query} alignItems="center" gap="1">
            <Typography variant="b4" className={css({ minW: '20px' })}>
              {index + 1}
            </Typography>
            <SearchKeywordButton query={query} onNavigateSearch={onNavigateSearch} />
          </HStack>
        ))}
      </Grid>
    </ContentSection>
  );
}
type SearchSuggestionsProps = {
  recentSearches: readonly string[];
  suggestedSearches: readonly string[];
  onSearch: (query: string) => void;
  onNavigateSearch: (query: string) => void;
  onRemoveRecent: (query: string) => void;
  onClearRecent: () => void;
  recentTopPadding?: '24px' | '32px';
};
/** 검색 추천어와 최근 검색 영역을 표시합니다 (Displays the search suggestions composition). */
function SearchSuggestions({
  recentSearches,
  suggestedSearches,
  onSearch,
  onNavigateSearch,
  onRemoveRecent,
  onClearRecent,
  recentTopPadding = '24px',
}: SearchSuggestionsProps) {
  const hasRecentSearches = recentSearches.length > 0;
  return (
    <Flex
      gap="0"
      p="32px"
      _mobile={{
        flexDirection: 'column',
        gap: '32px',
        px: '16px',
        pt: hasRecentSearches ? recentTopPadding : '16px',
        pb: '16px',
      }}
    >
      {hasRecentSearches && (
        <RecentSearches
          recentSearches={recentSearches}
          onNavigateSearch={onNavigateSearch}
          onRemove={onRemoveRecent}
          onClear={onClearRecent}
        />
      )}
      <Stack flex="1" gap="32px">
        <RecommendedSearches queries={suggestedSearches} onSearch={onSearch} />
        <PopularSearches queries={popularSearches} onNavigateSearch={onNavigateSearch} />
      </Stack>
    </Flex>
  );
}
type SearchOverlayProps = {
  showRecentSearches?: boolean;
  onClose: () => void;
  query?: string;
  onQueryChange?: (query: string) => void;
  error?: string;
  onErrorChange?: (error: string) => void;
};
/** 검색어 입력과 추천·결과 이동을 구성합니다 (Search suggestions use local preview data; submission preserves the search results route). */
function SearchOverlay({
  onClose,
  showRecentSearches = true,
  query: externalQuery,
  onQueryChange,
  error: externalError,
  onErrorChange,
}: SearchOverlayProps) {
  const [localQuery, setLocalQuery] = useState('');
  const [localError, setLocalError] = useState('');
  const error = externalError ?? localError;
  const setError = (value: string) => {
    setLocalError(value);
    onErrorChange?.(value);
  };
  const query = externalQuery ?? localQuery;
  const normalized = query.trim();
  const platform = usePlatform();
  const {
    recentSearches: items,
    removeRecentSearch,
    clearRecentSearches,
  } = useRecentSearches(previewRecentSearches);
  const recentSearches = showRecentSearches ? items : [];
  const hasRecentSearches = recentSearches.length > 0;
  const router = useRouter();
  const matches = [...new Set(autocompleteSearches)]
    .filter((item) => item.toLowerCase().includes(normalized.toLowerCase()))
    .slice(0, platform === 'mobile' ? 3 : 9);
  const showMatches = normalized.length > 0 && matches.length > 0 && !error;
  const changeQuery = (value: string) => {
    setError('');
    setLocalQuery(value);
    onQueryChange?.(value);
  };
  const search = (nextQuery = query) => {
    const value = nextQuery.trim();
    if (!value) {
      setError('검색어를 입력해주세요.');
      return;
    }
    router.push('/search?q=' + encodeURIComponent(value) + '&scope=' + encodeURIComponent('전체'));
    onClose();
  };
  const rememberSearchAndClose = (nextQuery: string) => {
    const value = nextQuery.trim();
    if (!value) return;
    onClose();
  };
  return (
    <SearchDialog
      onClose={onClose}
      compact={showMatches || Boolean(error)}
      hasRecentSearches={hasRecentSearches}
    >
      <SearchHeader onClose={onClose} />
      <SearchForm query={query} onQueryChange={changeQuery} onSearch={search} error={error} />
      {showMatches ? (
        <Stack
          as="ul"
          aria-label="자동완성 검색어"
          gap="16px"
          p="32px 48px"
          listStyleType="none"
          _mobile={{ px: '16px', pt: '0', pb: '16px' }}
        >
          {matches.map((match) => {
            const index = match.toLowerCase().indexOf(normalized.toLowerCase());
            return (
              <HStack as="li" key={match}>
                <Button variant="plain" onClick={() => search(match)}>
                  <Typography variant="b4">
                    {match.slice(0, index)}
                    <Box as="mark" bg="transparent" color="blue.100">
                      {match.slice(index, index + normalized.length)}
                    </Box>
                    {match.slice(index + normalized.length)}
                  </Typography>
                </Button>
              </HStack>
            );
          })}
        </Stack>
      ) : null}
      {(!showMatches && !error) || platform === 'mobile' ? (
        <SearchSuggestions
          recentSearches={recentSearches}
          suggestedSearches={suggestedSearches}
          onSearch={search}
          onNavigateSearch={rememberSearchAndClose}
          onRemoveRecent={removeRecentSearch}
          onClearRecent={clearRecentSearches}
          recentTopPadding={showMatches || error ? '32px' : '24px'}
        />
      ) : null}
    </SearchDialog>
  );
}
type HeaderPromotionButtonType = 'details' | 'memberBenefits';
const promotionLink = css({
  '&&': {
    '& span': {
      color: 'var(--hoka-white)',
    },
  },
});
/** Own the member promotion message, link, and button-specific arrangement. */
function HeaderPromotionContent({
  buttonType = 'details',
  message = '회원님께만 드리는 무료 배송 및 반품 기간 연장',
  href = '/products',
  ref,
}: {
  buttonType?: HeaderPromotionButtonType;
  message?: string;
  href?: string;
  ref?: Ref<HTMLDivElement>;
}) {
  const isMemberBenefits = buttonType === 'memberBenefits';
  const PromotionStack = isMemberBenefits ? VStack : HStack;
  return (
    <PromotionStack
      ref={ref}
      gap={isMemberBenefits ? '0' : '4'}
      w="max-content"
      maxW="calc(100cqw - var(--promotion-frame-space, 150px))"
      textAlign="center"
      justifyContent={isMemberBenefits ? 'center' : undefined}
    >
      <Typography tone="inverse" web="b4M" mo="b8M">
        {message}
      </Typography>
      <ButtonLink className={promotionLink} href={href} variant="link" size="sm">
        <Typography web="b6M" underline mo="b8M">
          <Typography as="span">
            {isMemberBenefits ? '회원 혜택 자세히 보기' : '자세히 보기'}
          </Typography>
        </Typography>
      </ButtonLink>
    </PromotionStack>
  );
}
const promotionViewport = css({ minW: '0', h: '100%', gridColumn: '2', gridRow: '1' });
const promotionControls = css({
  display: 'contents',
  '& button': {
    w: '32px',
    h: '32px',
    gridRow: '1',
    '--icon-carousel-circle-color': 'transparent',
    '--icon-carousel-path-color': 'var(--hoka-white)',
  },
  '& button:first-child': { gridColumn: '1' },
  '& button:last-child': { gridColumn: '3' },
});
const promotionSlide = css({
  w: '100%',
  overflow: 'hidden',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
});
/** Own the promotion slides, viewport styling, and carousel behavior. */
function HeaderPromotionCarousel({
  buttonType,
  items = headerPromotionItems,
}: {
  buttonType?: HeaderPromotionButtonType;
  items?: HeaderPromotionItem[];
}) {
  if (items.length === 0) return null;
  if (items.length === 1) {
    const item = items[0];
    return (
      <HStack
        gap="normal"
        justifyContent="center"
        w="100%"
        h="100%"
        px="2"
        css={{ '--promotion-frame-space': '16px' }}
      >
        <HeaderPromotionContent
          message={item.message}
          href={item.href}
          buttonType={buttonType ?? item.buttonType}
        />
      </HStack>
    );
  }
  return (
    <Carousel itemCount={items.length} loop>
      <PromotionCarouselFrame buttonType={buttonType} items={items} />
    </Carousel>
  );
}
function PromotionCarouselFrame({
  buttonType,
  items,
}: {
  buttonType?: HeaderPromotionButtonType;
  items: HeaderPromotionItem[];
}) {
  const { activeIndex } = useCarousel();
  const contentRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [contentWidth, setContentWidth] = useState<number>();
  useLayoutEffect(() => {
    const content = contentRefs.current[activeIndex];
    if (!content) return;
    const measure = () => setContentWidth(content.getBoundingClientRect().width);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(content);
    return () => observer.disconnect();
  }, [activeIndex, items, buttonType]);
  return (
    <Grid
      gridTemplateColumns="32px minmax(0, 1fr) 32px"
      alignItems="center"
      gap="35px"
      w="calc(var(--promotion-content-width, 280px) + 150px)"
      maxW="100%"
      minW="0"
      h="100%"
      px="2"
      style={
        {
          '--promotion-content-width': contentWidth === undefined ? undefined : `${contentWidth}px`,
        } as CSSProperties
      }
    >
      <CarouselViewport
        effect="fade"
        className={promotionViewport}
        slideClassName={promotionSlide}
        freeMode={false}
        showScrollbar={false}
      >
        {items.map((item, index) => (
          <HeaderPromotionContent
            ref={(element) => {
              contentRefs.current[index] = element;
            }}
            key={item.id}
            message={item.message}
            href={item.href}
            buttonType={buttonType ?? item.buttonType}
          />
        ))}
      </CarouselViewport>
      <CarouselControls className={promotionControls} iconSize={24} />
    </Grid>
  );
}
/** Member promotion shown above the sticky navigation on web and mobile. */
function HeaderPromotionBanner({ buttonType }: { buttonType?: HeaderPromotionButtonType }) {
  return (
    <HStack
      as="aside"
      aria-label="홍보 배너"
      justifyContent="center"
      containerType="inline-size"
      h="50px"
      gap="10px"
      bg="var(--hoka-black)"
      css={{ '&&': { color: 'var(--hoka-white)' } }}
    >
      <HeaderPromotionCarousel buttonType={buttonType} />
    </HStack>
  );
}
const MegaMenuListStyles = {
  title: css({
    m: 0,
    '&&': {
      color: 'black',
      textTransform: 'capitalize',
    },
  }),
  featuredTitle: css({ lineHeight: '23.04px' }),
  featuredItem: css({ lineHeight: '20.8px' }),
  activeItemLabel: css({
    '&&': { fontWeight: 'bold' },
  }),
  activeItemHeading: css({
    '&&': {
      fontSize: 'body.20',
      fontWeight: 'bold',
      lineHeight: 'body',
    },
  }),
};
type MegaMenuListProps = {
  columns: MegaMenu['columns'];
  onClose: () => void;
};
function MegaMenuList({ columns, onClose }: MegaMenuListProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const query = searchParams.toString();
  const currentPath = `${pathname}${query ? `?${query}` : ''}`;
  return (
    <Grid gridTemplateColumns="repeat(5, minmax(110px, 1fr))" gap="4">
      {columns.map((column) => (
        <Flex minW={0} direction="column" gap="30px" key={column.title}>
          <Typography
            as="h2"
            web={column.title === 'Featured' ? 'h9B' : 'h10B'}
            mo="h8"
            className={cx(
              MegaMenuListStyles.title,
              column.title === 'Featured' && MegaMenuListStyles.featuredTitle,
            )}
          >
            {column.to ? (
              <Link href={column.to} onClick={onClose}>
                {column.title}
              </Link>
            ) : (
              column.title
            )}
          </Typography>
          {column.items.length > 0 && (
            <Grid as="ul" m={0} p={0} listStyle="none" gap="30px">
              {column.items.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.to}
                    onClick={onClose}
                    className={css({
                      display: 'inline-flex',
                      gap: '5px',
                    })}
                  >
                    <Typography
                      variant="b4"
                      tone={item.label === 'Sale' ? 'accent' : 'primary'}
                      className={cx(
                        column.title === 'Featured' && MegaMenuListStyles.featuredItem,
                        css({
                          'a:hover > &, a:active > &, a:focus-visible > &': {
                            fontWeight: 'bold',
                          },
                        }),
                        currentPath === item.to
                          ? column.activeItemEmphasis === 'heading'
                            ? MegaMenuListStyles.activeItemHeading
                            : MegaMenuListStyles.activeItemLabel
                          : undefined,
                      )}
                      data-sale={item.label === 'Sale'}
                    >
                      {item.label}
                    </Typography>
                    {item.badge ? (
                      <Typography as="small" variant="b8">
                        {item.badge}
                      </Typography>
                    ) : null}
                  </Link>
                </li>
              ))}
            </Grid>
          )}
        </Flex>
      ))}
    </Grid>
  );
}
type MegaMenuContentProps = {
  menu: MegaMenu;
  onClose: () => void;
};
function MegaMenuContent({ menu, onClose }: MegaMenuContentProps) {
  return (
    <Grid
      gridTemplateColumns="minmax(0, 1fr) 358px"
      gap="4"
      w="min(1558px, calc(100% - 110px))"
      mx="auto"
      py="72px"
    >
      <MegaMenuList columns={menu.columns} onClose={onClose} />
      <MegaMenuAD {...menu.promo} onClick={onClose} />
    </Grid>
  );
}
const MegaMenuPanelStyles = {
  overlay: css({
    appearance: 'none',
    position: 'fixed',
    display: 'block',
    zIndex: -1,
    inset: 'var(--layout-site-header-height) 0 0',
    w: '100%',
    h: 'calc(100dvh - var(--layout-site-header-height))',
    border: 0,
    p: 0,
    cursor: 'pointer',
    bg: 'color-mix(in srgb, var(--color-black-100) 52%, transparent)',
    _mobile: { display: 'none' },
  }),
};
type MegaMenuPanelProps = {
  menu: MegaMenu;
  onClose: () => void;
  onFocusBoundary: (menuId: MegaMenu['id'], boundary: 'first' | 'last') => void;
};
function MegaMenuPanel({ menu, onClose, onFocusBoundary }: MegaMenuPanelProps) {
  return (
    <>
      <Button
        variant="unstyled"
        type="button"
        aria-label="메뉴 닫기"
        className={MegaMenuPanelStyles.overlay}
        onMouseEnter={onClose}
        onClick={onClose}
        tabIndex={-1}
      />
      <Box
        as="section"
        pos="absolute"
        zIndex={1}
        top="var(--layout-site-header-height)"
        right={0}
        left={0}
        borderBottom="1px solid var(--hoka-black)"
        bg="var(--hoka-white)"
        _mobile={{ display: 'none' }}
        id={`mega-menu-${menu.id}`}
        aria-label={`${menu.label} 메뉴`}
        onKeyDown={(event) => {
          if (event.key !== 'Tab') return;
          const focusable = Array.from(
            event.currentTarget.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'),
          );
          const boundary = event.shiftKey ? focusable[0] : focusable.at(-1);
          if (event.target === boundary) {
            event.preventDefault();
            onFocusBoundary(menu.id, event.shiftKey ? 'first' : 'last');
          }
        }}
      >
        <MegaMenuContent menu={menu} onClose={onClose} />
      </Box>
    </>
  );
}
const logo = css({
  display: 'flex',
  alignItems: 'center',
  flexShrink: 0,
  w: '85px',
  h: '23px',
  _mobile: { order: 0, w: '74px', h: '5' },
});
type HeaderLogoProps = {
  onClick?: MouseEventHandler<HTMLAnchorElement>;
};
function HeaderLogo({ onClick }: HeaderLogoProps) {
  return (
    <Link className={logo} href="/" onClick={onClick} aria-label="HOKA 홈으로">
      <Image
        src="/images/header/logo-primary.svg"
        alt="HOKA"
        className={css({ display: 'block', w: '100%', h: '100%', objectFit: 'contain' })}
        width={88}
        height={24}
        sizes="(max-width: 1024px) 74px, 85px"
      />
    </Link>
  );
}
const iconLink = css({
  position: 'relative',
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  w: '34px',
  h: '9',
  '& img': { display: 'block' },
});
type HeaderIconProps = {
  desktopSrc: IconAssetName;
  mobileSrc?: IconAssetName;
  alt?: string;
};
type HeaderIconLinkProps = {
  to: string;
  ariaLabel: string;
  className?: string;
  children?: ReactNode;
} & (
  | {
      icon: HeaderIconProps;
      iconSlot?: never;
    }
  | {
      icon?: never;
      iconSlot: ReactNode;
    }
);
function HeaderIcon({ desktopSrc, mobileSrc = desktopSrc, alt = '' }: HeaderIconProps) {
  const platform = usePlatform();
  return (
    <Icon
      name={platform === 'mobile' ? mobileSrc : desktopSrc}
      size={platform === 'mobile' ? '20px' : '22px'}
      alt={alt}
    />
  );
}
function HeaderIconLink({
  to,
  ariaLabel,
  className,
  icon,
  iconSlot,
  children,
}: HeaderIconLinkProps) {
  return (
    <Link
      href={to}
      aria-label={ariaLabel}
      className={[iconLink, className].filter(Boolean).join(' ')}
    >
      {iconSlot ?? (icon ? <HeaderIcon {...icon} /> : null)}
      {children}
    </Link>
  );
}
type NotificationCountProps = ComponentPropsWithoutRef<'span'> & {
  count?: number;
  max?: number;
  tone?: TypographyTone;
};
/** 알림 건수를 작은 원형 배지로 표시합니다. (Displays a notification count in a compact circular badge.) */
function NotificationCount({
  count = 0,
  max = 99,
  tone = 'primary',
  className,
  ...props
}: NotificationCountProps) {
  if (!Number.isFinite(count) || count <= 0) return null;
  const displayCount = count > max ? `${max}+` : count;
  return (
    <Circle
      as="span"
      pos="absolute"
      top="-7px"
      right="-3px"
      display="inline-flex"
      size="12px"
      px="2px"
      boxSizing="border-box"
      bg="blue.100"
      textAlign="center"
    >
      <Typography
        variant="b8M"

        tone={tone}
        {...props}
        aria-hidden="true"
        className={[css({ '&&': { fontSize: 'body.10', lineHeight: 'body' } }), className]
          .filter(Boolean)
          .join(' ')}
      >
        {displayCount}
      </Typography>
    </Circle>
  );
}
const notificationIcon = css({
  position: 'relative',
  display: 'inline-flex',
  flexShrink: '0',
  width: 'var(--notification-icon-size)',
  height: 'var(--notification-icon-size)',
  color: 'icon.default',
});
const notificationAssetByVariant = {
  bag: 'hoka-bag-shopping-regular',
  user: 'hoka-user-regular',
} as const;
type NotificationIconVariant = keyof typeof notificationAssetByVariant;
type NotificationIconProps = Omit<HTMLAttributes<HTMLSpanElement>, 'color'> & {
  variant: NotificationIconVariant;
  count?: number;
  countTone?: TypographyTone;
  maxCount?: number;
  size?: CSSProperties['width'];
  color?: CSSProperties['color'];
  label?: string;
};
/** 알림 아이콘과 알림 건수를 표시합니다 (Displays the notification icon composition). */
function NotificationIcon({
  variant,
  count,
  countTone,
  maxCount,
  size = '22px',
  color,
  label,
  className,
  style,
  ...props
}: NotificationIconProps) {
  const hasNotification = Number.isFinite(count) && (count ?? 0) > 0;
  return (
    <span
      {...props}
      aria-hidden={label ? undefined : true}
      aria-label={label}
      className={[notificationIcon, className].filter(Boolean).join(' ')}
      role={label ? 'img' : undefined}
      style={
        {
          '--notification-icon-size': size,
          color: color ?? (hasNotification ? 'var(--color-blue-100)' : undefined),
          ...style,
        } as CSSProperties
      }
    >
      <Icon name={notificationAssetByVariant[variant]} size={size} aria-hidden="true" />
      <NotificationCount count={count} max={maxCount} tone={countTone} />
    </span>
  );
}
const loginLink = css({ _mobile: { display: 'none' } });
type HeaderAccountProps = {
  isLoggedIn: boolean;
  wishlistCount: number;
};
function HeaderAccount({ isLoggedIn }: HeaderAccountProps) {
  if (!isLoggedIn) {
    return (
      <HeaderIconLink
        to="/login"
        ariaLabel="로그인"
        className={loginLink}
        iconSlot={<NotificationIcon variant="user" />}
      />
    );
  }
  return (
    <>
      <HeaderIconLink
        to="/mypage"
        ariaLabel="마이페이지"
        iconSlot={<NotificationIcon variant="user" />}
      />
    </>
  );
}
type HeaderCartLinkProps = {
  cart: number;
};
function HeaderCartLink({ cart }: HeaderCartLinkProps) {
  return (
    <HeaderIconLink
      to="/cart"
      ariaLabel={`장바구니 ${cart}개`}
      iconSlot={
        <NotificationIcon variant="bag" count={cart} color="var(--color-black-100)" size="22px" />
      }
    />
  );
}
type HeaderSearchProps = {
  onSearch: () => void;
  query?: string;
  onQueryChange?: (query: string) => void;
  open?: boolean;
  error?: string;
};
/** 헤더 검색 입력과 검색 실행을 구성합니다 (Displays the header search composition). */
function HeaderSearch({
  onSearch,
  query = '',
  onQueryChange,
  open = false,
  error,
}: HeaderSearchProps) {
  const platform = usePlatform();
  if (platform === 'web') {
    return (
      <HStack
        id="header-search-control"
        w="178px"
        h="36px"
        flexShrink="0"
        gap="8px"
        px="12px"
        border="1px solid"
        borderColor={error ? 'red.80' : 'black.100'}
        borderRadius="999px"
        bg="white.0"
        _focusWithin={{ borderWidth: '2px' }}
      >
        <TextInput
          id="header-search-input"
          aria-label="검색"
          aria-invalid={Boolean(error)}
          aria-describedby={error ? 'site-search-error' : undefined}
          aria-expanded={open}
          aria-controls={open ? 'site-search-panel' : undefined}
          aria-haspopup="dialog"
          form="site-search-form"
          type="search"
          autoComplete="off"
          value={query}
          onChange={(event) => onQueryChange?.(event.target.value)}
          onFocus={onSearch}
          onClick={onSearch}
          onKeyDown={(event) => {
            if (event.key === 'Enter' && !open && !event.nativeEvent.isComposing) {
              event.preventDefault();
              onSearch();
              requestAnimationFrame(() =>
                document.querySelector<HTMLFormElement>('#site-search-form')?.requestSubmit(),
              );
            }
            if (event.key === 'ArrowDown') {
              event.preventDefault();
              onSearch();
              requestAnimationFrame(() =>
                document
                  .querySelector<HTMLElement>('#site-search-panel ul :is(a, button)')
                  ?.focus(),
              );
            }
          }}
          className={css({
            '&&': {
              minW: '0',
              minH: '0',
              h: '100%',
              p: '0',
              border: '0',
              borderRadius: '0',
              bg: 'transparent',
              fontSize: 'body.14',
              outline: 'none!',
              '&::-webkit-search-cancel-button': { display: 'none' },
            },
          })}
        />
        <Button
          variant="icon"
          size="20px"
          aria-label="검색 실행"
          type="submit"
          form="site-search-form"
          onClick={onSearch}
        >
          <Icon name="magnifying-glass-regular" size={18} />
        </Button>
      </HStack>
    );
  }
  return (
    <Button
      variant="icon"
      size="36px"
      className={css({ '&&': { w: '34px', minW: '34px', color: 'black.100' } })}
      onClick={onSearch}
      aria-label="검색"
    >
      <Icon name="magnifying-glass-regular" size="22px" />
    </Button>
  );
}
type HeaderToolsProps = {
  cart: number;
  isLoggedIn: boolean;
  wishlistCount: number;
  onEnterPreviousMenu?: () => void;
  onSearch: () => void;
  searchQuery?: string;
  onSearchQueryChange?: (query: string) => void;
  searchOpen?: boolean;
  searchError?: string;
};
function HeaderTools({
  cart,
  isLoggedIn,
  wishlistCount,
  onEnterPreviousMenu,
  onSearch,
  searchQuery,
  onSearchQueryChange,
  searchOpen,
  searchError,
}: HeaderToolsProps) {
  const platform = usePlatform();
  return (
    <Flex
      id="site-header-tools"
      gap={platform === 'mobile' ? '6px' : '16px'}
      alignItems="center"
      onKeyDown={(event) => {
        if (event.key !== 'Tab' || !event.shiftKey || !onEnterPreviousMenu) return;
        const firstFocusable = event.currentTarget.querySelector<HTMLElement>(
          'a[href], input:not([disabled]), button:not([disabled])',
        );
        if (event.target !== firstFocusable) return;
        event.preventDefault();
        onEnterPreviousMenu();
      }}
    >
      <HeaderSearch
        onSearch={onSearch}
        query={searchQuery}
        onQueryChange={onSearchQueryChange}
        error={searchError}
        open={searchOpen}
      />
      <HStack data-search-panel-anchor gap={platform === 'mobile' ? '6px' : '16px'}>
        <HeaderAccount isLoggedIn={isLoggedIn} wishlistCount={wishlistCount} />
        <HeaderCartLink cart={cart} />
        {platform === 'web' && !isLoggedIn ? <HeaderAuthLink /> : null}
      </HStack>
    </Flex>
  );
}
type Props = {
  primary: ReactNode;
  actions: ReactNode;
};
/** Own the central header frame and the primary/action groups. */
function SiteHeaderInner({ primary, actions }: Props) {
  return (
    <Flex
      alignItems="center"
      justifyContent="space-between"
      width="100%"
      maxW="max(1776px, var(--layout-web-content-max-width))"
      mx="auto"
      _mobile={{ maxW: 'none' }}
    >
      <HStack gap="6" alignItems="center">
        {primary}
      </HStack>
      <HStack gap="1.5" alignItems="center">
        {actions}
      </HStack>
    </Flex>
  );
}
/** Own the header landmark and platform-specific outer spacing. */
function SiteHeaderContent({ primary, actions }: { primary: ReactNode; actions: ReactNode }) {
  return (
    <Flex
      as="header"
      alignItems="center"
      h="var(--layout-site-header-height)"
      px="72px"
      borderBottomWidth="1px"
      borderBottomStyle="solid"
      borderBottomColor="headerBorder"
      bg="var(--hoka-white)"
      _mobile={{ gap: 0, pt: '0', pr: '9px', pb: '0', pl: 'var(--layout-mobile-inline-gutter)' }}
    >
      <SiteHeaderInner primary={primary} actions={actions} />
    </Flex>
  );
}
const megaNavigationStyles = {
  item: cva({
    base: {
      position: 'relative',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      h: '58px',
      minH: '0 !important',
      border: '0 !important',
      borderRadius: 0,
      px: '18px',
      pt: '0 !important',
      pb: '1 !important',
      bg: 'transparent !important',
      _after: {
        position: 'absolute',
        left: '50%',
        bottom: 0,
        w: '65px',
        h: '1',
        bgImage: "url('/images/header/nav-active-line.svg')",
        bgPosition: 'center',
        bgRepeat: 'no-repeat',
        bgSize: '100% 100%',
        content: '""',
        opacity: 0,
        transform: 'translateX(-50%)',
        transition: 'opacity 0.18s ease',
      },
      _hover: {
        _after: {
          opacity: 1,
        },
      },
      _focusVisible: {
        _after: {
          opacity: 1,
        },
      },
      '&&': {
        '--button-padding-x': '0px',
        color: 'var(--hoka-black)',
      },
    },
    variants: {
      active: {
        true: {
          _after: {
            opacity: 1,
          },
        },
        false: {},
      },
    },
  }),
  itemLabel: css({
    fontSize: '17px',
    whiteSpace: 'nowrap',
  }),
};
type HeaderMegaMenuNavigationProps = {
  activeMenu: MegaMenu['id'] | null;
  onEnterMenu: (id: MegaMenu['id']) => void;
  onEnterPreviousMenu: (id: MegaMenu['id']) => void;
  onMenuOpen: (id: MegaMenu['id']) => void;
  onMenuToggle: (id: MegaMenu['id']) => void;
};
function HeaderMegaMenuNavigation({
  activeMenu,
  onEnterMenu,
  onEnterPreviousMenu,
  onMenuOpen,
  onMenuToggle,
}: HeaderMegaMenuNavigationProps) {
  return (
    <HStack
      as="nav"
      flex={1}
      minW={0}
      h="58px"
      gap={0}
      _mobile={{
        display: 'none !important',
      }}
      aria-label="주요 메뉴"
    >
      {megaMenus.map((menu, index) => (
        <Button
          key={menu.id}
          variant="plain"
          className={megaNavigationStyles.item({ active: activeMenu === menu.id })}
          aria-expanded={activeMenu === menu.id}
          aria-controls={`mega-menu-${menu.id}`}
          data-mega-menu-trigger={menu.id}
          onMouseEnter={() => onMenuOpen(menu.id)}
          onFocus={() => onMenuOpen(menu.id)}
          onClick={() => onMenuToggle(menu.id)}
          onKeyDown={(event) => {
            if (event.key !== 'Tab') return;
            if (event.shiftKey) {
              if (index === 0) return;
              event.preventDefault();
              onEnterPreviousMenu(menu.id);
              return;
            }
            event.preventDefault();
            onEnterMenu(menu.id);
          }}
        >
          <Typography variant="b3S" language="ko" className={megaNavigationStyles.itemLabel}>
            {menu.label}
          </Typography>
        </Button>
      ))}
    </HStack>
  );
}
const menuButtonStyles = css({
  order: 2,
  '&&': { w: '34px', minW: '34px', color: 'black.100' },
  p: 0,
  border: 0,
  bg: 'transparent',
  color: 'var(--hoka-black)',
  lineHeight: 'body',
});
type HeaderMenuButtonProps = {
  onClick: () => void;
};
function HeaderMenuButton({ onClick }: HeaderMenuButtonProps) {
  const platform = usePlatform();
  if (platform !== 'mobile') return null;
  return (
    <Button
      variant="icon"
      className={menuButtonStyles}
      size="36px"
      onClick={onClick}
      aria-label="전체 메뉴"
    >
      <Icon name="bars-regular" size="22px" alt="" />
    </Button>
  );
}
type SiteHeaderContainerProps = {
  cart: number;
  isLoggedIn: boolean;
  wishlistCount: number;
  activeMenu: MegaMenu['id'] | null;
  onEnterMenu: (menuId: MegaMenu['id']) => void;
  onEnterPreviousMenu: (menuId: MegaMenu['id']) => void;
  onHeaderToolsEnterPreviousMenu: () => void;
  onLogoClick: () => void;
  onMenu: () => void;
  onMenuOpen: (menuId: MegaMenu['id']) => void;
  onMenuToggle: (menuId: MegaMenu['id']) => void;
  onSearch: () => void;
  searchQuery?: string;
  onSearchQueryChange?: (query: string) => void;
  searchOpen?: boolean;
  searchError?: string;
};
/** 헤더 로고와 메뉴 및 도구 영역을 구성합니다. (Composes the header logo, navigation, and tools.) */
function SiteHeaderContainer({
  cart,
  isLoggedIn,
  wishlistCount,
  activeMenu,
  onEnterMenu,
  onEnterPreviousMenu,
  onHeaderToolsEnterPreviousMenu,
  onLogoClick,
  onMenu,
  onMenuOpen,
  onMenuToggle,
  onSearch,
  searchQuery,
  onSearchQueryChange,
  searchOpen,
  searchError,
}: SiteHeaderContainerProps) {
  const platform = usePlatform();
  return (
    <SiteHeaderContent
      primary={
        <>
          <HeaderLogo onClick={onLogoClick} />

          {platform === 'web' ? (
            <HeaderMegaMenuNavigation
              activeMenu={activeMenu}
              onEnterMenu={onEnterMenu}
              onEnterPreviousMenu={onEnterPreviousMenu}
              onMenuOpen={onMenuOpen}
              onMenuToggle={onMenuToggle}
            />
          ) : null}
        </>
      }
      actions={
        <>
          <HeaderTools
            cart={cart}
            isLoggedIn={isLoggedIn}
            wishlistCount={wishlistCount}
            onEnterPreviousMenu={platform === 'web' ? onHeaderToolsEnterPreviousMenu : undefined}
            searchQuery={searchQuery}
            onSearchQueryChange={onSearchQueryChange}
            searchOpen={searchOpen}
            searchError={searchError}
            onSearch={onSearch}
          />
          <HeaderMenuButton onClick={onMenu} />
        </>
      }
    />
  );
}
/** Keep the header and its expanded menu in the same sticky hover region. */
function SiteHeaderFrame({
  children,
  onLeave,
  fixedOnScroll = false,
}: {
  children: ReactNode;
  onLeave: () => void;
  fixedOnScroll?: boolean;
}) {
  const { markerRef, pinned } = useScrollPin(fixedOnScroll);
  if (!fixedOnScroll) {
    return (
      <Box pos="sticky" top={0} zIndex={20} onMouseLeave={onLeave}>
        {children}
      </Box>
    );
  }
  return (
    <Box pos="relative" top={0} zIndex={20} h="var(--layout-site-header-height)">
      <Box ref={markerRef} h="1px" mb="-1px" />
      <Box
        pos={pinned ? 'fixed' : undefined}
        top={pinned ? '0' : undefined}
        insetInline={pinned ? '0' : undefined}
        onMouseLeave={onLeave}
      >
        {children}
      </Box>
    </Box>
  );
}
type SiteHeaderProps = {
  fixedOnScroll?: boolean;
  cart: number;
  onMenu: () => void;
  isLoggedIn?: boolean;
  wishlistCount?: number;
  recentCount?: number;
};
type MenuFocusPosition = 'first' | 'last';
/** 사이트 탐색·검색과 사용자 액션을 배치합니다 (Displays the site header composition). */
function SiteHeader({
  fixedOnScroll = false,
  cart,
  onMenu,
  isLoggedIn = false,
  wishlistCount = 0,
}: SiteHeaderProps) {
  const platform = usePlatform();
  const [search, setSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchError, setSearchError] = useState('');
  const [activeMenu, setActiveMenu] = useState<MegaMenu['id'] | null>(null);
  useEffect(() => {
    const openLinkedSearch = () => {
      if (window.location.hash !== '#site-search-panel') return;
      setActiveMenu(null);
      setSearch(true);
    };

    openLinkedSearch();
    window.addEventListener('hashchange', openLinkedSearch);
    return () => window.removeEventListener('hashchange', openLinkedSearch);
  }, []);
  const changeSearchQuery = (query: string) => {
    setSearchError('');
    setSearchQuery(query);
  };
  const closeSearch = () => {
    const panel = document.getElementById('site-search-panel');
    if (platform === 'web' && panel?.contains(document.activeElement)) {
      document.getElementById('header-search-input')?.focus();
    }
    setSearch(false);
  };
  const activeMegaMenu = megaMenus.find((menu) => menu.id === activeMenu);
  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape' || !activeMenu) return;
      const menuToRestore = activeMenu;
      setActiveMenu(null);
      requestAnimationFrame(() => {
        document.querySelector<HTMLElement>(`[data-mega-menu-trigger="${menuToRestore}"]`)?.focus();
      });
    };
    addEventListener('keydown', closeOnEscape);
    return () => removeEventListener('keydown', closeOnEscape);
  }, [activeMenu]);
  const closeMegaMenu = () => setActiveMenu(null);
  const openMegaMenu = (menuId: MegaMenu['id']) => {
    setSearch(false);
    setActiveMenu(menuId);
  };
  const toggleMegaMenu = (menuId: MegaMenu['id']) => {
    setSearch(false);
    setActiveMenu((current) => (current === menuId ? null : menuId));
  };
  const focusMegaMenuItem = (menuId: MegaMenu['id'], position: MenuFocusPosition) => {
    setActiveMenu(menuId);
    requestAnimationFrame(() => {
      const focusable = Array.from(
        document.querySelectorAll<HTMLElement>(
          `#mega-menu-${menuId} a[href], #mega-menu-${menuId} button:not([disabled])`,
        ),
      );
      (position === 'first' ? focusable[0] : focusable.at(-1))?.focus();
    });
  };
  const focusMegaMenuTrigger = (menuId: MegaMenu['id']) => {
    setActiveMenu(menuId);
    requestAnimationFrame(() => {
      document.querySelector<HTMLElement>(`[data-mega-menu-trigger="${menuId}"]`)?.focus();
    });
  };
  const enterMegaMenu = (menuId: MegaMenu['id']) => focusMegaMenuItem(menuId, 'first');
  const enterPreviousMegaMenu = (menuId: MegaMenu['id']) => {
    const menuIndex = megaMenus.findIndex((menu) => menu.id === menuId);
    const previousMenu = megaMenus[menuIndex - 1];
    if (previousMenu) focusMegaMenuItem(previousMenu.id, 'last');
  };
  const focusLastMegaMenu = () => {
    const lastMenu = megaMenus.at(-1);
    if (lastMenu) focusMegaMenuItem(lastMenu.id, 'last');
  };
  const handleMegaMenuFocusBoundary = (menuId: MegaMenu['id'], boundary: 'first' | 'last') => {
    if (boundary === 'first') {
      focusMegaMenuTrigger(menuId);
      return;
    }
    const menuIndex = megaMenus.findIndex((menu) => menu.id === menuId);
    const nextMenu = megaMenus[menuIndex + 1];
    if (nextMenu) {
      focusMegaMenuTrigger(nextMenu.id);
      return;
    }
    setActiveMenu(null);
    requestAnimationFrame(() => {
      document
        .querySelector<HTMLElement>(
          '#site-header-tools a[href], #site-header-tools input:not([disabled]), #site-header-tools button:not([disabled])',
        )
        ?.focus();
    });
  };
  return (
    <>
      <HeaderPromotionBanner />

      <SiteHeaderFrame onLeave={closeMegaMenu} fixedOnScroll={fixedOnScroll}>
        <SiteHeaderContainer
          cart={cart}
          isLoggedIn={isLoggedIn}
          wishlistCount={wishlistCount}
          activeMenu={activeMenu}
          onEnterMenu={enterMegaMenu}
          onEnterPreviousMenu={enterPreviousMegaMenu}
          onHeaderToolsEnterPreviousMenu={focusLastMegaMenu}
          onLogoClick={closeMegaMenu}
          onMenu={onMenu}
          onMenuOpen={openMegaMenu}
          onMenuToggle={toggleMegaMenu}
          searchQuery={searchQuery}
          onSearchQueryChange={changeSearchQuery}
          searchError={searchError}
          searchOpen={search}
          onSearch={() => {
            setActiveMenu(null);
            setSearch(true);
          }}
        />

        {platform === 'web' && activeMegaMenu ? (
          <MegaMenuPanel
            menu={activeMegaMenu}
            onClose={closeMegaMenu}
            onFocusBoundary={handleMegaMenuFocusBoundary}
          />
        ) : null}
        {search ? (
          <SearchOverlay
            showRecentSearches={true}
            query={searchQuery}
            onQueryChange={changeSearchQuery}
            error={searchError}
            onErrorChange={setSearchError}
            onClose={closeSearch}
          />
        ) : null}
      </SiteHeaderFrame>
    </>
  );
}
/** 경로와 플랫폼에 맞는 사이트 프레임을 구성합니다. (Composes the site frame for the current route and platform.) */
function AppLayout({
  cart,
  children,
  isLoggedIn = false,
  wishlistCount = 0,
  recentCount = 0,
}: {
  cart: number;
  children: ReactNode;
  isLoggedIn?: boolean;
  wishlistCount?: number;
  recentCount?: number;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const platform = usePlatform();
  const pathname = usePathname();
  const searchPage =
    platform === 'mobile' && (pathname === '/search' || pathname === '/search/preview-no-results');
  if (platform === 'web' && menuOpen) {
    setMenuOpen(false);
  }
  if (pathname === '/screen-index' || pathname === '/screen-review') return <>{children}</>;
  return (
    <>
      <div
        className={css({
          '&:has(main[data-fill-available])': {
            minH: '100dvh',
            display: 'flex',
            flexDirection: 'column',
          },
        })}
      >
        <SiteHeader
          fixedOnScroll={platform === 'mobile' && pathname === '/products'}
          cart={cart}
          onMenu={() => setMenuOpen(true)}
          isLoggedIn={isLoggedIn}
          wishlistCount={wishlistCount}
          recentCount={recentCount}
        />
        {platform === 'mobile' && menuOpen && (
          <MenuDrawer close={() => setMenuOpen(false)} isLoggedIn={isLoggedIn} />
        )}
        {children}
      </div>
      {!searchPage && <SiteFooter />}
    </>
  );
}

/** [ 개발팀 바인딩 ] 현재는 준비된 표시 데이터와 고정 상태의 마크업입니다. 입력·선택·열람·열기/닫기만 로컬로 처리하며 인증·조회·저장·삭제·결제·완료 전환은 실행하지 않습니다. 실제 공통 셸 연결 소유자가 표시 모델과 식별자·입력/선택 payload, 요청 중/실패/성공/재시도 및 응답 갱신을 별도로 구현해야 합니다. */
export type ShopState = {
  readonly isLoggedIn?: boolean;
  readonly cartCount?: number;
  readonly wishlistCount?: number;
  readonly recentCount?: number;
};
/** 쇼핑 상태와 플랫폼 컨텍스트를 제공하고 공통 레이아웃을 구성합니다. (Provides shopping state and platform context within the common layout.) */
export function ShopShell({
  platform,
  children,
  state,
}: {
  readonly state?: ShopState;
  readonly platform?: Platform;
  readonly children: ReactNode;
}) {
  const pathname = usePathname();
  // [ 개발팀 바인딩 ] 퍼블리싱 로그아웃 확인은 Context를 통해 로그인 표시를 해제하며 고객센터 개인 등급 요약도 같은 상태를 읽습니다. 인증 요청·저장은 없으며 셸 재마운트 시 초기 state를 사용합니다.
  const [previewLoggedOut, setPreviewLoggedOut] = useState(false);

  const isLoggedIn = !previewLoggedOut && (state?.isLoggedIn ?? false);

  if (pathname === '/wh') return children;

  return (
    <ShopPreviewContext.Provider value={{ isLoggedIn, logout: () => setPreviewLoggedOut(true) }}>
      <PlatformProvider platform={platform}>
        <ShopFrame>
          <AppLayout
            cart={state?.cartCount ?? 12}
            isLoggedIn={isLoggedIn}
            wishlistCount={state?.wishlistCount ?? 3}
            recentCount={state?.recentCount ?? 7}
          >
            {children}
          </AppLayout>
          <BackToTop />
        </ShopFrame>
      </PlatformProvider>
    </ShopPreviewContext.Provider>
  );
}
function ShopFrame({ children }: { children: ReactNode }) {
  const platform = usePlatform();
  return <div className={`app platform-${platform}`}>{children}</div>;
}
export {
  MegaMenuAD,
  MenuDrawer,
  SocialIconLink,
  SiteFooter,
  SearchSuggestions,
  SearchOverlay,
  NotificationIcon,
  HeaderSearch,
  SiteHeader,
  AppLayout,
};
