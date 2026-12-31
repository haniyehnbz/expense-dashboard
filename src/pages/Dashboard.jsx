import { useContext, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { TransactionContext } from '../context/TransactionContext.js';
import { Emptymonth } from '../components/Icons/Icons.jsx';
import { toPersianDigits } from '../utils/digits.js';
import { formatAmount } from '../utils/amount.js';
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
      fill: '#91BCEB',
    },
    {
      name: 'هزینه',
      value: monthlyExpense,
      fill: '#B7A5E8',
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
        <div className={styles.dashboardHeader}>
          <h1>داشبورد</h1>
          <p className={styles.currentDate}>
            امروز: {toPersianDigits(getCurrentJalaliDate())}
          </p>
        </div>
        <h2> خلاصه وضعیت مالی </h2>
        <div className={styles.statsContainer}>
          <div className={`${styles.statCard} ${styles.incomeCard}`}>
            <h3>مجموع درآمدها</h3>
            <p>{formatAmount(totalIncome)} تومان</p>
          </div>

          <div className={`${styles.statCard} ${styles.expenseCard}`}>
            <h3>مجموع هزینه‌ها</h3>
            <p>{formatAmount(totalExpense)} تومان</p>
          </div>

          <div className={`${styles.statCard} ${styles.balanceCard}`}>
            <h3>موجودی نهایی</h3>
            <p>{formatAmount(balance)} تومان</p>
          </div>
        </div>

        <h2>آمار ماه جاری</h2>
        <div className={styles.statsContainer}>
          <div className={`${styles.statCard} ${styles.incomeCard}`}>
            <h3>مجموع درآمد ماهانه</h3>
            <p>{formatAmount(monthlyIncome)} تومان</p>
          </div>

          <div className={`${styles.statCard} ${styles.expenseCard}`}>
            <h3>مجموع هزینه ماهانه</h3>
            <p>{formatAmount(monthlyExpense)} تومان</p>
          </div>

          <div className={`${styles.statCard} ${styles.balanceCard}`}>
            <h3>موجودی ماهانه</h3>
            <p>{formatAmount(monthlyBalance)} تومان</p>
          </div>
        </div>
        <div className={styles.chartsContainer}>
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
                    cornerRadius={5}
                    stroke="#ffffff"
                    strokeWidth={3}
                    labelLine={false}
                    label={({ percent }) =>
                      toPersianDigits(`${(percent * 100).toFixed(0)}٪`)
                    }
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#ffffff',
                      border: '1px solid #e7ecfa',
                      borderRadius: '12px',
                      boxShadow: '0 4px 14px rgba(39, 64, 112, 0.08)',
                      padding: '10px 14px',
                    }}
                    labelStyle={{
                      color: '#243b63',
                      fontWeight: 700,
                    }}

                    formatter={(value) =>
                      `${formatAmount(Number(value))} تومان`
                    }
                  />
                </PieChart>
              </ResponsiveContainer>
            )}
          </div>
          <div className={styles.chartContainer}>
            <h2>مقایسه درآمد و هزینه ماه جاری</h2>

            {monthlyIncome === 0 && monthlyExpense === 0 ? (
              <div className={styles.emptyState}>
                <Link to="/expenses">
                  {<Emptymonth />}
                </Link>
                <p>داده‌ای برای نمایش نمودار وجود ندارد.</p>
              </div>
            ) : (
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={monthlyBarData}>
                  <CartesianGrid stroke="#edf0f7" strokeDasharray="3 3" />
                  <XAxis
                    dataKey="name"
                    tick={{ fill: '#8ca8cf', fontSize: 12 }}
                    axisLine={{ stroke: '#e7ecfa' }}
                    tickLine={false}
                  />

                  <YAxis
                    width={90}
                    tickFormatter={(value) => formatAmount(value)}
                    tick={{ fill: '#83a2ce', fontSize: 12 }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#ffffff',
                      border: '1px solid #e7ecfa',
                      borderRadius: '12px',
                      boxShadow: '0 4px 14px rgba(39, 64, 112, 0.08)',
                      padding: '10px 14px',
                    }}
                    labelStyle={{
                      color: '#243b63',
                      fontWeight: 700,
                    }}

                    formatter={(value) =>
                      `${formatAmount(Number(value))} تومان`
                    }
                  />
                  <Bar dataKey="درآمد" fill="#91BCEB" radius={[8, 8, 0, 0]} />

                  <Bar dataKey="هزینه" fill="#B7A5E8" radius={[8, 8, 0, 0]} />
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
