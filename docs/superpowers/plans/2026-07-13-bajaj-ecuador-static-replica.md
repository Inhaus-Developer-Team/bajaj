# Bajaj Ecuador Static Replica Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the broken Webflow capture with a faithful, responsive, animated 35-route static replica of Bajaj Ecuador that can be published directly on GitHub Pages.

**Architecture:** Every public route is represented by a directory `index.html` and uses relative paths suitable for a GitHub Pages project subdirectory. A single `styles.css` owns the visual system, a single `app.js` owns shared custom elements and progressive enhancement, and all page content remains present in semantic HTML.

**Tech Stack:** HTML5, CSS3, native JavaScript, Python 3 standard library for the final site checker.

## Global Constraints

- Deploy on GitHub Pages, including repositories served from a subdirectory.
- Use relative internal links and asset paths at every route depth.
- Use no framework, package manager, build step, backend, analytics, cookies, Webflow runtime, or jQuery.
- Use the existing local images and SVG assets in `Bajaj Ecuador_files/`.
- Preserve the original visual language and animations while respecting `prefers-reduced-motion`.
- Quote forms validate and show a simulated success state but never transmit or store data.
- Keep primary page content readable when JavaScript is unavailable.
- Do not initialize Git automatically. Commit steps apply only after the user initializes or connects the directory as a repository.

---

## File Map

### Shared files

- Modify: `index.html` — home page semantic content.
- Create: `styles.css` — tokens, layout, all page-family styles, responsive rules, and motion.
- Create: `app.js` — header/footer custom elements and progressive interactions.
- Create: `tests/check_site.py` — standard-library route and local-resource checker.

### Route files

- Create: `modelos/index.html`
- Create: `modelos/pulsar-n-125/index.html`
- Create: `modelos/pulsar-ns-200-2/index.html`
- Create: `categorias/{deportivas,sport-touring,todas,utilitarias}/index.html`
- Create: `cotizar/index.html`
- Create: `cotizar/{ct-100-es,ct-125-pro,discover-125-st,dominar-250,dominar-400,platina-100,pulsar-180-fi,pulsar-n125,pulsar-n250,pulsar-ns-160,pulsar-ns-200,pulsar-ns-200-fi,pulsar-ns400z}/index.html`
- Create: `empresa/index.html`
- Create: `servicios/index.html`
- Create: `blog/index.html`
- Create: `blog/{bajaj-motos-recibe-visita-de-la-embajada-india-en-ecuador,bajaj-somos-de-calle,historia-de-bajaj-casi-un-siglo-moviendo-al-mundo}/index.html`
- Create: `blog-categories/{articulos,guias,noticias}/index.html`
- Create: `politicas/{atencion-a-derechos,aviso-de-privacidad,politica-de-proteccion-de-datos-personales,terminos-y-condiciones}/index.html`

Every route file owns its page-specific `<main>` only. Shared header/footer markup comes from `app.js`; all route pages set `data-root` on `<html>` to `./`, `../`, or `../../` as appropriate.

---

### Task 1: Shared Foundation and Home Page

**Files:**
- Modify: `index.html`
- Create: `logo.svg` — exact Bajaj wordmark extracted from the current captured HTML.
- Create: `styles.css`
- Create: `app.js`

**Interfaces:**
- Consumes: Local assets under `Bajaj Ecuador_files/`; the inline SVG logo currently contained in `index.html` under `.navbar---logo`.
- Produces: `rootFrom(element): string`, `<site-header>`, `<site-footer>`, `initNavigation()`, `initReveal()`, `initScrollers()`, `initFilters()`, and `initQuoteForms()` for all later routes.

- [ ] **Step 1: Record the reusable logo before replacing the captured file**

Run:

```bash
rg -n -m 1 'class="navbar---logo"' index.html
```

Expected: one match containing the existing Bajaj wordmark SVG. Copy that exact `<svg>...</svg>` into `logo.svg`, add the XML namespace, and remove only the Webflow-specific `class` and `data-*` attributes. Do not keep any other Webflow markup.

- [ ] **Step 2: Run the failing foundation check**

Run:

```bash
python3 -c "from pathlib import Path; h=Path('index.html').read_text(); assert Path('styles.css').exists(); assert Path('app.js').exists(); assert 'bajaj.webflow' not in h; assert '<site-header' in h; assert '<main' in h"
```

Expected: FAIL because the shared files do not exist and `index.html` is still the Webflow capture.

- [ ] **Step 3: Create the shared CSS contract**

Start `styles.css` with these exact tokens and baseline behaviors, then add the home/header/footer component rules under clearly labeled sections:

