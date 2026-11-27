// App wiring: hash routing (#/ list, #/deal/<id> detail), the search
// box, the category / store / discount filters and the sort control.
// State lives in the URL hash and the form controls; rendering is
// done by render.js, filtering by filters.js.

import { DEALS } from "./deals.js";
import { discountPct, filterDeals, sortDeals, uniqueValues } from "./filters.js";
import { dealDetail, dealList } from "./render.js";

const app = document.getElementById("app");
const searchInput = document.getElementById("search");
const categorySelect = document.getElementById("category");
const storeSelect = document.getElementById("store");
const discountSelect = document.getElementById("discount");
const sortSelect = document.getElementById("sort");
const countLine = document.getElementById("count");
const bestLine = document.getElementById("best");

function fillSelect(select, values, label) {
  for (const v of values) {
    const opt = document.createElement("option");
    opt.value = v;
    opt.textContent = v;
    select.appendChild(opt);
  }
}

fillSelect(categorySelect, uniqueValues(DEALS, "category"));
fillSelect(storeSelect, uniqueValues(DEALS, "store"));

const best = sortDeals(DEALS, "discount-desc").slice(0, 3);
bestLine.textContent =
  "Best right now: " +
  best.map((d) => `${d.title} — ${discountPct(d)}% off at ${d.store}`).join(" · ");

function currentFilters() {
  return {
    query: searchInput.value,
    category: categorySelect.value,
    store: storeSelect.value,
    minDiscount: Number(discountSelect.value) || 0,
  };
}

function render() {
  const hash = location.hash || "#/";
  const match = hash.match(/^#\/deal\/([\w-]+)$/);
  if (match) {
    const deal = DEALS.find((d) => d.id === match[1]);
    app.innerHTML = deal
      ? dealDetail(deal)
      : `<p class="empty">That deal is not on this board. <a href="#/">Back to all deals</a>.</p>`;
    countLine.textContent = "";
    window.scrollTo(0, 0);
  } else {
    const filtered = sortDeals(filterDeals(DEALS, currentFilters()), sortSelect.value);
    app.innerHTML = dealList(filtered);
    const newLows = filtered.filter((d) => d.signal === "new-low").length;
    countLine.textContent = `${filtered.length} of ${DEALS.length} deals · ${newLows} at a new low · prices checked 27 Nov 2026`;
  }
  window.__shotReady = true;
}

for (const el of [searchInput, categorySelect, storeSelect, discountSelect, sortSelect]) {
  el.addEventListener("input", render);
  el.addEventListener("change", render);
}

window.addEventListener("hashchange", render);
render();
