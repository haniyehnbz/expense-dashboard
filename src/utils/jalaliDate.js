import { toEnglishDigits } from './digits.js';

export function parseJalaliDate(value) {
  const normalized = toEnglishDigits(value).trim();

  const match = normalized.match(/^(\d{4})\/(\d{1,2})\/(\d{1,2})$/);

  if (!match) {
    return {
      date: null,
      error: 'تاریخ را به فرمت ۱۴۰۵/۰۹/۲۹ وارد کنید',
    };
  }

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);

  if (month < 1 || month > 12) {
    return {
      date: null,
      error: 'ماه باید بین ۱ تا ۱۲ باشد',
    };
  }

  if (year < 1300 || year > 1500) {
    return {
      date: null,
      error: 'سال باید بین ۱۳۰۰ تا ۱۵۰۰ باشد',
    };
  }

  let maxDay;

  if (month <= 6) {
    maxDay = 31;
  } else if (month <= 11) {
    maxDay = 30;
  } else {
    maxDay = isJalaliLeapYear(year) ? 30 : 29;
  }

  if (day < 1 || day > maxDay) {
    return {
      date: null,
      error: 'روز واردشده برای این ماه معتبر نیست',
    };
  }

  return {
    date: `${year}/${String(month).padStart(2, '0')}/${String(day).padStart(2, '0')}`,
    error: null,
  };
}

// بررسی کبیسه بودن سال شمسی
function isJalaliLeapYear(year) {
  const breaks = [
    -61, 9, 38, 199, 426, 686, 756, 818, 1111, 1181, 1210, 1635, 2060, 2097,
    2192, 2262, 2324, 2394, 2456, 3178,
  ];

  let jp = breaks[0];

  for (let i = 1; i < breaks.length; i++) {
    if (year < breaks[i]) {
      break;
    }
    jp = breaks[i];
  }

  const jump = breaks[breaks.indexOf(jp) + 1] - jp;
  const n = year - jp;

  let leapJ = -14;
  let jp2 = jp;

  for (let i = 0; i < breaks.indexOf(jp); i++) {
    const jump = breaks[i + 1] - jp2;
    leapJ += Math.floor(jump / 33) * 8 + Math.floor((jump % 33) / 4);
    jp2 = breaks[i + 1];
  }

  let nLeap = Math.floor(n / 33) * 8 + Math.floor(((n % 33) + 3) / 4);

  if (jump % 33 === 4 && jump - n === 4) {
    nLeap += 1;
  }

  const leap = (nLeap - leapJ) % 4;

  return leap === 0;
}
export function sortTransactionsByDate(transactions) {
  return [...transactions].sort((a, b) => {
    return b.date.localeCompare(a.date);
  });
}

export function getCurrentJalaliDate() {
  const parts = new Intl.DateTimeFormat('en-US-u-ca-persian', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(new Date());

  const year = parts.find((part) => part.type === 'year').value;
  const month = parts.find((part) => part.type === 'month').value;
  const day = parts.find((part) => part.type === 'day').value;

  return `${year}/${month}/${day}`;
}