```css
:root {
  --blue: #02569e;
  --blue-dark: #003d73;
  --ink: #0b0b0c;
  --paper: #f4f4f2;
  --white: #fff;
  --muted: #6b6b6b;
  --line: rgba(11, 11, 12, .16);
  --radius: .25rem;
  --container: 92rem;
  --section: clamp(4.5rem, 9vw, 9rem);
}

*, *::before, *::after { box-sizing: border-box; }
html { scroll-behavior: smooth; }
body { margin: 0; color: var(--ink); background: var(--white); font-family: Arial, Helvetica, sans-serif; }
img { display: block; width: 100%; height: auto; }
a { color: inherit; }
button, input, select, textarea { font: inherit; }
:focus-visible { outline: .2rem solid #ffcd00; outline-offset: .2rem; }
.container { width: min(100% - 2rem, var(--container)); margin-inline: auto; }
.section { padding-block: var(--section); }
.display { margin: 0; font-size: clamp(3rem, 8vw, 8.5rem); font-weight: 800; font-style: italic; line-height: .9; letter-spacing: -.055em; text-transform: uppercase; }
.reveal { opacity: 1; transform: none; }
.js .reveal { opacity: 0; transform: translateY(2rem); transition: opacity .7s ease, transform .7s ease; }
.js .reveal.is-visible { opacity: 1; transform: none; }

@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  *, *::before, *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important; transition-duration: .01ms !important; }
  .js .reveal { opacity: 1; transform: none; }
}
```

Add component rules for `.site-header`, `.mega-menu`, `.mobile-panel`, `.button`, `.hero`, `.category-grid`, `.model-card`, `.support`, `.manifesto`, `.faq`, `.site-footer`, `.whatsapp`, `[data-scroller]`, and their states. Use `@media (max-width: 62rem)` for the mobile navigation boundary and `@media (max-width: 48rem)` for single-column content.

- [ ] **Step 4: Create the shared JavaScript contract**

Implement `app.js` with these exact public names and progressive-enhancement rules:

