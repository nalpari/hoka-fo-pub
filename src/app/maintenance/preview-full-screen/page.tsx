import { SystemStatusPage } from '@/components/common/organisms/SystemStatusPage';

import { fullScreenMaintenanceNotice } from '@/app/maintenance/maintenance.data';

/** 전체 화면 시스템 점검 안내를 표시합니다. (Displays the full-screen maintenance notice.) */
export default function FullScreenMaintenancePreview() {
  return (
    <SystemStatusPage status="maintenance" maintenance={fullScreenMaintenanceNotice} fullScreen />
  );
}
