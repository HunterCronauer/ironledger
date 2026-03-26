import { SummaryCard } from '../components/dashboard/SummaryCard';
import { TrendChart } from '../components/dashboard/TrendChart';
import { RecentTransactions } from '../components/dashboard/RecentTransactions';
import { TopCategories } from '../components/dashboard/TopCategories';
import { useMonthlySummary } from '../hooks/useMonthlySummary';
import { MonthSelector } from '../components/ui/MonthSelector';

export function DashboardPage() {
  const summary = useMonthlySummary();

  return (
    <div className="px-4 py-4 max-w-6xl mx-auto">
      <div className="hidden lg:block mb-4">
        <MonthSelector />
      </div>

      {/* Summary Cards */}
      <div className="flex gap-3 mb-4 overflow-x-auto pb-1">
        <SummaryCard title="Income" amount={summary.income} trend={summary.incomeTrend} color="green" />
        <SummaryCard title="Expenses" amount={summary.expenses} trend={summary.expenseTrend} color="red" />
        <SummaryCard title="Net" amount={summary.net} trend={summary.netTrend} color="neutral" />
      </div>

      {/* Trend Chart */}
      <div className="mb-4">
        <TrendChart />
      </div>

      {/* Desktop: side by side. Mobile: stacked */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <RecentTransactions />
        <TopCategories />
      </div>
    </div>
  );
}
