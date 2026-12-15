import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

import { CollaborationsHtmlInteractions } from './CollaborationsHtmlInteractions';

const fragmentPath = join(process.cwd(), 'public/bo-html/collaborations.html');

/**
 * 같은 사이트 레이아웃에서 백오피스 등록용 본문을 검증합니다. (Tests the back-office HTML inside the site layout.)
 *
 * [ 개발팀 바인딩 ] 테스트 브랜치는 저장소에 포함된 신뢰된 HTML 파일만 읽습니다.
 * 등록 본문은 data-tab, data-carousel, data-scroll-to와 연결된 ID를 유지하고 호스트가 동작을 연결합니다.
 * 실제 등록 콘텐츠는 백오피스의 허용 태그와 자산 경로를 확인한 뒤 운영에서 별도로 연결합니다.
 */
export async function CollaborationsHtml({
  showCollectionButton = true,
}: {
  showCollectionButton?: boolean;
}) {
  const markup = await readFile(fragmentPath, 'utf8');
  const html = showCollectionButton
    ? markup
    : markup.replace('data-collection-links="visible"', 'data-collection-links="hidden"');

  return <CollaborationsHtmlInteractions html={html} />;
}