```js
document.documentElement.classList.add('js');

const rootFrom = element => element.ownerDocument.documentElement.dataset.root || './';

class SiteHeader extends HTMLElement {
  connectedCallback() {
    const root = rootFrom(this);
    const links = `<a href="${root}modelos/">Modelos</a><a href="${root}empresa/">Empresa</a><a href="${root}blog/">Blog</a><a href="${root}servicios/">Centro de Atención</a><a href="${root}cotizar/">Cotizar</a>`;
    this.innerHTML = `<header class="site-header"><div class="container nav-row"><a class="brand" href="${root}" aria-label="Bajaj Ecuador, inicio"><img src="${root}logo.svg" alt="Bajaj"></a><nav class="desktop-nav" aria-label="Navegación principal"><button class="nav-link" type="button" data-menu-trigger aria-expanded="false">Modelos</button><a href="${root}empresa/">Empresa</a><a href="${root}blog/">Blog</a><a href="${root}servicios/">Centro de Atención</a></nav><a class="button button--dark quote-nav" href="${root}cotizar/">Cotizar</a><button class="menu-toggle" type="button" aria-expanded="false" aria-controls="mobile-menu"><span class="sr-only">Abrir menú</span></button></div><div class="mega-menu" data-menu hidden><div class="container mega-grid"><a href="${root}categorias/utilitarias/">Utilitarias</a><a href="${root}categorias/deportivas/">Deportivas</a><a href="${root}categorias/sport-touring/">Sport Touring</a><a href="${root}modelos/">Ver todos los modelos</a></div></div><nav class="mobile-panel" id="mobile-menu" aria-label="Menú móvil" hidden>${links}</nav></header>`;
  }
}

class SiteFooter extends HTMLElement {
  connectedCallback() {
    const root = rootFrom(this);
    this.innerHTML = `<footer class="site-footer"><div class="container footer-grid"><div><img class="footer-logo" src="${root}logo.svg" alt="Bajaj"><p>Matriz</p><a href="https://maps.app.goo.gl/JDiTv5HECyGkKvPy5">Los Cipreces 4-15 y Ordoñez Lasso<br>Cuenca, EC.</a></div><div><p>Sitio</p><a href="${root}modelos/">Modelos</a><a href="${root}servicios/">Servicios</a><a href="${root}empresa/">Empresa</a><a href="${root}blog/">Blog</a><a href="${root}cotizar/">Cotizar</a></div><div><p>Modelos</p><a href="${root}categorias/deportivas/">Deportivas</a><a href="${root}categorias/utilitarias/">Utilitarias</a><a href="${root}categorias/sport-touring/">Sport Touring</a></div><div><p>Correo</p><a href="mailto:info@inmot.com.ec">info@inmot.com.ec</a><p>Legal</p><a href="${root}politicas/aviso-de-privacidad/">Aviso de privacidad</a><a href="${root}politicas/terminos-y-condiciones/">Términos y condiciones</a></div></div><div class="container footer-bottom">Copyright 2026 © BAJAJ Ecuador.</div></footer><a class="whatsapp" href="https://api.whatsapp.com/send/?phone=593991128607" target="_blank" rel="noreferrer">Escríbenos</a>`;
  }
}

customElements.define('site-header', SiteHeader);
customElements.define('site-footer', SiteFooter);

function setOpen(trigger, panel, open) {
  trigger.setAttribute('aria-expanded', String(open));
  panel.hidden = !open;
}

function initNavigation() {
  document.querySelectorAll('[data-menu-trigger]').forEach(trigger => {
    const panel = trigger.closest('.site-header').querySelector('[data-menu]');
    trigger.addEventListener('click', () => setOpen(trigger, panel, panel.hidden));
  });
  document.querySelectorAll('.menu-toggle').forEach(trigger => {
    const panel = document.getElementById(trigger.getAttribute('aria-controls'));
    trigger.addEventListener('click', () => setOpen(trigger, panel, panel.hidden));
  });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    document.querySelectorAll('[aria-expanded="true"]').forEach(trigger => {
      const panel = trigger.matches('[data-menu-trigger]') ? trigger.closest('.site-header').querySelector('[data-menu]') : document.getElementById(trigger.getAttribute('aria-controls'));
      if (panel) setOpen(trigger, panel, false);
    });
  });
  document.addEventListener('click', event => {
    document.querySelectorAll('.site-header').forEach(header => {
      if (header.contains(event.target)) return;
      header.querySelectorAll('[aria-expanded="true"]').forEach(trigger => {
        const panel = trigger.matches('[data-menu-trigger]') ? header.querySelector('[data-menu]') : document.getElementById(trigger.getAttribute('aria-controls'));
        if (panel) setOpen(trigger, panel, false);
      });
    });
  });
}

function initReveal() {
  const items = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) return items.forEach(item => item.classList.add('is-visible'));
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('is-visible');
    observer.unobserve(entry.target);
  }), { threshold: .15 });
  items.forEach(item => observer.observe(item));
}

function initScrollers() {
  document.querySelectorAll('[data-scroll-prev], [data-scroll-next]').forEach(button => button.addEventListener('click', () => {
    const scroller = document.getElementById(button.dataset.scrollPrev || button.dataset.scrollNext);
    const direction = button.hasAttribute('data-scroll-prev') ? -1 : 1;
    scroller.scrollBy({ left: direction * scroller.clientWidth * .8, behavior: 'smooth' });
  }));
}

function initFilters() {
  document.querySelectorAll('[data-filter]').forEach(button => button.addEventListener('click', () => {
    const value = button.dataset.filter;
    document.querySelectorAll('[data-category]').forEach(card => { card.hidden = value !== 'todas' && card.dataset.category !== value; });
  }));
}

function initQuoteForms() {
  document.querySelectorAll('[data-quote-form]').forEach(form => form.addEventListener('submit', event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    form.querySelector('[data-form-success]').hidden = false;
  }));
}

document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initReveal();
  initScrollers();
  initFilters();
  initQuoteForms();
});
```

Keep the named interfaces unchanged because later tasks depend on them.

- [ ] **Step 5: Rebuild the home page in semantic HTML**

Replace `index.html` with a complete document using this order and contract:

