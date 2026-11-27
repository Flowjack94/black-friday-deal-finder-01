// Deal Beacon's views: the board, one deal, and the empty state. Plain string templates,
// no framework, no network — every link out is a store link, every other file is local.

import { CHECKED_LABEL, deals, money, pctOff, saveUsd } from "./data.js";

function esc(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function verdictClass(v) {
  return v.toLowerCase().replace(" ", "-");
}

export function statsBar(list) {
  const totalSave = list.reduce((s, d) => s + saveUsd(d), 0);
  const best = list.reduce((a, d) => (pctOff(d) > pctOff(a) ? d : a), list[0]);
  const stores = new Set(list.map((d) => d.store)).size;
  return `<section class="stats" aria-label="Board summary">
    <div class="stat"><b>${list.length}</b><span>deals checked today</span></div>
    <div class="stat"><b>${money(totalSave)}</b><span>total savings on this board</span></div>
    <div class="stat"><b>${pctOff(best)}% off</b><span>deepest cut: ${esc(best.title)}</span></div>
    <div class="stat"><b>${stores}</b><span>stores</span></div>
  </section>`;
}

export function card(d) {
  return `<li class="card">
    <div class="meta"><span>${esc(d.store)}</span><span>${esc(d.category)}</span></div>
    <h3><a href="#/deal/${d.id}">${esc(d.title)}</a></h3>
    <div class="prices">
      <span class="price">${money(d.price)}</span>
      <span class="was">${money(d.was)}</span>
      <span class="save">save ${money(saveUsd(d))} (${pctOff(d)}%)</span>
    </div>
    <span class="verdict ${verdictClass(d.verdict)}">${esc(d.verdict)}</span>
    <p class="evidence">${esc(d.evidence)}</p>
    <a class="buy" href="${esc(d.url)}" target="_blank" rel="noopener">Buy at ${esc(d.store)}</a>
  </li>`;
}

export function listView(list, state) {
  const cats = ["All", ...new Set(deals.map((d) => d.category))].sort();
  const stores = ["All stores", ...new Set(deals.map((d) => d.store))].sort();
  const chips = cats
    .map(
      (c) =>
        `<button class="chip" type="button" data-cat="${esc(c)}" aria-pressed="${state.category === c}">${esc(c)}</button>`,
    )
    .join("");
  const rows = list.map(card).join("");
  return `
  ${statsBar(list)}
  <p class="count">${list.length} of ${deals.length} deals · prices checked ${esc(CHECKED_LABEL)}</p>
  <div class="controls">
    <input type="search" id="q" placeholder="Search deals — try “Sony” or “TV”" value="${esc(state.q)}" aria-label="Search deals">
    <label>Store
      <select id="store">${stores.map((s) => `<option${state.store === s ? " selected" : ""}>${esc(s)}</option>`).join("")}</select>
    </label>
    <label>At least
      <select id="minoff">
        ${[0, 20, 30, 40, 50].map((n) => `<option value="${n}"${state.minoff === n ? " selected" : ""}>${n === 0 ? "any discount" : n + "% off"}</option>`).join("")}
      </select>
    </label>
    <label>Sort
      <select id="sort">
        <option value="pct"${state.sort === "pct" ? " selected" : ""}>Biggest % off</option>
        <option value="save"${state.sort === "save" ? " selected" : ""}>Biggest saving</option>
        <option value="low"${state.sort === "low" ? " selected" : ""}>Lowest price</option>
        <option value="high"${state.sort === "high" ? " selected" : ""}>Highest price</option>
      </select>
    </label>
  </div>
  <div class="chips">${chips}</div>
  ${rows ? `<ul class="deals">${rows}</ul>` : `<p class="empty">No deals match those filters. Try clearing the search or lowering the discount.</p>`}`;
}

export function dealView(d) {
  return `<article class="detail">
    <p><a class="back" href="#/">&larr; All deals</a></p>
    <span class="verdict ${verdictClass(d.verdict)}">${esc(d.verdict)}</span>
    <h2>${esc(d.title)}</h2>
    <p class="meta">${esc(d.store)} · ${esc(d.category)}</p>
    <div class="prices">
      <span class="price">${money(d.price)}</span>
      <span class="was">${money(d.was)}</span>
      <span class="save">save ${money(saveUsd(d))} (${pctOff(d)}%)</span>
    </div>
    <dl>
      <dt>Store</dt><dd>${esc(d.store)}</dd>
      <dt>Sale price</dt><dd>${money(d.price)}</dd>
      <dt>Usual price</dt><dd>${money(d.was)}</dd>
      <dt>Checked</dt><dd>${esc(CHECKED_LABEL)}</dd>
      <dt>Where read</dt><dd>${esc(d.source)}</dd>
    </dl>
    <p class="evidence-box"><strong>Is it really a deal?</strong> ${esc(d.evidence)}</p>
    <p><a class="buy" href="${esc(d.url)}" target="_blank" rel="noopener">Buy at ${esc(d.store)}</a></p>
  </article>`;
}

export function missingView() {
  return `<p class="empty">That deal is not on this board. <a class="back" href="#/">Back to all deals</a></p>`;
}
