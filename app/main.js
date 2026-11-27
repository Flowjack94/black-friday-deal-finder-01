// Deal Beacon: hash routes (#/ and #/deal/<id>), live search and filters.
// The list re-renders from the filter state on every change; window.__shotReady is false
// while a page renders and true once it is on screen, so a screenshot script knows
// when to capture.

import { deals, pctOff, saveUsd } from "./data.js";
import { dealView, listView, missingView } from "./views.js";

const app = document.getElementById("app");

const state = { q: "", category: "All", store: "All stores", minoff: 0, sort: "pct" };

function filtered() {
  const q = state.q.trim().toLowerCase();
  let list = deals.filter((d) => {
    if (q && !(d.title + " " + d.store + " " + d.category).toLowerCase().includes(q)) return false;
    if (state.category !== "All" && d.category !== state.category) return false;
    if (state.store !== "All stores" && d.store !== state.store) return false;
    if (pctOff(d) < state.minoff) return false;
    return true;
  });
  const by = {
    pct: (a, b) => pctOff(b) - pctOff(a),
    save: (a, b) => saveUsd(b) - saveUsd(a),
    low: (a, b) => a.price - b.price,
    high: (a, b) => b.price - a.price,
  };
  return [...list].sort(by[state.sort]);
}

function render() {
  window.__shotReady = false;
  const match = location.hash.match(/^#\/deal\/([^/?]+)/);
  if (match) {
    const found = deals.find((d) => d.id === decodeURIComponent(match[1]));
    document.title = `${found ? found.title : "Not found"} | Deal Beacon`;
    app.innerHTML = found ? dealView(found) : missingView();
  } else {
    document.title = "Deal Beacon — Black Friday 2026, checked today";
    app.innerHTML = listView(filtered(), state);
    const q = app.querySelector("#q");
    const store = app.querySelector("#store");
    const minoff = app.querySelector("#minoff");
    const sort = app.querySelector("#sort");
    q.addEventListener("input", () => {
      state.q = q.value;
      const at = q.selectionStart;
      render();
      const next = app.querySelector("#q");
      next.focus();
      next.setSelectionRange(at, at);
    });
    store.addEventListener("change", () => {
      state.store = store.value;
      render();
    });
    minoff.addEventListener("change", () => {
      state.minoff = Number(minoff.value);
      render();
    });
    sort.addEventListener("change", () => {
      state.sort = sort.value;
      render();
    });
    app.querySelectorAll(".chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        state.category = chip.dataset.cat;
        render();
      });
    });
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener("hashchange", render);
render();
