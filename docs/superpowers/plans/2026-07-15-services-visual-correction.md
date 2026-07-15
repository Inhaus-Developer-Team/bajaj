# Services Visual Correction Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Reproduce the public Bajaj Services hero and service cards, then compact the directory cards to match the supplied reference.

**Architecture:** Keep the existing static page and filter logic. Change only service-specific HTML/CSS and add one missing local image; the shared header, footer, and `app.js` remain untouched.

**Tech Stack:** Static HTML, CSS, vanilla JavaScript, Node built-in test runner, Python static server.

## Global Constraints

- Work only on `feat/static-replica`.
- Do not modify `app.js`, `<site-header>`, or `<site-footer>`.
- Keep all 155 location records and their filter attributes unchanged.
- Use local assets at runtime; add no dependency.

---

### Task 1: Rebuild the top of Services

**Files:**
- Modify: `servicios/index.html:16-35`
- Modify: `styles.css:447-468`
- Create: `Bajaj Ecuador_files/services/repuestos.webp`

**Interfaces:**
- Consumes: existing `.services-hero`, `.service-types`, `.service-type` markup and local Bajaj assets.
- Produces: a centered hero and three image cards; the first card continues linking to `#directorio`.

- [ ] **Step 1: Save the missing original repuestos image locally**

```bash
curl -L 'https://cdn.prod.website-files.com/68d45004e42304feb74e3006/698b87229ea196d08b4adcb1_wepper-elrosa1001.webp' \
  -o 'Bajaj Ecuador_files/services/repuestos.webp'
```

Expected: the file exists and is a valid WebP image.

- [ ] **Step 2: Replace the split hero and text-only service types**

Use the existing hero copy inside a centered `.services-hero__copy`, remove `.services-hero__media`, and use this complete service grid:

```html
<a class="service-type service-type--primary" href="#directorio">
  <img class="service-type__media" src="../Bajaj Ecuador_files/697cf4fc09a541ba766a798a_Cuenca-p-1080.jpeg" alt="Punto de venta Bajaj">
  <h2>Puntos de venta</h2>
  <p>Encuentra Bajaj en nuestras tiendas propias, distribuidores autorizados y cadenas aliadas.</p>
</a>
<article class="service-type">
  <img class="service-type__media" src="../Bajaj Ecuador_files/services/repuestos.webp" alt="Repuestos originales Bajaj">
  <h2>Repuestos</h2>
  <p>Disponibilidad a nivel nacional. Recuerda el original es el ROSA. Únicos con este respaldo.</p>
</article>
<article class="service-type">
  <img class="service-type__media" src="../Bajaj Ecuador_files/697cd79c51e857bee3cee576_Taller_Machala01.jpeg" alt="Servicio técnico Bajaj">
  <h2>Servicio técnico</h2>
  <p>Especializados en mantenimiento y reparación, te damos atención confiable.</p>
</article>
```

Remove the decorative numbers and diagonal arrows.

- [ ] **Step 3: Implement the centered hero and visual card grid**

Replace the current hero and service-type rules with:

```css
.services-page .services-hero { min-height: 28.5rem; padding: 5.25rem 0 4.75rem; background: var(--white) url("Bajaj Ecuador_files/68d45006e42304feb74e30e3_Hero B Background.png") center bottom / min(78rem, 100%) auto no-repeat; }
.services-page .services-hero__grid { display: block; min-height: 0; }
.services-page .services-hero__copy { display: flex; flex-direction: column; align-items: center; max-width: 48rem; margin-inline: auto; padding: 0; text-align: center; }
.services-page .services-hero h1 { max-width: 18ch; margin: 1rem 0 0; font-size: clamp(2.75rem, 4vw, 3.5rem); font-weight: 700; line-height: .95; letter-spacing: -.055em; text-transform: none; }
.services-page .services-hero .lead { max-width: 35rem; margin: 2rem 0 0; }
.services-page .hours { margin: 1.25rem 0 1.5rem; }
.services-page .service-types { padding: 0 var(--gutter) 2.5rem; color: var(--ink); background: var(--white); }
.services-page .service-types__grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: .5rem; width: min(100%, var(--page)); }
.services-page .service-type { min-height: 33.5rem; padding: 2rem; color: var(--ink); background: var(--paper); border: 0; border-radius: .75rem; text-align: center; text-decoration: none; }
.services-page .service-type__media { width: 100%; height: 23rem; object-fit: cover; }
.services-page .service-type h2 { max-width: none; margin: 1.25rem 0 .6rem; font-size: 1.5rem; line-height: 1; letter-spacing: -.025em; text-transform: none; }
.services-page .service-type p { max-width: 32rem; margin: 0 auto; font-size: .9rem; }
```

