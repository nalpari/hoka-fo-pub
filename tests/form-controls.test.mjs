import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync, existsSync } from 'node:fs';
import { registerHooks } from 'node:module';
import { URL, fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';
import ts from 'typescript';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

const root = fileURLToPath(new URL('../', import.meta.url));

// Load the real TSX controls and generated Panda runtime without a browser or mocks.
registerHooks({
  resolve(specifier, context, nextResolve) {
    const base = specifier.startsWith('@/')
      ? path.join(root, 'src', specifier.slice(2))
      : specifier.startsWith('styled-system/')
        ? path.join(root, specifier, 'index.mjs')
        : specifier.startsWith('.') && context.parentURL?.includes('/src/')
          ? fileURLToPath(new URL(specifier, context.parentURL))
          : null;
    if (base) {
      const file = [base, `${base}.tsx`, `${base}.ts`].find((candidate) => existsSync(candidate));
      if (file) return nextResolve(pathToFileURL(file).href, context);
    }
    if (
      ['next/image', 'next/link', 'next/navigation'].includes(specifier) &&
      context.parentURL?.includes('/src/')
    )
      return nextResolve(
        pathToFileURL(path.join(root, 'node_modules', `${specifier}.js`)).href,
        context,
      );
    return nextResolve(specifier, context);
  },
  load(url, context, nextLoad) {
    // Server markup assertions do not evaluate stylesheets; color requires browser verification.
    if (url.endsWith('.css')) return { format: 'module', shortCircuit: true, source: '' };
    if (url.startsWith(pathToFileURL(path.join(root, 'src')).href) && /\.tsx?$/.test(url)) {
      return {
        format: 'module',
        shortCircuit: true,
        source: ts.transpileModule(readFileSync(fileURLToPath(url), 'utf8'), {
          fileName: fileURLToPath(url),
          compilerOptions: {
            module: ts.ModuleKind.ESNext,
            jsx: ts.JsxEmit.ReactJSX,
            target: ts.ScriptTarget.ES2022,
          },
        }).outputText,
      };
    }
    return nextLoad(url, context);
  },
});

const h = React.createElement;

const { FormField } = await import('../src/components/common/atoms/FormField.tsx');

test('fixed phone consent errors remain visible with checked values without changing ordinary forms', async () => {
  const { PhoneVerificationContent } =
    await import('../src/components/phone-verification/PhoneVerificationContent.tsx');
  const props = {
    information: {
      name: '',
      birthDate: '',
      nationality: '내국인',
      gender: '남자',
      carrier: 'SKT',
      phone: '',
    },
    agreements: [true, true, true, true],
    showAgreementErrors: true,
    requested: false,
    code: '',
    secondsLeft: 125,
    resendWait: 125,
    notice: '',
    detail: null,
    onInformationChange() {},
    onAgreementChange() {},
    onAllAgree() {},
    onCodeChange() {},
    onRequest() {},
    onConfirm(event) {
      event.preventDefault();
    },
    onDetail() {},
  };
  const ordinary = renderToStaticMarkup(h(PhoneVerificationContent, props));
  const fixed = renderToStaticMarkup(
    h(PhoneVerificationContent, { ...props, fixedAgreementErrors: true }),
  );
  assert.equal((ordinary.match(/aria-invalid="true"/g) ?? []).length, 0);
  assert.equal((fixed.match(/aria-invalid="true"/g) ?? []).length, 4);
  assert.ok(fixed.includes('필수 약관에 모두 동의해 주세요.'));
});

const fixtures = [
  ['TextInput', 'atoms/TextInput', {}],
  ['TextInput', 'atoms/TextInput', { type: 'password' }],
  ['TextInput', 'atoms/TextInput', { multiline: true }],
  ['Select', 'atoms/Select', { children: h('option', null, '선택') }],
  ['Dropdown', 'atoms/Dropdown', { ariaLabel: '선택', options: [{ value: 'a', label: 'A' }] }],
  ['Checkbox', 'atoms/Checkbox', { label: '동의', checked: false }],
  [
    'Checkbox',
    'atoms/Checkbox',
    {
      ariaLabel: '동의 목록',
      options: [{ value: 'a', label: 'A' }],
      value: [],
      onValueChange() {},
    },
  ],
  [
    'Radio',
    'atoms/Radio',
    { ariaLabel: '선택', options: [{ value: 'a', label: 'A' }], value: '', onValueChange() {} },
  ],
  ['RatingStars', 'atoms/RatingStars', { ariaLabel: '별점', value: 0, onValueChange() {} }],
  [
    'RangeInput',
    '../catalog/ProductListingPage',
    { 'aria-label': '범위', value: 10, onValueChange() {} },
  ],
  ['NumberStepper', 'atoms/NumberStepper', { value: 1, onChange() {} }],
  [
    'Checkbox',
    'atoms/Checkbox',
    { variant: 'consent', checked: false, label: '동의', onCheckedChange() {} },
  ],
  [
    'SizeSelector',
    'molecules/SizeSelector/SizeSelector',
    {
      mode: 'single',
      ariaLabel: '사이즈',
      value: '',
      options: [{ value: '250' }],
      onValueChange() {},
    },
  ],
  [
    'SizeSelector',
    'molecules/SizeSelector/SizeSelector',
    {
      mode: 'multiple',
      ariaLabel: '사이즈',
      value: [],
      options: [{ value: '250' }],
      onValueChange() {},
    },
  ],
];

for (const [index, [name, modulePath, props]] of fixtures.entries()) {
  const { [name]: Control } = await import(`../src/components/common/${modulePath}.tsx`);
  test(`${index}: ${name} inherits field error and description`, () => {
    const html = renderToStaticMarkup(
      h(FormField, { htmlFor: 'audit', error: '필수 입력' }, h(Control, props)),
    );
    assert.match(html, /aria-invalid="true"/);
    assert.match(html, /aria-describedby="[^"]*audit-error/);
    assert.match(html, /role="alert"/);
  });
  test(`${index}: ${name} has no invalid state without an error`, () => {
    const html = renderToStaticMarkup(h(FormField, { htmlFor: 'audit' }, h(Control, props)));
    assert.doesNotMatch(html, /aria-invalid="true"/);
  });
}

