import { useContext } from 'react';
import { TransactionContext } from '../../context/TransactionContext.jsx';
import { Plus, Trash, Empty } from '../Icons/Icons';
import { formatAmount, formatDate } from './formatNumber';
import styles from './TransactionTable.module.css';

function TransactionTable({ onAddClick }) {
  const { state: transactions, dispatch } = useContext(TransactionContext);
  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <button onClick={onAddClick}>
          <Plus />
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
                <td>{formatDate(item.date)}</td>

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

                <td>
                  <button
                    className={styles.deleteButton}
                    onClick={() =>
                      dispatch({
                        type: 'DELETE_TRANSACTION',
                        payload: item.id,
                      })
                    }
                  >
                    <Trash />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {transactions.length === 0 && (
          <div className={styles.emptyState}>
            <Empty />
            <p>شما هنوز تراکنشی وارد نکرده‌اید</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default TransactionTable;