```html
<!doctype html>
<html lang="es" data-root="./">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <meta name="description" content="Motos Bajaj en Ecuador: Pulsar, Dominar, CT y más.">
  <title>Bajaj Ecuador</title>
  <link rel="stylesheet" href="styles.css">
  <script defer src="app.js"></script>
</head>
<body>
  <site-header></site-header>
  <main>
    <section class="hero"><img src="Bajaj Ecuador_files/69b9dc12833ef95b1e79a938_Banner.webp" alt="Motociclista Bajaj avanzando de noche"><div class="hero-copy"><p>Porque no se trata solo de llegar, sino de</p><h1>Avanzar con seguridad y carácter.</h1><a class="button" href="modelos/">Modelos</a><a class="button button--blue" href="cotizar/">Cotizar</a></div></section>
    <section class="section categories reveal"><div class="container"><h2>Encuentra el modelo que soñaste</h2><div class="category-grid"><a href="categorias/utilitarias/">Utilitarias <span>Uso diario</span></a><a href="categorias/deportivas/">Deportivas <span>Estilo de vida</span></a><a href="categorias/sport-touring/">Sport Touring <span>Rutas largas</span></a></div></div></section>
    <section class="section support reveal"><div class="container support-grid"><img src="Bajaj Ecuador_files/697cd79c51e857bee3cee576_Taller_Machala01.jpeg" alt="Taller autorizado Bajaj en Machala"><div><p>Respaldo Completo Post-Venta</p><h2>Talleres, repuestos y garantía para tu respaldo.</h2><p>Tu BAJAJ sigue respaldada después de la compra, con talleres especializados, repuestos originales y cobertura en todo el país.</p><a class="button button--blue" href="servicios/">Encontrar puntos físicos</a></div></div></section>
    <section class="section featured reveal"><div class="container"><p>Modelos destacados</p><h2>Descubre nuestros modelos más vendidos</h2><div class="model-scroller" id="featured-models" data-scroller></div><button type="button" data-scroll-prev="featured-models">Anterior</button><button type="button" data-scroll-next="featured-models">Siguiente</button></div></section>
    <section class="section manifesto reveal"><div class="container"><p>Declaración de marca</p><h2>De donde venimos, la suerte no es suficiente. Lo que tenemos se gana con esfuerzo, respeto y trabajo duro. Porque sí, somos 2% suerte, 100% calle.</h2></div></section>
    <section class="section faq reveal"><div class="container"><p>FAQ</p><h2>¿Tienes preguntas? Tenemos respuestas.</h2><details><summary>¿Dónde puedo comprar una moto BAJAJ en Ecuador?</summary><p>En nuestras tiendas propias, distribuidores autorizados y cadenas aliadas, con cobertura a nivel nacional.</p></details><details><summary>¿Qué garantía tienen las motos BAJAJ?</summary><p>Contamos con garantía de hasta 60 meses o 60.000 km, lo que ocurra primero, según las condiciones de la marca.</p></details><details><summary>¿Dónde puedo realizar mantenimiento o reparaciones?</summary><p>Disponemos de una amplia red de talleres autorizados y propios a nivel nacional.</p></details><details><summary>¿BAJAJ ofrece financiamiento?</summary><p>Sí, CrediBAJAJ ofrece acceso a crédito y facilidad de pago a nivel nacional.</p></details><details><summary>¿Puedo conseguir repuestos originales BAJAJ?</summary><p>Sí. Contamos con abastecimiento permanente de repuestos originales BAJAJ.</p></details></div></section>
  </main>
  <site-footer></site-footer>
</body>
</html>
```

Populate `#featured-models` with six complete `.model-card` links for PULSAR NS 200, PULSAR N125, CT 100 ES, PLATINA 100, CT 125 PRO, and DOMINAR 250 using the catalog data in Task 2. All image `src` values must use `Bajaj Ecuador_files/...` and every image must have meaningful `alt` text.

- [ ] **Step 6: Run the foundation check**

Run the Step 2 command again.

Expected: PASS with no output.

Run:

```bash
rg -n 'webflow|jquery|gtm\.js|https://cdn' index.html styles.css app.js
```

Expected: no matches.

- [ ] **Step 7: Commit the independently usable home page when Git is available**

```bash
git add index.html styles.css app.js
git commit -m "feat: rebuild Bajaj home page"
```

Expected: one commit. If `git rev-parse --is-inside-work-tree` fails, skip only this commit step and record that Git is not initialized.

---

### Task 2: Model Listings and Category Routes

**Files:**
- Modify: `styles.css`
- Create: `modelos/index.html`
- Create: `categorias/deportivas/index.html`
- Create: `categorias/sport-touring/index.html`
- Create: `categorias/todas/index.html`
- Create: `categorias/utilitarias/index.html`

**Interfaces:**
- Consumes: `site-header`, `site-footer`, `initFilters()`, `.model-card`, `.button`, and route-depth `data-root` from Task 1.
- Produces: `.model-grid`, `[data-filter]`, and `[data-category]` markup used by model discovery links.

- [ ] **Step 1: Run the failing listing check**

```bash
python3 -c "from pathlib import Path; paths=['modelos/index.html','categorias/deportivas/index.html','categorias/sport-touring/index.html','categorias/todas/index.html','categorias/utilitarias/index.html']; assert all(Path(p).exists() for p in paths); assert Path('modelos/index.html').read_text().count('class=\"model-card') == 13"
```

Expected: FAIL because the routes do not exist.

- [ ] **Step 2: Add the complete model catalog**

Render these exact catalog entries as semantic links with a local image, name, category, price, and `data-category`:

