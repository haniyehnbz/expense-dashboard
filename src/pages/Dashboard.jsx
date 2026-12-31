import { useContext } from 'react';
import { TransactionContext } from '../context/TransactionContext.js';
import { toPersianDigits } from '../utils/digits.js';
import { getCurrentJalaliDate } from '../utils/jalaliDate.js';
import styles from './Dashboard.module.css';

function Dashboard() {
  const { state: transactions } = useContext(TransactionContext);

  const totalIncome = transactions
    .filter((item) => item.type === 'income')
    .reduce((sum, item) => sum + item.amount, 0);

  const totalExpense = transactions
    .filter((item) => item.type === 'expense')
    .reduce((sum, item) => sum + item.amount, 0);

  const balance = totalIncome - totalExpense;

  const currentDate = getCurrentJalaliDate();
  const currentMonth = currentDate.slice(0, 7);
  const monthlyTransactions = transactions.filter((item) =>
    item.date.startsWith(currentMonth)
  );

  const monthlyIncome = monthlyTransactions
    .filter((item) => item.type === 'income')
    .reduce((sum, item) => sum + item.amount, 0);

  const monthlyExpense = monthlyTransactions
    .filter((item) => item.type === 'expense')
    .reduce((sum, item) => sum + item.amount, 0);

  const monthlyBalance = monthlyIncome - monthlyExpense;

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h1>داشبورد</h1>
        <p>مجموع درآمدها: {toPersianDigits(totalIncome)}</p>
        <p>مجموع هزینه‌ها: {toPersianDigits(totalExpense)}</p>
        <p>موجودی نهایی: {toPersianDigits(balance)}</p>
        <h2>آمار ماه جاری</h2>
        <p>مجموع درآمد ماهانه: {toPersianDigits(monthlyIncome)}</p>
        <p>مجموع هزینه ماهانه: {toPersianDigits(monthlyExpense)}</p>
        <p>موجودی ماهانه: {toPersianDigits(monthlyBalance)}</p>
      </div>
    </div>
  );
}

export default Dashboard;
