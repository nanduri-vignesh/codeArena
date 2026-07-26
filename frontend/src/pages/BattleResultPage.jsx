import React from 'react';
import { DashboardLayout } from '../components/dashboard/DashboardLayout';
import { BattleResultMain } from '../components/results/BattleResultMain';

export function BattleResultPage() {
  return (
    <DashboardLayout>
      <BattleResultMain />
    </DashboardLayout>
  );
}
