import { formatNumber, formatAmount } from './formatNumber';
import styles from './TransactionTable.module.css';
function TransactionTable(props) {
  return (
    <div className={styles.container}>
      <h2>تراکنش‌ها</h2>

      <table className={styles.table} dir="rtl">
        <thead>
          <tr>
            <th>تاریخ</th>
            <th>درآمد (تومان)</th>
            <th>هزینه (تومان)</th>
            <th>شرح</th>
          </tr>
        </thead>

        <tbody>
          {props.transactions.map((item) => (
            <tr key={item.id}>
              <td>{formatNumber(item.date)}</td>

              {item.type === 'income' ? (
                <td className={styles.income}>
                  {formatAmount(item.amount)}+
                  <span className={styles.currency}> تومان</span>
                </td>
              ) : (
                <td></td>
              )}

              {item.type === 'expense' ? (
                <td className={styles.expense}>
                  {formatAmount(item.amount)}−
                  <span className={styles.currency}> تومان</span>
                </td>
              ) : (
                <td></td>
              )}

              <td className={styles.description}>{item.description}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TransactionTable;
