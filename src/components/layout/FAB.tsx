import { Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export function FAB() {
  const navigate = useNavigate();

  return (
    <button
      onClick={() => navigate('/transactions/new')}
      className="fixed bottom-20 right-4 lg:bottom-8 lg:right-8 z-20 w-14 h-14 rounded-full bg-[var(--color-accent)] text-white shadow-lg flex items-center justify-center hover:opacity-90 transition-opacity active:scale-95"
      aria-label="Add transaction"
    >
      <Plus size={24} />
    </button>
  );
}
