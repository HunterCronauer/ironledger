import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface SummaryCardProps {
  title: string;
  amount: number;
  trend: number;
  color: 'green' | 'red' | 'neutral';
}

function formatAmount(amount: number): string {
  if (Math.abs(amount) >= 1000) {
    return `$${(amount / 1000).toFixed(1)}K`;
  }
  return `$${amount.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`;
}

export function SummaryCard({ title, amount, trend, color }: SummaryCardProps) {
  const colorClasses = {
    green: 'text-[var(--color-income)]',
    red: 'text-[var(--color-expense)]',
    neutral: 'text-[var(--color-accent)]',
  };

  const amountColor = color === 'neutral'
    ? amount >= 0 ? 'text-[var(--color-income)]' : 'text-[var(--color-expense)]'
    : colorClasses[color];

  return (
    <div className="bg-[var(--color-bg-card)] rounded-xl p-4 flex-1 min-w-[100px]">
      <p className="text-xs uppercase tracking-wide text-[var(--color-text-muted)] mb-1">{title}</p>
      <p className={`text-2xl font-bold ${amountColor}`}>
        {color === 'neutral' && amount < 0 ? '-' : ''}
        ${Math.abs(amount).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
      </p>
      <div className="flex items-center gap-1 mt-2">
        {trend > 0 ? (
          <TrendingUp size={14} className={trend > 0 && color === 'red' ? 'text-[var(--color-expense)]' : 'text-[var(--color-income)]'} />
        ) : trend < 0 ? (
          <TrendingDown size={14} className={trend < 0 && color === 'green' ? 'text-[var(--color-expense)]' : 'text-[var(--color-text-muted)]'} />
        ) : (
          <Minus size={14} className="text-[var(--color-text-muted)]" />
        )}
        <span className="text-xs text-[var(--color-text-muted)]">
          {trend > 0 ? '+' : ''}{trend}% vs prev
        </span>
      </div>
    </div>
  );
}
