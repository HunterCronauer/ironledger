import { Transaction, Category } from './types';
import { DEFAULT_CATEGORIES, DEMO_TRANSACTIONS } from './constants';

const TRANSACTIONS_KEY = 'ironledger_transactions';
const CATEGORIES_KEY = 'ironledger_categories';
const INITIALIZED_KEY = 'ironledger_initialized';

function loadJSON<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (raw) return JSON.parse(raw);
  } catch {
    // corrupted data, reset
  }
  return fallback;
}

function saveJSON<T>(key: string, data: T): void {
  localStorage.setItem(key, JSON.stringify(data));
}

export function initializeStore(): { transactions: Transaction[]; categories: Category[] } {
  const initialized = localStorage.getItem(INITIALIZED_KEY);
  
  if (!initialized) {
    // First load: seed with demo data
    saveJSON(TRANSACTIONS_KEY, DEMO_TRANSACTIONS);
    saveJSON(CATEGORIES_KEY, DEFAULT_CATEGORIES);
    localStorage.setItem(INITIALIZED_KEY, 'true');
    return { transactions: [...DEMO_TRANSACTIONS], categories: [...DEFAULT_CATEGORIES] };
  }

  return {
    transactions: loadJSON<Transaction[]>(TRANSACTIONS_KEY, []),
    categories: loadJSON<Category[]>(CATEGORIES_KEY, DEFAULT_CATEGORIES),
  };
}

export function saveTransactions(transactions: Transaction[]): void {
  saveJSON(TRANSACTIONS_KEY, transactions);
}

export function saveCategories(categories: Category[]): void {
  saveJSON(CATEGORIES_KEY, categories);
}
