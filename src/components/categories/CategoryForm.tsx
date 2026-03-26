import { useState } from 'react';
import { useData } from '../../providers/DataProvider';
import { TransactionType } from '../../lib/types';
import { DynamicIcon } from '../ui/DynamicIcon';
import { AVAILABLE_ICONS } from '../../lib/constants';
import toast from 'react-hot-toast';

interface CategoryFormProps {
  onDone: () => void;
}

export function CategoryForm({ onDone }: CategoryFormProps) {
  const { addCategory, state } = useData();
  const [name, setName] = useState('');
  const [icon, setIcon] = useState('Package');
  const [type, setType] = useState<TransactionType>('expense');

  const handleSubmit = () => {
    const trimmed = name.trim();
    if (!trimmed) {
      toast.error('Category name is required');
      return;
    }
    const exists = state.categories.some(c => c.name.toLowerCase() === trimmed.toLowerCase() && c.type === type);
    if (exists) {
      toast.error('Category already exists');
      return;
    }
    const maxOrder = Math.max(0, ...state.categories.filter(c => c.type === type).map(c => c.sortOrder));
    addCategory({
      name: trimmed,
      icon,
      type,
      isDefault: false,
      sortOrder: maxOrder + 1,
    });
    toast.success('Category added');
    onDone();
  };

  return (
    <div className="bg-[var(--color-bg-card)] rounded-xl p-4 space-y-4">
      <h3 className="text-sm font-medium text-[var(--color-text-primary)]">New Category</h3>

      <div className="flex gap-2">
        {(['expense', 'income'] as const).map(t => (
          <button
            key={t}
            type="button"
            onClick={() => setType(t)}
            className={`flex-1 py-2 rounded-lg text-xs font-medium transition-colors ${
              type === t
                ? t === 'expense' ? 'bg-[var(--color-expense)] text-white' : 'bg-[var(--color-income)] text-white'
                : 'bg-[var(--color-bg-input)] text-[var(--color-text-muted)]'
            }`}
          >
            {t === 'expense' ? 'Expense' : 'Income'}
          </button>
        ))}
      </div>

      <input
        type="text"
        value={name}
        onChange={e => setName(e.target.value.slice(0, 50))}
        placeholder="Category name"
        className="w-full bg-[var(--color-bg-input)] text-[var(--color-text-primary)] rounded-lg px-4 py-3 border border-[var(--color-border)] outline-none focus:border-[var(--color-accent)] placeholder:text-[var(--color-text-muted)]/50"
      />

      <div>
        <label className="block text-xs uppercase tracking-wide text-[var(--color-text-muted)] mb-2">
          Icon
        </label>
        <div className="grid grid-cols-6 gap-2 max-h-48 overflow-y-auto">
          {AVAILABLE_ICONS.map(ic => (
            <button
              key={ic}
              type="button"
              onClick={() => setIcon(ic)}
              className={`p-2.5 rounded-lg flex items-center justify-center transition-colors ${
                icon === ic
                  ? 'bg-[var(--color-accent)]/10 border-2 border-[var(--color-accent)]'
                  : 'bg-[var(--color-bg-input)] border-2 border-transparent'
              }`}
            >
              <DynamicIcon name={ic} size={18} className={
                icon === ic ? 'text-[var(--color-accent)]' : 'text-[var(--color-text-muted)]'
              } />
            </button>
          ))}
        </div>
      </div>

      <div className="flex gap-3">
        <button
          onClick={onDone}
          className="flex-1 py-2.5 rounded-lg border border-[var(--color-border)] text-[var(--color-text-primary)] font-medium hover:bg-[var(--color-bg-input)] transition-colors text-sm"
        >
          Cancel
        </button>
        <button
          onClick={handleSubmit}
          className="flex-1 py-2.5 rounded-lg bg-[var(--color-accent)] text-white font-medium hover:opacity-90 transition-opacity text-sm"
        >
          Add Category
        </button>
      </div>
    </div>
  );
}
