import { createContext, useReducer, useEffect } from 'react';
import initialTransactions from '../data/transactions.js';

const TransactionContext = createContext();

function transactionReducer(state, action) {
  switch (action.type) {
    case 'ADD_TRANSACTION':
      return [action.payload, ...state];

    case 'DELETE_TRANSACTION':
      return state.filter((item) => item.id !== action.payload);

    case 'EDIT_TRANSACTION':
      return state.map((item) =>
        item.id === action.payload.id ? action.payload : item
      );

    default:
      return state;
  }
}

function TransactionProvider({ children }) {
  const [state, dispatch] = useReducer(transactionReducer, undefined, () => {
    const savedTransactions = localStorage.getItem('expenseTrackerData');

    return savedTransactions
      ? JSON.parse(savedTransactions)
      : initialTransactions;
  });

  useEffect(() => {
    localStorage.setItem('expenseTrackerData', JSON.stringify(state));
  }, [state]);

  return (
    <TransactionContext.Provider value={{ state, dispatch }}>
      {children}
    </TransactionContext.Provider>
  );
}

export { TransactionContext, TransactionProvider };
