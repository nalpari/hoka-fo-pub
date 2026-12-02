import { usePlatform } from '@/context/platform';

import { css } from 'styled-system/css';
import { HStack, Stack } from 'styled-system/jsx';

import { dataListBoundaryRecipe } from '@/components/common/atoms/DataList.recipe';
import { Typography } from '@/components/common/atoms/Typography';

import { ContentSection } from '@/components/common/layouts/ContentSection';

import type { StoreResult } from '@/types/component-contracts/app-support-store-page';

const styles = {
  storeList: css.raw({
    m: '0',
    py: '0',
    listStyleType: 'none',
    gap: '0',
    px: { base: '0', _mobile: '4' },
  }),
  storeItem: css.raw({
    gap: { base: '5', _mobile: '4' },
    py: { base: '10', _mobile: '8' },
    _first: { pt: { base: '0', _mobile: '8' } },
  }),
  storeDetails: css.raw({ gap: { base: '3', _mobile: '2' } }),
  contactDetails: css.raw({ gap: { base: '1.5', _mobile: '1' } }),
  contactRow: css.raw({ gap: '2' }),
  storeName: css({ '&': { color: '#000000' } }),
  body: css({ '&': { lineHeight: 'body', color: '#4D4D4D' } }),
  number: css({ '&': { lineHeight: 'body', color: 'black.100' } }),
  phoneLink: css({
    '&': { lineHeight: 'body', color: 'black.100' },
    _mobile: { textDecoration: 'underline', textUnderlineOffset: '2px' },
  }),
};

/** 매장명과 주소·연락처·영업시간을 목록으로 표시합니다. (Displays store names, addresses, contact details, and hours.) */
export function StoreResults({ stores }: { stores: readonly StoreResult[] }) {
  const mobile = usePlatform() === 'mobile';

  return (
    <Stack as="ul" css={styles.storeList}>
      {stores.map((store) => (
        <ContentSection
          as="li"
          key={store.name}
          css={styles.storeItem}
          className={dataListBoundaryRecipe({ bottom: 'subtle' })}
          title={store.name}
          headerProps={{
            titleAs: 'h3',
            titleProps: { web: 'h10', mo: 'h8', className: styles.storeName },
          }}
        >
          <Stack css={styles.storeDetails}>
            <Typography language="ko" web="b4" mo="b6" className={styles.body} tone="tertiary">
              {store.address}
            </Typography>
            <Stack css={styles.contactDetails}>
              <HStack css={styles.contactRow}>
                <Typography language="ko" web="b4" mo="b6" className={styles.body} tone="tertiary">
                  전화번호
                </Typography>
                {mobile ? (
                  <Typography
                    as="a"
                    language="en"
                    web="b4"
                    mo="b6"
                    href={store.phoneHref}
                    className={styles.phoneLink}
                  >
                    {store.phone}
                  </Typography>
                ) : (
                  <Typography language="en" web="b4" mo="b6" className={styles.number}>
                    {store.phone}
                  </Typography>
                )}
              </HStack>
              {store.hours && (
                <HStack css={styles.contactRow}>
                  <Typography
                    language="ko"
                    web="b4"
                    mo="b6"
                    className={styles.body}
                    tone="tertiary"
                  >
                    운영시간
                  </Typography>
                  <Typography language="ko" web="b4" mo="b6" className={styles.body}>
                    {store.hours.split(/(\d+(?:[:–~ -]+\d+)*)/).map((part, index) =>
                      /^\d/.test(part) ? (
                        <Typography
                          as="span"
                          key={index}
                          language="en"
                          web="b4"
                          mo="b6"
                          className={styles.number}
                        >
                          {part}
                        </Typography>
                      ) : (
                        part
                      ),
                    )}
                  </Typography>
                </HStack>
              )}
            </Stack>
          </Stack>
        </ContentSection>
      ))}
    </Stack>
  );
}