```text
CT 100 ES | utilitarias | USD 1.679 | 69307b01e5a1c8e8d430d1da_04.1 CT 100.webp
PLATINA 100 | utilitarias | USD 1.859 | 69307a6c9492948b5c7a6418_03.1. PLATINA 100.webp
CT 125 PRO | utilitarias | USD 1.999 | 69307ea5a1847e392577450b_02. CT125.webp
DISCOVER 125 ST | utilitarias | USD 2.299 | 69307b68c3d1e547e9bfc6c6_05. DISCOVER 125.webp
PULSAR N125 | deportivas | USD 2.549 | 6a1a0f37b1281a9ad6bd332c_PULSAR N125.webp
PULSAR NS 160 | deportivas | USD 3.699 | 6a46c3e023690c60e9623c71_HIGHLIGHTS_160UG copia (1).webp
PULSAR 180 FI | deportivas | USD 2.699 | 69307c538bd2509fddd4cc29_07. PULSAR 180 FI.webp
PULSAR NS 200 | deportivas | USD 4.999 | 6a1a0f4da5e9ac44f04e00f9_PUNTOS NS200.webp
PULSAR NS 200 FI | deportivas | USD 5.549 | 69307964073495e7db6679c5_10.1 PULSAR NS 200FI.webp
PULSAR N250 | deportivas | USD 5.199 | 69307ca27df5c3f65db7100d_11. PULSAR N250.webp
PULSAR NS400Z | deportivas | USD 6.999 | 6941de68a13f56fbcfc935c3_ns400z.webp
DOMINAR 250 | sport-touring | USD 5.289 | 69307cca5b5a37a6b2d10b56_12.1. DOMINAR 250.webp
DOMINAR 400 | sport-touring | USD 7.169 | 69307d0fcdd677e3d38c3d8c_13.1 DOMINAR 400.webp
```

`modelos/index.html` and `categorias/todas/index.html` contain all 13 cards. The other category pages contain only their matching entries. Use `data-root="../"` for `modelos/` and `data-root="../../"` for every category route.

- [ ] **Step 3: Add responsive listing styles**

Add `.listing-hero`, `.filter-bar`, and `.model-grid` rules. Use four columns above 75rem, three above 62rem, two above 40rem, and one below 40rem. Model images use `aspect-ratio: 1.4; object-fit: contain; background: var(--paper)`.

- [ ] **Step 4: Run the listing check**

Run the Step 1 command again.

Expected: PASS with no output.

- [ ] **Step 5: Commit when Git is available**

```bash
git add styles.css modelos categorias
git commit -m "feat: add model catalog pages"
```

---

### Task 3: Model Detail Pages

**Files:**
- Modify: `styles.css`
- Create: `modelos/pulsar-n-125/index.html`
- Create: `modelos/pulsar-ns-200-2/index.html`

**Interfaces:**
- Consumes: Task 1 shared components and Task 2 catalog naming/pricing.
- Produces: `.model-hero`, `.spec-grid`, `.model-gallery`, and direct quote links.

- [ ] **Step 1: Run the failing detail check**

```bash
python3 -c "from pathlib import Path; paths=['modelos/pulsar-n-125/index.html','modelos/pulsar-ns-200-2/index.html']; assert all(Path(p).exists() for p in paths); assert all('class=\"spec-grid\"' in Path(p).read_text() and '../' in Path(p).read_text() for p in paths)"
```

Expected: FAIL because the detail routes do not exist.

- [ ] **Step 2: Build both detail pages**

Each page uses `data-root="../../"`, the original header/footer, a product hero, price, four concise specification cells, an editorial gallery using local product photography, and a primary link to the matching quote page.

Use these exact identity contracts:

```text
PULSAR N125 | USD 2.549 | 6a1a0f37b1281a9ad6bd332c_PULSAR N125.webp | ../../cotizar/pulsar-n125/
PULSAR NS 200 | USD 4.999 | 6a1a0f4da5e9ac44f04e00f9_PUNTOS NS200.webp | ../../cotizar/pulsar-ns-200/
```

Use the available local detail imagery as supporting gallery frames; do not load remote images or invent technical figures not present on the source page.

- [ ] **Step 3: Add detail styles and motion**

Add two-column `.model-hero`, sticky `.model-summary` on desktop, `.spec-grid` with four equal cells, and a horizontally scrollable `.model-gallery`. Disable sticky positioning below 62rem.

- [ ] **Step 4: Run the detail check and commit when available**

Run Step 1 again; expected PASS.

```bash
git add styles.css modelos/pulsar-n-125 modelos/pulsar-ns-200-2
git commit -m "feat: add model detail pages"
```

---

