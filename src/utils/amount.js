import { toEnglishDigits, toPersianDigits } from './digits.js';

export function parseAmount(value) {
  const normalized = toEnglishDigits(value).trim().replace(/[٬,]/g, '');

  if (!/^\d+$/.test(normalized)) return null;

  const amount = Number(normalized);

  return Number.isSafeInteger(amount) && amount > 0 ? amount : null;
}
export function formatAmount(amount) {
  return toPersianDigits(amount.toLocaleString('en-US'));
}
