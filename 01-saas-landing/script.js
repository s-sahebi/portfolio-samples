/* Nova landing page — interactions
   No dependencies. ~2 KB minified. */

const nav = document.getElementById("siteNav");
const burger = document.getElementById("burger");
const menu = document.getElementById("menu");

/* 1. Mobile menu */
burger.addEventListener("click", () => {
  const open = burger.getAttribute("aria-expanded") === "true";
  burger.setAttribute("aria-expanded", String(!open));
  burger.setAttribute("aria-label", open ? "Open menu" : "Close menu");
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

/* 2. Sticky nav state */
const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 8);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

/* 3. Pricing cycle toggle */
const cycleButtons = document.querySelectorAll(".cycle-btn");
const priceEls = document.querySelectorAll("[data-monthly]");

cycleButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const cycle = btn.dataset.cycle;

    cycleButtons.forEach((b) => {
      const on = b === btn;
      b.classList.toggle("is-on", on);
      b.setAttribute("aria-pressed", String(on));
    });

    priceEls.forEach((el) => {
      const next = el.dataset[cycle];
      if (!next) return;
      el.style.opacity = "0";
      el.style.transform = "translateY(-4px)";
      el.style.transition = "opacity .14s ease, transform .14s ease";
      setTimeout(() => {
        el.textContent = next;
        el.style.opacity = "1";
        el.style.transform = "none";
      }, 140);
    });
  });
});

/* 4. Email capture — client-side validation only.
      Wire the success branch to your endpoint (see README). */
const form = document.getElementById("signup");
const email = document.getElementById("email");
const note = document.getElementById("formNote");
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
    setNote("Enter your work email to continue.", "err");
    email.focus();
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(value)) {
    email.setAttribute("aria-invalid", "true");
    setNote("That email does not look right — check the domain.", "err");
    email.focus();
    return;
  }

  email.removeAttribute("aria-invalid");
  form.reset();
  setNote("Nice — check your inbox for the activation link.", "ok");

  // Demo only. Replace with:
  // await fetch("/api/signup", { method: "POST", body: JSON.stringify({ email: value }) });
});

email.addEventListener("input", () => {
  if (email.getAttribute("aria-invalid") === "true") {
    email.removeAttribute("aria-invalid");
    setNote(defaultNote);
  }
});

/* 5. Reveal on scroll */
const reveals = document.querySelectorAll(".reveal");
if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches && "IntersectionObserver" in window) {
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
  reveals.forEach((el) => io.observe(el));
} else {
  reveals.forEach((el) => el.classList.add("in"));
}

/* 6. Footer year */
document.getElementById("year").textContent = new Date().getFullYear();
