import { useContext } from 'react';
import { TransactionContext } from '../context/TransactionContext.js';
import styles from './Dashboard.module.css';

function Dashboard() {
  const { state: transactions } = useContext(TransactionContext);
  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h1>داشبورد</h1>
        <p>تعداد تراکنش‌ها: {transactions.length}</p>
      </div>
    </div>
  );
}

export default Dashboard;
