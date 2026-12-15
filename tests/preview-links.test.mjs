import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath, URL } from 'node:url';
import vm from 'node:vm';

import ts from 'typescript';

const root = fileURLToPath(new URL('../', import.meta.url));

const modules = new Map();

// Registry modules are pure data; resolve the same aliases as the application.
function load(relative) {
  const file = path.resolve(root, relative);
  if (modules.has(file)) return modules.get(file).exports;
  const module = { exports: {} };
  modules.set(file, module);
  if (file.endsWith('.json')) {
    module.exports = JSON.parse(readFileSync(file, 'utf8'));
    return module.exports;
  }
  const source = ts.transpileModule(readFileSync(file, 'utf8'), {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
      esModuleInterop: true,
    },
  }).outputText;
  const require = (specifier) => {
    let resolved = specifier.startsWith('@/')
      ? path.join(root, 'src', specifier.slice(2))
      : path.resolve(path.dirname(file), specifier);
    if (!path.extname(resolved)) resolved += '.ts';
    return load(resolved);
  };
  vm.runInThisContext(`(function(require, module, exports) {${source}\n})`, {
    filename: file,
  })(require, module, module.exports);
  return module.exports;
}

const { screens } = load('src/data/screenRegistry.ts');

const {
  getAncestorScreenSourceFiles,
  getRouteSourceFiles,
  getScreenComponentFiles,
  getScreenConnection,
  getScreenModalSearchText,
  getScreenStateModalVariants,
  getScreenStatePreviews,
  getSiblingScreenSourceFiles,
  getSharedStateSourceFiles,
  isScreenDeleted,
} = load('src/app/screen-index/screenConnections.ts');

const { getScreenDeveloperNames, getScreenDevelopers, matchesScreenDeveloper } = load(
  'src/app/screen-index/screenDevelopers.ts',
);

test('STATE modal variants follow explicit route states and preserve nested dialogs', () => {
  const expected = {
    '/launch-calendar/clifton-11-gtx/preview-notification': ['form'],
    '/login/account-locked/verification/preview-carriers': ['terms'],
    '/login/find-account/id-confirmation-modal': ['confirm'],
    '/launch-calendar/clifton-11-gtx/preview-phone-required': ['alert'],
    '/cart/preview-options': ['productOption'],
    '/cart/preview-options-apparel': ['productOption'],
    '/cart/preview-limit': ['alert'],
    '/checkout/preview-address-new': ['form'],
    '/mypage/orders/preview-tracking': ['tracking'],
    '/mypage/profile/preview-password': ['form'],
    '/mypage/profile/preview-password-confirm': ['confirm'],
    '/mypage/profile/preview-password-complete': ['alert'],
    '/mypage/coupons/preview-detail': ['detail'],
    '/mypage/coupons/preview-complete': ['alert'],
    '/support/inquiries/preview-attachment': ['image'],
    '/login/account-locked/verification/preview-previous-terms': ['selection'],
  };
  for (const [href, variants] of Object.entries(expected))
    assert.deepEqual(getScreenStateModalVariants(href), variants, href);
  for (const href of [
    '/cart',
    '/signup/verify/phone/preview-expired',
    '/login/account-locked/complete',
    '/unknown',
  ])
    assert.deepEqual(getScreenStateModalVariants(href), [], href);
});

test('IA modal search includes both variant names and the displayed attribute syntax', () => {
  const screen = screens.find((item) => item.iaNumber === 253);
  const searchable = getScreenModalSearchText(getScreenConnection(screen));
  for (const query of ['alert', 'variant="alert"', 'terms', 'selection'])
    assert.ok(searchable.includes(query), query);
  assert.equal(
    getScreenModalSearchText({ route: '/login/account-locked/complete', sourceFiles: [] }),
    '',
  );
});

