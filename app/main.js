// TrueDeal Friday — rendering, search, filters, routes. No network calls: all data is
// local in data.js. Hash routes: #/ (board), #/deal/<id> (evidence), #/compare (cross-store).

import { deals, CATEGORIES, STORES, CHECKED_AT } from "./data.js";

const $ = (sel, el = document) => el.querySelector(sel);
const app = $("#app");

export function pctOff(d) {
  return Math.round((1 - d.price / d.was) * 100);
}
export function savings(d) {
  return Math.round((d.was - d.price) * 100) / 100;
}
export function dealScore(d) {
  const raw = pctOff(d) + d.bonus + Math.min(15, savings(d) / 25);
  return Math.max(30, Math.min(98, Math.round(raw)));
}
export function verdictOf(d) {
  const s = dealScore(d);
  if (s >= 85) return { name: "TRUE LOW", cls: "v-low" };
  if (s >= 60) return { name: "STRONG DEAL", cls: "v-strong" };
  return { name: "ROUTINE SALE", cls: "v-routine" };
}
export function ranked(list) {
  return [...list].sort(
    (a, b) => dealScore(b) - dealScore(a) || savings(b) - savings(a) || pctOff(b) - pctOff(a),
  );
}
export function money(n) {
  return "$" + n.toLocaleString("en-US", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });
}
function checkedShort(iso) {
  const d = new Date(iso);
  return "27 Nov 2026, " + String(d.getUTCHours()).padStart(2, "0") + ":" + String(d.getUTCMinutes()).padStart(2, "0") + " UTC";
}

const GLYPHS = {
  Audio: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="13" width="4" height="7" rx="1.5"/><rect x="17" y="13" width="4" height="7" rx="1.5"/></svg>',
  Tech: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="16" height="11" rx="1.5"/><path d="M2 19h20"/></svg>',
  "Home & TVs": '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="12" rx="1.5"/><path d="M9 21h6"/></svg>',
  Kitchen: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h11v6a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4z"/><path d="M16 9h2a2 2 0 0 1 0 4h-2M8 8V5M12 8V4"/></svg>',
  Toys: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="7" height="7" rx="1"/><rect x="13" y="4" width="7" height="7" rx="1"/><rect x="4" y="13" width="7" height="7" rx="1"/><rect x="13" y="13" width="7" height="7" rx="1"/></svg>',
  Fashion: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 16c4-1 6-6 7-9l1-2 1 2c1 3 3 8 7 9l-2 3H6z"/></svg>',
};

const state = {
  q: "",
  cats: new Set(),
  stores: new Set(),
  minPct: 0,
  verdict: "all",
  sort: "score",
};

function parseHash() {
  const h = location.hash || "#/";
  const [path, query] = h.slice(2).split("?");
  const params = new URLSearchParams(query || "");
  return { path, params };
}

function applyFilters(list) {
  let out = list.filter((d) => {
    if (state.q) {
      const hay = (d.title + " " + d.store + " " + d.category).toLowerCase();
      if (!hay.includes(state.q.toLowerCase())) return false;
    }
    if (state.cats.size && !state.cats.has(d.category)) return false;
    if (state.stores.size && !state.stores.has(d.store)) return false;
    if (pctOff(d) < state.minPct) return false;
    if (state.verdict !== "all" && verdictOf(d).name !== state.verdict) return false;
    return true;
  });
  if (state.sort === "pct") out.sort((a, b) => pctOff(b) - pctOff(a));
  else if (state.sort === "price") out.sort((a, b) => a.price - b.price);
  else if (state.sort === "savings") out.sort((a, b) => savings(b) - savings(a));
  else out = ranked(out);
  return out;
}

function scoreBar(d) {
  const s = dealScore(d);
  const v = verdictOf(d);
  return `<div class="scorewrap"><div class="scorebar"><span style="width:${s}%"></span></div>
    <span class="scorenum">${s}</span><span class="badge ${v.cls}">${v.name}</span></div>`;
}

function rowHTML(d, rank) {
  const v = verdictOf(d);
  return `<article class="row" data-id="${d.id}">
    <span class="rank">#${rank}</span>
    <span class="glyph">${GLYPHS[d.category] || ""}</span>
    <div class="r-main">
      <a class="r-title" href="#/deal/${d.id}">${d.title}</a>
      <div class="r-sub"><span class="store">${d.store}</span> · <span>${d.category}</span> · ${checkedShort(d.checked)}</div>
    </div>
    <div class="r-price"><span class="sale">${money(d.price)}</span>
      <span class="was">${money(d.was)}</span>
      <span class="off">−${pctOff(d)}%</span></div>
    <div class="r-score">${scoreBar(d)}</div>
    <div class="r-links"><a class="btn-ev" href="#/deal/${d.id}">Evidence</a>
      <a class="btn-store" href="${d.url}" target="_blank" rel="noopener">Shop at ${d.store} ↗</a></div>
  </article>`;
}

