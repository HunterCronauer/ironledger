import { ExportView } from '../components/export/ExportView';

export function ExportPage() {
  return (
    <div className="px-4 py-4">
      <h2 className="text-xl font-bold text-[var(--color-text-primary)] mb-4 max-w-lg mx-auto">Export</h2>
      <ExportView />
    </div>
  );
}
