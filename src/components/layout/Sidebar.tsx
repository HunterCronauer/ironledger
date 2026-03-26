import { NavLink } from 'react-router-dom';
import { BarChart3, List, Tag, Download } from 'lucide-react';

const navItems = [
  { to: '/', icon: BarChart3, label: 'Dashboard' },
  { to: '/transactions', icon: List, label: 'Transactions' },
  { to: '/categories', icon: Tag, label: 'Categories' },
  { to: '/export', icon: Download, label: 'Export' },
];

export function Sidebar() {
  return (
    <aside className="hidden lg:flex flex-col w-60 bg-[var(--color-bg-card)] border-r border-[var(--color-border)] h-screen sticky top-0">
      <div className="p-6 border-b border-[var(--color-border)]">
        <h1 className="text-xl font-bold text-[var(--color-accent)]">IronLedger</h1>
        <p className="text-xs text-[var(--color-text-muted)] mt-1">Your books. No bull.</p>
      </div>
      <nav className="flex-1 py-4">
        {navItems.map(item => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            className={({ isActive }) =>
              `flex items-center gap-3 px-6 py-3 text-sm font-medium transition-colors ${
                isActive
                  ? 'text-[var(--color-accent)] bg-[var(--color-accent)]/10 border-r-2 border-[var(--color-accent)]'
                  : 'text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-bg-input)]'
              }`
            }
          >
            <item.icon size={18} />
            {item.label}
          </NavLink>
        ))}
      </nav>
      <div className="p-6 border-t border-[var(--color-border)]">
        <p className="text-xs text-[var(--color-text-muted)]">Birch Creek Landscaping</p>
        <p className="text-xs text-[var(--color-text-muted)] opacity-60">Demo Mode</p>
      </div>
    </aside>
  );
}
