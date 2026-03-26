import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useData } from '../../providers/DataProvider';
import { Transaction, TransactionType } from '../../lib/types';
import { TypeToggle } from './TypeToggle';
import { AmountInput } from './AmountInput';
import { CategoryGrid } from './CategoryGrid';
import { ConfirmDialog } from '../ui/ConfirmDialog';
import { format } from 'date-fns';
import toast from 'react-hot-toast';

interface TransactionFormProps {
  transaction?: Transaction;
}

export function TransactionForm({ transaction }: TransactionFormProps) {
  const navigate = useNavigate();
  const { addTransaction, updateTransaction, deleteTransaction, getCategoryById } = useData();
  const isEdit = !!transaction;

  const [type, setType] = useState<TransactionType>(transaction?.type ?? 'expense');
  const [amount, setAmount] = useState(transaction ? transaction.amount.toString() : '');
  const [categoryId, setCategoryId] = useState<string | null>(transaction?.categoryId ?? null);
  const [date, setDate] = useState(transaction?.date ?? format(new Date(), 'yyyy-MM-dd'));
  const [note, setNote] = useState(transaction?.note ?? '');
  const [showDelete, setShowDelete] = useState(false);

  const canSave = parseFloat(amount) > 0 && categoryId;

  const handleSave = () => {
    if (!canSave) return;
    const data = {
      categoryId: categoryId!,
      type,
      amount: parseFloat(parseFloat(amount).toFixed(2)),
      date,
      note: note.trim() || null,
    };

    if (isEdit && transaction) {
      updateTransaction({ ...transaction, ...data });
      toast.success('Transaction updated');
    } else {
      addTransaction(data);
      toast.success('Transaction added');
    }
    navigate(-1);
  };

  const handleDelete = () => {
    if (transaction) {
      deleteTransaction(transaction.id);
      toast.success('Transaction deleted');
      navigate('/transactions');
    }
  };

  return (
    <div className="max-w-lg mx-auto px-4 py-4">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] mb-4 transition-colors"
      >
        <ArrowLeft size={18} />
        <span className="text-sm">Back</span>
      </button>

      <h2 className="text-xl font-bold text-[var(--color-text-primary)] mb-6">
        {isEdit ? 'Edit Transaction' : 'New Transaction'}
      </h2>

      <div className="space-y-6">
        <TypeToggle value={type} onChange={setType} />

        <AmountInput value={amount} onChange={setAmount} />

        <div>
          <label className="block text-xs uppercase tracking-wide text-[var(--color-text-muted)] mb-2">
            Category
          </label>
          <CategoryGrid
            type={type}
            selected={categoryId}
            onSelect={setCategoryId}
            onAddNew={() => navigate('/categories')}
          />
        </div>

        <div>
          <label className="block text-xs uppercase tracking-wide text-[var(--color-text-muted)] mb-2">
            Date
          </label>
          <input
            type="date"
            value={date}
            max={format(new Date(), 'yyyy-MM-dd')}
            onChange={e => setDate(e.target.value)}
            className="w-full bg-[var(--color-bg-input)] text-[var(--color-text-primary)] rounded-lg px-4 py-3 border border-[var(--color-border)] outline-none focus:border-[var(--color-accent)] transition-colors"
          />
        </div>

        <div>
          <label className="block text-xs uppercase tracking-wide text-[var(--color-text-muted)] mb-2">
            Note (optional)
          </label>
          <input
            type="text"
            value={note}
            onChange={e => setNote(e.target.value.slice(0, 200))}
            placeholder="Add a note (optional)"
            className="w-full bg-[var(--color-bg-input)] text-[var(--color-text-primary)] rounded-lg px-4 py-3 border border-[var(--color-border)] outline-none focus:border-[var(--color-accent)] transition-colors placeholder:text-[var(--color-text-muted)]/50"
          />
        </div>

        <button
          onClick={handleSave}
          disabled={!canSave}
          className="w-full py-3 rounded-lg bg-[var(--color-accent)] text-white font-medium disabled:opacity-40 disabled:cursor-not-allowed hover:opacity-90 transition-opacity"
        >
          Save Transaction
        </button>

        {isEdit && (
          <button
            onClick={() => setShowDelete(true)}
            className="w-full py-3 rounded-lg border border-[var(--color-expense)] text-[var(--color-expense)] font-medium hover:bg-[var(--color-expense)]/10 transition-colors"
          >
            Delete Transaction
          </button>
        )}
      </div>

      <ConfirmDialog
        open={showDelete}
        title="Delete Transaction"
        message="This action cannot be undone. Are you sure?"
        onConfirm={handleDelete}
        onCancel={() => setShowDelete(false)}
      />
    </div>
  );
}
