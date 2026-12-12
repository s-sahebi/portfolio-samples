/* ─────────────────────────────────────────────────────────
   1. Profile config — THIS IS THE ONLY BLOCK YOU NEED TO EDIT
   ───────────────────────────────────────────────────────── */
const PROFILE = {
  name: { en: "Sepehr Sahebi", fa: "سپهر صاحبی" },
  // Split on purpose: the full address never appears in the HTML source.
  email: { user: "Spr.sahebi24", domain: "gmail.com" },
  github: "https://github.com/s-sahebi",
  linkedin: "https://www.linkedin.com/in/sepehr-sahebi-16739290/",
  lang: "en" // "en" or "fa"
};

/* ─────────────────────────────────────────────────────────
   2. Language switch (EN ⇄ FA) with RTL + persistence
   ───────────────────────────────────────────────────────── */
const root = document.documentElement;
const toggle = document.getElementById("langToggle");
const STORAGE_KEY = "hub-lang";

function applyLang(lang) {
  root.lang = lang;
  root.dir = lang === "fa" ? "rtl" : "ltr";

  // every element with data-en / data-fa swaps its text
  document.querySelectorAll("[data-en]").forEach((el) => {
    const value = el.dataset[lang];
    if (value) el.textContent = value;
  });

  document.getElementById("brandName").textContent = PROFILE.name[lang];
  document.getElementById("footName").textContent = PROFILE.name[lang];
  toggle.textContent = lang === "en" ? "FA" : "EN";
  toggle.setAttribute("aria-label", lang === "en" ? "تغییر زبان به فارسی" : "Switch language to English");
  document.title =
    lang === "fa"
      ? "سپهر صاحبی — نمونه‌کارهای فرانت‌اند"
      : "Sepehr Sahebi — Front-end Portfolio";

  try { localStorage.setItem(STORAGE_KEY, lang); } catch (_) {}
}

let saved = PROFILE.lang;
try { saved = localStorage.getItem(STORAGE_KEY) || PROFILE.lang; } catch (_) {}
applyLang(saved === "fa" ? "fa" : "en");

toggle.addEventListener("click", () => {
  applyLang(root.lang === "en" ? "fa" : "en");
});

/* ─────────────────────────────────────────────────────────
   3. Small niceties
   ───────────────────────────────────────────────────────── */
document.getElementById("year").textContent = new Date().getFullYear();

// mailto links follow the configured email (skipped when no email is set)
// Email links are built on click, so scrapers never see a mailto: in the source.
document.querySelectorAll("[data-email]").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    const { user, domain } = PROFILE.email;
    window.location.href = `mailto:${user}@${domain}`;
  });
});

// subtle entry animation for cards (respects reduced motion via CSS)
if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches && "IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.animate(
            [
              { opacity: 0, transform: "translateY(14px)" },
              { opacity: 1, transform: "translateY(0)" }
            ],
            { duration: 420, easing: "cubic-bezier(.2,.7,.3,1)", fill: "backwards" }
          );
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  document.querySelectorAll(".card").forEach((card, i) => {
    card.style.animationDelay = `${i * 60}ms`;
    io.observe(card);
  });
}