### Task 4: Quote Landing and Thirteen Visual Forms

**Files:**
- Modify: `styles.css`
- Create: `cotizar/index.html`
- Create: the 13 `cotizar/<slug>/index.html` files listed in the File Map.

**Interfaces:**
- Consumes: `initQuoteForms()` and shared model cards.
- Produces: `.quote-layout`, `.quote-form`, `[data-quote-form]`, and `[data-form-success]`.

- [ ] **Step 1: Run the failing quote check**

```bash
python3 -c "from pathlib import Path; slugs='ct-100-es ct-125-pro discover-125-st dominar-250 dominar-400 platina-100 pulsar-180-fi pulsar-n125 pulsar-n250 pulsar-ns-160 pulsar-ns-200 pulsar-ns-200-fi pulsar-ns400z'.split(); files=[Path('cotizar')/s/'index.html' for s in slugs]; assert Path('cotizar/index.html').exists(); assert all(p.exists() for p in files); assert all('data-quote-form' in p.read_text() and 'action=' not in p.read_text() for p in files)"
```

Expected: FAIL because the quote routes do not exist.

- [ ] **Step 2: Build the quote landing page**

Use `data-root="../"`. Present all 13 models as selectable cards linking to their quote route. Use the heading “Elige tu Bajaj y solicita una cotización” and the note “Completa los campos obligatorios para ver la confirmación de esta demostración.”

- [ ] **Step 3: Build the quote form contract on every model route**

Use `data-root="../../"` and this exact form structure with each route's model name, image, and price:

```html
<form class="quote-form" data-quote-form novalidate>
  <label>Nombre y apellido<input name="name" autocomplete="name" required></label>
  <label>Cédula<input name="id" inputmode="numeric" pattern="[0-9]{10}" required></label>
  <label>Correo electrónico<input name="email" type="email" autocomplete="email" required></label>
  <label>Teléfono<input name="phone" type="tel" autocomplete="tel" pattern="[0-9+ ]{7,15}" required></label>
  <label>Ciudad<select name="city" required><option value="">Selecciona una ciudad</option><option>Cuenca</option><option>Guayaquil</option><option>Quito</option><option>Otra</option></select></label>
  <label class="consent"><input name="privacy" type="checkbox" required> Acepto el tratamiento de mis datos para esta simulación visual.</label>
  <button class="button button--blue" type="submit">Solicitar cotización</button>
  <p class="form-success" data-form-success role="status" hidden>Gracias. Esta demostración no ha enviado tus datos.</p>
</form>
```

`initQuoteForms()` must remove `novalidate` during initialization or call `checkValidity()`/`reportValidity()` explicitly before revealing success. It must never use `fetch`, `XMLHttpRequest`, storage APIs, or an external action.

- [ ] **Step 4: Add quote styles**

Create a two-column `.quote-layout`, visible labels, large 48px-minimum controls, error-compatible borders, and a blue success panel. Collapse to one column below 62rem.

- [ ] **Step 5: Run the quote check and commit when available**

Run Step 1 again; expected PASS.

```bash
git add styles.css app.js cotizar
git commit -m "feat: add visual quote experience"
```

---

### Task 5: Company and Service Pages

**Files:**
- Modify: `styles.css`
- Create: `empresa/index.html`
- Create: `servicios/index.html`

**Interfaces:**
- Consumes: shared editorial components, local `Taller_Machala01.jpeg`, and quote buttons.
- Produces: `.editorial-hero`, `.story-grid`, `.service-grid`, and `.location-card`.

- [ ] **Step 1: Run the failing institutional check**

```bash
python3 -c "from pathlib import Path; paths=[Path('empresa/index.html'),Path('servicios/index.html')]; assert all(p.exists() for p in paths); assert 'Nuestra historia' in paths[0].read_text(); assert 'Talleres' in paths[1].read_text()"
```

Expected: FAIL because the pages do not exist.

- [ ] **Step 2: Build `empresa/index.html`**

Use `data-root="../"`. Include an editorial hero, Bajaj brand/history copy, the brand declaration “2% suerte, 100% calle”, national presence, and links to models and quote pages. Reuse local motorcycle/brand photography without remote requests.

- [ ] **Step 3: Build `servicios/index.html`**

Use `data-root="../"`. Include workshops, original parts, up-to-60-month/60,000-km warranty wording from the source FAQ, national coverage, the Matriz address, and links to quote and WhatsApp.

- [ ] **Step 4: Add editorial/service styles**

Add `.editorial-hero`, alternating `.story-grid`, three-column `.service-grid`, and `.location-card`. Preserve oversized italic headings and full-bleed image blocks.

