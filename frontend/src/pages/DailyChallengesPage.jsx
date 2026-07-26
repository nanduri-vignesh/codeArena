import React from 'react';
import { DashboardLayout } from '../components/dashboard/DashboardLayout';
import { DailyChallengesMain } from '../components/challenges/DailyChallengesMain';

export function DailyChallengesPage() {
  return (
    <DashboardLayout>
      <DailyChallengesMain />
    </DashboardLayout>
  );
}
