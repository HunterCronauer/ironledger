import { FileX } from 'lucide-react';

interface EmptyStateProps {
  title: string;
  message: string;
}

export function EmptyState({ title, message }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
      <FileX size={48} className="text-[var(--color-text-muted)] mb-4 opacity-40" />
      <h3 className="text-lg font-medium text-[var(--color-text-primary)] mb-1">{title}</h3>
      <p className="text-sm text-[var(--color-text-muted)]">{message}</p>
    </div>
  );
}