- [ ] **Step 5: Run the check and commit when available**

Run Step 1 again; expected PASS.

```bash
git add styles.css empresa servicios
git commit -m "feat: add company and service pages"
```

---

### Task 6: Blog, Category, and Article Pages

**Files:**
- Modify: `styles.css`
- Create: `blog/index.html`
- Create: the three `blog/<slug>/index.html` article files from the File Map.
- Create: `blog-categories/{articulos,guias,noticias}/index.html`

**Interfaces:**
- Consumes: shared header/footer, local editorial imagery, and button/card styles.
- Produces: `.article-grid`, `.article-card`, `.article-hero`, and `.article-body`.

- [ ] **Step 1: Run the failing blog check**

```bash
python3 -c "from pathlib import Path; paths=['blog/index.html','blog/bajaj-motos-recibe-visita-de-la-embajada-india-en-ecuador/index.html','blog/bajaj-somos-de-calle/index.html','blog/historia-de-bajaj-casi-un-siglo-moviendo-al-mundo/index.html','blog-categories/articulos/index.html','blog-categories/guias/index.html','blog-categories/noticias/index.html']; assert all(Path(p).exists() for p in paths); assert Path('blog/index.html').read_text().count('class=\"article-card') == 3"
```

Expected: FAIL because the routes do not exist.

- [ ] **Step 2: Build the blog index and category pages**

Render exactly these three live sitemap articles as cards:

```text
Bajaj Motos recibe visita de la Embajada de India en Ecuador | noticias
Bajaj: somos de calle | articulos
Historia de Bajaj: casi un siglo moviendo al mundo | articulos
```

`blog/index.html` shows all three. Each category route shows only matching cards; when a category has no matching published article, show a designed empty state and a link back to the full blog rather than inventing content.

- [ ] **Step 3: Build the three article pages**

Use `data-root="../../"`. Each article needs a category label, exact title, local hero image, readable article body with paragraphs and subheadings based on the public source copy, and a related-article footer. Do not add publication claims or facts absent from the source page.

- [ ] **Step 4: Add blog typography and responsive rules**

Use a three-column `.article-grid`, a readable `.article-body` width no larger than 48rem, `line-height: 1.7`, and full-width hero photography. Collapse the grid at 62rem and 40rem.

- [ ] **Step 5: Run the check and commit when available**

Run Step 1 again; expected PASS.

```bash
git add styles.css blog blog-categories
git commit -m "feat: add blog and article pages"
```

---

### Task 7: Legal Pages

**Files:**
- Modify: `styles.css`
- Create: the four `politicas/<slug>/index.html` files from the File Map.

**Interfaces:**
- Consumes: shared header/footer and editorial type styles.
- Produces: `.legal-page`, `.legal-nav`, and `.legal-copy`.

- [ ] **Step 1: Run the failing legal check**

```bash
python3 -c "from pathlib import Path; slugs='atencion-a-derechos aviso-de-privacidad politica-de-proteccion-de-datos-personales terminos-y-condiciones'.split(); files=[Path('politicas')/s/'index.html' for s in slugs]; assert all(p.exists() for p in files); assert all('class=\"legal-copy\"' in p.read_text() for p in files)"
```

Expected: FAIL because the routes do not exist.

- [ ] **Step 2: Build all four legal documents**

Use `data-root="../../"`. Preserve the public document titles and visible source-page copy in semantic sections. Add an in-page navigation list linking to headings when a document has more than three sections. Do not summarize, rewrite, or invent legal terms.

- [ ] **Step 3: Add legal readability styles**

Set `.legal-copy` to a maximum width of 52rem, `line-height: 1.75`, and clear spacing between headings, paragraphs, and lists. Keep the shared brand header/footer but avoid decorative animation inside legal text.

- [ ] **Step 4: Run the check and commit when available**

Run Step 1 again; expected PASS.

```bash
git add styles.css politicas
git commit -m "feat: add legal policy pages"
```

---

### Task 8: Site-Wide Checker, Accessibility, and Browser Verification

**Files:**
- Modify: any route file with a discovered broken link, missing label, or invalid asset reference.
- Modify: `styles.css`
- Modify: `app.js`
- Create: `tests/check_site.py`

**Interfaces:**
- Consumes: all 35 route pages, shared CSS/JS, and local assets.
- Produces: one runnable `python3 tests/check_site.py` check with exit code 0 only when the static site is internally consistent.

- [ ] **Step 1: Write the final checker**

Create `tests/check_site.py` using only `argparse`, `html.parser`, `pathlib`, and `urllib.parse`. It must:

