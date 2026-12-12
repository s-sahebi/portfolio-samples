/* ─────────────────────────────────────────────────────────
   Pulse dashboard — vanilla JS, no dependencies.
   Sections: theme · sidebar · data · KPIs · chart · bars · table
   ───────────────────────────────────────────────────────── */

const el = (sel, root = document) => root.querySelector(sel);
const els = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const rootEl = document.documentElement;

/* ── Theme ─────────────────────────────────────────────── */
const themeBtn = el("#themeBtn");

function setTheme(theme) {
  rootEl.dataset.theme = theme;
  themeBtn.setAttribute(
    "aria-label",
    theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
  );
  try { localStorage.setItem("pulse-theme", theme); } catch (_) {}
}

setTheme(rootEl.dataset.theme === "dark" ? "dark" : "light");

themeBtn.addEventListener("click", () => {
  setTheme(rootEl.dataset.theme === "dark" ? "light" : "dark");
  renderLegend();
  renderChart();
  renderBars();
});

/* ── Mobile sidebar ────────────────────────────────────── */
const sidebar = el("#sidebar");
const overlay = el("#overlay");
const openSide = el("#openSide");
const closeSide = el("#closeSide");

function toggleSide(open) {
  sidebar.classList.toggle("open", open);
  overlay.hidden = !open;
  openSide.setAttribute("aria-expanded", String(open));
}

openSide.addEventListener("click", () => toggleSide(true));
closeSide.addEventListener("click", () => toggleSide(false));
overlay.addEventListener("click", () => toggleSide(false));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") toggleSide(false);
});
window.addEventListener("resize", () => {
  if (window.innerWidth > 900) toggleSide(false);
});

/* ── Data ──────────────────────────────────────────────── */
const RANGES = {
  7:  { label: "Last 7 days",  base: 980 },
  30: { label: "Last 30 days", base: 1120 },
  90: { label: "Last 90 days", base: 1040 }
};

