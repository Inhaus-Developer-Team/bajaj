const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');

const html = fs.readFileSync('servicios/index.html', 'utf8');
const css = fs.readFileSync('styles.css', 'utf8');

test('usa un hero centrado y tres tarjetas visuales con recursos locales', () => {
  assert.doesNotMatch(html, /services-hero__media/);
  assert.equal((html.match(/class="service-type__media"/g) || []).length, 3);
  assert.match(html, /services\/repuestos\.webp/);
});

test('mantiene 155 ubicaciones y agrega siete cadenas aliadas', () => {
  assert.equal((html.match(/class="location-card/g) || []).length, 162);
  assert.equal((html.match(/location-card--chain/g) || []).length, 7);
  assert.equal((html.match(/location-card--group-start/g) || []).length, 2);
  assert.match(html, /data-result-count aria-live="polite">162</);
});

test('usa tarjetas de altura natural y tipografía legible', () => {
  assert.match(css, /\.services-page \.location-card \{[^}]*min-height: 0;/s);
  assert.match(css, /\.services-page \.location-heading h3 \{[^}]*font-size: 1\.15rem;/s);
  assert.doesNotMatch(css, /\.services-page \.location-card \{[^}]*min-height: 11\.5rem;/s);
});

test('oculta visualmente las tarjetas descartadas por el filtro', () => {
  assert.match(css, /\.services-page \.location-card\[hidden\] \{[^}]*display: none;/s);
});
