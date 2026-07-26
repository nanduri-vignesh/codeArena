import React, { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import { ToastProvider } from './context/ToastContext';
import { HelpModal } from './components/ui/HelpModal';
import { LoadingSpinner } from './components/ui/Loading';

// Lazy loading route pages for performance optimization
const LandingPage = lazy(() =>
  import('./components/landing/LandingPage').then((m) => ({ default: m.LandingPage }))
);
const LoginPage = lazy(() =>
  import('./pages/LoginPage').then((m) => ({ default: m.LoginPage }))
);
const RegisterPage = lazy(() =>
  import('./pages/RegisterPage').then((m) => ({ default: m.RegisterPage }))
);
const DashboardPage = lazy(() =>
  import('./pages/DashboardPage').then((m) => ({ default: m.DashboardPage }))
);
const BattleArenaPage = lazy(() =>
  import('./pages/BattleArenaPage').then((m) => ({ default: m.BattleArenaPage }))
);
const BattleResultPage = lazy(() =>
  import('./pages/BattleResultPage').then((m) => ({ default: m.BattleResultPage }))
);
const AchievementsPage = lazy(() =>
  import('./pages/AchievementsPage').then((m) => ({ default: m.AchievementsPage }))
);
const DailyChallengesPage = lazy(() =>
  import('./pages/DailyChallengesPage').then((m) => ({ default: m.DailyChallengesPage }))
);
const NotificationsPage = lazy(() =>
  import('./pages/NotificationsPage').then((m) => ({ default: m.NotificationsPage }))
);
const LeaderboardPage = lazy(() =>
  import('./pages/LeaderboardPage').then((m) => ({ default: m.LeaderboardPage }))
);
const PlayerProfilePage = lazy(() =>
  import('./pages/PlayerProfilePage').then((m) => ({ default: m.PlayerProfilePage }))
);
const SettingsPage = lazy(() =>
  import('./pages/SettingsPage').then((m) => ({ default: m.SettingsPage }))
);
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))
);

export default function App() {
  return (
    <ToastProvider>
      <Suspense
        fallback={
          <div className="min-h-screen flex items-center justify-center bg-bg-base">
            <LoadingSpinner size="lg" label="Loading Code Arena..." />
          </div>
        }
      >
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/arena" element={<BattleArenaPage />} />
          <Route path="/battle-result" element={<BattleResultPage />} />
          <Route path="/achievements" element={<AchievementsPage />} />
          <Route path="/daily-challenges" element={<DailyChallengesPage />} />
          <Route path="/notifications" element={<NotificationsPage />} />
          <Route path="/leaderboard" element={<LeaderboardPage />} />
          <Route path="/profile" element={<PlayerProfilePage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>

      {/* Global Floating Help & Guide Trigger */}
      <HelpModal />
    </ToastProvider>
  );
}
