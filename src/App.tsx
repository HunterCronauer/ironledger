import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { DataProvider } from './providers/DataProvider';
import { AppShell } from './components/layout/AppShell';
import { DashboardPage } from './pages/DashboardPage';
import { TransactionsPage } from './pages/TransactionsPage';
import { TransactionNewPage } from './pages/TransactionNewPage';
import { TransactionEditPage } from './pages/TransactionEditPage';
import { CategoriesPage } from './pages/CategoriesPage';
import { ExportPage } from './pages/ExportPage';

export default function App() {
  return (
    <BrowserRouter>
      <DataProvider>
        <Routes>
          <Route element={<AppShell />}>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/transactions" element={<TransactionsPage />} />
            <Route path="/transactions/new" element={<TransactionNewPage />} />
            <Route path="/transactions/:id" element={<TransactionEditPage />} />
            <Route path="/categories" element={<CategoriesPage />} />
            <Route path="/export" element={<ExportPage />} />
          </Route>
        </Routes>
        <Toaster
          position="bottom-center"
          toastOptions={{
            style: {
              background: '#1E1E2E',
              color: '#F0F0F5',
              border: '1px solid #2A2A3C',
              borderRadius: '8px',
            },
          }}
        />
      </DataProvider>
    </BrowserRouter>
  );
}
