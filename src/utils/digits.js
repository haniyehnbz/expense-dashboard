const persianDigits = '۰۱۲۳۴۵۶۷۸۹';

export function toEnglishDigits(value) {
  return String(value).replace(/[۰-۹]/g, (digit) =>
    persianDigits.indexOf(digit)
  );
}

export function toPersianDigits(value) {
  return String(value).replace(/\d/g, (digit) => persianDigits[digit]);
}