// Deterministic PRNG so the chart looks the same on every reload.
function mulberry32(seed) {
  return function () {
    seed |= 0; seed = (seed + 0x6D2B79F5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeSeries(days, salt) {
  const rnd = mulberry32(days * 7919 + salt * 104729);
  const today = new Date();
  const rows = [];

  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(today.getDate() - i);

    const weekend = date.getDay() === 0 || date.getDay() === 6 ? 0.74 : 1;
    const trend = 0.9 + ((days - i) / days) * 0.26;
    const wave = 1 + Math.sin((i / days) * Math.PI * 3.2) * 0.055;
    const noise = 0.87 + rnd() * 0.28;

    const sessions = Math.round(RANGES[days].base * weekend * trend * wave * noise);
    const rate = 0.019 + rnd() * 0.013;

    rows.push({ date, sessions, signups: Math.max(3, Math.round(sessions * rate)) });
  }
  return rows;
}

function totals(rows) {
  const sessions = rows.reduce((sum, r) => sum + r.sessions, 0);
  const signups = rows.reduce((sum, r) => sum + r.signups, 0);
  return {
    sessions,
    signups,
    conv: sessions ? (signups / sessions) * 100 : 0,
    mrr: signups * 29
  };
}

const state = {
  days: 30,
  cur: [],
  prev: [],
  hidden: new Set(),
  sortKey: "views",
  sortDir: "desc",
  query: ""
};

const fmtInt = (n) => Math.round(n).toLocaleString("en-US");
const fmtCompact = (n) => {
  if (n === 0) return "0";
  if (n < 1000) return String(Math.round(n));
  const k = n / 1000;
  return (k >= 10 ? k.toFixed(0) : k.toFixed(1).replace(/\.0$/, "")) + "k";
};

// Axis ticks keep one decimal when the step is not a whole number (e.g. 12.5)
const fmtTick = (v) =>
  v >= 1000 ? fmtCompact(v) : Number.isInteger(v) ? String(v) : v.toFixed(1);
const fmtDate = (d) => d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
const fmtTime = (s) => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, "0")}`;
const cssVar = (name) => getComputedStyle(rootEl).getPropertyValue(name).trim();

/* ── KPIs ──────────────────────────────────────────────── */
const KPI_DEFS = [
  { key: "sessions", label: "Sessions",      color: "--c1", fmt: fmtInt },
  { key: "signups",  label: "Sign-ups",      color: "--c2", fmt: fmtInt },
  { key: "conv",     label: "Conversion",    color: "--c1", fmt: (v) => v.toFixed(1) + "%" },
  { key: "mrr",      label: "MRR",           color: "--c2", fmt: (v) => "$" + fmtInt(v) }
];

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function animateNumber(node, target, fmt) {
  if (reduceMotion) { node.textContent = fmt(target); return; }
  const start = performance.now();
  const dur = 650;
  const tick = (now) => {
    const p = Math.min(1, (now - start) / dur);
    const eased = 1 - Math.pow(1 - p, 3);
    node.textContent = fmt(target * eased);
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

function sparkSvg(values, color) {
  const w = 62, h = 22;
  const max = Math.max(...values), min = Math.min(...values);
  const span = max - min || 1;
  const points = values
    .map((v, i) => {
      const x = (i / (values.length - 1)) * w;
      const y = h - 2 - ((v - min) / span) * (h - 4);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");
  return `<svg class="spark" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-hidden="true">
    <polyline points="${points}" style="fill:none;stroke:${color};stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round"/>
  </svg>`;
}

function renderKpis() {
  const cur = totals(state.cur);
  const prev = totals(state.prev);
  const sparkData = state.cur.slice(-14).map((r) => r.sessions);

  el("#kpis").innerHTML = KPI_DEFS.map((def) => {
    const delta = prev[def.key] ? ((cur[def.key] - prev[def.key]) / prev[def.key]) * 100 : 0;
    const up = delta >= 0;
    return `
      <article class="kpi">
        <div class="kpi-top">
          <span>${def.label}</span>
          ${sparkSvg(sparkData, cssVar(def.color))}
        </div>
        <b class="num">—</b>
        <p class="delta ${up ? "up" : "down"}">
          ${up ? "▲" : "▼"} ${Math.abs(delta).toFixed(1)}%
          <small>vs prev. ${state.days}d</small>
        </p>
      </article>`;
  }).join("");

  els(".kpi .num").forEach((node, i) => {
    const def = KPI_DEFS[i];
    animateNumber(node, cur[def.key], def.fmt);
  });
}

/* ── Chart ─────────────────────────────────────────────── */
const SERIES = [
  { key: "sessions", label: "Sessions", color: "--c1", dash: null },
  { key: "signups",  label: "Sign-ups", color: "--c2", dash: "4 4" }
];

let geom = null;
const chartWrap = el("#chartWrap");
const chart = el("#chart");
const tooltip = el("#tooltip");

function niceMax(v) {
  if (v <= 0) return 1;
  const pow = Math.pow(10, Math.floor(Math.log10(v)));
  const n = v / pow;
  const step = n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10;
  return step * pow;
}

function renderLegend() {
  el("#legend").innerHTML = SERIES.map(
    (s) => `<button type="button" data-key="${s.key}" aria-pressed="${!state.hidden.has(s.key)}">
              <i style="background:${cssVar(s.color)}"></i>${s.label}
            </button>`
  ).join("");
}

el("#legend").addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-key]");
  if (!btn) return;
  const key = btn.dataset.key;
  if (state.hidden.has(key)) state.hidden.delete(key);
  else {
    if (state.hidden.size >= SERIES.length - 1) return; // keep at least one series
    state.hidden.add(key);
  }
  renderLegend();
  renderChart();
});

function linePath(values, x, y) {
  return values.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join(" ");
}

function renderChart() {
  const W = chartWrap.clientWidth;
  const H = chartWrap.clientHeight;
  if (W < 20 || H < 20) return;

  chart.setAttribute("viewBox", `0 0 ${W} ${H}`);
  chart.setAttribute("width", W);
  chart.setAttribute("height", H);

  // Sessions and sign-ups differ by ~40x, so the second series gets its own axis.
  const showSessions = !state.hidden.has("sessions");
  const showSignups = !state.hidden.has("signups");
  const hasSecondary = showSessions && showSignups;

  const pad = { t: 18, r: hasSecondary ? 42 : 14, b: 26, l: 44 };
  const n = state.cur.length;

  const maxSessions = Math.max(...state.cur.map((r) => r.sessions));
  const maxSignups = Math.max(...state.cur.map((r) => r.signups));

  const top = niceMax((showSessions ? maxSessions : maxSignups) * 1.12);
  const top2 = hasSecondary ? niceMax(maxSignups * 1.12) : top;

  const x = (i) => pad.l + (i / (n - 1)) * (W - pad.l - pad.r);
  const y = (v) => pad.t + (1 - v / top) * (H - pad.t - pad.b);
  const y2 = (v) => pad.t + (1 - v / top2) * (H - pad.t - pad.b);
  const yFor = (key) => (hasSecondary && key === "signups" ? y2 : y);

  const c1 = cssVar("--c1");
  const c2 = cssVar("--c2");
  const visible = SERIES.filter((s) => !state.hidden.has(s.key));

  // gridlines + left labels (traffic) + right labels (sign-ups)
  let grid = "";
  let rightAxis = "";
  for (let i = 0; i <= 4; i++) {
    const value = (top / 4) * i;
    const yy = y(value);
    grid += `<line x1="${pad.l}" y1="${yy}" x2="${W - pad.r}" y2="${yy}"/>`;
    grid += `<text class="axis" x="${pad.l - 9}" y="${yy + 3.5}" text-anchor="end">${fmtTick(value)}</text>`;
    if (hasSecondary) {
      rightAxis += `<text class="axis axis-2" x="${W - pad.r + 9}" y="${yy + 3.5}" text-anchor="start">${fmtTick((top2 / 4) * i)}</text>`;
    }
  }

  // x labels
  const labelCount = n <= 10 ? n : 5;
  const stepIdx = (n - 1) / Math.max(1, labelCount - 1);
  let xLabels = "";
  for (let k = 0; k < labelCount; k++) {
    const i = Math.round(k * stepIdx);
    xLabels += `<text class="axis" x="${x(i)}" y="${H - 6}" text-anchor="middle">${fmtDate(state.cur[i].date)}</text>`;
  }

  // series
  let paths = "";
  const areaColor = visible[0] && visible[0].key === "signups" ? c2 : c1;

  visible.forEach((s, idx) => {
    const color = s.key === "sessions" ? c1 : c2;
    const scale = yFor(s.key);
    const values = state.cur.map((r) => r[s.key]);

    if (idx === 0) {
      const base = H - pad.b;
      const area = `${linePath(values, x, scale)} L${x(n - 1).toFixed(1)} ${base} L${x(0).toFixed(1)} ${base} Z`;
      paths += `<path d="${area}" fill="url(#areaGrad)" opacity=".9"/>`;
    }
    paths += `<path d="${linePath(values, x, scale)}" fill="none" stroke="${color}" stroke-width="${idx === 0 ? 2.2 : 1.8}"
              ${s.dash ? `stroke-dasharray="${s.dash}"` : ""} stroke-linecap="round" stroke-linejoin="round"/>`;
  });

  // endpoint marker for the primary visible series
  if (visible.length) {
    const s = visible[0];
    const v = state.cur[n - 1][s.key];
    paths += `<circle cx="${x(n - 1)}" cy="${yFor(s.key)(v)}" r="3.5" fill="${s.key === "sessions" ? c1 : c2}" stroke="var(--panel)" stroke-width="2"/>`;
  }

  chart.innerHTML = `
    <defs>
      <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="${areaColor}" stop-opacity=".22"/>
        <stop offset="1" stop-color="${areaColor}" stop-opacity="0"/>
      </linearGradient>
    </defs>
    <g class="grid">${grid}</g>
    ${xLabels}
    ${rightAxis}
    ${paths}
    <g class="cursorG" style="display:none">
      <line class="cursor" y1="${pad.t}" y2="${H - pad.b}"/>
      <circle class="dot" r="4" fill="${c1}"/>
      <circle class="dot" r="4" fill="${c2}"/>
    </g>`;

  geom = { W, H, pad, x, y, yFor, n, c1, c2, top, top2 };
  tooltip.hidden = true;
}

function positionTooltip(index) {
  const { x, yFor, pad, W, c1, c2 } = geom;
  const row = state.cur[index];
  const cursorG = el(".cursorG", chart);
  if (!cursorG) return;

  const cx = x(index);
  cursorG.style.display = "";
  const line = cursorG.querySelector(".cursor");
  line.setAttribute("x1", cx);
  line.setAttribute("x2", cx);

  const circles = cursorG.querySelectorAll(".dot");
  const visible = SERIES.filter((s) => !state.hidden.has(s.key));
  circles.forEach((c, i) => {
    if (i < visible.length) {
      c.style.display = "";
      c.setAttribute("cx", cx);
      c.setAttribute("cy", yFor(visible[i].key)(row[visible[i].key]));
      c.setAttribute("fill", visible[i].key === "sessions" ? c1 : c2);
    } else {
      c.style.display = "none";
    }
  });

  tooltip.innerHTML = `
    <span class="tt-date">${row.date.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })}</span>
    <span class="tt-row"><span><i class="sw" style="background:${c1}"></i>Sessions</span><b>${fmtInt(row.sessions)}</b></span>
    <span class="tt-row"><span><i class="sw" style="background:${c2}"></i>Sign-ups</span><b>${fmtInt(row.signups)}</b></span>`;

  tooltip.hidden = false;

  const topY = Math.min(yFor("sessions")(row.sessions), yFor("signups")(row.signups));
  const tipW = tooltip.offsetWidth;
  const left = Math.min(Math.max(cx, tipW / 2 + 4), W - tipW / 2 - 4);
  tooltip.style.left = left + "px";
  tooltip.style.top = Math.max(topY, 8) + "px";
}

chartWrap.addEventListener("pointermove", (e) => {
  if (!geom) return;
  const rect = chartWrap.getBoundingClientRect();
  const px = e.clientX - rect.left;
  const { pad, W, n } = geom;
  let i = Math.round(((px - pad.l) / (W - pad.l - pad.r)) * (n - 1));
  i = Math.max(0, Math.min(n - 1, i));
  positionTooltip(i);
});

chartWrap.addEventListener("pointerleave", () => {
  tooltip.hidden = true;
  const cursorG = el(".cursorG", chart);
  if (cursorG) cursorG.style.display = "none";
});

/* Resize — re-measure the chart */
let resizeRaf = 0;
new ResizeObserver(() => {
  cancelAnimationFrame(resizeRaf);
  resizeRaf = requestAnimationFrame(renderChart);
}).observe(chartWrap);

/* ── Channel bars ──────────────────────────────────────── */
const CHANNELS = [
  { name: "Organic search", share: 38, alt: false },
  { name: "Direct", share: 24, alt: false },
  { name: "Social", share: 17, alt: true },
  { name: "Referral", share: 12, alt: true },
  { name: "Email", share: 9, alt: true }
];

function renderBars() {
  el("#bars").innerHTML = CHANNELS.map(
    (c) => `<li>
      <span class="bar-row"><span>${c.name}</span><b>${c.share}%</b></span>
      <span class="track"><i class="${c.alt ? "alt" : ""}" style="width:0%"></i></span>
    </li>`
  ).join("");

  // animate in on the next frame
  requestAnimationFrame(() => {
    els("#bars .track i").forEach((bar, i) => {
      bar.style.width = CHANNELS[i].share + "%";
    });
  });
}

/* ── Table ─────────────────────────────────────────────── */
const PAGES = [
  { page: "Home",               path: "/",                 views: 48210, time: 96,  bounce: 38.4 },
  { page: "Pricing",            path: "/pricing",          views: 21480, time: 154, bounce: 27.1 },
  { page: "Docs — Quickstart",  path: "/docs/quickstart",  views: 18730, time: 262, bounce: 19.6 },
  { page: "Blog — Retention",   path: "/blog/retention",   views: 12940, time: 214, bounce: 31.8 },
  { page: "Sign in",            path: "/login",            views: 11020, time: 42,  bounce: 52.3 },
  { page: "Changelog",          path: "/changelog",        views: 8640,  time: 118, bounce: 33.0 },
  { page: "Careers",            path: "/careers",          views: 6120,  time: 187, bounce: 24.7 },
  { page: "Docs — API",         path: "/docs/api",         views: 5480,  time: 301, bounce: 15.2 }
];

function renderTable() {
  const q = state.query.trim().toLowerCase();
  const scale = state.days / 30;

  const rows = PAGES
    .map((p) => ({ ...p, views: Math.round(p.views * scale) }))
    .filter((p) => !q || p.page.toLowerCase().includes(q) || p.path.toLowerCase().includes(q));

  const dir = state.sortDir === "asc" ? 1 : -1;
  rows.sort((a, b) => {
    const va = a[state.sortKey], vb = b[state.sortKey];
    return typeof va === "string" ? va.localeCompare(vb) * dir : (va - vb) * dir;
  });

  const tbody = el("#tbody");
  if (!rows.length) {
    tbody.innerHTML = `<tr><td colspan="4" class="empty">No pages match “${state.query}”.</td></tr>`;
  } else {
    tbody.innerHTML = rows.map((p) => `
      <tr>
        <td class="page-name"><b>${p.page}</b><small>${p.path}</small></td>
        <td class="num">${p.views.toLocaleString("en-US")}</td>
        <td class="num">${fmtTime(p.time)}</td>
        <td class="num">${p.bounce < 25 ? `<span class="badge">${p.bounce.toFixed(1)}%</span>` : p.bounce.toFixed(1) + "%"}</td>
      </tr>`).join("");
  }

  el("#tableFoot").textContent =
    `Showing ${rows.length} of ${PAGES.length} pages · ${state.days}-day window`;
}

/* sorting */
els("th .sort").forEach((btn) => {
  btn.addEventListener("click", () => {
    const key = btn.dataset.key;
    if (state.sortKey === key) {
      state.sortDir = state.sortDir === "asc" ? "desc" : "asc";
    } else {
      state.sortKey = key;
      state.sortDir = key === "page" ? "asc" : "desc";
    }

    els("th").forEach((th) => {
      const sortBtn = th.querySelector(".sort");
      th.setAttribute("aria-sort", sortBtn && sortBtn.dataset.key === key ? (state.sortDir === "asc" ? "ascending" : "descending") : "none");
    });

    renderTable();
  });
});

/* search */
el("#q").addEventListener("input", (e) => {
  state.query = e.target.value;
  renderTable();
});

/* ── Range switching ───────────────────────────────────── */
els(".seg-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const days = Number(btn.dataset.days);
    if (days === state.days) return;

    els(".seg-btn").forEach((b) => {
      const on = b === btn;
      b.classList.toggle("is-on", on);
      b.setAttribute("aria-pressed", String(on));
    });

    load(days);
  });
});

/* ── Boot ──────────────────────────────────────────────── */
function load(days) {
  state.days = days;
  state.cur = makeSeries(days, 1);
  state.prev = makeSeries(days, 2);
  el("#rangeLabel").textContent = RANGES[days].label;

  renderKpis();
  renderLegend();
  renderChart();
  renderBars();
  renderTable();
}

load(30);

// Re-measure once web fonts settle (chart labels depend on layout width only, but this is cheap insurance)
if (document.fonts && document.fonts.ready) {
  document.fonts.ready.then(renderChart);
}
