import { useMemo } from 'react';
import { useData } from '../providers/DataProvider';
import { startOfMonth, endOfMonth, parseISO } from 'date-fns';
import { CategoryTotal } from '../lib/types';

export function useTopCategories(limit = 5): CategoryTotal[] {
  const { state } = useData();
  const { transactions, categories, selectedMonth } = state;

  return useMemo(() => {
    const monthStart = startOfMonth(selectedMonth);
    const monthEnd = endOfMonth(selectedMonth);

    const expenseTxns = transactions.filter(t => {
      const d = parseISO(t.date);
      return t.type === 'expense' && d >= monthStart && d <= monthEnd;
    });

    const totals = new Map<string, number>();
    expenseTxns.forEach(t => {
      totals.set(t.categoryId, (totals.get(t.categoryId) ?? 0) + t.amount);
    });

    const categoryMap = new Map(categories.map(c => [c.id, c]));

    return Array.from(totals.entries())
      .map(([catId, total]) => {
        const cat = categoryMap.get(catId);
        return {
          categoryId: catId,
          categoryName: cat?.name ?? 'Unknown',
          categoryIcon: cat?.icon ?? 'Package',
          total,
        };
      })
      .sort((a, b) => b.total - a.total)
      .slice(0, limit);
  }, [transactions, categories, selectedMonth, limit]);
}
