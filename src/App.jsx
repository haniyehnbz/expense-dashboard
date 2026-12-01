import { useState } from 'react';
import TransactionTable from './components/TransactionTable/TransactionTable.jsx';
import initialTransactions from './data/transactions.js';
import AddTransactionForm from './components/AddTransactionForm/AddTransactionForm.jsx';

function App() {
  const [transactions, setTransactions] = useState(initialTransactions);

  function AddTransaction(newTransaction) {
    const transaction = {
      ...newTransaction,
      id: Date.now(),
      amount: Number(newTransaction.amount),
    };

    setTransactions((prev) => [...prev, transaction]);
  }
  const [isModalOpen, setIsModalOpen] = useState(false);
  function deleteTransaction(id) {
  setTransactions((prev) =>
    prev.filter((item) => item.id !== id)
  );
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
          onAddTransaction={AddTransaction}
        />
      )}
    </>
  );

  
}

export default App;
