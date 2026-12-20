import { toEnglishDigits } from './digits.js';

export function parseAmount(value) {
  const normalized = toEnglishDigits(value).trim().replace(/[٬,]/g, '');

  if (!/^\d+$/.test(normalized)) return null;

  const amount = Number(normalized);

  return Number.isSafeInteger(amount) && amount > 0 ? amount : null;
}
