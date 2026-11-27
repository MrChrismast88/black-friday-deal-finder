// Filtering and sorting for the deal list. Pure functions over the
// deals array: given a query, a category, a store and a minimum
// discount, return the matching deals in the requested order.

export function discountPct(deal) {
  return Math.round((1 - deal.price / deal.was) * 100);
}

export function saving(deal) {
  return Math.round((deal.was - deal.price) * 100) / 100;
}

export function money(n) {
  return "$" + n.toFixed(2).replace(/\.00$/, "");
}

export function filterDeals(deals, { query, category, store, minDiscount }) {
  const q = (query || "").trim().toLowerCase();
  return deals.filter((d) => {
    if (category && category !== "all" && d.category !== category) return false;
    if (store && store !== "all" && d.store !== store) return false;
    if (minDiscount && discountPct(d) < minDiscount) return false;
    if (q && !(d.title + " " + d.store + " " + d.category).toLowerCase().includes(q)) return false;
    return true;
  });
}

export function sortDeals(deals, mode) {
  const list = [...deals];
  if (mode === "price-asc") list.sort((a, b) => a.price - b.price);
  else if (mode === "saving-desc") list.sort((a, b) => saving(b) - saving(a));
  else if (mode === "new-low") list.sort((a, b) => (a.signal === "new-low" ? 0 : 1) - (b.signal === "new-low" ? 0 : 1) || discountPct(b) - discountPct(a));
  else list.sort((a, b) => discountPct(b) - discountPct(a)); // biggest discount first
  return list;
}

export const SIGNAL_LABEL = {
  "new-low": "New low",
  strong: "Strong price",
  routine: "Routine sale",
  inflated: "Inflated list",
};

export const CATEGORIES = [...new Set([])]; // filled by caller from data

export function uniqueValues(deals, key) {
  return [...new Set(deals.map((d) => d[key]))].sort();
}
