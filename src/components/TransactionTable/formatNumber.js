
const persianDigits = '۰۱۲۳۴۵۶۷۸۹';

export function formatNumber(value) {
  return String(value).replace(/\d/g, (digit) => persianDigits[digit]);
}

export function formatAmount(amount) {
  return Number(amount).toLocaleString('fa-IR');
}
