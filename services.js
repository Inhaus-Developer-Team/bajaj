const normalizeText = (value) =>
  String(value)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim()
    .toLowerCase();

function matchesLocation(location, filters) {
  const textMatches =
    !filters.query ||
    normalizeText(location.search).includes(normalizeText(filters.query));
  const provinceMatches =
    !filters.provinces.length ||
    filters.provinces.some((value) => location.provinces.includes(value));
  const serviceMatches =
    !filters.services.length ||
    filters.services.every((value) => location.services.includes(value));
  return textMatches && provinceMatches && serviceMatches;
}

function initServiceFilters(root = document) {
  const search = root.querySelector("[data-search-input]");
  const cards = [...root.querySelectorAll(".location-card")];
  const provinceInputs = [...root.querySelectorAll('input[name="province"]')];
  const serviceInputs = [...root.querySelectorAll('input[name="service"]')];
  const count = root.querySelector("[data-result-count]");
  const emptyState = root.querySelector("[data-empty-state]");
  const activeFilter = root.querySelector("[data-active-filter]");
  const clear = root.querySelector("[data-clear-filters]");

  if (!search || !cards.length) return;

  const selected = (inputs) =>
    inputs.filter((input) => input.checked).map((input) => input.value);
  const apply = () => {
    const filters = {
      query: search.value,
      provinces: selected(provinceInputs),
      services: selected(serviceInputs),
    };
    let visible = 0;

    cards.forEach((card) => {
      const show = matchesLocation(
        {
          search: card.dataset.search,
          provinces: card.dataset.provinces.split("|"),
          services: card.dataset.services.split("|"),
        },
        filters,
      );
      card.hidden = !show;
      if (show) visible += 1;
    });

    count.textContent = visible;
    emptyState.hidden = visible !== 0;
    const labels = [
      filters.query && `“${filters.query}”`,
      ...filters.provinces,
      ...filters.services,
    ].filter(Boolean);
    activeFilter.textContent = labels.length ? labels.join(" · ") : "Todos";
  };

  search.addEventListener("input", apply);
  [...provinceInputs, ...serviceInputs].forEach((input) =>
    input.addEventListener("change", apply),
  );
  clear.addEventListener("click", () => {
    search.value = "";
    [...provinceInputs, ...serviceInputs].forEach((input) => {
      input.checked = false;
    });
    apply();
    search.focus();
  });
  apply();
}

if (typeof module !== "undefined")
  module.exports = { normalizeText, matchesLocation };
if (typeof document !== "undefined")
  document.addEventListener("DOMContentLoaded", () => initServiceFilters());
