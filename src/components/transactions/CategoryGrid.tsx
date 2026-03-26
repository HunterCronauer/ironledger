import { useData } from '../../providers/DataProvider';
import { DynamicIcon } from '../ui/DynamicIcon';
import { TransactionType } from '../../lib/types';
import { Plus } from 'lucide-react';

interface CategoryGridProps {
  type: TransactionType;
  selected: string | null;
  onSelect: (id: string) => void;
  onAddNew?: () => void;
}

export function CategoryGrid({ type, selected, onSelect, onAddNew }: CategoryGridProps) {
  const { state } = useData();
  const categories = state.categories.filter(c => c.type === type).sort((a, b) => a.sortOrder - b.sortOrder);

  return (
    <div className="grid grid-cols-3 gap-2">
      {categories.map(cat => (
        <button
          key={cat.id}
          type="button"
          onClick={() => onSelect(cat.id)}
          className={`flex flex-col items-center justify-center gap-1.5 p-3 rounded-lg transition-colors ${
            selected === cat.id
              ? 'bg-[var(--color-accent)]/10 border-2 border-[var(--color-accent)]'
              : 'bg-[var(--color-bg-card)] border-2 border-transparent hover:border-[var(--color-border)]'
          }`}
        >
          <DynamicIcon name={cat.icon} size={20} className={
            selected === cat.id ? 'text-[var(--color-accent)]' : 'text-[var(--color-text-muted)]'
          } />
          <span className={`text-[11px] leading-tight text-center ${
            selected === cat.id ? 'text-[var(--color-accent)] font-medium' : 'text-[var(--color-text-muted)]'
          }`}>
            {cat.name}
          </span>
        </button>
      ))}
      {onAddNew && (
        <button
          type="button"
          onClick={onAddNew}
          className="flex flex-col items-center justify-center gap-1.5 p-3 rounded-lg bg-[var(--color-bg-card)] border-2 border-dashed border-[var(--color-border)] hover:border-[var(--color-accent)] transition-colors"
        >
          <Plus size={20} className="text-[var(--color-text-muted)]" />
          <span className="text-[11px] text-[var(--color-text-muted)]">Add New</span>
        </button>
      )}
    </div>
  );
}
