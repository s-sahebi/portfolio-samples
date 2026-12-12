# Work Samples — Front-end portfolio

Four self-contained demo projects you can publish as-is, plus the written case studies most freelancers skip.

| # | Project | What it proves | Folder |
|---|---------|----------------|--------|
| 01 | **Nova** — SaaS landing page | Marketing layout, conversion UI, forms, a11y, tiny JS | `01-saas-landing/` |
| 02 | **Pulse** — Analytics dashboard | Data viz, state, sorting/filtering, theming | `02-dashboard/` |
| 03 | **Kaveh** — Storefront + cart | E-commerce UI, cart logic, persistence, drawer a11y | `03-shop/` |
| 04 | **مانا (Mana)** — Persian RTL landing | True RTL design, Persian typography, logical CSS, i18n | `04-fa-landing/` |

The hub page (`index.html`) lists all four and has an EN ⇄ FA language switch.

---

## Run it

No build step, no `npm install`.

1. Double-click `index.html` (or open it with any browser), **or**
2. Serve the folder locally if you prefer clean URLs:

```powershell
# from this folder
python -m http.server 8080
# then open http://localhost:8080
```

Fonts load from Google Fonts, so the first load needs internet. Without internet the pages still work with system fonts.

## Publish it

**GitHub Pages (free, recommended)**

1. Create a repo, e.g. `portfolio-samples`.
2. Upload everything in this folder to the repo root.
3. Repo → Settings → Pages → Source: *Deploy from a branch* → `main` / `root`.
4. Your site appears at `https://<username>.github.io/portfolio-samples/`.

**Netlify Drop (30 seconds)**
Drag the whole folder onto <https://app.netlify.com/drop>. Done.

**Custom domain** — add a `CNAME` file with your domain and point a DNS record at GitHub Pages / Netlify.

---

## Screenshots

`screenshots/` holds full-page captures for the profile gallery:

| Desktop (1440 px) | Mobile (390 px) |
|---|---|
| `00-hub-1440.png` | `00-hub-390.png` |
| `01-saas-landing-1440.png` | `01-saas-landing-390.png` |
| `02-dashboard-1440.png` | `02-dashboard-390.png` |
| `03-shop-1440.png` | `03-shop-390.png` |
| `04-fa-landing-1440.png` | `04-fa-landing-390.png` |

- Full-page PNG, 1× scale, fonts loaded, animations frozen.
- The dashboard was captured in **dark mode** to show the theme feature; the rest are light.
- Mobile shots are real 390 px renders — useful proof that the layouts actually reflow.
- Re-capture after rebranding with your browser's full-page screenshot (DevTools → *Capture full size screenshot*) while the folder is served locally.

---

## Customize before publishing

| Where | What to change |
|-------|----------------|
| `script.js` (root), `PROFILE` block | Your name (EN + FA), email |
| `index.html` (root) | Hero headline, the four stat tiles, "About" text |
| `01-saas-landing/` | Product name "Nova", copy, pricing numbers → your own concept |
| `02-dashboard/` | Brand "pulse", sidebar user card, `PAGES` / `CHANNELS` data |
| `03-shop/` | Brand "kaveh", `PRODUCTS` array (names, prices, colours) |
| `04-fa-landing/` | Brand "مانا", all Persian copy, toman prices (Persian digits) |
| `styles.css` (root) | `--accent`, `--bg`, `--ink` — one edit recolours the hub |
| Each project's `styles.css` | `:root` tokens at the top |
| `case-studies/*.md` | Replace the invented briefs with your real process |

Also: add a favicon, replace the GitHub link, and remove the line "Demo project — not a real company" only **after** the work is genuinely yours to present.

---

## How to present these honestly

These are **concept projects**, not paid client work. Say so, and they still work — clients care about what you can build, not who paid for it.

Good phrasing:

> "Concept build: a SaaS landing page for a fictional product-analytics startup. I designed and built it end-to-end to test a pricing-toggle and form-validation pattern."

Avoid: "Client: Nova Analytics" — if a client checks and finds no such company, you lose the deal.

Full guidance, pitch scripts and the questions clients ask are in:

- [`case-studies/en.md`](case-studies/en.md)
- [`case-studies/fa.md`](case-studies/fa.md)
- `01-saas-landing/INFO.md`, `02-dashboard/INFO.md`, `03-shop/INFO.md` (bilingual sheets)

---

## What's in the code

- **No dependencies at runtime.** No React, no Tailwind, no jQuery. Nothing to break in two years.
- **No build step.** Edit a file, refresh, done.
- **Accessible by default.** Keyboard focus rings, `aria-*` on toggles/dialogs, skip links, `prefers-reduced-motion` respected.
- **Responsive** from 360 px up. Mobile nav, off-canvas cart, collapsing grids.
- **Copy-paste friendly.** Each demo is independent: take one folder, ignore the rest.

Approximate sizes (unminified, excluding fonts):

| Project | HTML | CSS | JS |
|---|---|---|---|
| 01 Nova | ~9 KB | ~13 KB | ~4 KB |
| 02 Pulse | ~8 KB | ~11 KB | ~11 KB |
| 03 Kaveh | ~9 KB | ~14 KB | ~9 KB |
| 04 Mana (FA) | ~10 KB | ~12 KB | ~4 KB |

---

## فارسی — شروع سریع

سه پروژه‌ی نمونه‌ی کامل، بدون نیاز به نصب هیچ ابزاری:

1. فایل `index.html` را باز کنید؛ صفحه‌ی اصلی با سوییچ زبان فارسی/انگلیسی.
2. روی هر پروژه کلیک کنید؛ همه چیز آفلاین کار می‌کند (فقط فونت‌ها از اینترنت می‌آیند).
3. برای انتشار: پوشه را در GitHub آپلود کنید و از Settings → Pages سایت را روشن کنید، یا پوشه را در Netlify Drop رها کنید.

قبل از انتشار حتماً:

- نام و ایمیل خودتان را در `script.js` (بلوک `PROFILE`) بگذارید.
- عنوان و متن‌های هر دمو را به سبک خودتان تغییر دهید تا شبیه نمونه‌های تکراری نباشد.
- در توضیح پروژه بنویسید «پروژه‌ی مفهومی» — ادعای کارفرمای واقعی نکنید.

راهنمای کامل ارائه، متن آماده برای پروفایل و پاسخ به سوالات کارفرما در `case-studies/fa.md` است.

---

*Built as portfolio scaffolding. Content is fictional; the code is yours to reuse and rebrand.*