test('screenless parent groups own sibling files without moving them to a broader ancestor', () => {
  const siblings = [178, 179, 180, 181].map((ia) =>
    screens.find((screen) => screen.iaNumber === ia),
  );
  const groups = getSiblingScreenSourceFiles(siblings);
  const ordersPath = siblings[0].depths.slice(0, 3).join('|');
  const returnsPath = siblings[2].depths.slice(0, 3).join('|');
  const file = 'src/app/mypage/orders/_components/OrdersPage.tsx';
  assert.ok(groups.get(ordersPath).includes(file));
  assert.ok(groups.get(returnsPath).includes(file));
  assert.equal(groups.has(siblings[0].depths.slice(0, 2).join('|')), false);
  assert.deepEqual(getSiblingScreenSourceFiles([siblings[0]]).get(ordersPath), []);
  assert.ok([...groups.values()].flat().every((entry) => !/\/page\.[jt]sx?$/.test(entry)));
});

test('nested screens inherit displayed ancestor files and recover them when the ancestor is filtered out', () => {
  const information = screens.find((screen) => screen.iaNumber === 237);
  const additional = screens.find((screen) => screen.iaNumber === 255);
  const marketing = screens.find((screen) => screen.iaNumber === 256);
  const visible = [information, additional, marketing];
  const file = 'src/app/signup/information/_components/RegistrationStatePreview.tsx';
  assert.ok(getAncestorScreenSourceFiles(additional, visible).includes(file));
  assert.ok(getAncestorScreenSourceFiles(marketing, visible).includes(file));
  assert.deepEqual(getAncestorScreenSourceFiles(information, visible), []);
  assert.deepEqual(getAncestorScreenSourceFiles(marketing, [marketing]), []);
  const terms = screens.find((screen) => screen.iaNumber === 236);
  assert.deepEqual(getAncestorScreenSourceFiles(marketing, [terms, marketing]), []);
});

test('shared state dependencies move to the owner without lifting entry pages or counting duplicate routes', () => {
  const detail = getScreenConnection(
    screens.find((screen) => screen.screenCode === 'eland_hca_02'),
  );
  const shared = getSharedStateSourceFiles([detail]);
  assert.ok(shared.includes('src/app/products/[id]/productDetailPresentation.ts'));
  assert.ok(shared.includes('src/app/products/[id]/productInquiries.ts'));
  assert.ok(shared.includes('src/app/products/[id]/productDetailCare.ts'));
  assert.ok(!shared.includes('src/components/care-guide/care.data.ts'));
  assert.ok(
    shared.every((file) => !file.includes('/_components/') && !/\/page\.[jt]sx?$/.test(file)),
  );
  assert.deepEqual(getSharedStateSourceFiles([detail, detail]), shared);
  const single = { ...detail, previewRoutes: [] };
  assert.deepEqual(getSharedStateSourceFiles([single, single]), []);
  const session = getScreenConnection(screens.find((screen) => screen.iaNumber === 259));
  assert.ok(
    !getSharedStateSourceFiles([session]).includes(
      'src/app/running/running-session/[sessionId]/page.tsx',
    ),
  );
});

test('every linked screen has one default STATE and private files belong to its owner', () => {
  for (const screen of screens) {
    const connection = getScreenConnection(screen);
    const states = getScreenStatePreviews(connection);
    if (connection.route) {
      assert.equal(states[0].label, '기본');
      assert.equal(states.filter(({ href }) => href === connection.route).length, 1);
    }
    assert.equal(new Set(states.map(({ href }) => href)).size, states.length);
  }
  const mypage = getScreenConnection(screens.find((screen) => screen.iaNumber === 177));
  const files = getScreenComponentFiles(mypage);
  assert.ok(files.includes('src/app/mypage/_components/MyPageContent.tsx'));
  assert.ok(files.every((file) => file.includes('/_components/')));
  assert.equal(new Set(files).size, files.length);
  const orders = getScreenConnection(screens.find((screen) => screen.iaNumber === 178));
  const listing = getScreenConnection(screens.find((screen) => screen.iaNumber === 7));
  assert.ok(
    getScreenComponentFiles(listing, true).includes(
      'src/components/catalog/ProductListingPage.tsx',
    ),
  );
  assert.ok(
    !getScreenComponentFiles(listing).includes('src/components/catalog/ProductListingPage.tsx'),
  );
  assert.ok(
    getScreenComponentFiles(orders).includes('src/app/mypage/orders/_components/OrdersContent.tsx'),
  );
  assert.deepEqual(getScreenStatePreviews({ route: '/only', sourceFiles: [] }), [
    { label: '기본', href: '/only' },
  ]);
  assert.deepEqual(
    getScreenStatePreviews({
      route: '/same',
      previewRoutes: [{ label: '기존 상태', href: '/same' }],
      sourceFiles: [],
    }),
    [{ label: '기본', href: '/same' }],
  );
});

