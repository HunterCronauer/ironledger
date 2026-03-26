import { Outlet, useLocation } from 'react-router-dom';
import { TopBar } from './TopBar';
import { Sidebar } from './Sidebar';
import { BottomNav } from './BottomNav';
import { FAB } from './FAB';

const FAB_ROUTES = ['/', '/transactions'];

export function AppShell() {
  const location = useLocation();
  const showFAB = FAB_ROUTES.includes(location.pathname);

  return (
    <div className="flex min-h-screen bg-[var(--color-bg-primary)]">
      <Sidebar />
      <div className="flex-1 flex flex-col min-h-screen">
        <div className="lg:hidden">
          <TopBar />
        </div>
        <div className="hidden lg:block sticky top-0 z-30 bg-[var(--color-bg-primary)] border-b border-[var(--color-border)]">
          <div className="px-6">
            <div className="flex items-center justify-between py-2">
              <div />
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[var(--color-income)]" title="Data stored locally" />
                <span className="text-xs text-[var(--color-text-muted)]">Local</span>
              </div>
            </div>
            <div className="flex items-center justify-center">
              <div className="py-1">
                <span className="text-sm text-[var(--color-text-muted)]">
                  {/* MonthSelector is in the content area on desktop */}
                </span>
              </div>
            </div>
          </div>
        </div>
        <main className="flex-1 pb-20 lg:pb-8">
          <Outlet />
        </main>
        <BottomNav />
        {showFAB && <FAB />}
      </div>
    </div>
  );
}
