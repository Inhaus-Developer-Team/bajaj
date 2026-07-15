# Página de Servicios de Bajaj Ecuador — Plan de Implementación

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Crear una réplica estática completa y responsive de la página de servicios con navegación y footer compartidos, un directorio nacional de 155 establecimientos y filtros nativos.

**Architecture:** `servicios/index.html` conserva todo el contenido específico y las tarjetas del directorio como HTML accesible. `app.js` define el header y footer compartidos; `services.js` contiene únicamente la lógica de filtrado y expone funciones puras para probarlas con el test runner nativo de Node. `styles.css` concentra el sistema visual y los breakpoints.

**Tech Stack:** HTML5, CSS3, JavaScript nativo, `node:test`, Python 3 `http.server`.

## Global Constraints

- No añadir frameworks, paquetes, compiladores, backend, analítica ni Webflow runtime.
- Reutilizar recursos locales y descargar solamente imágenes observadas en la página de referencia.
- Usar rutas relativas compatibles con GitHub Pages en un subdirectorio.
- Mantener visible el contenido del directorio si JavaScript falla.
- Respetar teclado, contraste, jerarquía semántica y `prefers-reduced-motion`.

---

### Task 1: Shell compartido y estructura de la página

**Files:**
- Create: `logo.svg`
- Create: `app.js`
- Create: `styles.css`
- Create: `servicios/index.html`
- Create: `Bajaj Ecuador_files/services/*`
- Modify: `index.html`

**Interfaces:**
- Produces: `<site-header>`, `<site-footer>`, `rootFrom(element): string`, `initNavigation(): void`.
- Consumes: recursos de `Bajaj Ecuador_files/` y la marca SVG ya incrustada en `index.html`.

- [ ] **Step 1: Copiar los recursos visuales necesarios**

Copiar desde `/var/folders/g4/4twvffj15p3006dz6544lrqm0000gn/T/browser-use/assets/42f23113-0123-48de-8ba9-194c85c91e36/` a `Bajaj Ecuador_files/services/`: `8824ef21ce968cde.png` como `background.png`, `103b5cb61a2daeee.jpeg` como `support.jpg`, `6a0c9ff42162cf89.jpeg` como `workshop.jpg`, `a653ce175090b197.jpeg` como `cuenca.jpg`, `4ec0eec400012aa5.png` como `isologo.png`, `f4e12235c215029c.svg` como `search.svg` y `5566bbe97b151d39.svg` como `close.svg`. Conservar el contenido binario sin transformación.

- [ ] **Step 2: Crear el header y footer compartidos**

`app.js` debe definir custom elements que resuelvan rutas desde `data-root`:

```js
const rootFrom = element => element.ownerDocument.documentElement.dataset.root || './';

class SiteHeader extends HTMLElement {
  connectedCallback() {
    const root = rootFrom(this);
    this.innerHTML = `<header class="site-header"><div class="nav-row"><a class="brand" href="${root}" aria-label="Bajaj Ecuador, inicio"><img src="${root}logo.svg" alt="Bajaj"></a><nav class="desktop-nav" aria-label="Navegación principal"><a href="${root}modelos/">Modelos</a><a href="${root}empresa/">Empresa</a><a href="${root}blog/">Blog</a><a href="${root}servicios/" aria-current="page">Centro de Atención</a></nav><a class="button button--nav" href="${root}cotizar/">Cotizar</a><button class="menu-toggle" type="button" aria-expanded="false" aria-controls="mobile-menu"><span></span><span></span><span class="sr-only">Abrir menú</span></button></div><nav class="mobile-menu" id="mobile-menu" aria-label="Menú móvil" hidden><a href="${root}">Inicio</a><a href="${root}modelos/">Modelos</a><a href="${root}empresa/">Empresa</a><a href="${root}blog/">Blog</a><a href="${root}servicios/">Centro de Atención</a><a href="${root}cotizar/">Cotizar</a></nav></header>`;
  }
}

class SiteFooter extends HTMLElement {
  connectedCallback() {
    const root = rootFrom(this);
    this.innerHTML = `<footer class="site-footer"><div class="footer-grid"><div><img class="footer-logo" src="${root}logo.svg" alt="Bajaj"><p class="eyebrow">Matriz</p><a href="https://maps.app.goo.gl/JDiTv5HECyGkKvPy5" target="_blank" rel="noreferrer">Los Cipreces 4-15 y Ordoñez Lasso<br>Cuenca, EC.</a></div><div><p class="eyebrow">Sitio</p><a href="${root}modelos/">Modelos</a><a href="${root}servicios/">Servicios</a><a href="${root}empresa/">Empresa</a><a href="${root}blog/">Blog</a><a href="${root}cotizar/">Cotizar</a></div><div><p class="eyebrow">Correo</p><a href="mailto:info@inmot.com.ec">info@inmot.com.ec</a><p class="eyebrow">Redes Sociales</p><a href="https://www.instagram.com/bajajec/">Instagram</a><a href="https://www.facebook.com/Bajaj.ec/">Facebook</a></div><div><p class="eyebrow">Legal</p><a href="${root}politicas/aviso-de-privacidad/">Aviso de privacidad</a><a href="${root}politicas/politica-de-proteccion-de-datos-personales/">Protección de datos personales</a><a href="${root}politicas/terminos-y-condiciones/">Términos y condiciones</a></div></div><p class="footer-bottom">Copyright 2026 © BAJAJ Ecuador.</p></footer><a class="whatsapp" href="https://api.whatsapp.com/send/?phone=593991128607" target="_blank" rel="noreferrer">Escríbenos</a>`;
  }
}
```