test('Featured Best and New use the same dedicated routes in the menu, IA and legacy redirect', () => {
  const { megaMenus } = load('src/data/megaMenu.ts');
  const { getLegacyFeaturedProductHref } = load('src/lib/featuredProductRoutes.ts');
  const pageFile = 'src/app/products/featured/[gender]/[listing]/page.tsx';
  const resultsFile =
    'src/app/products/featured/[gender]/[listing]/_components/FeaturedProductResults.tsx';

  for (const [ia, gender, listing, sort, label] of [
    [3, 'men', 'best', 'popular', 'Best'],
    [5, 'men', 'new', 'new', 'New'],
    [60, 'women', 'best', 'popular', 'Best'],
    [62, 'women', 'new', 'new', 'New'],
  ]) {
    const href = `/products/featured/${gender}/${listing}`;
    const connection = getScreenConnection(screens.find((screen) => screen.iaNumber === ia));
    const menu = megaMenus.find(({ id }) => id === gender);
    const item = menu.columns
      .find(({ title }) => title === 'Featured')
      .items.find((entry) => entry.label === label);
    assert.equal(connection.route, href);
    assert.equal(
      getScreenStatePreviews(connection, connection.defaultStateLabel)[0].label,
      `${gender.toUpperCase()} · ${label}`,
    );
    assert.equal(connection.sourceFiles[0], pageFile);
    assert.ok(getScreenComponentFiles(connection).includes(resultsFile));
    assert.equal(item.to, href);
    assert.equal(getLegacyFeaturedProductHref(gender, sort), href);
  }
  assert.equal(getLegacyFeaturedProductHref(undefined, 'popular'), undefined);
  assert.equal(getLegacyFeaturedProductHref('men', 'coming-soon'), undefined);
  assert.equal(getLegacyFeaturedProductHref('women', 'sale'), undefined);
});

test('product listing and search defaults have distinct names and retain their preview links', () => {
  for (const [ia, label, alternate] of [
    [7, '일반 상품 목록', '/products/preview-no-results'],
    [247, '검색 결과 있음', '/search/preview-no-results'],
  ]) {
    const connection = getScreenConnection(screens.find((screen) => screen.iaNumber === ia));
    const states = getScreenStatePreviews(connection, connection.defaultStateLabel);
    assert.equal(states[0].label, label);
    assert.equal(states[0].href, connection.route);
    assert.ok(states.some(({ href }) => href === alternate));
  }
});

test('product detail groups the five width selector cases under one heading', () => {
  const connection = getScreenConnection(screens.find((screen) => screen.iaNumber === 4));
  const states = getScreenStatePreviews(connection);
  assert.deepEqual(
    Array.from(
      states.filter(({ group }) => group === '발볼 선택기'),
      ({ href }) => href,
    ),
    [
      'width-single',
      'width-double',
      'width-double-sold-out',
      'width-triple',
      'width-triple-sold-out',
    ].map((state) => `/products/pdp-preview/${state}`),
  );
  assert.equal(states.find(({ href }) => href === '/products/pdp-preview/sale').group, undefined);
});