const { RatingStars } = await import('../src/components/common/atoms/RatingStars.tsx');

test('RatingStars display retains half stars without interactive controls', () => {
  const html = renderToStaticMarkup(h(RatingStars, { value: 4.5 }));
  assert.match(html, /role="img"/);
  assert.match(html, /aria-label="4.5 out of 5 stars"/);
  assert.match(html, /hoka-star-half-stroke/);
  assert.doesNotMatch(html, /role="radio/);
});

test('RatingStars selection renders five icon radios with one selected value', () => {
  const html = renderToStaticMarkup(
    h(RatingStars, { ariaLabel: '별점', value: 3, name: 'rating', onValueChange() {} }),
  );
  assert.match(html, /role="radiogroup"/);
  assert.equal((html.match(/role="radio"/g) ?? []).length, 5);
  assert.equal((html.match(/aria-checked="true"/g) ?? []).length, 1);
  assert.equal((html.match(/<span\b[^>]*mask-image:url\([^)]*\/hoka-star-solid\.svg\)[^>]*>/g) ?? []).length, 3);
  assert.equal((html.match(/<span\b[^>]*mask-image:url\([^)]*\/hoka-star-regular\.svg\)[^>]*>/g) ?? []).length, 2);
  assert.doesNotMatch(html, /★/);
});

const { StatusMessage } = await import('../src/components/common/atoms/StatusMessage.tsx');

const { PlatformProvider, usePlatform } = await import('../src/context/platform.tsx');

const { Badge } = await import('../src/components/common/atoms/Badge.tsx');

