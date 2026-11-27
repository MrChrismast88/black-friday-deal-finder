// Rendering: builds the deal cards and the per-deal detail view as
// HTML strings. No network calls: everything comes from deals.js.

import { discountPct, money, saving, SIGNAL_LABEL } from "./filters.js";

function esc(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function checkTime(iso) {
  const d = new Date(iso);
  return d.toUTCString().slice(0, 22) + " UTC";
}

export function dealCard(deal) {
  const pct = discountPct(deal);
  return `<article class="card">
  <div class="card-top"><span class="cat">${esc(deal.category)}</span><span class="signal signal-${deal.signal}">${SIGNAL_LABEL[deal.signal]}</span></div>
  <h3><a href="#/deal/${deal.id}">${esc(deal.title)}</a></h3>
  <p class="store">${esc(deal.store)}</p>
  <p class="prices"><span class="price">${money(deal.price)}</span> <s class="was">${money(deal.was)}</s> <span class="pct">-${pct}%</span></p>
  <p class="save">You save ${money(saving(deal))}</p>
  <p class="checked">Checked ${checkTime(deal.checked)}</p>
  <p class="evidence">${esc(deal.evidence)}</p>
  <p class="actions"><a class="btn" href="#/deal/${deal.id}">Details</a> <a class="btn store-btn" href="${esc(deal.url)}" target="_blank" rel="noopener">View at ${esc(deal.store)} &#8599;</a></p>
</article>`;
}

export function dealList(deals) {
  if (!deals.length) {
    return `<p class="empty">No deals match those filters. Try clearing the search or lowering the minimum discount.</p>`;
  }
  return `<div class="grid">${deals.map(dealCard).join("")}</div>`;
}

export function dealDetail(deal) {
  const pct = discountPct(deal);
  return `<article class="detail">
  <p><a class="back" href="#/">&larr; All deals</a></p>
  <div class="detail-top"><span class="cat">${esc(deal.category)}</span><span class="signal signal-${deal.signal}">${SIGNAL_LABEL[deal.signal]}</span></div>
  <h2>${esc(deal.title)}</h2>
  <p class="store">Sold by <strong>${esc(deal.store)}</strong></p>
  <p class="prices big"><span class="price">${money(deal.price)}</span> <s class="was">${money(deal.was)}</s> <span class="pct">-${pct}%</span></p>
  <p class="save">You save ${money(saving(deal))} (${pct}% off the usual price of ${money(deal.was)}).</p>
  <h3>Is it really a deal?</h3>
  <p class="verdict"><strong>${SIGNAL_LABEL[deal.signal]}.</strong> ${esc(deal.evidence)}</p>
  <h3>Price check</h3>
  <p>Price read <strong>${checkTime(deal.checked)}</strong> (Black Friday, 27 Nov 2026).</p>
  <p>Source: ${esc(deal.source)}</p>
  <p class="actions"><a class="btn store-btn" href="${esc(deal.url)}" target="_blank" rel="noopener">Buy at ${esc(deal.store)} &#8599;</a></p>
  <p class="note">Prices move fast on Black Friday — confirm the price at checkout before you buy. This finder lists the price as read at the time above; the store's live price may have changed since.</p>
</article>`;
}
