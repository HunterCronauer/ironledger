import { TransactionList } from '../components/transactions/TransactionList';
import { MonthSelector } from '../components/ui/MonthSelector';

export function TransactionsPage() {
  return (
    <div className="px-4 py-4 max-w-2xl mx-auto">
      <div className="hidden lg:block mb-4">
        <MonthSelector />
      </div>
      <h2 className="text-xl font-bold text-[var(--color-text-primary)] mb-4">Transactions</h2>
      <TransactionList />
    </div>
  );
}
