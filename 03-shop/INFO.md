# 03 — Kaveh · Storefront & cart
# شناسنامه پروژه — فروشگاه و سبد خرید

| | |
|---|---|
| **Type / نوع** | Concept e-commerce UI · رابط فروشگاهی مفهومی |
| **Best for / مناسب برای** | Online shops, catalog sites, marketplaces · فروشگاه اینترنتی، سایت کاتالوگ |
| **Skills shown / مهارت‌ها** | E-commerce UI, cart logic, localStorage, dialog a11y · رابط فروشگاه، منطق سبد، ذخیره‌سازی، دسترس‌پذیری دیالوگ |
| **Stack / تکنولوژی** | HTML + CSS + vanilla JS |
| **Files / فایل‌ها** | `index.html`, `styles.css`, `app.js` |
| **Effort / زمان ساخت** | ~3–4 working days · حدود ۳ تا ۴ روز کاری |

## EN

**One line:** A warm, editorial storefront with a filterable catalogue and a cart drawer that survives a page refresh.

**What's inside**
- 12-product catalogue rendered from one `PRODUCTS` array
- Category chips + live search + 4 sort modes, fully combinable
- Cart drawer: quantity steppers, remove, line totals, free-shipping meter
- Cart persisted in `localStorage` and sanitised on load (no phantom IDs or zero quantities)
- Toast feedback, animated badge, empty state with recovery action
- Accessible dialog: `aria-modal`, focus trap, focus return, `Esc`, scroll lock
- Newsletter form with validation

**Sell it as:** "Storefront UI plus working cart, no backend." Then quote checkout/payment as a separate milestone (Stripe, Paddle, Zarinpal, IDPay).

**Say this:** "Checkout is intentionally mocked — connect your gateway where the toast appears."
**Don't say:** "Ready for production payments" — no payment code exists.

---

## فارسی

**در یک خط:** فروشگاه گرم و ادیتوریال با کاتالوگ فیلترشدنی و کشوی سبدی که با رفرش صفحه پاک نمی‌شود.

**داخلش چه هست**
- کاتالوگ ۱۲ محصول از یک آرایه‌ی `PRODUCTS`
- چیپ دسته‌بندی + جستجوی زنده + چهار حالت مرتب‌سازی، کاملاً ترکیب‌پذیر
- کشوی سبد: کم/زیاد کردن تعداد، حذف، جمع هر ردیف، نشانگر ارسال رایگان
- سبد ماندگار در `localStorage` و پاک‌سازی هنگام بارگذاری (بدون شناسه‌ی ناموجود و تعداد صفر)
- توست بازخورد، بِج متحرک، حالت خالی با مسیر بازگشت
- دیالوگ دسترس‌پذیر: `aria-modal`، تله‌ی فوکوس، برگشت فوکوس، `Esc`، قفل اسکرول
- فرم خبرنامه با اعتبارسنجی

**به‌عنوان چه بفروشید:** «رابط فروشگاه + سبد خرید کارا، بدون بک‌اند». بعد پرداخت را به‌عنوان مرحله‌ی جدا قیمت بدهید (Stripe، Paddle، زرین‌پال، آیدی‌پی).

**این را بگویید:** «پرداخت عمداً شبیه‌سازی شده — درگاه خودتان را همان‌جا که توست ظاهر می‌شود وصل کنید.»
**این را نگویید:** «آماده‌ی پرداخت واقعی» — هیچ کد پرداختی وجود ندارد.

**نکته‌ی فروش:** رفرش صفحه با سبد پر را نشان بدهید. همین یک تست کوتاه، تفاوت دموی جدی و دموی نمایشی را مشخص می‌کند.
