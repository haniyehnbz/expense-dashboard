
import { formatNumber, formatAmount } from './formatNumber';
import styles from './TransactionTable.module.css';
import { SquarePlus, Trash2, CircleAlert } from 'lucide-react';

function TransactionTable({ transactions, onAddClick, onDelete }) {
  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <button onClick={onAddClick}>
          <SquarePlus size={28} strokeWidth={1.5} />
          افزودن تراکنش
        </button>
        <h2>تراکنش‌ها</h2>
      </div>

      <div className={styles.tableWrapper}>
        <table className={styles.table} dir="rtl">
          {transactions.length > 0 && (
          <thead>
            <tr>
              <th>تاریخ</th>
              <th>درآمد (تومان)</th>
              <th>هزینه (تومان)</th>
              <th>شرح</th>
              <th></th>
            </tr>
          </thead>
)}
          <tbody>
            {transactions.map((item) => (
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

                <td className={styles.description}>
                  {item.description}
                </td>

                <td>
                  <button
                    onClick={() => onDelete(item.id)}
                    aria-label="حذف تراکنش"
                  >
                    <Trash2 size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {transactions.length === 0 && (
          <div className={styles.emptyState}>
            <CircleAlert
              size={22}
              strokeWidth={1.5}
              color="#6B7580"
            />
            <p>شما هنوز تراکنشی وارد نکرده‌اید</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default TransactionTable;
