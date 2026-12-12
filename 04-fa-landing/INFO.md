# 04 — مانا · Persian RTL landing page
# شناسنامه پروژه — لندینگ فارسی، راست‌به‌چپ

| | |
|---|---|
| **Type / نوع** | Concept Persian landing page · لندینگ فارسی مفهومی |
| **Best for / مناسب برای** | Iranian SaaS, services, local product launch · SaaS ایرانی، خدمات، معرفی محصول داخلی |
| **Skills shown / مهارت‌ها** | RTL layout, Persian typography, logical CSS, i18n · چیدمان RTL، تایپوگرافی فارسی، CSS منطقی، بومی‌سازی |
| **Stack / تکنولوژی** | HTML + CSS + vanilla JS, Vazirmatn |
| **Files / فایل‌ها** | `index.html`, `styles.css`, `script.js` |
| **Effort / زمان ساخت** | ~2–3 working days · حدود ۲ تا ۳ روز کاری |

## EN

**One line:** A Persian-first landing page for a fictional team-management product — designed in RTL from the first wireframe, not mirrored from an English layout.

**Why this matters to clients:** Many "Persian" sites are English pages flipped at the end: icons on the wrong side, numbers reversed, forms validated in English. This demo shows the opposite approach.

**What's inside**
- `lang="fa"` + `dir="rtl"` for correct bidi and screen-reader pronunciation
- **Logical CSS properties** everywhere (`padding-inline`, `inset-inline-start`, `margin-inline`) — one stylesheet works in both directions
- Vazirmatn with a Persian-appropriate line-height (1.85–1.95) instead of the usual cramped 1.5
- Persian numerals and `٬` thousands separator in prices (`۲۹۰٬۰۰۰`), toman currency
- Pricing toggle monthly/annual with ۲۰٪ discount copy written in Persian
- Persian form validation messages, announced via `role="status"`
- RTL kanban mock built from CSS (columns flow right-to-left naturally)
- Persian (Jalali) year in the footer via `Intl.DateTimeFormat("fa-IR")`

**RTL checklist you can reuse**
1. `<html lang="fa" dir="rtl">` — do not skip `lang`.
2. Use logical properties; only use `left/right` for intentional physical effects.
3. Flip icons that imply direction (arrows, chevrons, progress bars) — but **do not** flip clocks, media controls, or checkmarks.
4. Numbers and dates: `Intl.NumberFormat("fa-IR")` / `DateTimeFormat("fa-IR")`.
5. Mixed Latin text (brand names, emails) gets `direction: ltr; unicode-bidi: isolate` if it breaks.
6. Test forms with a Persian keyboard: the email field must still accept `@` and Latin letters.

**Sell it as:** "Persian landing page, designed RTL properly" — a differentiator on local marketplaces where most gigs say "طراحی سایت" with no RTL detail.

**Say this:** "I design Persian layouts from scratch; the English version is the adaptation, not the other way around."
**Don't say:** "We just add `dir=rtl`" — that is exactly the mistake this demo is built to avoid.

---

## فارسی

**در یک خط:** لندینگ فارسی برای یک محصول مدیریت تیم (خیالی) — از اولین وایرفریم در RTL طراحی شده، نه نسخه‌ی برعکس‌شده‌ی یک چیدمان انگلیسی.

**چرا برای کارفرما مهم است:** خیلی از سایت‌های «فارسی» در واقع صفحه‌ی انگلیسی‌ای هستند که آخر کار برعکس شده‌اند: آیکون‌ها سمت اشتباه، اعداد جابه‌جا، فرم با پیام انگلیسی. این دمو دقیقاً خلاف آن را نشان می‌دهد.

**داخلش چه هست**
- `lang="fa"` و `dir="rtl"` برای bidi درست و تلفظ صحیح صفحه‌خوان
- **ویژگی‌های منطقی CSS** در همه‌جا (`padding-inline`، `inset-inline-start`، `margin-inline`) — یک استایل‌شیت برای هر دو جهت
- وزیرمتن با ارتفاع خط مناسب فارسی (۱٫۸۵ تا ۱٫۹۵) به‌جای ۱٫۵ تنگِ معمول
- اعداد فارسی و جداکننده‌ی هزارگان `٬` در قیمت‌ها (`۲۹۰٬۰۰۰`)، واحد تومان
- سوییچ ماهانه/سالانه با متن تخفیف ۲۰٪ فارسی
- پیام‌های اعتبارسنجی فارسی با `role="status"`
- ماکت کانبان RTL ساخته‌شده با CSS (ستون‌ها طبیعتاً راست‌به‌چپ می‌چینند)
- سال شمسی در فوتر با `Intl.DateTimeFormat("fa-IR")`

**چک‌لیست RTL که می‌توانید دوباره استفاده کنید**
۱. `<html lang="fa" dir="rtl">` — هرگز `lang` را جا نیندازید.
۲. از ویژگی‌های منطقی استفاده کنید؛ `left/right` فقط برای افکت فیزیکی عمدی.
۳. آیکون‌هایی که جهت دارند (فلش، شِورون، نوار پیشرفت) را برگردانید — ولی ساعت، کنترل پخش و تیک را **نه**.
۴. اعداد و تاریخ: `Intl.NumberFormat("fa-IR")` و `DateTimeFormat("fa-IR")`.
۵. متن لاتین مخلوط (برند، ایمیل) اگر به‌هم ریخت: `direction: ltr; unicode-bidi: isolate`.
۶. فرم را با کیبورد فارسی تست کنید: فیلد ایمیل باید همچنان `@` و حروف لاتین بگیرد.

**به‌عنوان چه بفروشید:** «لندینگ فارسی، با طراحی RTL درست» — در مارکت‌های داخلی که بیشتر آگهی‌ها فقط «طراحی سایت» می‌نویسند، همین جزئیات تفاوت می‌سازد.

**این را بگویید:** «چیدمان فارسی را از صفر طراحی می‌کنم؛ نسخه‌ی انگلیسی، اقتباس است، نه برعکس.»
**این را نگویید:** «فقط `dir=rtl` اضافه می‌کنیم» — دقیقاً همان اشتباهی که این دمو برای پرهیز از آن ساخته شده.

**نکته‌ی فروش:** ویدیوی کوتاه از سوییچ قیمت و پیام خطای فارسی فرم بگیرید؛ کارفرمای ایرانی سریع می‌فهمد که کار «واقعاً فارسی» است.
