import React from 'react';
import { DashboardLayout } from '../components/dashboard/DashboardLayout';
import { AchievementsMain } from '../components/achievements/AchievementsMain';

export function AchievementsPage() {
  return (
    <DashboardLayout>
      <AchievementsMain />
    </DashboardLayout>
  );
}
