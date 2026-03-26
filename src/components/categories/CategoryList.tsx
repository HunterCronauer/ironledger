import { useState } from 'react';
import { useData } from '../../providers/DataProvider';
import { DynamicIcon } from '../ui/DynamicIcon';
import { TransactionType } from '../../lib/types';
import { Trash2 } from 'lucide-react';
import { ConfirmDialog } from '../ui/ConfirmDialog';
import toast from 'react-hot-toast';

export function CategoryList() {
  const { state, deleteCategory } = useData();
  const [tab, setTab] = useState<TransactionType>('expense');
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const categories = state.categories
    .filter(c => c.type === tab)
    .sort((a, b) => a.sortOrder - b.sortOrder);

  const handleDelete = () => {
    if (deleteId) {
      // Check if any transactions use this category
      const used = state.transactions.some(t => t.categoryId === deleteId);
      if (used) {
        toast.error('Cannot delete a category with transactions');
      } else {
        deleteCategory(deleteId);
        toast.success('Category deleted');
      }
      setDeleteId(null);
    }
  };

  return (
    <div>
      <div className="flex gap-2 mb-4">
        {(['expense', 'income'] as const).map(t => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              tab === t
                ? 'bg-[var(--color-accent)] text-white'
                : 'bg-[var(--color-bg-card)] text-[var(--color-text-muted)]'
            }`}
          >
            {t === 'expense' ? 'Expenses' : 'Income'}
          </button>
        ))}
      </div>
      <div className="bg-[var(--color-bg-card)] rounded-xl divide-y divide-[var(--color-border)]">
        {categories.map(cat => (
          <div key={cat.id} className="flex items-center gap-3 px-4 py-3">
            <div className="w-10 h-10 rounded-lg bg-[var(--color-bg-input)] flex items-center justify-center">
              <DynamicIcon name={cat.icon} size={18} className="text-[var(--color-text-muted)]" />
            </div>
            <div className="flex-1">
              <p className="text-sm text-[var(--color-text-primary)]">{cat.name}</p>
              {cat.isDefault && (
                <p className="text-xs text-[var(--color-text-muted)]">Default</p>
              )}
            </div>
            {!cat.isDefault && (
              <button
                onClick={() => setDeleteId(cat.id)}
                className="p-2 text-[var(--color-text-muted)] hover:text-[var(--color-expense)] transition-colors"
                aria-label={`Delete ${cat.name}`}
              >
                <Trash2 size={16} />
              </button>
            )}
          </div>
        ))}
      </div>

      <ConfirmDialog
        open={!!deleteId}
        title="Delete Category"
        message="Remove this custom category? Transactions using it will need to be recategorized."
        onConfirm={handleDelete}
        onCancel={() => setDeleteId(null)}
      />
    </div>
  );
}
