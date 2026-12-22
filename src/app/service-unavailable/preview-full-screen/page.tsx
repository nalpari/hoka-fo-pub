import { SystemStatusPage } from '@/components/common/organisms/SystemStatusPage';

/** 전체 화면 서비스 이용 불가 안내를 표시합니다. (Displays the full-screen service unavailable notice.) */
export default function FullScreenServiceUnavailablePreview() {
  return <SystemStatusPage status="unavailable" fullScreen />;
}
