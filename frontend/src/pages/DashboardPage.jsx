import React from 'react';
import { DashboardLayout } from '../components/dashboard/DashboardLayout';
import { DashboardMain } from '../components/dashboard/DashboardMain';

export function DashboardPage() {
  return (
    <DashboardLayout>
      <DashboardMain />
    </DashboardLayout>
  );
}