El menú móvil alternará `hidden` y `aria-expanded`; Escape y los enlaces cerrarán el panel.

- [ ] **Step 3: Crear el esqueleto semántico de servicios**

`servicios/index.html` debe usar `data-root="../"`, cargar `../styles.css`, `../app.js` y `../services.js`, e incluir `<site-header>`, `<main>` y `<site-footer>`. El orden del `<main>` será hero, accesos de servicio, directorio, respaldo, contacto y FAQ.

- [ ] **Step 4: Enlazar la portada local con la nueva ruta**

Sustituir únicamente los enlaces absolutos a `https://www.bajajecuador.com/servicios` dentro de `index.html` por `./servicios/`; no reestructurar la exportación existente.

- [ ] **Step 5: Comprobar el shell**

Run:

```bash
python3 -c "from pathlib import Path; h=Path('servicios/index.html').read_text(); assert '<site-header' in h; assert '<site-footer' in h; assert '../styles.css' in h; assert '../app.js' in h"
```

Expected: exit 0.

---

### Task 2: Motor de filtrado con TDD

**Files:**
- Create: `services.js`
- Create: `tests/services-filter.test.js`

**Interfaces:**
- Produces: `normalizeText(value): string`, `matchesLocation(location, filters): boolean`, `initServiceFilters(root=document): void`.
- Consumes: tarjetas con `data-search`, `data-provinces` y `data-services`.

- [ ] **Step 1: Escribir las pruebas fallidas**

```js
const test = require('node:test');
const assert = require('node:assert/strict');
const { normalizeText, matchesLocation } = require('../services.js');

test('normaliza mayúsculas y acentos', () => {
  assert.equal(normalizeText('  MECÁNICA Godos  '), 'mecanica godos');
});

test('combina búsqueda, provincias y servicios', () => {
  const location = {
    search: 'Moto Republic Quito Cuenca',
    provinces: ['Pichincha', 'Azuay'],
    services: ['Venta']
  };
  assert.equal(matchesLocation(location, { query: 'quito', provinces: ['Azuay'], services: ['Venta'] }), true);
  assert.equal(matchesLocation(location, { query: 'quito', provinces: ['Guayas'], services: [] }), false);
  assert.equal(matchesLocation(location, { query: '', provinces: [], services: ['Taller'] }), false);
});
```

- [ ] **Step 2: Verificar RED**

Run: `node --test tests/services-filter.test.js`

Expected: FAIL porque `services.js` todavía no existe o no exporta las funciones.

- [ ] **Step 3: Implementar lo mínimo**

```js
const normalizeText = value => String(value).normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim().toLowerCase();

function matchesLocation(location, filters) {
  const textMatches = !filters.query || normalizeText(location.search).includes(normalizeText(filters.query));
  const provinceMatches = !filters.provinces.length || filters.provinces.some(value => location.provinces.includes(value));
  const serviceMatches = !filters.services.length || filters.services.every(value => location.services.includes(value));
  return textMatches && provinceMatches && serviceMatches;
}

if (typeof module !== 'undefined') module.exports = { normalizeText, matchesLocation };
```