```python
EXPECTED_ROUTES = {
    '/', '/blog/', '/cotizar/', '/empresa/', '/servicios/', '/modelos/',
    '/blog/bajaj-motos-recibe-visita-de-la-embajada-india-en-ecuador/',
    '/blog/bajaj-somos-de-calle/',
    '/blog/historia-de-bajaj-casi-un-siglo-moviendo-al-mundo/',
    '/blog-categories/articulos/', '/blog-categories/guias/', '/blog-categories/noticias/',
    '/modelos/pulsar-n-125/', '/modelos/pulsar-ns-200-2/',
    '/cotizar/ct-100-es/', '/cotizar/ct-125-pro/', '/cotizar/discover-125-st/',
    '/cotizar/dominar-250/', '/cotizar/dominar-400/', '/cotizar/platina-100/',
    '/cotizar/pulsar-180-fi/', '/cotizar/pulsar-n125/', '/cotizar/pulsar-n250/',
    '/cotizar/pulsar-ns-160/', '/cotizar/pulsar-ns-200/', '/cotizar/pulsar-ns-200-fi/',
    '/cotizar/pulsar-ns400z/', '/politicas/atencion-a-derechos/',
    '/politicas/aviso-de-privacidad/', '/politicas/politica-de-proteccion-de-datos-personales/',
    '/politicas/terminos-y-condiciones/', '/categorias/deportivas/',
    '/categorias/sport-touring/', '/categorias/todas/', '/categorias/utilitarias/'
}
```

For every expected route, map `/` to `index.html` and other routes to `<route>/index.html`; report missing files. Parse `href`, `src`, `for`, `id`, and `alt`; ignore `http:`, `https:`, `mailto:`, `tel:`, `#`, and `data:` resources; resolve relative local references against each HTML file; report missing files and same-page fragment IDs. Report images lacking `alt`, inputs/selects/textareas without an enclosing label or matching `for`, pages missing exactly one `<main>`, and any occurrence of `webflow`, `jquery`, or `gtm.js` in HTML. Print each error and exit 1; otherwise print `OK: 35 routes, all local links and assets valid` and exit 0.

- [ ] **Step 2: Run the checker and fix every reported defect**

```bash
python3 tests/check_site.py
```

Expected final output:

```text
OK: 35 routes, all local links and assets valid
```

- [ ] **Step 3: Serve the site locally**

```bash
python3 -m http.server 8000
```

Expected: server listens on port 8000. Keep it running only for the browser checks.

- [ ] **Step 4: Verify the home page at desktop width**

Open `http://127.0.0.1:8000/` at approximately 1440×900 and verify:

- Header, hero, categories, support, featured models, manifesto, FAQ, and footer match the original visual rhythm.
- Mega-menu opens and closes, Escape works, and focus remains visible.
- Reveal motion finishes with all content visible.
- Previous/next controls move the featured scroller.
- Browser console contains no errors and network requests contain no Webflow/CDN assets.

- [ ] **Step 5: Verify responsive behavior**

Check approximately 768×1024 and 390×844:

- Desktop navigation becomes the mobile trigger below 62rem.
- Mobile panel opens, closes, and does not allow background scrolling.
- Grids collapse without horizontal page overflow.
- Text remains readable and buttons/fields remain at least 44px tall.
- Images preserve their intended crop without distortion.

- [ ] **Step 6: Verify representative inner routes**

Open these exact URLs:

```text
http://127.0.0.1:8000/modelos/
http://127.0.0.1:8000/modelos/pulsar-n-125/
http://127.0.0.1:8000/cotizar/pulsar-n125/
http://127.0.0.1:8000/empresa/
http://127.0.0.1:8000/servicios/
http://127.0.0.1:8000/blog/
http://127.0.0.1:8000/blog/bajaj-somos-de-calle/
http://127.0.0.1:8000/politicas/aviso-de-privacidad/
```

Verify shared navigation/assets at one- and two-directory depths. Submit the quote form once empty and once valid; the first must show native validation, the second must show the local message and create no network request.

- [ ] **Step 7: Verify reduced motion and keyboard navigation**

Emulate `prefers-reduced-motion: reduce`; confirm reveal content is immediately visible and scrolling is not smooth. Navigate header, menu, forms, FAQ, cards, and footer using Tab/Shift+Tab/Enter/Escape only.

- [ ] **Step 8: Run final checks and commit when available**

```bash
python3 tests/check_site.py
python3 -m py_compile tests/check_site.py
```

Expected: the checker prints the 35-route OK line and compilation exits 0.

```bash
git add .
git commit -m "test: verify static Bajaj site"
```

If Git is unavailable, do not initialize it; report that all files and checks are ready for the user to place in a GitHub repository.
