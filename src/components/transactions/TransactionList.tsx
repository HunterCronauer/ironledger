import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useData } from '../../providers/DataProvider';
import { TransactionRow } from './TransactionRow';
import { EmptyState } from '../ui/EmptyState';
import { startOfMonth, endOfMonth, parseISO } from 'date-fns';
import { TransactionType } from '../../lib/types';

export function TransactionList() {
  const navigate = useNavigate();
  const { state } = useData();
  const { transactions, selectedMonth } = state;
  const [filterType, setFilterType] = useState<TransactionType | 'all'>('all');

  const filtered = useMemo(() => {
    const monthStart = startOfMonth(selectedMonth);
    const monthEnd = endOfMonth(selectedMonth);
    return transactions
      .filter(t => {
        const d = parseISO(t.date);
        if (d < monthStart || d > monthEnd) return false;
        if (filterType !== 'all' && t.type !== filterType) return false;
        return true;
      })
      .sort((a, b) => b.date.localeCompare(a.date));
  }, [transactions, selectedMonth, filterType]);

  return (
    <div>
      <div className="flex gap-2 mb-4">
        {(['all', 'income', 'expense'] as const).map(f => (
          <button
            key={f}
            onClick={() => setFilterType(f)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              filterType === f
                ? 'bg-[var(--color-accent)] text-white'
                : 'bg-[var(--color-bg-card)] text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)]'
            }`}
          >
            {f === 'all' ? 'All' : f === 'income' ? 'Income' : 'Expenses'}
          </button>
        ))}
      </div>
      {filtered.length === 0 ? (
        <EmptyState title="No transactions" message="No matching transactions for this month." />
      ) : (
        <div className="bg-[var(--color-bg-card)] rounded-xl p-2">
          {filtered.map(t => (
            <TransactionRow
              key={t.id}
              transaction={t}
              onClick={() => navigate(`/transactions/${t.id}`)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
