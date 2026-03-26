import { useTopCategories } from '../../hooks/useTopCategories';
import { DynamicIcon } from '../ui/DynamicIcon';

export function TopCategories() {
  const categories = useTopCategories(5);

  const maxTotal = categories.length > 0 ? categories[0].total : 0;

  return (
    <div className="bg-[var(--color-bg-card)] rounded-xl p-4">
      <h3 className="text-sm font-medium text-[var(--color-text-muted)] uppercase tracking-wide mb-4">
        Top Spending Categories
      </h3>
      {categories.length === 0 ? (
        <p className="text-sm text-[var(--color-text-muted)] py-4 text-center">No expenses this month.</p>
      ) : (
        <div className="space-y-3">
          {categories.map(cat => (
            <div key={cat.categoryId} className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-[var(--color-bg-input)] flex items-center justify-center shrink-0">
                <DynamicIcon name={cat.categoryIcon} size={16} className="text-[var(--color-text-muted)]" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-sm text-[var(--color-text-primary)] truncate">{cat.categoryName}</span>
                  <span className="text-sm font-medium text-[var(--color-expense)] ml-2">
                    ${cat.total.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </span>
                </div>
                <div className="h-1.5 bg-[var(--color-bg-input)] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[var(--color-expense)] rounded-full opacity-70"
                    style={{ width: maxTotal > 0 ? `${(cat.total / maxTotal) * 100}%` : '0%' }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
