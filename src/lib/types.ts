export type TransactionType = 'income' | 'expense';

export interface Category {
  id: string;
  name: string;
  icon: string;
  type: TransactionType;
  isDefault: boolean;
  sortOrder: number;
}

export interface Transaction {
  id: string;
  categoryId: string;
  type: TransactionType;
  amount: number;
  date: string; // YYYY-MM-DD
  note: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface MonthlySummary {
  income: number;
  expenses: number;
  net: number;
  incomeTrend: number;
  expenseTrend: number;
  netTrend: number;
}

export interface TrendDataPoint {
  month: string;
  income: number;
  expense: number;
}

export interface CategoryTotal {
  categoryId: string;
  categoryName: string;
  categoryIcon: string;
  total: number;
}
