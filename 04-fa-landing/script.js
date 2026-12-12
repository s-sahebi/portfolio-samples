/* ── مانا — تعامل‌های صفحه (بدون وابستگی) ───────────────── */

const el = (s, r = document) => r.querySelector(s);
const els = (s, r = document) => Array.from(r.querySelectorAll(s));

/* ۱) منوی موبایل */
const burger = el("#burger");
const menu = el("#menu");

burger.addEventListener("click", () => {
  const open = burger.getAttribute("aria-expanded") === "true";
  burger.setAttribute("aria-expanded", String(!open));
  burger.setAttribute("aria-label", open ? "باز کردن منو" : "بستن منو");
  menu.classList.toggle("open", !open);
});

menu.addEventListener("click", (e) => {
  if (e.target.matches("a")) {
    menu.classList.remove("open");
    burger.setAttribute("aria-expanded", "false");
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && menu.classList.contains("open")) {
    menu.classList.remove("open");
    burger.setAttribute("aria-expanded", "false");
    burger.focus();
  }
});

/* ۲) حالت هدر هنگام اسکرول */
const head = el("#siteHead");
const onScroll = () => head.classList.toggle("scrolled", window.scrollY > 8);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

/* ۳) سوییچ دوره‌ی پرداخت
      قیمت‌ها از data-monthly و data-annual خوانده می‌شوند. */
const cycleButtons = els(".cycle-btn");
const priceEls = els("[data-monthly]");

cycleButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const cycle = btn.dataset.cycle;

    cycleButtons.forEach((b) => {
      const on = b === btn;
      b.classList.toggle("is-on", on);
      b.setAttribute("aria-pressed", String(on));
    });

    priceEls.forEach((node) => {
      const next = node.dataset[cycle];
      if (!next) return;
      node.style.opacity = "0";
      node.style.transition = "opacity .14s ease";
      setTimeout(() => {
        node.textContent = next;
        node.style.opacity = "1";
      }, 140);
    });
  });
});

/* ۴) فرم ثبت‌نام — اعتبارسنجی سمت کلاینت
      شاخه‌ی موفق را به API خودتان وصل کنید. */
const form = el("#signup");
const email = el("#email");
const note = el("#formNote");
const defaultNote = note.textContent;

function setNote(text, state) {
  note.textContent = text;
  note.className = "form-note" + (state ? " " + state : "");
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const value = email.value.trim();

  if (!value) {
    email.setAttribute("aria-invalid", "true");
    setNote("برای ادامه، ایمیل کاری‌تان را وارد کنید.", "err");
    email.focus();
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(value)) {
    email.setAttribute("aria-invalid", "true");
    setNote("این ایمیل درست به نظر نمی‌رسد؛ دامنه را بررسی کنید.", "err");
    email.focus();
    return;
  }

  email.removeAttribute("aria-invalid");
  form.reset();
  setNote("انجام شد — لینک ورود را به ایمیل‌تان فرستادیم.", "ok");
});

email.addEventListener("input", () => {
  if (email.getAttribute("aria-invalid") === "true") {
    email.removeAttribute("aria-invalid");
    setNote(defaultNote);
  }
});

/* ۵) نمایش تدریجی بخش‌ها */
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const reveals = els(".reveal");

if (!reduce && "IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  reveals.forEach((node) => io.observe(node));
} else {
  reveals.forEach((node) => node.classList.add("in"));
}

/* ۶) سال شمسی در فوتر */
el("#year").textContent = new Intl.DateTimeFormat("fa-IR", { year: "numeric" }).format(new Date());
