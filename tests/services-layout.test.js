const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");

const html = fs.readFileSync("servicios/index.html", "utf8");
const css = fs.readFileSync("styles.css", "utf8");

test("usa un hero centrado y tres tarjetas visuales con recursos locales", () => {
  assert.doesNotMatch(html, /services-hero__media/);
  assert.equal((html.match(/class="service-type__media"/g) || []).length, 3);
  assert.match(html, /services\/repuestos\.webp/);
});

test("mantiene 155 ubicaciones y agrega siete cadenas aliadas", () => {
  assert.equal((html.match(/class="location-card/g) || []).length, 162);
  assert.equal((html.match(/location-card--chain/g) || []).length, 7);
  assert.match(html, /data-result-count aria-live="polite">162</);
});

test("separa ubicaciones, cadenas y distribuidores en tres grids estructurales", () => {
  assert.deepEqual(
    [
      ...html.matchAll(
        /class="location-group location-group--(regular|chain|partner)"/g,
      ),
    ].map(([, type]) => type),
    ["regular", "chain", "partner"],
  );
  assert.equal((html.match(/location-card--group-start/g) || []).length, 0);
  assert.match(css, /\.services-page \.location-grid \{[^}]*display: block;/s);
  assert.match(
    css,
    /\.services-page \.location-group \{[^}]*display: grid;[^}]*grid-template-columns: repeat\(15,/s,
  );
});

test("usa tarjetas de altura natural y tipografía legible", () => {
  assert.match(css, /\.services-page \.location-card \{[^}]*min-height: 0;/s);
  assert.match(
    css,
    /\.services-page \.location-heading h3 \{[^}]*font-size: 1\.15rem;/s,
  );
  assert.doesNotMatch(
    css,
    /\.services-page \.location-card \{[^}]*min-height: 11\.5rem;/s,
  );
});

test("oculta visualmente las tarjetas descartadas por el filtro", () => {
  assert.match(
    css,
    /\.services-page \.location-card\[hidden\] \{[^}]*display: none;/s,
  );
});

test("mantiene accesibles todos los filtros en viewports bajos", () => {
  assert.match(
    css,
    /\.services-page \.filters \{[^}]*top: 6rem;[^}]*max-height: calc\(100vh - 7\.5rem\);[^}]*overflow-y: auto;/s,
  );
});

test("conserva el foco visible del buscador", () => {
  assert.doesNotMatch(
    css,
    /\.services-page \.search-field input \{[^}]*outline: 0;/s,
  );
});

test("usa el video remoto sin guardar una copia local", () => {
  assert.match(
    html,
    /<video class="home-video" autoplay muted loop playsinline/,
  );
  assert.match(
    html,
    /src="https:\/\/assets\.cdn\.filesafe\.space\/FPRaVFw7tx93l0a2mBcd\/media\/69b493f2fc51281d028123b6\.mp4"/,
  );
  assert.equal(
    fs.existsSync("Bajaj Ecuador_files/services/support.mp4"),
    false,
  );
});

test("usa las secciones inferiores de la referencia", () => {
  assert.match(html, /class="contact-section"/);
  assert.match(html, /class="faq-section"/);
  assert.match(html, /button button--blue" href="\.\.\/cotizar\/">Cotizar/);
});
