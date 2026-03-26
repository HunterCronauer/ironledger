import { useMemo } from 'react';
import { useData } from '../providers/DataProvider';
import { format, subMonths, startOfMonth, endOfMonth, parseISO } from 'date-fns';
import { MonthlySummary } from '../lib/types';

export function useMonthlySummary(): MonthlySummary {
  const { state } = useData();
  const { transactions, selectedMonth } = state;

  return useMemo(() => {
    const monthStart = startOfMonth(selectedMonth);
    const monthEnd = endOfMonth(selectedMonth);
    const prevMonthStart = startOfMonth(subMonths(selectedMonth, 1));
    const prevMonthEnd = endOfMonth(subMonths(selectedMonth, 1));

    const currentTxns = transactions.filter(t => {
      const d = parseISO(t.date);
      return d >= monthStart && d <= monthEnd;
    });

    const prevTxns = transactions.filter(t => {
      const d = parseISO(t.date);
      return d >= prevMonthStart && d <= prevMonthEnd;
    });

    const income = currentTxns.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
    const expenses = currentTxns.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
    const net = income - expenses;

    const prevIncome = prevTxns.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
    const prevExpenses = prevTxns.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
    const prevNet = prevIncome - prevExpenses;

    const trend = (curr: number, prev: number) => {
      if (prev === 0) return curr > 0 ? 100 : 0;
      return Math.round(((curr - prev) / prev) * 100);
    };

    return {
      income,
      expenses,
      net,
      incomeTrend: trend(income, prevIncome),
      expenseTrend: trend(expenses, prevExpenses),
      netTrend: trend(net, prevNet),
    };
  }, [transactions, selectedMonth]);
}
