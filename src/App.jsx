import { useEffect, useState } from 'react';
import TransactionTable from './components/TransactionTable/TransactionTable.jsx';
import AddTransactionForm from './components/AddTransactionForm/AddTransactionForm.jsx';



function App() {
  const [transactions, setTransactions] = useState(() => {
  const savedTransactions = localStorage.getItem('expenseTrackerData');

  return savedTransactions ? JSON.parse(savedTransactions) : [];
});
  const [isModalOpen, setIsModalOpen] = useState(false);
  function addTransaction(newTransaction) {
    const transaction = {
      ...newTransaction,
      id: Date.now(),
      amount: Number(newTransaction.amount),
    };

    setTransactions((prev) => [transaction, ...prev]);
  }

 useEffect(() => {
  localStorage.setItem(
    'expenseTrackerData',
    JSON.stringify(transactions)
  );
}, [transactions]);
  return (
    <>
      <TransactionTable
        transactions={transactions}
        onAddClick={() => setIsModalOpen(true)}
        
      />

      {isModalOpen && (
        <AddTransactionForm
          onClose={() => setIsModalOpen(false)}
          onAddTransaction={addTransaction}
        />
      )}
    </>
  );
}

export default App;