test('Badge defaults and explicit appearance select the same round filled label', () => {
  const render = (props) => renderToStaticMarkup(h(Badge, { visual: 'round', ...props }, '배송완료'));
  assert.equal(render({ variant: 'filled', visual: 'round', tone: 'primary' }), render({}));
  assert.equal(render({ variant: undefined, tone: undefined }), render({}));
  assert.notEqual(render({ variant: 'outlined' }), render({}));
  assert.notEqual(render({ tone: 'tertiary' }), render({}));
});

test('Badge typography follows the platform and keeps explicit text presets', () => {
  for (const platform of ['web', 'mobile']) {
    const render = (props, text) => renderToStaticMarkup(
      h(PlatformProvider, { platform }, h(Badge, props, text)),
    );
    const address = render({ variant: 'outlined', visual: 'square' }, '주소');
    assert.match(address, platform === 'web' ? /font-sizes-14/ : /font-sizes-12/);
    for (const [bg, variable] of [['citrus.100', '--colors-citrus-100'], ['mossGreen.100', '--colors-moss-green-100'], ['blue.100', '--colors-blue-100'], ['surface.subtle', '--colors-surface-subtle']]) {
      const props = { visual: 'square', bg, web: 'body4', mo: 'body6', weight: 'bold' };
      assert.match(render(props, 'Trail'), /fw_bold/);
      assert.match(render(props, 'Trail'), platform === 'web' ? /font-sizes-14/ : /font-sizes-10/);
      assert.match(render(props, '러닝 세션'), />러닝 세션</);
      assert.equal(render(props, '러닝 세션').split('>')[0], render(props, 'Trail').split('>')[0]);
      assert.ok(render(props, 'Trail').includes('background-color:var(' + variable + ')'));
    }
  }
});

test('Badge promotions retain ordered labels, separators, weight and empty rendering', () => {
  const html = renderToStaticMarkup(
    h(Badge, { variant: 'plain', weight: 'medium' }, ['Best', 'New', 'Exclusive']),
  );
  assert.match(html, /Best.*New.*Exclusive/);
  assert.equal((html.match(/aria-hidden="true"/g) ?? []).length, 2);
  assert.match(html, /fw_medium/);
  for (const [tone, color] of [['mossGreen.100', 'var(--colors-moss-green-100)'], ['#56318A', '#56318A']]) {
    const plain = renderToStaticMarkup(h(Badge, { variant: 'plain', tone }, ['New', 'Exclusive']));
    assert.equal(plain.split('color:' + color).length - 1, 3);
    assert.ok(renderToStaticMarkup(h(Badge, { variant: 'filled', visual: 'round', tone }, '완료')).includes('color:' + color));
  }
  const single = renderToStaticMarkup(h(Badge, { variant: 'plain' }, 'New'));
  assert.match(single, /New/);
  assert.doesNotMatch(single, /aria-hidden/);
  assert.equal(renderToStaticMarkup(h(Badge, { variant: 'plain' }, [])), '');
});

function PlatformProbe() {
  return h('output', null, usePlatform());
}

test('automatic platform renders web on the server without browser globals', () => {
  assert.equal(
    renderToStaticMarkup(h(PlatformProvider, null, h(PlatformProbe))),
    '<output>web</output>',
  );
});

test('automatic platform renders the request viewport on the server', () => {
  assert.equal(
    renderToStaticMarkup(h(PlatformProvider, { initialPlatform: 'mobile' }, h(PlatformProbe))),
    '<output>mobile</output>',
  );
});

for (const platform of ['web', 'mobile']) {
  test(`explicit ${platform} platform remains available during server rendering`, () => {
    const initialPlatform = platform === 'web' ? 'mobile' : 'web';
    assert.equal(
      renderToStaticMarkup(h(PlatformProvider, { platform, initialPlatform }, h(PlatformProbe))),
      `<output>${platform}</output>`,
    );
  });
}

