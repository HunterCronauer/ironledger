import { useNavigate } from 'react-router-dom';
import { useData } from '../../providers/DataProvider';
import { TransactionRow } from '../transactions/TransactionRow';
import { EmptyState } from '../ui/EmptyState';
import { startOfMonth, endOfMonth, parseISO } from 'date-fns';
import { useMemo } from 'react';

export function RecentTransactions() {
  const navigate = useNavigate();
  const { state } = useData();
  const { transactions, selectedMonth } = state;

  const recent = useMemo(() => {
    const monthStart = startOfMonth(selectedMonth);
    const monthEnd = endOfMonth(selectedMonth);
    return transactions
      .filter(t => {
        const d = parseISO(t.date);
        return d >= monthStart && d <= monthEnd;
      })
      .sort((a, b) => b.date.localeCompare(a.date))
      .slice(0, 5);
  }, [transactions, selectedMonth]);

  return (
    <div className="bg-[var(--color-bg-card)] rounded-xl p-4">
      <h3 className="text-sm font-medium text-[var(--color-text-muted)] uppercase tracking-wide mb-3">
        Recent Transactions
      </h3>
      {recent.length === 0 ? (
        <EmptyState title="No transactions" message="No transactions this month." />
      ) : (
        <div className="space-y-0">
          {recent.map(t => (
            <TransactionRow key={t.id} transaction={t} onClick={() => navigate(`/transactions/${t.id}`)} />
          ))}
        </div>
      )}
      {recent.length > 0 && (
        <button
          onClick={() => navigate('/transactions')}
          className="w-full text-center text-sm text-[var(--color-accent)] font-medium py-3 mt-2 hover:opacity-80 transition-opacity"
        >
          View All →
        </button>
      )}
    </div>
  );
}
