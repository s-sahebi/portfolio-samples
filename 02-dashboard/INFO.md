# 02 — Pulse · Analytics dashboard
# شناسنامه پروژه — داشبورد آنالیتیکس

| | |
|---|---|
| **Type / نوع** | Concept product dashboard · داشبورد محصول مفهومی |
| **Best for / مناسب برای** | SaaS, admin panels, internal tools · SaaS، پنل مدیریت، ابزار داخلی |
| **Skills shown / مهارت‌ها** | Data viz, state management, sorting/filtering, theming · مصورسازی داده، مدیریت وضعیت، مرتب‌سازی/فیلتر، تم |
| **Stack / تکنولوژی** | HTML + CSS + vanilla JS (SVG chart, no chart library) |
| **Files / فایل‌ها** | `index.html`, `styles.css`, `script.js` |
| **Effort / زمان ساخت** | ~3–4 working days · حدود ۳ تا ۴ روز کاری |

## EN

**One line:** A dependency-free analytics dashboard with a hand-built SVG chart, sortable table, range filters and a persisted dark mode.

**What's inside**
- 4 KPI cards: animated counters, sparklines, period-over-period deltas
- SVG line chart: 2 series, gradient area, crosshair + tooltip, legend toggles
- Date range switch (7 / 30 / 90 days) regenerating all widgets coherently
- Sortable + searchable table, empty state, result count
- Light/dark theme persisted in `localStorage`, applied before first paint
- Mobile off-canvas sidebar

**Sell it as:** "Dashboard UI with charts and filters — front-end only, connect your API later." Charge for the data wiring separately; that is where scope explodes.

**Say this:** "The chart is written by hand so it stays light and matches the design exactly."
**Don't say:** "Handles millions of rows" — it is a UI demo. Mention server-side pagination instead.

---

## فارسی

**در یک خط:** داشبورد آنالیتیکس بدون وابستگی، با نمودار SVG دست‌ساز، جدول مرتب‌شدنی، فیلتر بازه و حالت تاریک ماندگار.

**داخلش چه هست**
- چهار کارت KPI: شمارنده‌ی متحرک، اسپارک‌لاین، درصد تغییر دوره‌به‌دوره
- نمودار خطی SVG: دو سری، ناحیه‌ی گرادیانی، کراس‌هیر و تولتیپ، لِجند قابل‌کلیک
- سوییچ بازه (۷/۳۰/۹۰ روز) با بازتولید هماهنگ همه‌ی ویجت‌ها
- جدول مرتب‌شدنی و جستجوپذیر با حالت خالی و شمارش نتایج
- تم روشن/تاریک ماندگار در `localStorage`، اعمال‌شده قبل از اولین رندر
- سایدبار آف‌کنواس در موبایل

**به‌عنوان چه بفروشید:** «داشبورد با نمودار و فیلتر — فقط فرانت‌اند؛ اتصال API جداگانه». هزینه‌ی اتصال داده را جدا بگیرید؛ دامنه‌ی کار همان‌جا بزرگ می‌شود.

**این را بگویید:** «نمودار را دستی نوشتم تا سبک بماند و دقیقاً با طراحی بخورد.»
**این را نگویید:** «میلیون‌ها ردیف را هندل می‌کند» — این دموی رابط است. به‌جایش صفحه‌بندی سمت سرور را پیشنهاد بدهید.

**نکته‌ی فروش:** سوییچ ۷/۳۰/۹۰ روز را در ویدیو نشان بدهید؛ ثبات اعداد بین کارت‌ها و نمودار، همان چیزی است که کارفرمای فنی دنبالش است.