function renderBoard() {
  const all = ranked(deals);
  const hero = all[0];
  const hv = verdictOf(hero);
  const filtered = applyFilters(deals);
  const activeFilters = state.cats.size + state.stores.size + (state.minPct ? 1 : 0) + (state.verdict !== "all" ? 1 : 0) + (state.q ? 1 : 0);

  app.innerHTML = `
  <section class="hero">
    <div class="hero-tag">★ #1 VERIFIED DEAL</div>
    <h2>${hero.title}</h2>
    <p class="hero-line">${money(hero.price)} at ${hero.store} — was ${money(hero.was)}, save ${money(savings(hero))} (−${pctOff(hero)}%). ${hero.evidence[0]}</p>
    <div class="hero-foot">${scoreBar(hero)}
      <a class="btn-ev big" href="#/deal/${hero.id}">Why it's real →</a>
      <a class="btn-store big" href="${hero.url}" target="_blank" rel="noopener">Shop at ${hero.store} ↗</a></div>
  </section>

  <section class="controls" aria-label="Search and filters">
    <input id="q" type="search" placeholder="Search deals, stores, categories…" value="${state.q.replace(/"/g, "&quot;")}" aria-label="Search deals">
    <div class="chips" id="cat-chips" role="group" aria-label="Category">
      ${CATEGORIES.map((c) => `<button class="chip${state.cats.has(c) ? " on" : ""}" data-cat="${c}">${c}</button>`).join("")}
    </div>
    <div class="chips" id="store-chips" role="group" aria-label="Store">
      ${STORES.map((s) => `<button class="chip store-chip${state.stores.has(s) ? " on" : ""}" data-store="${s}">${s}</button>`).join("")}
    </div>
    <div class="selects">
      <label>Min discount <select id="minpct">
        ${[0, 20, 30, 40, 50, 60].map((p) => `<option value="${p}"${state.minPct === p ? " selected" : ""}>${p === 0 ? "Any" : "≥ " + p + "%"}</option>`).join("")}
      </select></label>
      <label>Verdict <select id="verdict">
        <option value="all"${state.verdict === "all" ? " selected" : ""}>All verdicts</option>
        ${["TRUE LOW", "STRONG DEAL", "ROUTINE SALE"].map((v) => `<option${state.verdict === v ? " selected" : ""}>${v}</option>`).join("")}
      </select></label>
      <label>Sort <select id="sort">
        <option value="score"${state.sort === "score" ? " selected" : ""}>Best score first</option>
        <option value="pct"${state.sort === "pct" ? " selected" : ""}>Biggest % off</option>
        <option value="savings"${state.sort === "savings" ? " selected" : ""}>Biggest $ saving</option>
        <option value="price"${state.sort === "price" ? " selected" : ""}>Lowest price</option>
      </select></label>
      ${activeFilters ? `<button id="clear" class="clear">Clear all (${activeFilters}) ✕</button>` : ""}
    </div>
    <p class="count" id="count">${filtered.length} of ${deals.length} deals · ranked by DEAL SCORE · all prices checked 27 Nov 2026</p>
  </section>

  <section class="board" id="board">
    ${filtered.length ? filtered.map((d) => rowHTML(d, all.indexOf(d) + 1)).join("") : `<p class="empty">No deals match those filters. <button id="clear2" class="clear">Clear all filters</button></p>`}
  </section>

  <section class="method">
    <h3>How DEAL SCORE works</h3>
    <p>Score = % off + evidence bonus + up to 15 points for dollars saved (score 30–98).
    Bonus: 45 = record low or doorbuster headline · 35 = lowest seen / strong multi-source ·
    25 = verified multi-source · 15 = single-source or caveated. TRUE LOW ≥ 85 · STRONG DEAL 60–84 ·
    ROUTINE SALE &lt; 60. Ties break by dollars saved, then % off. Every score links to its evidence page; nothing here is a guess —
    each price was read from the store or a deals source naming the store, and the source is named on every deal.</p>
    <p><a href="#/compare">Compare the same product across stores →</a> · All ${deals.length} deals checked ${checkedShort(CHECKED_AT)}.</p>
  </section>`;

  $("#q").addEventListener("input", (e) => { state.q = e.target.value; renderBoardKeepFocus(); });
  $("#cat-chips").addEventListener("click", (e) => {
    const b = e.target.closest("[data-cat]"); if (!b) return;
    const c = b.dataset.cat;
    state.cats.has(c) ? state.cats.delete(c) : state.cats.add(c);
    renderBoard();
  });
  $("#store-chips").addEventListener("click", (e) => {
    const b = e.target.closest("[data-store]"); if (!b) return;
    const s = b.dataset.store;
    state.stores.has(s) ? state.stores.delete(s) : state.stores.add(s);
    renderBoard();
  });
  $("#minpct").addEventListener("change", (e) => { state.minPct = +e.target.value; renderBoard(); });
  $("#verdict").addEventListener("change", (e) => { state.verdict = e.target.value; renderBoard(); });
  $("#sort").addEventListener("change", (e) => { state.sort = e.target.value; renderBoard(); });
  const clear = $("#clear"); if (clear) clear.addEventListener("click", resetFilters);
  const clear2 = $("#clear2"); if (clear2) clear2.addEventListener("click", resetFilters);
}

