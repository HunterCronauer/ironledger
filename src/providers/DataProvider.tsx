import React, { createContext, useContext, useReducer, useEffect, useCallback } from 'react';
import { Transaction, Category, TransactionType } from '../lib/types';
import { initializeStore, saveTransactions, saveCategories } from '../lib/store';
import { v4 as uuidv4 } from 'uuid';

interface DataState {
  transactions: Transaction[];
  categories: Category[];
  selectedMonth: Date; // first day of the selected month
}

type DataAction =
  | { type: 'SET_MONTH'; payload: Date }
  | { type: 'ADD_TRANSACTION'; payload: Transaction }
  | { type: 'UPDATE_TRANSACTION'; payload: Transaction }
  | { type: 'DELETE_TRANSACTION'; payload: string }
  | { type: 'ADD_CATEGORY'; payload: Category }
  | { type: 'UPDATE_CATEGORY'; payload: Category }
  | { type: 'DELETE_CATEGORY'; payload: string };

function reducer(state: DataState, action: DataAction): DataState {
  switch (action.type) {
    case 'SET_MONTH':
      return { ...state, selectedMonth: action.payload };
    case 'ADD_TRANSACTION': {
      const transactions = [action.payload, ...state.transactions];
      saveTransactions(transactions);
      return { ...state, transactions };
    }
    case 'UPDATE_TRANSACTION': {
      const transactions = state.transactions.map(t =>
        t.id === action.payload.id ? action.payload : t
      );
      saveTransactions(transactions);
      return { ...state, transactions };
    }
    case 'DELETE_TRANSACTION': {
      const transactions = state.transactions.filter(t => t.id !== action.payload);
      saveTransactions(transactions);
      return { ...state, transactions };
    }
    case 'ADD_CATEGORY': {
      const categories = [...state.categories, action.payload];
      saveCategories(categories);
      return { ...state, categories };
    }
    case 'UPDATE_CATEGORY': {
      const categories = state.categories.map(c =>
        c.id === action.payload.id ? action.payload : c
      );
      saveCategories(categories);
      return { ...state, categories };
    }
    case 'DELETE_CATEGORY': {
      const categories = state.categories.filter(c => c.id !== action.payload);
      saveCategories(categories);
      return { ...state, categories };
    }
    default:
      return state;
  }
}

interface DataContextType {
  state: DataState;
  setMonth: (date: Date) => void;
  addTransaction: (data: Omit<Transaction, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateTransaction: (transaction: Transaction) => void;
  deleteTransaction: (id: string) => void;
  addCategory: (data: Omit<Category, 'id'>) => void;
  updateCategory: (category: Category) => void;
  deleteCategory: (id: string) => void;
  getCategoryById: (id: string) => Category | undefined;
}

const DataContext = createContext<DataContextType | null>(null);

export function DataProvider({ children }: { children: React.ReactNode }) {
  const initial = initializeStore();
  const now = new Date();
  
  const [state, dispatch] = useReducer(reducer, {
    transactions: initial.transactions,
    categories: initial.categories,
    selectedMonth: new Date(now.getFullYear(), now.getMonth(), 1),
  });

  const setMonth = useCallback((date: Date) => {
    dispatch({ type: 'SET_MONTH', payload: date });
  }, []);

  const addTransaction = useCallback((data: Omit<Transaction, 'id' | 'createdAt' | 'updatedAt'>) => {
    const now = new Date().toISOString();
    dispatch({
      type: 'ADD_TRANSACTION',
      payload: { ...data, id: uuidv4(), createdAt: now, updatedAt: now },
    });
  }, []);

  const updateTransaction = useCallback((transaction: Transaction) => {
    dispatch({
      type: 'UPDATE_TRANSACTION',
      payload: { ...transaction, updatedAt: new Date().toISOString() },
    });
  }, []);

  const deleteTransaction = useCallback((id: string) => {
    dispatch({ type: 'DELETE_TRANSACTION', payload: id });
  }, []);

  const addCategory = useCallback((data: Omit<Category, 'id'>) => {
    dispatch({
      type: 'ADD_CATEGORY',
      payload: { ...data, id: uuidv4() },
    });
  }, []);

  const updateCategory = useCallback((category: Category) => {
    dispatch({ type: 'UPDATE_CATEGORY', payload: category });
  }, []);

  const deleteCategory = useCallback((id: string) => {
    dispatch({ type: 'DELETE_CATEGORY', payload: id });
  }, []);

  const getCategoryById = useCallback((id: string) => {
    return state.categories.find(c => c.id === id);
  }, [state.categories]);

  return (
    <DataContext.Provider value={{
      state,
      setMonth,
      addTransaction,
      updateTransaction,
      deleteTransaction,
      addCategory,
      updateCategory,
      deleteCategory,
      getCategoryById,
    }}>
      {children}
    </DataContext.Provider>
  );
}

export function useData(): DataContextType {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error('useData must be used within DataProvider');
  return ctx;
}
