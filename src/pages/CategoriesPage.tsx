import { useState } from 'react';
import { CategoryList } from '../components/categories/CategoryList';
import { CategoryForm } from '../components/categories/CategoryForm';
import { Plus } from 'lucide-react';

export function CategoriesPage() {
  const [showForm, setShowForm] = useState(false);

  return (
    <div className="px-4 py-4 max-w-2xl mx-auto">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-[var(--color-text-primary)]">Categories</h2>
        {!showForm && (
          <button
            onClick={() => setShowForm(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--color-accent)] text-white text-xs font-medium hover:opacity-90 transition-opacity"
          >
            <Plus size={14} />
            New
          </button>
        )}
      </div>
      {showForm && (
        <div className="mb-4">
          <CategoryForm onDone={() => setShowForm(false)} />
        </div>
      )}
      <CategoryList />
    </div>
  );
}
