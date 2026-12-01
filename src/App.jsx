import { useState } from 'react';
import TransactionTable from './components/TransactionTable/TransactionTable.jsx';
import initialTransactions from './data/transactions.js';
function App() {
  const [transactions, setTransactions] = useState(initialTransactions);
  return <TransactionTable transactions={transactions} />;
}
export default App;
