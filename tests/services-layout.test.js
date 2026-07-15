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

test('mantiene las tarjetas del directorio compactas y sin empujar el teléfono al fondo', () => {
  assert.match(css, /\.services-page \.location-card \{[^}]*min-height: 11\.5rem;/s);
  assert.match(css, /\.services-page \.location-phone \{[^}]*margin: \.65rem 0 0;/s);
  assert.doesNotMatch(css, /\.services-page \.location-phone \{[^}]*margin: auto 0 0;/s);
});

test('oculta visualmente las tarjetas descartadas por el filtro', () => {
  assert.match(css, /\.services-page \.location-card\[hidden\] \{[^}]*display: none;/s);
});
