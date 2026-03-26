import { useState, useMemo } from 'react';
import { useData } from '../../providers/DataProvider';
import { exportToCSV } from '../../lib/csv';
import { format, parseISO, startOfMonth, endOfMonth } from 'date-fns';
import { Download, FileSpreadsheet } from 'lucide-react';
import toast from 'react-hot-toast';

export function ExportView() {
  const { state } = useData();
  const { transactions, categories, selectedMonth } = state;

  const [startDate, setStartDate] = useState(format(startOfMonth(selectedMonth), 'yyyy-MM-dd'));
  const [endDate, setEndDate] = useState(format(endOfMonth(selectedMonth), 'yyyy-MM-dd'));

  const filtered = useMemo(() => {
    return transactions.filter(t => {
      return t.date >= startDate && t.date <= endDate;
    });
  }, [transactions, startDate, endDate]);

  const income = filtered.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const expenses = filtered.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);

  const handleExport = () => {
    if (filtered.length === 0) {
      toast.error('No transactions to export');
      return;
    }
    exportToCSV(filtered, categories);
    toast.success(`Exported ${filtered.length} transactions`);
  };

  return (
    <div className="max-w-lg mx-auto space-y-6">
      <div className="bg-[var(--color-bg-card)] rounded-xl p-4 space-y-4">
        <h3 className="text-sm font-medium text-[var(--color-text-muted)] uppercase tracking-wide">
          Date Range
        </h3>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs text-[var(--color-text-muted)] mb-1">From</label>
            <input
              type="date"
              value={startDate}
              onChange={e => setStartDate(e.target.value)}
              className="w-full bg-[var(--color-bg-input)] text-[var(--color-text-primary)] rounded-lg px-3 py-2.5 border border-[var(--color-border)] outline-none focus:border-[var(--color-accent)] text-sm"
            />
          </div>
          <div>
            <label className="block text-xs text-[var(--color-text-muted)] mb-1">To</label>
            <input
              type="date"
              value={endDate}
              onChange={e => setEndDate(e.target.value)}
              className="w-full bg-[var(--color-bg-input)] text-[var(--color-text-primary)] rounded-lg px-3 py-2.5 border border-[var(--color-border)] outline-none focus:border-[var(--color-accent)] text-sm"
            />
          </div>
        </div>
      </div>

      <div className="bg-[var(--color-bg-card)] rounded-xl p-4">
        <h3 className="text-sm font-medium text-[var(--color-text-muted)] uppercase tracking-wide mb-3">
          Preview
        </h3>
        <div className="grid grid-cols-3 gap-3 text-center">
          <div>
            <p className="text-xs text-[var(--color-text-muted)]">Transactions</p>
            <p className="text-lg font-bold text-[var(--color-text-primary)]">{filtered.length}</p>
          </div>
          <div>
            <p className="text-xs text-[var(--color-text-muted)]">Income</p>
            <p className="text-lg font-bold text-[var(--color-income)]">
              ${income.toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </p>
          </div>
          <div>
            <p className="text-xs text-[var(--color-text-muted)]">Expenses</p>
            <p className="text-lg font-bold text-[var(--color-expense)]">
              ${expenses.toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </p>
          </div>
        </div>
      </div>

      <button
        onClick={handleExport}
        className="w-full flex items-center justify-center gap-2 py-3 rounded-lg bg-[var(--color-accent)] text-white font-medium hover:opacity-90 transition-opacity"
      >
        <Download size={18} />
        Download CSV
      </button>
    </div>
  );
}
