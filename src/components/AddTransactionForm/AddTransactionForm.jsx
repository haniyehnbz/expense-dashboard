import { useState } from 'react';
import { Calendar, Cross } from '../Icons/Icons';
import styles from './AddTransactionForm.module.css';

function addTransactionForm({ onClose, onAddTransaction }) {
  const [formData, setFormData] = useState({
    date: '',
    amount: '',
    type: 'income',
    description: '',
  });

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!formData.date || !formData.amount || !formData.description) {
      alert('لطفاً تمام فیلدها را پر کنید');
      return;
    }

    if (Number(formData.amount) <= 0) {
      alert('مبلغ باید بیشتر از صفر باشد');
      return;
    }

    onAddTransaction(formData);
    onClose();
  }

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div
        className={styles.modal}
        onClick={(event) => event.stopPropagation()}
      >
        <div className={styles.header}>
          <h2>افزودن تراکنش</h2>
          <button
            type="button"
            className={styles.closeButton}
            onClick={onClose}
          >
           <Cross />
          </button>
        </div>

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.field}>
            <label>تاریخ</label>

            <div className={styles.dateInputWrapper}>
              <input
                type="text"
                name="date"
                value={formData.date}
                onChange={handleChange}
              />

              <Calendar className={styles.calendarIcon} />
            </div>
          </div>

          <div className={styles.field}>
            <label>مبلغ (تومان)</label>
            <input
              type="text"
              name="amount"
              value={formData.amount}
              onChange={handleChange}
            />
          </div>

          <div className={styles.field}>
            <label>نوع تراکنش</label>

            <div className={styles.typeOptions}>
              <label>
                <input
                  type="radio"
                  name="type"
                  value="income"
                  checked={formData.type === 'income'}
                  onChange={handleChange}
                />
                درآمد
              </label>

              <label>
                <input
                  type="radio"
                  name="type"
                  value="expense"
                  checked={formData.type === 'expense'}
                  onChange={handleChange}
                />
                هزینه
              </label>
            </div>
          </div>

          <div className={styles.field}>
            <label>شرح</label>
            <input
              type="text"
              name="description"
              value={formData.description}
              onChange={handleChange}
            />
          </div>

          <div className={styles.actions}>
            <button type="button" onClick={onClose}>
              انصراف
            </button>
            <button type="submit">ثبت</button>
          </div>
        </form>
      </div>
    </div>
  );
}
export default addTransactionForm;
