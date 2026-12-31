import { useState, useContext } from 'react';
import { Calendar, Cross } from '../Icons/Icons';
import styles from './AddTransactionForm.module.css';
import { parseAmount } from '../../utils/amount.js';
import { parseJalaliDate } from '../../utils/jalaliDate.js';
import { TransactionContext } from '../../context/TransactionContext.js';

function AddTransactionForm({ onClose }) {
  const { dispatch } = useContext(TransactionContext);
  const [formData, setFormData] = useState({
    date: '',
    amount: '',
    type: 'income',
    description: '',
  });

  const [errors, setErrors] = useState({});

  function handleChange(event) {
    const { name, value } = event.target;

    if (name === 'date') {
      const digits = value.replace(/[^0-9۰-۹]/g, '').slice(0, 8);

      let formattedDate = digits.slice(0, 4);

      if (digits.length > 4) {
        formattedDate += '/' + digits.slice(4, 6);
      }

      if (digits.length > 6) {
        formattedDate += '/' + digits.slice(6, 8);
      }

      setFormData((prev) => ({
        ...prev,
        date: formattedDate,
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }

    setErrors((prev) => ({
      ...prev,
      [name]: undefined,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    const { date, error: dateError } = parseJalaliDate(formData.date);
    const amount = parseAmount(formData.amount);
    const description = formData.description.trim();

    const newErrors = {};
    let hasError = false;

    if (dateError) {
      newErrors.date = dateError;
      hasError = true;
    }

    if (amount === null) {
      newErrors.amount = 'مبلغ باید یک عدد صحیح بزرگ‌تر از صفر باشد';
      hasError = true;
    }

    if (description === '') {
      newErrors.description = 'شرح را وارد کنید';
      hasError = true;
    }

    if (hasError) {
      setErrors(newErrors);
      return;
    }

    setErrors({});

    dispatch({
      type: 'ADD_TRANSACTION',
      payload: {
        ...formData,
        id: Date.now(),
        date,
        amount,
        description,
      },
    });

    onClose();
  }

  function renderError(name) {
    if (errors[name]) {
      return <p className={styles.error}>{errors[name]}</p>;
    }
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

        <form onSubmit={handleSubmit} className={styles.form} noValidate>
          <div className={styles.field}>
            <label htmlFor="date">تاریخ</label>

            <div className={styles.inputGroup}>
              <div className={styles.dateInputWrapper}>
                <input
                  id="date"
                  type="text"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                />
                <Calendar className={styles.calendarIcon} />
              </div>

              {renderError('date')}
            </div>
          </div>

          <div className={styles.field}>
            <label htmlFor="amount">مبلغ (تومان)</label>

            <div className={styles.inputGroup}>
              <input
                id="amount"
                type="text"
                name="amount"
                value={formData.amount}
                onChange={handleChange}
              />
              {renderError('amount')}
            </div>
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
            <label htmlFor="description">شرح</label>

            <div className={styles.inputGroup}>
              <input
                id="description"
                type="text"
                name="description"
                value={formData.description}
                onChange={handleChange}
              />
              {renderError('description')}
            </div>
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
export default AddTransactionForm;
