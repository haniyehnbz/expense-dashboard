import { useState } from 'react';
import TransactionTable from '../components/TransactionTable/TransactionTable.jsx';
import AddTransactionForm from '../components/AddTransactionForm/AddTransactionForm.jsx';

function Expenses() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <TransactionTable onAddClick={() => setIsModalOpen(true)} />

      {isModalOpen && (
        <AddTransactionForm onClose={() => setIsModalOpen(false)} />
      )}
    </>
  );
}

export default Expenses;
