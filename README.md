Expense Dashboard

یک داشبورد ساده برای مدیریت تراکنش‌های مالی که با React ساخته شده است. کاربر می‌تواند تراکنش‌های درآمد و هزینه را در قالب جدول ببیند، تراکنش جدید از طریق فرم داخل مودال اضافه کند و تراکنش‌های موجود را حذف کند. اطلاعات هر تراکنش شامل تاریخ، مبلغ، نوع (درآمد/هزینه) و شرح آن است.

Features
نمایش تراکنش‌ها در قالب جدول
تفکیک درآمد و هزینه در دو ستون جدا و با رنگ‌های متفاوت
افزودن تراکنش جدید (درآمد یا هزینه) از طریق فرم داخل مودال
به‌روزرسانی آنی لیست پس از ثبت تراکنش، بدون نیاز به بارگذاری مجدد صفحه
بسته شدن خودکار مودال پس از ثبت موفق تراکنش
بستن مودال با دکمه «انصراف»، دکمه ×، یا کلیک روی پس‌زمینه
اعتبارسنجی فرم (پر بودن تمام فیلدها و مثبت بودن مبلغ)
حذف تراکنش از جدول
نمایش پیام مناسب هنگام خالی بودن لیست تراکنش‌ها
نمایش اعداد و تاریخ‌ها به فارسی
نمایش مبالغ با جداکننده هزارگان
طراحی ریسپانسیو برای موبایل و دسکتاپ (در موبایل، مودال به‌صورت Bottom Sheet نمایش داده می‌شود)
Technologies
React 19
JavaScript (ES Modules)
CSS Modules
Vite
Lucide React (آیکون‌ها)
ESLint و Prettier
React Concepts Used
useState: مدیریت لیست تراکنش‌ها، وضعیت باز/بسته بودن مودال و مقادیر فرم
Event Handling: استفاده از onChange برای ورودی‌ها و onSubmit برای ارسال فرم
Lifting State Up: نگه‌داری state تراکنش‌ها در App و ارسال آن به‌صورت props به TransactionTable
Conditional Rendering: نمایش مودال فقط در صورت isModalOpen، و نمایش پیام خالی بودن لیست
Controlled Components: کنترل تمام فیلدهای فرم با state
Getting Started

ابتدا وابستگی‌های پروژه را نصب کنید:

bash
npm install

برای اجرای پروژه در حالت توسعه:

bash
npm run dev
Scripts
دستور	توضیح
npm run dev	اجرای پروژه در حالت توسعه
npm run build	ساخت نسخه نهایی پروژه
npm run preview	پیش‌نمایش نسخه ساخته‌شده
npm run lint	بررسی کد با ESLint
npm run format	فرمت‌کردن کد با Prettier
npm run format:check	بررسی فرمت کد بدون تغییر فایل‌ها
Project Structure
text
src/
├── components/
│   ├── AddTransactionForm/
│   │   ├── AddTransactionForm.jsx
│   │   └── AddTransactionForm.module.css
│   └── TransactionTable/
│       ├── TransactionTable.jsx
│       ├── TransactionTable.module.css
│       └── formatNumber.js
├── data/
│   └── transactions.js
├── App.jsx
├── App.css
├── index.css
└── main.jsx
Components
App: نگه‌دارنده state اصلی (لیست تراکنش‌ها و وضعیت مودال) و توابع افزودن و حذف تراکنش
TransactionTable: نمایش جدول تراکنش‌ها، دکمه «افزودن تراکنش» و دکمه حذف هر ردیف
AddTransactionForm: مودال و فرم ثبت تراکنش جدید با فیلدهای تاریخ، مبلغ، نوع تراکنش و شرح
Data Model

هر تراکنش به این شکل است:

js
{
  id: 1,
  date: '1404/06/31',
  description: 'قسط آخر پروژه کاریار',
  amount: 3100000,
  type: 'income', // یا 'expense'
}
Roadmap
[x] هفته ۱: نمایش جدول تراکنش‌ها
[x] هفته ۲: مدیریت State و رویدادها، افزودن تراکنش جدید