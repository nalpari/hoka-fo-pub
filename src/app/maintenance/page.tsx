import { SystemStatusPage } from '@/components/common/organisms/SystemStatusPage';

import { maintenanceNotice } from './maintenance.data';

/** 서비스 점검 안내 화면을 표시합니다 (Displays the maintenance page composition). */
export default function MaintenancePage() {
  return <SystemStatusPage status="maintenance" maintenance={maintenanceNotice} />;
}
