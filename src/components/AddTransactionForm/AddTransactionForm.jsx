
import { useState } from 'react';


function AddTransactionForm({ onClose, onAddTransaction }) {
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
  <form onSubmit={handleSubmit}>
    <h2>افزودن تراکنش</h2>

    <button type="button" onClick={onClose}>
      ×
    </button>

    <label>تاریخ</label>
    <input
      type="date"
      name="date"
      value={formData.date}
      onChange={handleChange}
    />

    <label>مبلغ (تومان)</label>
    <input
      type="text"
      name="amount"
      value={formData.amount}
      onChange={handleChange}
    />

    <label>نوع تراکنش</label>

    <div dir="rtl">
      <label>درآمد</label>
      <input
        type="radio"
        name="type"
        value="income"
        checked={formData.type === 'income'}
        onChange={handleChange}
      />

      <label>هزینه</label>
      <input
        type="radio"
        name="type"
        value="expense"
        checked={formData.type === 'expense'}
        onChange={handleChange}
      />
    </div>

    <label>شرح</label>
    <input
      type="text"
      name="description"
      value={formData.description}
      onChange={handleChange}
    />

    <div>
      <button type="submit">ثبت تراکنش</button>
      <button type="button" onClick={onClose}>
        انصراف
      </button>
    </div>
  </form>
);
}

export default AddTransactionForm;
