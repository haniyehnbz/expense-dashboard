import { useState } from 'react';
import TransactionTable from './components/TransactionTable/TransactionTable.jsx';
import AddTransactionForm from './components/AddTransactionForm/AddTransactionForm.jsx';
import initialTransactions from './data/transactions.js';


function App() {
  const [transactions, setTransactions] = useState(initialTransactions);
  const [isModalOpen, setIsModalOpen] = useState(false);
  function addTransaction(newTransaction) {
    const transaction = {
      ...newTransaction,
      id: Date.now(),
      amount: Number(newTransaction.amount),
    };

    setTransactions((prev) => [transaction, ...prev]);
  }

  function deleteTransaction(id) {
    setTransactions((prev) => prev.filter((item) => item.id !== id));
  }
  return (
    <>
      <TransactionTable
        transactions={transactions}
        onAddClick={() => setIsModalOpen(true)}
        onDelete={deleteTransaction}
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
