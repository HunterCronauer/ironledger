import { Transaction } from '../../lib/types';
import { useData } from '../../providers/DataProvider';
import { DynamicIcon } from '../ui/DynamicIcon';
import { format, parseISO } from 'date-fns';

interface TransactionRowProps {
  transaction: Transaction;
  onClick?: () => void;
}

export function TransactionRow({ transaction, onClick }: TransactionRowProps) {
  const { getCategoryById } = useData();
  const category = getCategoryById(transaction.categoryId);

  return (
    <button
      onClick={onClick}
      className="w-full flex items-center gap-3 py-3 px-1 hover:bg-[var(--color-bg-input)]/50 transition-colors rounded-lg text-left"
    >
      <div className="w-10 h-10 rounded-full bg-[var(--color-bg-input)] flex items-center justify-center shrink-0">
        <DynamicIcon name={category?.icon ?? 'Package'} size={18} className="text-[var(--color-text-muted)]" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm text-[var(--color-text-primary)] truncate">
          {category?.name ?? 'Unknown'}
        </p>
        <p className="text-xs text-[var(--color-text-muted)]">
          {format(parseISO(transaction.date), 'MMM d, yyyy')}
          {transaction.note ? ` · ${transaction.note}` : ''}
        </p>
      </div>
      <span className={`text-sm font-bold shrink-0 ${
        transaction.type === 'income' ? 'text-[var(--color-income)]' : 'text-[var(--color-expense)]'
      }`}>
        {transaction.type === 'income' ? '+' : '-'}${transaction.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
      </span>
    </button>
  );
}
