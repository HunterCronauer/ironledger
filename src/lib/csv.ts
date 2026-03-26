import { Transaction, Category } from './types';
import { format, parseISO } from 'date-fns';

export function exportToCSV(transactions: Transaction[], categories: Category[]): void {
  const categoryMap = new Map(categories.map(c => [c.id, c]));
  
  const header = 'Date,Type,Category,Amount,Note';
  const rows = transactions
    .sort((a, b) => a.date.localeCompare(b.date))
    .map(t => {
      const cat = categoryMap.get(t.categoryId);
      const date = format(parseISO(t.date), 'yyyy-MM-dd');
      const type = t.type === 'income' ? 'Income' : 'Expense';
      const category = cat?.name ?? 'Unknown';
      const amount = t.type === 'income' ? t.amount.toFixed(2) : `-${t.amount.toFixed(2)}`;
      const note = t.note ? `"${t.note.replace(/"/g, '""')}"` : '';
      return `${date},${type},${category},${amount},${note}`;
    });

  const csv = [header, ...rows].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `ironledger-export-${format(new Date(), 'yyyy-MM-dd')}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
