import { useParams, Navigate } from 'react-router-dom';
import { useData } from '../providers/DataProvider';
import { TransactionForm } from '../components/transactions/TransactionForm';

export function TransactionEditPage() {
  const { id } = useParams<{ id: string }>();
  const { state } = useData();
  const transaction = state.transactions.find(t => t.id === id);

  if (!transaction) {
    return <Navigate to="/transactions" replace />;
  }

  return <TransactionForm transaction={transaction} />;
}
