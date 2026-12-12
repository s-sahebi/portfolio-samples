/* ─────────────────────────────────────────────────────────
   Kaveh storefront — product grid, search, cart drawer.
   Cart persists in localStorage; no backend required.
   ───────────────────────────────────────────────────────── */

const el = (s, r = document) => r.querySelector(s);
const els = (s, r = document) => Array.from(r.querySelectorAll(s));

/* ── Catalogue ─────────────────────────────────────────── */
const PRODUCTS = [
  { id: "kb-01", name: "Luster Bowl",        cat: "ceramics", price: 38,  was: null, badge: "Bestseller", a: "#f2ddcd", b: "#dda57c", icon: "i-ceramics" },
  { id: "kb-02", name: "Matte Pitcher",      cat: "ceramics", price: 54,  was: null, badge: null,         a: "#eee3d2", b: "#cdb896", icon: "i-ceramics" },
  { id: "kb-03", name: "Ash Dish",           cat: "ceramics", price: 26,  was: null, badge: null,         a: "#e6e2d6", b: "#c2b9a2", icon: "i-ceramics" },
  { id: "kb-04", name: "Zilu Cushion",       cat: "textiles", price: 62,  was: null, badge: "New",        a: "#dfe3d5", b: "#aebfa5", icon: "i-textiles" },
  { id: "kb-05", name: "Washed Linen Throw", cat: "textiles", price: 88,  was: null, badge: "Bestseller", a: "#e9e7dd", b: "#c8c9b8", icon: "i-textiles" },
  { id: "kb-06", name: "Wool Runner",        cat: "textiles", price: 74,  was: 92,  badge: "Sale",       a: "#e8d5c4", b: "#c49a80", icon: "i-textiles" },
  { id: "kb-07", name: "Cedar Print",        cat: "prints",   price: 45,  was: null, badge: null,         a: "#e3e6dd", b: "#b9c4b4", icon: "i-prints" },
  { id: "kb-08", name: "Arch No. 3",         cat: "prints",   price: 58,  was: null, badge: "New",        a: "#f0e5cf", b: "#d9c39a", icon: "i-prints" },
  { id: "kb-09", name: "Field Study",        cat: "prints",   price: 42,  was: null, badge: null,         a: "#e9ded0", b: "#c8b39b", icon: "i-prints" },
  { id: "kb-10", name: "Alborz Lamp",        cat: "lighting", price: 129, was: null, badge: null,         a: "#eee2cb", b: "#d3b788", icon: "i-lighting" },
  { id: "kb-11", name: "Dune Sconce",        cat: "lighting", price: 96,  was: null, badge: null,         a: "#e7e3d6", b: "#bfb8a3", icon: "i-lighting" },
  { id: "kb-12", name: "Paper Lantern",      cat: "lighting", price: 34,  was: 42,  badge: "Sale",       a: "#f3e7d4", b: "#e0c49b", icon: "i-lighting" }
];

const FREE_SHIP = 120;
const SHIP_FEE = 12;
const CART_KEY = "kaveh-cart-v1";

const state = { cat: "all", q: "", sort: "featured", cart: {} };

const money = (n) => "$" + (Number.isInteger(n) ? n : n.toFixed(2));
const byId = (id) => PRODUCTS.find((p) => p.id === id);

/* ── Cart persistence ──────────────────────────────────── */
function loadCart() {
  try {
    const raw = JSON.parse(localStorage.getItem(CART_KEY) || "{}");
    const clean = {};
    Object.entries(raw).forEach(([id, qty]) => {
      const q = Math.min(99, Math.max(1, parseInt(qty, 10) || 0));
      if (byId(id) && q > 0) clean[id] = q;
    });
    state.cart = clean;
  } catch (_) {
    state.cart = {};
  }
}

function saveCart() {
  try { localStorage.setItem(CART_KEY, JSON.stringify(state.cart)); } catch (_) {}
}

const cartQty = () => Object.values(state.cart).reduce((a, b) => a + b, 0);
const cartSubtotal = () =>
  Object.entries(state.cart).reduce((sum, [id, qty]) => sum + byId(id).price * qty, 0);

/* ── Grid ──────────────────────────────────────────────── */
const grid = el("#grid");
const empty = el("#empty");
const resultCount = el("#resultCount");

