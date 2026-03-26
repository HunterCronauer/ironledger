import { TransactionType } from '../../lib/types';

interface TypeToggleProps {
  value: TransactionType;
  onChange: (type: TransactionType) => void;
}

export function TypeToggle({ value, onChange }: TypeToggleProps) {
  return (
    <div className="flex rounded-lg overflow-hidden border border-[var(--color-border)]">
      <button
        type="button"
        onClick={() => onChange('income')}
        className={`flex-1 py-2.5 text-sm font-medium transition-colors ${
          value === 'income'
            ? 'bg-[var(--color-income)] text-white'
            : 'bg-[var(--color-bg-card)] text-[var(--color-text-muted)]'
        }`}
      >
        Income
      </button>
      <button
        type="button"
        onClick={() => onChange('expense')}
        className={`flex-1 py-2.5 text-sm font-medium transition-colors ${
          value === 'expense'
            ? 'bg-[var(--color-expense)] text-white'
            : 'bg-[var(--color-bg-card)] text-[var(--color-text-muted)]'
        }`}
      >
        Expense
      </button>
    </div>
  );
}
