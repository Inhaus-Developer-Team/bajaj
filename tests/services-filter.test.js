const test = require("node:test");
const assert = require("node:assert/strict");
const { normalizeText, matchesLocation } = require("../services.js");

test("normaliza mayúsculas, espacios y acentos", () => {
  assert.equal(normalizeText("  MECÁNICA Godos  "), "mecanica godos");
});

test("acepta una tarjeta que cumple búsqueda, provincia y servicio", () => {
  const location = {
    search: "Moto Republic Quito Cuenca",
    provinces: ["Pichincha", "Azuay"],
    services: ["Venta"],
  };

  assert.equal(
    matchesLocation(location, {
      query: "QUÍTO",
      provinces: ["Azuay"],
      services: ["Venta"],
    }),
    true,
  );
});

test("rechaza una provincia o un servicio ausente", () => {
  const location = {
    search: "Moto Republic Quito Cuenca",
    provinces: ["Pichincha", "Azuay"],
    services: ["Venta"],
  };

  assert.equal(
    matchesLocation(location, {
      query: "",
      provinces: ["Guayas"],
      services: [],
    }),
    false,
  );
  assert.equal(
    matchesLocation(location, {
      query: "",
      provinces: [],
      services: ["Taller"],
    }),
    false,
  );
});
