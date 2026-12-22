import { useReducer, useEffect } from 'react';
import initialTransactions from '../data/transactions.js';
import { TransactionContext } from './TransactionContext.js';
import transactionReducer from './transactionReducer.js';

const STORAGE_KEY = 'expenseTrackerData';

function loadTransactions() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : initialTransactions;
  } catch (error) {
    console.warn('Could not load transactions:', error);
    return initialTransactions;
  }
}

function TransactionProvider({ children }) {
  const [state, dispatch] = useReducer(
    transactionReducer,
    undefined,
    loadTransactions
  );

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (error) {
      console.warn('Could not save transactions:', error);
    }
  }, [state]);

  return (
    <TransactionContext.Provider value={{ state, dispatch }}>
      {children}
    </TransactionContext.Provider>
  );
}

export default TransactionProvider;