test('IA Case folders come from the assigned preview links and leave primary routes alone', () => {
  const examples = [
    [4, '/products/pdp-preview/partial-stock', '사이즈 재고'],
    [159, '/launch-calendar/clifton-11-gtx/preview-notified', '입고 알림'],
    [170, '/cart/preview-options-apparel', '옵션 변경'],
    [178, '/mypage/orders/preview-delete-blocked', '주문 내역 삭제'],
    [189, '/mypage/inquiries/new/preview-attachment-type', '첨부파일'],
    [211, '/support/inquiries/new/preview-attachment-type', '첨부파일'],
    [195, '/mypage/rewards/preview/maintained', '회원등급 산정'],
    [213, '/support/member-benefits?preview=logged-out', '회원 로그인 상태'],
    [234, '/signup/verify/phone/preview-expired', '인증번호 확인'],
    [259, '/running/running-session/yeouido-night', '러닝세션 모집 상태'],
  ];
  for (const [ia, href, label] of examples) {
    const connection = getScreenConnection(screens.find((screen) => screen.iaNumber === ia));
    const previews = getScreenStatePreviews(connection);
    const group = previews.filter((preview) => preview.group === label);
    assert.ok(
      group.some((preview) => preview.href === href),
      href,
    );
    assert.ok(group.length > 1, label);
    if (connection.route) assert.equal(previews[0].group, undefined);
  }
});

test('review list keeps its IA states without the removed review dialogs', () => {
  assert.ok(!screens.some(({ iaNumber }) => iaNumber === 192 || iaNumber === 193));
  const list = getScreenConnection(screens.find(({ iaNumber }) => iaNumber === 191));
  assert.deepEqual(
    Array.from(getScreenStatePreviews(list), ({ href }) => href),
    [
      '/mypage/reviews',
      '/mypage/reviews/preview-ready',
      '/mypage/reviews/preview-empty',
      '/mypage/reviews/preview-written',
      '/mypage/reviews/preview-written-empty',
    ],
  );
  for (const name of ['new', 'edit', 'error']) {
    assert.equal(getScreenStateModalVariants(`/mypage/reviews/preview-${name}`).length, 0);
  }
});

test('state files follow their own static, dynamic and query/hash routes', () => {
  const detail = getScreenConnection(
    screens.find((screen) => screen.screenCode === 'eland_hca_02'),
  );
  const base = getRouteSourceFiles(detail, detail.route);
  const empty = getRouteSourceFiles(detail, '/products/preview-empty-inquiries#product-inquiries');
  assert.ok(base.includes('src/app/products/[id]/page.tsx'));
  assert.ok(!base.includes('src/app/products/preview-empty-inquiries/page.tsx'));
  assert.ok(empty.includes('src/app/products/preview-empty-inquiries/page.tsx'));
  assert.ok(!empty.includes('src/app/products/preview-restock/page.tsx'));
  const inquiries = getScreenConnection(screens.find((screen) => screen.iaNumber === 189));
  assert.ok(
    getRouteSourceFiles(inquiries, '/support/inquiries/new/preview-order-selected').includes(
      'src/app/support/inquiries/new/[preview]/page.tsx',
    ),
  );
  const care = getScreenConnection(screens.find((screen) => screen.iaNumber === 217));
  assert.deepEqual(
    getRouteSourceFiles(care, '/support/care?tab=apparel'),
    getRouteSourceFiles(care, '/support/care'),
  );
  for (const screen of screens.filter((screen) => !isScreenDeleted(screen))) {
    const connection = getScreenConnection(screen);
    for (const { href } of connection.previewRoutes ?? []) {
      assert.ok(getRouteSourceFiles(connection, href).length, `IA ${screen.iaNumber}: ${href}`);
    }
  }
});

test('WBS ownership distinguishes product/search, shipping and unspecified screens', () => {
  const screen = (ia) => screens.find((item) => item.iaNumber === ia);
  assert.equal(getScreenDevelopers(screen(3))[0].name, '박혜리');
  assert.equal(getScreenDevelopers(screen(4))[0].name, '박기홍');
  assert.equal(getScreenDevelopers(screen(247))[0].name, '성인환');
  assert.equal(getScreenDevelopers(screen(171), '/checkout/preview-shipping')[0].name, '김진영');
  assert.ok(getScreenDevelopers(screen(171)).some(({ name }) => name === '전은주'));
  assert.equal(getScreenDevelopers(screen(177)).length, 0);
  assert.equal(getScreenDevelopers(screen(168)).length, 0);
});