for (const tone of ['error', 'success', 'info']) {
  test(`StatusMessage ${tone} retains accessible tone`, () => {
    const html = renderToStaticMarkup(h(StatusMessage, { tone }, '안내'));
    assert.match(html, new RegExp(`data-tone="${tone}"`));
    assert.match(html, new RegExp(`role="${tone === 'error' ? 'alert' : 'status'}"`));
    assert.match(html, new RegExp(`aria-live="${tone === 'error' ? 'assertive' : 'polite'}"`));
    assert.match(html, /class="[^"]+"/);
  });
}

const { Button: UnifiedButton } = await import('../src/components/common/atoms/Button.tsx');

for (const [size, expected] of [
  [undefined, '36px'],
  [24, '24px'],
  ['1.5rem', '1.5rem'],
]) {
  test(`icon button keeps direct children and explicit dimensions: ${expected}`, () => {
    const html = renderToStaticMarkup(
      h(
        UnifiedButton,
        {
          variant: 'icon',
          size,
          'aria-label': '닫기',
          type: 'submit',
          form: 'editor',
        },
        h('svg', { 'aria-hidden': true }),
      ),
    );
    assert.match(html, /aria-label="닫기"/);
    assert.match(html, /type="submit"/);
    assert.match(html, /form="editor"/);
    assert.ok(html.includes(`--icon-button-size:${expected}`));
    assert.match(html, /<button[^>]*><svg/);
    assert.doesNotMatch(html, /variant="icon"|shape=|tone=|\[object Object\]/);
  });
}

test('icon loading disables the control while disabled tone remains presentation only', () => {
  const loading = renderToStaticMarkup(
    h(UnifiedButton, { variant: 'icon', loading: true, 'aria-label': '저장' }),
  );
  assert.match(loading, /aria-busy="true"/);
  assert.match(loading, /disabled=""/);
  const toned = renderToStaticMarkup(
    h(UnifiedButton, { variant: 'icon', tone: 'disabled', 'aria-label': '삭제' }),
  );
  assert.match(toned, /--icon-button-color:var\(--color-black-40\)/);
  assert.doesNotMatch(toned, /disabled=""/);
});

test('generated remaining counts retain zero, custom labels and native form ownership', () => {
  const html = renderToStaticMarkup(
    h(UnifiedButton, {
      loadMore: { remaining: 0, label: '리뷰 더보기' },
      type: 'submit',
      form: 'reviews',
    }),
  );
  assert.match(html.replace(/<[^>]*>/g, ''), /리뷰 더보기 \(0\) ⌄/);
  assert.match(html, /type="submit"/);
  assert.match(html, /form="reviews"/);
  assert.doesNotMatch(html, /loadmore=|remaining=|\[object Object\]/i);
});

test('counter links retain navigation semantics and loading buttons remain disabled', async () => {
  const { ButtonLink } = await import('../src/components/common/atoms/Button.tsx');
  const loadMore = { counter: { current: 1, total: 3 }, label: '전체보기' };
  const html = renderToStaticMarkup(h(ButtonLink, { href: '/support/faq', loadMore }));
  assert.match(html, /<a[^>]*href="\/support\/faq"/);
  assert.match(html.replace(/<[^>]*>/g, ''), /전체보기.*\(1\/3\)/);
  assert.doesNotMatch(html, /<button|role="button"|loadmore=/i);
  const loading = renderToStaticMarkup(h(UnifiedButton, { loadMore, loading: true }));
  assert.match(loading, /disabled=""/);
  assert.match(loading, /aria-busy="true"/);
});

for (const provider of ['kakao', 'naver']) {
  test(`social ${provider} keeps its icon, label and submit association`, () => {
    const html = renderToStaticMarkup(
      h(
        UnifiedButton,
        { social: { provider, appearance: 'signup' }, type: 'submit', form: 'signup' },
        '가입',
      ),
    );
    assert.ok(html.includes(`/images/icon/${provider}.svg`));
    assert.match(html, /type="submit"/);
    assert.match(html, /form="signup"/);
    assert.match(html, /가입/);
    assert.doesNotMatch(html, /social=|provider=|appearance=|\[object Object\]/);
  });
}