function cardHtml(p) {
  return `
    <article class="product">
      <div class="pimg" style="--a:${p.a};--b:${p.b}">
        ${p.badge ? `<span class="badge ${p.badge === "Sale" ? "sale" : ""}">${p.badge}</span>` : ""}
        <svg viewBox="0 0 48 48" aria-hidden="true"><use href="#${p.icon}"/></svg>
        <button class="quick" type="button" data-add="${p.id}" aria-label="Add ${p.name} to cart">
          Add <span aria-hidden="true">+</span>
        </button>
      </div>
      <div class="pmeta">
        <div>
          <h3>${p.name}</h3>
          <p class="cat">${p.cat}</p>
        </div>
        <p class="price">${money(p.price)}${p.was ? `<s>${money(p.was)}</s>` : ""}</p>
      </div>
    </article>`;
}

function renderGrid() {
  const q = state.q.trim().toLowerCase();

  let items = PRODUCTS.filter((p) => {
    const inCat = state.cat === "all" || p.cat === state.cat;
    const inSearch = !q || p.name.toLowerCase().includes(q) || p.cat.includes(q);
    return inCat && inSearch;
  });

  switch (state.sort) {
    case "price-asc":  items.sort((a, b) => a.price - b.price); break;
    case "price-desc": items.sort((a, b) => b.price - a.price); break;
    case "name":       items.sort((a, b) => a.name.localeCompare(b.name)); break;
  }

  grid.innerHTML = items.map(cardHtml).join("");
  empty.hidden = items.length > 0;
  resultCount.textContent = `${items.length} object${items.length === 1 ? "" : "s"}`;
}

/* ── Add to cart ───────────────────────────────────────── */
function addToCart(id, btn) {
  state.cart[id] = Math.min(99, (state.cart[id] || 0) + 1);
  saveCart();
  renderCart();
  bumpBadge();

  const p = byId(id);
  toast(`${p.name} added to cart`);

  if (btn) {
    const original = btn.innerHTML;
    btn.classList.add("added");
    btn.innerHTML = 'Added <span aria-hidden="true">✓</span>';
    setTimeout(() => {
      btn.classList.remove("added");
      btn.innerHTML = original;
    }, 1000);
  }
}

const badge = el("#cartCount");

function bumpBadge() {
  badge.classList.add("pop");
  setTimeout(() => badge.classList.remove("pop"), 220);
}

function updateBadge() {
  badge.textContent = cartQty();
}

/* ── Cart drawer ───────────────────────────────────────── */
const drawer = el("#cartDrawer");
const backdrop = el("#backdrop");
const cartBtn = el("#cartBtn");
const closeBtn = el("#closeCart");
const cartItems = el("#cartItems");
const cartFoot = el("#cartFoot");
const drawerCount = el("#drawerCount");

let lastFocus = null;

function openCart() {
  renderCart();
  lastFocus = document.activeElement;
  drawer.classList.add("is-open");
  drawer.setAttribute("aria-hidden", "false");
  backdrop.classList.add("show");
  backdrop.setAttribute("aria-hidden", "false");
  document.body.classList.add("no-scroll");
  closeBtn.focus();
}

function closeDrawer() {
  drawer.classList.remove("is-open");
  drawer.setAttribute("aria-hidden", "true");
  backdrop.classList.remove("show");
  backdrop.setAttribute("aria-hidden", "true");
  document.body.classList.remove("no-scroll");
  if (lastFocus && document.contains(lastFocus)) lastFocus.focus();
}

