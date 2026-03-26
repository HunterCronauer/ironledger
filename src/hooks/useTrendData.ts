import { useMemo } from 'react';
import { useData } from '../providers/DataProvider';
import { format, subMonths, startOfMonth, endOfMonth, parseISO } from 'date-fns';
import { TrendDataPoint } from '../lib/types';

export function useTrendData(): TrendDataPoint[] {
  const { state } = useData();
  const { transactions, selectedMonth } = state;

  return useMemo(() => {
    const points: TrendDataPoint[] = [];
    
    for (let i = 5; i >= 0; i--) {
      const month = subMonths(selectedMonth, i);
      const monthStart = startOfMonth(month);
      const monthEnd = endOfMonth(month);
      const label = format(month, 'MMM');
      
      const monthTxns = transactions.filter(t => {
        const d = parseISO(t.date);
        return d >= monthStart && d <= monthEnd;
      });

      points.push({
        month: label,
        income: monthTxns.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0),
        expense: monthTxns.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0),
      });
    }

    return points;
  }, [transactions, selectedMonth]);
}