- [ ] **Step 4: Check the top structure**

```bash
python3 -c "from pathlib import Path; h=Path('servicios/index.html').read_text(); assert 'services-hero__media' not in h; assert h.count('service-type__media') == 3; assert h.count('<site-header>') == 1; assert h.count('<site-footer>') == 1"
```

Expected: exit code 0.

### Task 2: Compact directory cards

**Files:**
- Modify: `styles.css:470-504`
- Modify: `styles.css:631-712`

**Interfaces:**
- Consumes: existing location-card markup and `hidden` filtering state from `services.js`.
- Produces: compact three/two/one-column cards without changing data or filtering.

- [ ] **Step 1: Apply compact card metrics**

Apply these compact rules:

```css
.services-page .location-card { min-height: 11.5rem; padding: .85rem; }
.services-page .location-heading { gap: .5rem; margin-top: .65rem; }
.services-page .location-heading h3 { font-size: 1rem; }
.services-page .location-heading > a { padding: .5rem .65rem; }
.services-page .location-places { margin: .65rem 0 0; }
.services-page .location-phone { margin: .65rem 0 0; }
.services-page .location-card--partner { min-height: 11.5rem; }
.services-page .partner-label { margin: .65rem 0 0; }
```

- [ ] **Step 2: Preserve variable-height partner cards**

Keep the CSS above at `min-height: 11.5rem` rather than setting `height`; `.location-card--partner` will therefore grow with `.location-places`. Do not edit any `data-*` attribute in `servicios/index.html`.

- [ ] **Step 3: Correct responsive columns**

Use these existing breakpoint blocks:

```css
@media (max-width: 75rem) {
  .services-page .location-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}

@media (max-width: 62rem) {
  .services-page .service-types__grid { grid-template-columns: 1fr; }
  .services-page .directory-layout { grid-template-columns: 13rem minmax(0, 1fr); }
}

@media (max-width: 48rem) {
  .services-page .directory-layout,
  .services-page .location-grid { grid-template-columns: 1fr; }
}
```

- [ ] **Step 4: Run filter regression tests**

```bash
node --test tests/services-filter.test.js
```

Expected: 3 tests pass and 0 fail.

### Task 3: Verify and commit the visual correction

**Files:**
- Test: `servicios/index.html`
- Test: `styles.css`
- Test: `services.js`

**Interfaces:**
- Consumes: completed Tasks 1 and 2.
- Produces: verified Services page on `feat/static-replica`.

- [ ] **Step 1: Run static checks**

```bash
node --check app.js
node --check services.js
python3 -c "from pathlib import Path; h=Path('servicios/index.html').read_text(); assert h.count('class=\"location-card') == 155"
git diff --check
```

Expected: every command exits 0.

- [ ] **Step 2: Verify in the browser**

Serve the worktree on port 4173. At 1280px or wider, confirm a centered hero, three image cards, three compact location columns, working search/clear/filter controls, and shared header/footer. At 390px, confirm one-column sections and the shared mobile menu. Confirm no console errors.

- [ ] **Step 3: Commit only the Services visual correction**

```bash
git add servicios/index.html styles.css \
  'Bajaj Ecuador_files/services/repuestos.webp'
git commit -m "fix: match services layout reference"
```
