import React from 'react';
import { DashboardLayout } from '../components/dashboard/DashboardLayout';
import { NotificationsMain } from '../components/notifications/NotificationsMain';

export function NotificationsPage() {
  return (
    <DashboardLayout>
      <NotificationsMain />
    </DashboardLayout>
  );
}
