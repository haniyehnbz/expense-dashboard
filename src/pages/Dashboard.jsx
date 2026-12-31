import { useContext, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { TransactionContext } from '../context/TransactionContext.js';
import { Emptymonth } from '../components/Icons/Icons.jsx';
import { toPersianDigits } from '../utils/digits.js';
import { getCurrentJalaliDate } from '../utils/jalaliDate.js';
import styles from './Dashboard.module.css';
import {
  PieChart,
  Pie,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from 'recharts';

function Dashboard() {
  const { state: transactions } = useContext(TransactionContext);

  const totalIncome = useMemo(() => {
    return transactions
      .filter((item) => item.type === 'income')
      .reduce((sum, item) => sum + item.amount, 0);
  }, [transactions]);

  const totalExpense = useMemo(() => {
    return transactions
      .filter((item) => item.type === 'expense')
      .reduce((sum, item) => sum + item.amount, 0);
  }, [transactions]);

  const balance = totalIncome - totalExpense;

  const monthlyTransactions = useMemo(() => {
    const currentDate = getCurrentJalaliDate();
    const currentMonth = currentDate.slice(0, 7);

    return transactions.filter((item) => item.date.startsWith(currentMonth));
  }, [transactions]);

  const monthlyIncome = useMemo(() => {
    return monthlyTransactions
      .filter((item) => item.type === 'income')
      .reduce((sum, item) => sum + item.amount, 0);
  }, [monthlyTransactions]);

  const monthlyExpense = useMemo(() => {
    return monthlyTransactions
      .filter((item) => item.type === 'expense')
      .reduce((sum, item) => sum + item.amount, 0);
  }, [monthlyTransactions]);

  const monthlyBalance = monthlyIncome - monthlyExpense;
  const monthlyChartData = [
    {
      name: 'درآمد',
      value: monthlyIncome,
      fill: '#A0CCF8',
    },
    {
      name: 'هزینه',
      value: monthlyExpense,
      fill: '#0a233d',
    },
  ];

  const monthlyBarData = [
    {
      name: 'ماه جاری',
      درآمد: monthlyIncome,
      هزینه: monthlyExpense,
    },
  ];

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h1>داشبورد</h1>
        <div className={styles.statsContainer}>
          <div className={styles.statCard}>
            <h3>مجموع درآمدها</h3>
            <p>{toPersianDigits(totalIncome)}</p>
          </div>

          <div className={styles.statCard}>
            <h3>مجموع هزینه‌ها</h3>
            <p>{toPersianDigits(totalExpense)}</p>
          </div>

          <div className={styles.statCard}>
            <h3>موجودی نهایی</h3>
            <p>{toPersianDigits(balance)}</p>
          </div>
        </div>

        <h2>آمار ماه جاری</h2>
        <div className={styles.statsContainer}>
          <div className={styles.statCard}>
            <h3>مجموع درآمد ماهانه</h3>
            <p>{toPersianDigits(monthlyIncome)}</p>
          </div>

          <div className={styles.statCard}>
            <h3>مجموع هزینه ماهانه</h3>
            <p>{toPersianDigits(monthlyExpense)}</p>
          </div>

          <div className={styles.statCard}>
            <h3>موجودی ماهانه</h3>
            <p>{toPersianDigits(monthlyBalance)}</p>
          </div>
        </div>
        <div className={styles.chartContainer}>
          <h2>نسبت درآمد و هزینه ماه جاری</h2>

          {monthlyIncome === 0 && monthlyExpense === 0 ? (
            <div className={styles.emptyState}>
              <Link to="/expenses">{<Emptymonth />}</Link>
              <p>هنوز تراکنشی در این ماه ثبت نشده است.</p>
            </div>
          ) : (
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={monthlyChartData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  labelLine={false}
                  label={({ percent }) =>
                    toPersianDigits(`${(percent * 100).toFixed(0)}٪`)
                  }
                />
                <Tooltip formatter={(value) => toPersianDigits(value)} />
              </PieChart>
            </ResponsiveContainer>
          )}

          <div className={styles.chartContainer}>
            <h2>مقایسه درآمد و هزینه ماه جاری</h2>

            {monthlyIncome === 0 && monthlyExpense === 0 ? (
              <div className={styles.emptyState}>
                <Link to="/expenses">{<Emptymonth />}</Link>
                <p>داده‌ای برای نمایش نمودار وجود ندارد.</p>
              </div>
            ) : (
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={monthlyBarData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis tickFormatter={(value) => toPersianDigits(value)} />
                  <Tooltip formatter={(value) => toPersianDigits(value)} />
                  <Bar dataKey="درآمد" fill="#A0CCF8" />
                  <Bar dataKey="هزینه" fill="#0a233d" />
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