test('developer filters match individual co-owners and distinguish unspecified from deleted', () => {
  const screen = (ia) => screens.find((item) => item.iaNumber === ia);
  assert.ok(getScreenDeveloperNames(screen(1)).includes('박혜리'));
  assert.ok(matchesScreenDeveloper(screen(1), '조혜리'));
  assert.ok(matchesScreenDeveloper(screen(3), '박혜리'));
  assert.equal(matchesScreenDeveloper(screen(3), '성인환'), false);
  assert.ok(matchesScreenDeveloper(screen(177), 'unassigned'));
  assert.equal(matchesScreenDeveloper(screen(168), 'unassigned'), false);
  assert.ok(matchesScreenDeveloper(screen(168), 'all'));
});

test('locale handoff is registered at Common D2 without inventing an original IA code', () => {
  const locale = screens.find(
    (screen) => screen.depths[0] === '공통' && screen.depths[1] === '국가선택',
  );
  assert.ok(locale);
  assert.deepEqual(locale.depths, ['공통', '국가선택', '', '', '']);
  assert.equal(locale.source, 'project');
  assert.equal(locale.sourceIaNumber, undefined);
  assert.equal(locale.screenCode, '');
  const connection = getScreenConnection(locale);
  assert.equal(connection.route, '/locales');
  assert.ok(connection.sourceFiles.includes('src/app/locales/page.tsx'));
  const { getScreenProgress } = load('src/app/screen-index/screenProgress.ts');
  assert.deepEqual(getScreenProgress(locale, {}), {
    pcDesign: 'not-applicable',
    moDesign: 'not-applicable',
    pcPublishing: 'ready',
    moPublishing: 'ready',
  });
});

test('Featured owns Running Session while Partnerships links to UTMB', () => {
  const featured = screens.find((screen) => screen.iaNumber === 155);
  const utmb = screens.find((screen) => screen.iaNumber === 158);
  assert.equal(getScreenConnection(featured).route, undefined);
  assert.ok(
    getScreenConnection(screens.find((screen) => screen.iaNumber === 258)).previewRoutes.some(
      ({ href }) => href === '/running/running-session',
    ),
  );
  assert.deepEqual(utmb.depths.slice(0, 3), ['EXPLORE', 'Partnerships', 'UTMB']);
  assert.equal(getScreenConnection(utmb).route, '/explore/partnerships/utmb');
  assert.ok(
    getScreenConnection(utmb).sourceFiles.includes('src/app/explore/partnerships/utmb/page.tsx'),
  );
  for (const number of [155, 258, 259]) {
    assert.deepEqual(screens.find((screen) => screen.iaNumber === number).depths.slice(0, 3), [
      'EXPLORE',
      'Featured',
      'Running Session',
    ]);
  }
  assert.ok(!screens.some((screen) => screen.depths[1] === 'Running Session'));
  const featuredIndex = screens.findIndex((screen) => screen.iaNumber === 155);
  assert.equal(screens[featuredIndex + 1].iaNumber, 258);
  assert.equal(screens[featuredIndex + 2].iaNumber, 259);
});

test('Featured running guides link from their original IA rows to separate pages', () => {
  for (const [number, label, slug] of [
    [153, '로드 러닝 가이드', 'road-running'],
    [154, '트레일 러닝 가이드', 'trail-running'],
  ]) {
    const screen = screens.find(({ iaNumber }) => iaNumber === number);
    const connection = getScreenConnection(screen);
    const route = `/explore/guides/${slug}`;

    assert.deepEqual(screen.depths.slice(0, 3), ['EXPLORE', 'Featured', label]);
    assert.equal(connection.route, route);
    assert.ok(connection.sourceFiles.includes(`src/app${route}/page.tsx`));
  }
});

function files(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const file = path.join(directory, entry.name);
    return entry.isDirectory() ? files(file) : [file];
  });
}