function renderCart() {
  const entries = Object.entries(state.cart).map(([id, qty]) => ({ product: byId(id), qty }));
  const total = cartQty();
  drawerCount.textContent = `${total} item${total === 1 ? "" : "s"}`;
  updateBadge();

  if (!entries.length) {
    cartItems.innerHTML = `
      <div class="cart-empty">
        <svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-bag"/></svg>
        <p>Your cart is empty.</p>
        <small>Every object is made in small batches.</small>
      </div>`;
    cartFoot.innerHTML = `<button class="btn btn-ghost checkout" data-close type="button">Browse objects</button>`;
    return;
  }

  cartItems.innerHTML = entries.map(({ product: p, qty }) => `
    <div class="cart-item">
      <div class="ci-thumb" style="--a:${p.a};--b:${p.b}">
        <svg viewBox="0 0 48 48" aria-hidden="true"><use href="#${p.icon}"/></svg>
      </div>
      <div>
        <p class="ci-name">${p.name}</p>
        <p class="ci-meta">${money(p.price)} each</p>
        <div class="stepper">
          <button type="button" data-step="-1" data-id="${p.id}" aria-label="Decrease quantity of ${p.name}">−</button>
          <span aria-live="polite">${qty}</span>
          <button type="button" data-step="1" data-id="${p.id}" aria-label="Increase quantity of ${p.name}">+</button>
        </div>
      </div>
      <div class="ci-right">
        <b>${money(p.price * qty)}</b>
        <button class="remove" type="button" data-remove="${p.id}">Remove</button>
      </div>
    </div>`).join("");

  const sub = cartSubtotal();
  const shipping = sub >= FREE_SHIP ? 0 : SHIP_FEE;
  const remaining = Math.max(0, FREE_SHIP - sub);
  const pct = Math.min(100, (sub / FREE_SHIP) * 100);

  cartFoot.innerHTML = `
    <div class="ship-meter">
      <p>${remaining > 0
        ? `You're <b>${money(remaining)}</b> away from free shipping`
        : "Free shipping unlocked"}</p>
      <div class="meter" role="presentation"><i style="width:${pct}%"></i></div>
    </div>
    <div class="totals">
      <div><span>Subtotal</span><span>${money(sub)}</span></div>
      <div><span>Shipping</span><span>${shipping === 0 ? "Free" : money(shipping)}</span></div>
      <div class="grand"><span>Total</span><b>${money(sub + shipping)}</b></div>
    </div>
    <button class="btn checkout" id="checkout" type="button">Checkout</button>
    <button class="keep-shopping" data-close type="button">Keep shopping</button>`;
}

/* ── Drawer events ─────────────────────────────────────── */
cartBtn.addEventListener("click", openCart);
closeBtn.addEventListener("click", closeDrawer);
backdrop.addEventListener("click", closeDrawer);

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && drawer.classList.contains("is-open")) closeDrawer();
});

/* keep Tab focus inside the open dialog */
drawer.addEventListener("keydown", (e) => {
  if (e.key !== "Tab") return;
  const f = els(
    'a[href], button:not([disabled]), input:not([disabled]), select, [tabindex]:not([tabindex="-1"])',
    drawer
  ).filter((n) => n.offsetParent !== null);
  if (!f.length) return;
  const first = f[0], last = f[f.length - 1];
  if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
});

/* clicks inside the drawer */
drawer.addEventListener("click", (e) => {
  const step = e.target.closest("[data-step]");
  const remove = e.target.closest("[data-remove]");
  const close = e.target.closest("[data-close]");

  if (step) {
    const id = step.dataset.id;
    const next = (state.cart[id] || 0) + Number(step.dataset.step);
    if (next <= 0) delete state.cart[id];
    else state.cart[id] = Math.min(99, next);
    saveCart();
    renderCart();
    return;
  }

  if (remove) {
    delete state.cart[remove.dataset.remove];
    saveCart();
    renderCart();
    toast("Removed from cart");
    return;
  }

  if (e.target.id === "checkout") {
    toast("Demo checkout — connect Stripe, Paddle or a local gateway.");
    return;
  }

  if (close) closeDrawer();
});

/* ── Toolbar ───────────────────────────────────────────── */
const chips = els(".chip");

chips.forEach((chip) => {
  chip.addEventListener("click", () => {
    state.cat = chip.dataset.cat;
    chips.forEach((c) => {
      const on = c === chip;
      c.classList.toggle("is-on", on);
      c.setAttribute("aria-pressed", String(on));
    });
    renderGrid();
  });
});

el("#sort").addEventListener("change", (e) => {
  state.sort = e.target.value;
  renderGrid();
});

el("#q").addEventListener("input", (e) => {
  state.q = e.target.value;
  renderGrid();
});

el("#clearFilters").addEventListener("click", () => {
  state.cat = "all";
  state.q = "";
  state.sort = "featured";
  el("#q").value = "";
  el("#sort").value = "featured";
  chips.forEach((c) => {
    const on = c.dataset.cat === "all";
    c.classList.toggle("is-on", on);
    c.setAttribute("aria-pressed", String(on));
  });
  renderGrid();
});

/* grid: add to cart (delegated, works after re-render) */
grid.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-add]");
  if (btn) addToCart(btn.dataset.add, btn);
});

/* ── Toast ─────────────────────────────────────────────── */
const toastEl = el("#toast");
let toastTimer = 0;

function toast(message) {
  toastEl.textContent = message;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2400);
}

/* ── Newsletter ────────────────────────────────────────── */
el("#news").addEventListener("submit", (e) => {
  e.preventDefault();
  const input = el("#newsEmail");
  const value = input.value.trim();
  if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(value)) {
    toast("Please enter a valid email address.");
    input.focus();
    return;
  }
  input.value = "";
  toast("You're on the list — see you next month.");
});

/* ── Boot ──────────────────────────────────────────────── */
el("#year").textContent = new Date().getFullYear();
loadCart();
renderGrid();
renderCart();
