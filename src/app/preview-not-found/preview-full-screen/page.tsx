import { SystemStatusPage } from '@/components/common/organisms/SystemStatusPage';

/** 전체 화면 404 안내를 표시합니다. (Displays the full-screen 404 notice.) */
export default function FullScreenNotFoundPreview() {
  return <SystemStatusPage status="not-found" fullScreen />;
}