`initServiceFilters` leerá los controles, ocultará tarjetas con `hidden`, actualizará `[data-result-count]`, alternará `[data-empty-state]` y limpiará búsqueda y checkboxes con `[data-clear-filters]`.

- [ ] **Step 4: Verificar GREEN**

Run: `node --test tests/services-filter.test.js`

Expected: 2 tests, 2 pass, 0 fail.

---

### Task 3: Directorio completo y sistema visual

**Files:**
- Modify: `servicios/index.html`
- Modify: `styles.css`

**Interfaces:**
- Consumes: `initServiceFilters`, 155 registros extraídos del DOM de la referencia.
- Produces: tarjetas con el contrato de datos probado en Task 2.

- [ ] **Step 1: Incorporar los 155 establecimientos**

Generar un `<article class="location-card">` por registro. Cada tarjeta debe contener servicios, nombre, una o más parejas provincia/ciudad, teléfono cuando exista y enlace de mapa solamente cuando la URL sea válida. Los atributos serán:

```html
<article class="location-card"
  data-search="Machala El Oro Machala"
  data-provinces="El Oro"
  data-services="Venta|Taller">
  <div class="location-tags"><span>Venta</span><span>Taller</span></div>
  <div class="location-heading"><h3><img src="../Bajaj Ecuador_files/services/isologo.png" alt="">Machala</h3><a href="https://www.google.com/maps/place/Tienda+Bajaj+Machala/" target="_blank" rel="noreferrer">Mapa <span aria-hidden="true">→</span></a></div>
  <p class="location-place"><strong>El Oro</strong><span aria-hidden="true">|</span>Machala</p>
  <p class="location-phone"><small>Teléfono:</small><a href="tel:0979167775">0979167775</a></p>
</article>
```

- [ ] **Step 2: Crear los filtros accesibles**

Añadir buscador, 23 provincias, Taller/Venta/Repuestos, contador, limpiar y estado vacío. Los checkboxes conservarán `<label>` explícito y el contador tendrá `aria-live="polite"`.

- [ ] **Step 3: Replicar el diseño**

`styles.css` debe incluir los tokens azul Bajaj, negro, blanco y gris claro; hero fotográfico; accesos de tres columnas; directorio azul con sidebar blanca y cuadrícula de tres columnas; sección de respaldo; contacto en tres columnas; FAQ negra y footer. Breakpoints: `62rem` para navegación/tablet y `48rem` para una columna.

- [ ] **Step 4: Comprobar contenido y recursos**

Run:

```bash
python3 -c "from pathlib import Path; h=Path('servicios/index.html').read_text(); assert h.count('class=\"location-card\"') == 155; assert all(x in h for x in ['Respaldo en cada kilómetro','Puntos de venta','Soporte postventa','¿Tienes preguntas?'])"
```

Expected: exit 0.

---

### Task 4: Verificación integral

**Files:**
- Modify: `styles.css`, `app.js`, `services.js` o `servicios/index.html` solo si la verificación descubre una desviación.

**Interfaces:**
- Consumes: página terminada.
- Produces: evidencia de funcionamiento local en escritorio y móvil.

- [ ] **Step 1: Ejecutar verificaciones automáticas**

Run:

```bash
node --test tests/services-filter.test.js
git diff --check
python3 -c "from pathlib import Path; h=Path('servicios/index.html').read_text(); assert h.count('class=\"location-card\"') == 155"
```

Expected: pruebas verdes, diff limpio y 155 tarjetas.

- [ ] **Step 2: Servir el sitio**

Run: `python3 -m http.server 4173`

Expected: `http://127.0.0.1:4173/servicios/` responde 200.

- [ ] **Step 3: Verificar interacciones en navegador**

Comprobar búsqueda sin acentos, provincia, servicios combinados, limpiar filtros, contador, estado vacío, menú móvil y FAQ. Revisar consola sin errores.

- [ ] **Step 4: Comparar escritorio y móvil**

Capturar la página a 1440 px y 390 px, compararla con la referencia y corregir únicamente diferencias visibles de jerarquía, espaciado, color, escala y responsive.

- [ ] **Step 5: Verificación final fresca**

Repetir Step 1 después de cualquier ajuste y registrar `git status --short` para entregar exactamente los archivos cambiados.