test('every fixed preview page is reachable from an active IA row and its source graph', () => {
  const previews = files(path.join(root, 'src/app')).filter((file) =>
    /\/preview-[^/]+\/page\.tsx$/.test(file.replaceAll('\\', '/')),
  );
  assert.ok(previews.length > 2);
  for (const file of previews) {
    const relative = path.relative(path.join(root, 'src/app'), file).replaceAll('\\', '/');
    const href = '/' + relative.replace(/\/page\.tsx$/, '');
    const owners = screens.filter((screen) => {
      if (isScreenDeleted(screen)) return false;
      const connection = getScreenConnection(screen);
      return (
        connection.route === href ||
        connection.previewRoutes?.some((item) => item.href.split('#')[0] === href)
      );
    });
    // 일반 일련번호 등록 오류는 제외하고 임직원 등록 안내는 활성 STATE로 확인합니다.
    if (href === '/mypage/coupons/preview-error') {
      assert.equal(owners.length, 0, `Excluded coupon registration preview is active: ${href}`);
      continue;
    }
    assert.ok(owners.length, `No active screen-index link for ${href}`);
    assert.ok(
      owners.some((screen) =>
        getScreenConnection(screen).sourceFiles.includes('src/app/' + relative),
      ),
      `Missing graph entry for ${href}`,
    );
  }
});

test('preview links are unique per IA row and resolve to implemented static or dynamic pages', () => {
  const pages = files(path.join(root, 'src/app'))
    .filter((file) => file.endsWith(`${path.sep}page.tsx`))
    .map((file) =>
      ('/' + path.relative(path.join(root, 'src/app'), file).replaceAll('\\', '/')).replace(
        /\/page\.tsx$/,
        '',
      ),
    );
  for (const screen of screens.filter((screen) => !isScreenDeleted(screen))) {
    const previews = getScreenConnection(screen).previewRoutes ?? [];
    assert.equal(new Set(previews.map((item) => item.href)).size, previews.length);
    for (const { href, label } of previews) {
      assert.ok(label.trim());
      const pathname = href.split(/[?#]/)[0];
      assert.ok(
        pages.some((route) =>
          new RegExp('^' + route.replace(/\[[^\]]+\]/g, '[^/]+') + '$').test(pathname),
        ),
        `Broken preview URL ${href} in IA ${screen.iaNumber}`,
      );
    }
  }
});

test('session history is connected to its active IA without reviving the deleted event row', () => {
  const history = screens.find((screen) => screen.iaNumber === 200);
  const deleted = screens.find((screen) => screen.iaNumber === 198);
  assert.equal(isScreenDeleted(history), false);
  assert.equal(getScreenConnection(history).route, '/mypage/event-entries');
  assert.equal(isScreenDeleted(deleted), true);
  assert.equal(getScreenConnection(deleted).route, undefined);
});

test('design states have fourteen direct IA links on their existing owners', () => {
  const expected = {
    171: [
      ['기본배송지 주소가 없는 사용자', '/checkout/preview-shipping'],
      ['배송 요청사항 직접입력', '/checkout/preview-delivery-request'],
    ],
    177: [['로그아웃 확인', '/mypage/preview-logout']],
    196: [['임직원 쿠폰', '/mypage/coupons/preview-employee']],
    203: [['배송지 삭제 확인', '/mypage/addresses/preview-delete']],
    216: [
      ['반품 안내', '/support/after-sales?tab=product-returns'],
      ['상품 반품안내', '/support/after-sales?tab=return-cautions'],
    ],
    217: [['의류/용품', '/support/care?tab=apparel']],
    223: [['아이디 저장 도움말', '/login/preview-help']],
    236: [['필수 약관 상세', '/signup/terms/preview-detail']],
    253: [
      ['알뜰폰 사업자', '/login/account-locked/verification/preview-carriers'],
      ['필수 약관', '/login/account-locked/verification/preview-required-terms'],
      ['선택 약관', '/login/account-locked/verification/preview-optional-terms'],
      ['이전 약관 선택', '/login/account-locked/verification/preview-previous-terms'],
    ],
  };
  assert.equal(Object.values(expected).flat().length, 14);
  for (const [ia, entries] of Object.entries(expected)) {
    const screen = screens.find((item) => item.iaNumber === Number(ia));
    assert.ok(screen, `IA ${ia}`);
    const previews = getScreenConnection(screen).previewRoutes ?? [];
    for (const [label, href] of entries)
      assert.ok(
        previews.some((item) => item.href === href && item.label === label),
        `${ia}: ${label}`,
      );
  }
});
