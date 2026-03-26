import { ChevronLeft, ChevronRight } from 'lucide-react';
import { format, addMonths, subMonths } from 'date-fns';
import { useData } from '../../providers/DataProvider';

export function MonthSelector() {
  const { state, setMonth } = useData();
  const { selectedMonth } = state;

  return (
    <div className="flex items-center justify-center gap-4 py-3">
      <button
        onClick={() => setMonth(subMonths(selectedMonth, 1))}
        className="p-2 rounded-lg hover:bg-[var(--color-bg-input)] text-[var(--color-text-muted)] transition-colors"
        aria-label="Previous month"
      >
        <ChevronLeft size={20} />
      </button>
      <span className="text-[var(--color-text-primary)] font-medium text-base min-w-[140px] text-center">
        {format(selectedMonth, 'MMMM yyyy')}
      </span>
      <button
        onClick={() => setMonth(addMonths(selectedMonth, 1))}
        className="p-2 rounded-lg hover:bg-[var(--color-bg-input)] text-[var(--color-text-muted)] transition-colors"
        aria-label="Next month"
      >
        <ChevronRight size={20} />
      </button>
    </div>
  );
}
