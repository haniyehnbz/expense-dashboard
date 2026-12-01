import { useState } from 'react';
import TransactionTable from './components/TransactionTable/TransactionTable.jsx';
import initialTransactions from './data/transactions.js';
function App() {
  const [transactions, setTransactions] = useState(initialTransactions);
  function addTransaction(newTransaction) {
    setTransactions((prev) => [...prev, newTransaction]);
  }
  return <TransactionTable transactions={transactions} />;
}
export default App;
