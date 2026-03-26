import { MonthSelector } from '../ui/MonthSelector';

export function TopBar() {
  return (
    <header className="sticky top-0 z-30 bg-[var(--color-bg-primary)] border-b border-[var(--color-border)]">
      <div className="flex items-center justify-between px-4 py-2">
        <h1 className="text-lg font-bold text-[var(--color-accent)]">IronLedger</h1>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[var(--color-income)]" title="Data stored locally" />
          <span className="text-xs text-[var(--color-text-muted)]">Local</span>
        </div>
      </div>
      <MonthSelector />
    </header>
  );
}
