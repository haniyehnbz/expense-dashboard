const persianDigits = '۰۱۲۳۴۵۶۷۸۹';

export function formatNumber(value) {
  return String(value).replace(/\d/g, (digit) => persianDigits[digit]);
}

export function formatAmount(amount) {
  return Number(amount).toLocaleString('fa-IR');
}

export function formatDate(date) {
  if (date.includes('/')) {
    const [year, month, day] = date.split('/');

    return `${formatNumber(year)}/${formatNumber(month.padStart(2, '0'))}/${formatNumber(day.padStart(2, '0'))}`;
  }

  const [year, month, day] = date.split('-').map(Number);

  return new Date(year, month - 1, day).toLocaleDateString('fa-IR');
}