let focusRestore = false;
function renderBoardKeepFocus() {
  focusRestore = true;
  const pos = $("#q") ? $("#q").selectionStart : 0;
  renderBoard();
  const q = $("#q");
  if (q) { q.focus(); q.setSelectionRange(pos, pos); }
}

function resetFilters() {
  state.q = ""; state.cats.clear(); state.stores.clear();
  state.minPct = 0; state.verdict = "all"; state.sort = "score";
  renderBoard();
}

function renderDetail(id) {
  const d = deals.find((x) => x.id === id);
  if (!d) { app.innerHTML = `<p class="empty">Deal not found. <a href="#/">Back to the board</a></p>`; return; }
  const v = verdictOf(d);
  const rank = ranked(deals).indexOf(d) + 1;
  const wasPct = Math.round((d.price / d.was) * 100);
  const rawScore = pctOff(d) + d.bonus + Math.min(15, savings(d) / 25);
  const capped = rawScore > 98 ? ` (raw ${Math.round(rawScore)}, capped at 98)` : "";
  app.innerHTML = `
  <p class="crumb"><a href="#/">← All ${deals.length} deals</a> · Rank #${rank} of ${deals.length}</p>
  <section class="detail">
    <div class="d-head">
      <span class="glyph big">${GLYPHS[d.category] || ""}</span>
      <div><h2>${d.title}</h2>
      <p class="d-sub">${d.store} · ${d.category} · checked ${checkedShort(d.checked)}</p></div>
    </div>
    <div class="d-prices">
      <div><span class="lbl">SALE PRICE</span><span class="sale big">${money(d.price)}</span></div>
      <div><span class="lbl">USUAL PRICE</span><span class="was big">${money(d.was)}</span></div>
      <div><span class="lbl">YOU SAVE</span><span class="save big">${money(savings(d))} (−${pctOff(d)}%)</span></div>
    </div>
    <div class="before-after" aria-label="Before and after price bar">
      <div class="ba-track"><span class="ba-was" style="width:100%"></span><span class="ba-now" style="width:${wasPct}%"></span></div>
      <div class="ba-labels"><span>Usual ${money(d.was)}</span><span>Sale ${money(d.price)} — ${wasPct}% of the usual price</span></div>
    </div>
    <div class="d-score">${scoreBar(d)}
      <p class="score-note">Score ${dealScore(d)} = ${pctOff(d)}% off + ${d.bonus} evidence bonus + ${Math.min(15, Math.round(savings(d) / 25))} for $${Math.round(savings(d))} saved${capped}.</p></div>
    <h3>Why this is really a deal</h3>
    <ul class="evidence">${d.evidence.map((e) => `<li>${e}</li>`).join("")}</ul>
    ${d.cross ? `<p class="cross">↔ Same product elsewhere: ${d.cross}</p>` : ""}
    <p class="src">Source: ${d.source}. Price read ${checkedShort(d.checked)}. Prices can change — the store page is the final word.</p>
    <div class="d-actions"><a class="btn-store big" href="${d.url}" target="_blank" rel="noopener">Shop at ${d.store} ↗</a>
    <a class="btn-ev big" href="#/compare">Compare across stores</a></div>
  </section>`;
}

function renderCompare() {
  const groups = deals.filter((d) => d.cross);
  app.innerHTML = `
  <p class="crumb"><a href="#/">← All ${deals.length} deals</a></p>
  <section class="compare">
    <h2>Same product, compared across stores</h2>
    <p class="lede">Only products where a second store's price was actually verified appear here — ${groups.length} of ${deals.length} deals. No invented overlaps.</p>
    ${groups.map((d) => `<article class="cmp-row">
      <div class="cmp-main"><a href="#/deal/${d.id}">${d.title}</a>
      <p>${d.cross}</p></div>
      <div class="cmp-price"><span class="sale">${money(d.price)}</span> <span class="store">${d.store}</span> <span class="was">${money(d.was)}</span></div>
      <a class="btn-store" href="${d.url}" target="_blank" rel="noopener">Shop at ${d.store} ↗</a>
    </article>`).join("")}
    <p class="src">Cross-store prices were read from the same named sources as the deals themselves, 27 Nov 2026.</p>
  </section>`;
}

function route() {
  const { path, params } = parseHash();
  window.scrollTo(0, 0);
  if (path.startsWith("deal/")) renderDetail(path.slice(5));
  else if (path === "compare") renderCompare();
  else {
    // Deep-linkable filters, so a filtered view can be opened (and screenshotted) by URL.
    if (params.has("q")) state.q = params.get("q");
    if (params.has("cat")) state.cats = new Set(params.get("cat").split(","));
    if (params.has("store")) state.stores = new Set(params.get("store").split(","));
    if (params.has("min")) state.minPct = +params.get("min") || 0;
    if (params.has("verdict")) state.verdict = params.get("verdict");
    if (params.has("sort")) state.sort = params.get("sort");
    renderBoard();
  }
}

window.addEventListener("hashchange", route);
route();
