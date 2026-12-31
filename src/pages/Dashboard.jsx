import { useContext } from 'react';
import { TransactionContext } from '../context/TransactionContext.js';
import styles from './Dashboard.module.css';

function Dashboard() {
  const { state: transactions } = useContext(TransactionContext);

  const totalIncome = transactions
    .filter((item) => item.type === 'income')
    .reduce((sum, item) => sum + item.amount, 0);

    const totalExpense = transactions
  .filter(item => item.type === 'expense')
  .reduce((sum, item) => sum + item.amount, 0);

  const balance = totalIncome - totalExpense;

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h1>داشبورد</h1>
        <p>مجموع درآمدها: {totalIncome}</p>
        <p>مجموع هزینه‌ها: {totalExpense}</p>
        <p>موجودی نهایی: {balance}</p>
      </div>
    </div>
  );
}

export default Dashboard;
