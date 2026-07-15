# Services Visual and Functional Correction Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Fix the Services directory filter and reproduce the supplied card, video, Contact, and FAQ references.

**Architecture:** Keep the existing static page and `services.js` filtering contract. Correct visibility in CSS, add the seven missing chain records to the same grid, and restyle only Services-specific HTML/CSS; shared navigation, footer, and `app.js` remain untouched.

**Tech Stack:** Static HTML, CSS, vanilla JavaScript, Node built-in test runner, Python static server.

## Global Constraints

- Work only on `feat/static-replica` in `/Users/inhaus/Documents/Bajaj/.worktrees/static-replica`.
- Do not modify `app.js`, `<site-header>`, or `<site-footer>`.
- Preserve all 155 existing location records and add exactly seven allied-chain records.
- Use local assets at runtime and add no dependency.
- Keep the supplied video, directory filters, FAQ accordions, and responsive layouts accessible.

---

### Task 1: Fix the visible filter regression

**Files:**
- Modify: `tests/services-layout.test.js`
- Modify: `styles.css:482-503`

**Interfaces:**
- Consumes: `services.js` setting `card.hidden = !show` on every `.location-card`.
- Produces: `.services-page .location-card[hidden] { display: none; }`, so all search, province, service, and clear operations become visible without new JavaScript state.

- [ ] **Step 1: Write the failing CSS regression test**

Append this test to `tests/services-layout.test.js`:

```js
test('oculta visualmente las tarjetas descartadas por el filtro', () => {
  assert.match(css, /\.services-page \.location-card\[hidden\] \{[^}]*display: none;/s);
});
```

- [ ] **Step 2: Run the test and confirm the regression**

Run:

```bash
node --test tests/services-layout.test.js
```

Expected: one failure because the `[hidden]` override is absent.

- [ ] **Step 3: Add the minimal root-cause fix**

Place this immediately after the base `.location-card` rule in `styles.css`:

```css
.services-page .location-card[hidden] { display: none; }
```

- [ ] **Step 4: Run both Services test files**

Run:

```bash
node --test tests/services-filter.test.js tests/services-layout.test.js
```

Expected: all tests pass.

- [ ] **Step 5: Commit the filter correction**

```bash
git add styles.css tests/services-layout.test.js
git commit -m "fix: restore services filter visibility"
```

### Task 2: Add chain cards and compact all directory card variants

**Files:**
- Modify: `tests/services-layout.test.js`
- Modify: `servicios/index.html:43-250`
- Modify: `styles.css:479-509`
- Modify: `styles.css:627-704`
- Create: `Bajaj Ecuador_files/services/chain-espana.webp`
- Create: `Bajaj Ecuador_files/services/chain-jaher.webp`
- Create: `Bajaj Ecuador_files/services/chain-cresa.webp`
- Create: `Bajaj Ecuador_files/services/chain-la-ganga.png`
- Create: `Bajaj Ecuador_files/services/chain-marcimex.webp`
- Create: `Bajaj Ecuador_files/services/chain-unicomer.webp`
- Create: `Bajaj Ecuador_files/services/chain-unnoparts.webp`

**Interfaces:**
- Consumes: `.location-grid`, `.location-card`, and the `data-search`, `data-provinces`, `data-services` contract from `services.js`.
- Produces: 162 filterable cards: regular cards spanning five of 15 desktop grid tracks and partner/chain cards spanning three tracks.

- [ ] **Step 1: Replace the obsolete compact-card test with inventory tests**

Replace the second test in `tests/services-layout.test.js` with:

```js
test('mantiene 155 ubicaciones y agrega siete cadenas aliadas', () => {
  assert.equal((html.match(/class="location-card/g) || []).length, 162);
  assert.equal((html.match(/location-card--chain/g) || []).length, 7);
  assert.equal((html.match(/class="location-group /g) || []).length, 3);
  assert.equal((html.match(/location-card--group-start/g) || []).length, 0);
  assert.match(html, /data-result-count aria-live="polite">162</);
});

test('usa tarjetas de altura natural y tipografía legible', () => {
  assert.match(css, /\.services-page \.location-card \{[^}]*min-height: 0;/s);
  assert.match(css, /\.services-page \.location-heading h3 \{[^}]*font-size: 1\.15rem;/s);
  assert.doesNotMatch(css, /\.services-page \.location-card \{[^}]*min-height: 11\.5rem;/s);
});
```

- [ ] **Step 2: Run the inventory tests and confirm they fail**

```bash
node --test tests/services-layout.test.js
```

Expected: failures for 162 cards, seven chains, and natural card height.

- [ ] **Step 3: Download the seven source logos locally**

```bash
curl -L 'https://cdn.prod.website-files.com/68d45006e42304feb74e30af/698b94f89fecc9c5b041b6b4_logos%20tiendas%20de%20cadenas%20byn-01.webp' -o 'Bajaj Ecuador_files/services/chain-espana.webp'
curl -L 'https://cdn.prod.website-files.com/68d45006e42304feb74e30af/698b9522046090d1b1cfaaf0_logos%20tiendas%20de%20cadenas%20byn-02.webp' -o 'Bajaj Ecuador_files/services/chain-jaher.webp'
curl -L 'https://cdn.prod.website-files.com/68d45006e42304feb74e30af/698b951397d4f68a9fad22cf_logos%20tiendas%20de%20cadenas%20byn-03.webp' -o 'Bajaj Ecuador_files/services/chain-cresa.webp'
curl -L 'https://cdn.prod.website-files.com/68d45006e42304feb74e30af/698f668014dc6a7867d02b47_La%20Ganga.png' -o 'Bajaj Ecuador_files/services/chain-la-ganga.png'
curl -L 'https://cdn.prod.website-files.com/68d45006e42304feb74e30af/698b95487208c2bdbd53e23e_logos%20tiendas%20de%20cadenas%20byn-05.webp' -o 'Bajaj Ecuador_files/services/chain-marcimex.webp'
curl -L 'https://cdn.prod.website-files.com/68d45006e42304feb74e30af/698b95619b5617f531ce9762_logos%20tiendas%20de%20cadenas%20byn-06.webp' -o 'Bajaj Ecuador_files/services/chain-unicomer.webp'
curl -L 'https://cdn.prod.website-files.com/68d45006e42304feb74e30af/698b956e64db55b6d8367cd5_logos%20tiendas%20de%20cadenas%20byn-07.webp' -o 'Bajaj Ecuador_files/services/chain-unnoparts.webp'
```

Expected: `file Bajaj\ Ecuador_files/services/chain-*` identifies six WebP images and one PNG.

- [ ] **Step 4: Add the seven filterable chain cards**

Change the initial result count from `155` to `162`. Immediately before the first `.location-card--partner`, insert these seven articles:

```html
<article class="location-card location-card--chain" data-search="Almacenes España Azuay" data-provinces="Azuay" data-services="Venta"><div class="location-tags"><span>Venta</span></div><img class="location-chain-logo" src="../Bajaj Ecuador_files/services/chain-espana.webp" alt="Almacenes España"><div class="location-places"><p class="location-place"><strong>Azuay</strong></p></div><p class="partner-label">Cadena Aliada</p></article>
<article class="location-card location-card--chain" data-search="Jaher Azuay" data-provinces="Azuay" data-services="Venta"><div class="location-tags"><span>Venta</span></div><img class="location-chain-logo" src="../Bajaj Ecuador_files/services/chain-jaher.webp" alt="Jaher"><div class="location-places"><p class="location-place"><strong>Azuay</strong></p></div><p class="partner-label">Cadena Aliada</p></article>
<article class="location-card location-card--chain" data-search="Cresa Azuay" data-provinces="Azuay" data-services="Venta"><div class="location-tags"><span>Venta</span></div><img class="location-chain-logo" src="../Bajaj Ecuador_files/services/chain-cresa.webp" alt="Cresa"><div class="location-places"><p class="location-place"><strong>Azuay</strong></p></div><p class="partner-label">Cadena Aliada</p></article>
<article class="location-card location-card--chain" data-search="La Ganga Azuay" data-provinces="Azuay" data-services="Venta"><div class="location-tags"><span>Venta</span></div><img class="location-chain-logo" src="../Bajaj Ecuador_files/services/chain-la-ganga.png" alt="La Ganga"><div class="location-places"><p class="location-place"><strong>Azuay</strong></p></div><p class="partner-label">Cadena Aliada</p></article>
<article class="location-card location-card--chain" data-search="Marcimex Bolívar" data-provinces="Bolívar" data-services="Venta"><div class="location-tags"><span>Venta</span></div><img class="location-chain-logo" src="../Bajaj Ecuador_files/services/chain-marcimex.webp" alt="Marcimex"><div class="location-places"><p class="location-place"><strong>Bolívar</strong></p></div><p class="partner-label">Cadena Aliada</p></article>
<article class="location-card location-card--chain" data-search="Unicomer Bolívar" data-provinces="Bolívar" data-services="Venta"><div class="location-tags"><span>Venta</span></div><img class="location-chain-logo" src="../Bajaj Ecuador_files/services/chain-unicomer.webp" alt="Unicomer"><div class="location-places"><p class="location-place"><strong>Bolívar</strong></p></div><p class="partner-label">Cadena Aliada</p></article>
<article class="location-card location-card--chain" data-search="UnnoParts Azuay" data-provinces="Azuay" data-services="Venta"><div class="location-tags"><span>Venta</span></div><img class="location-chain-logo" src="../Bajaj Ecuador_files/services/chain-unnoparts.webp" alt="UnnoParts"><div class="location-places"><p class="location-place"><strong>Azuay</strong></p></div><p class="partner-label">Cadena Aliada</p></article>
```

- [ ] **Step 5: Implement the compact desktop and responsive grids**

Replace the current location-card rules with:

```css
.services-page .location-grid { display: block; }
.services-page .location-group { display: grid; grid-template-columns: repeat(15, minmax(0, 1fr)); gap: .75rem; align-items: start; }
.services-page .location-group + .location-group { margin-top: 1.65rem; }
.services-page .location-card { grid-column: span 5; display: flex; flex-direction: column; min-height: 0; padding: 1rem; background: var(--paper); border-radius: .5rem; }
.services-page .location-card[hidden] { display: none; }
.services-page .location-tags { display: flex; flex-wrap: wrap; gap: .4rem; min-height: 1.5rem; }
.services-page .location-tags span { padding: .25rem .55rem; color: var(--muted); background: var(--white); border-radius: .2rem; font-size: .65rem; }
.services-page .location-heading { display: flex; justify-content: space-between; gap: .65rem; align-items: center; margin-top: .8rem; }
.services-page .location-heading h3 { display: flex; align-items: center; min-width: 0; margin: 0; font-size: 1.15rem; line-height: 1.05; }
.services-page .location-heading h3 img { flex: 0 0 auto; width: 1.55rem; height: 1.55rem; margin-right: .5rem; object-fit: contain; }
.services-page .location-heading > a { flex: 0 0 auto; padding: .55rem .7rem; background: var(--white); font-size: .72rem; font-weight: 800; }
.services-page .location-place { display: flex; flex-wrap: wrap; gap: .4rem; margin: .8rem 0 0; color: var(--muted); font-size: .82rem; }
.services-page .location-place strong { color: var(--blue); }
.services-page .location-places { display: grid; gap: .3rem; margin: 0; }
.services-page .location-phone { display: grid; gap: .12rem; margin: .8rem 0 0; font-size: .85rem; }
.services-page .location-phone small { font-size: .68rem; font-weight: 700; }
.services-page .location-card--partner,
.services-page .location-card--chain { position: relative; grid-column: span 3; margin-top: 1.65rem; }
.services-page .partner-label { position: absolute; top: -1.45rem; left: 0; margin: 0; color: var(--white); font-size: .72rem; font-weight: 700; }
.services-page .partner-label::before { content: "•"; margin-right: .45rem; }
.services-page .location-chain-logo { width: 100%; height: 3.5rem; margin: 1rem 0 .35rem; object-fit: contain; }
```

At `max-width: 75rem`, replace the current Services location-grid override with:

```css
.services-page .location-group { grid-template-columns: repeat(6, minmax(0, 1fr)); }
.services-page .location-card { grid-column: span 3; }
.services-page .location-card--partner,
.services-page .location-card--chain { grid-column: span 2; }
```

Remove the current one-column `.location-grid` rule from the `max-width: 62rem` block. In the `max-width: 48rem` block, add:

```css
.services-page .location-group { grid-template-columns: 1fr; }
.services-page .location-card,
.services-page .location-card--partner,
.services-page .location-card--chain { grid-column: auto; }
```

Wrap the 55 regular cards, seven chains, and 100 distributors in three sibling `.location-group` elements. Independent grids keep categories on separate rows even when filtering hides the first card of a group.

- [ ] **Step 6: Run the directory tests**

```bash
node --test tests/services-filter.test.js tests/services-layout.test.js
```

Expected: all tests pass and the HTML inventory is 162.

- [ ] **Step 7: Commit the card variants**

```bash
git add servicios/index.html styles.css tests/services-layout.test.js 'Bajaj Ecuador_files/services/chain-espana.webp' 'Bajaj Ecuador_files/services/chain-jaher.webp' 'Bajaj Ecuador_files/services/chain-cresa.webp' 'Bajaj Ecuador_files/services/chain-la-ganga.png' 'Bajaj Ecuador_files/services/chain-marcimex.webp' 'Bajaj Ecuador_files/services/chain-unicomer.webp' 'Bajaj Ecuador_files/services/chain-unnoparts.webp'
git commit -m "feat: complete services directory cards"
```

### Task 3: Reproduce the video, Contact, and FAQ sections

**Files:**
- Modify: `tests/services-layout.test.js`
- Modify: `servicios/index.html:254-285`
- Modify: `styles.css:510-551`
- Modify: `styles.css:696-704`

**Interfaces:**
- Consumes: existing `.home-video` reduced-motion behavior in untouched `app.js`, shared `.button`, native `<details>`, and existing contact links/copy.
- Produces: remote autoplay video banner, blue Contact cards, and white two-column FAQ.

- [ ] **Step 1: Write failing structure tests**

Append:

```js
test('usa el video remoto sin guardar una copia local', () => {
  assert.match(html, /<video class="home-video" autoplay muted loop playsinline/);
  assert.match(html, /69b493f2fc51281d028123b6\.mp4/);
  assert.equal(fs.existsSync('Bajaj Ecuador_files/services/support.mp4'), false);
});

test('usa las secciones inferiores de la referencia', () => {
  assert.match(html, /class="contact-section"/);
  assert.match(html, /class="faq-section"/);
  assert.match(html, /button button--blue" href="\.\.\/cotizar\/">Cotizar/);
});
```

- [ ] **Step 2: Run the test and confirm it fails**

```bash
node --test tests/services-layout.test.js
```

Expected: failure because the support section still uses an image.

- [ ] **Step 3: Use the supplied video URL directly**

Do not download or commit a local MP4 copy.

- [ ] **Step 4: Replace the support image with native video**

Use:

```html
<section class="support-banner">
  <video class="home-video" autoplay muted loop playsinline preload="metadata" poster="../Bajaj Ecuador_files/services/support.jpg"><source src="https://assets.cdn.filesafe.space/FPRaVFw7tx93l0a2mBcd/media/69b493f2fc51281d028123b6.mp4" type="video/mp4"></video>
  <div class="support-banner__overlay page-width">
    <p class="eyebrow">Servicio BAJAJ</p>
    <h2>Respaldo que se siente en cada rodada</h2>
    <a class="button button--light" href="../cotizar/">Cotizar <span aria-hidden="true">→</span></a>
  </div>
</section>
```

- [ ] **Step 5: Correct the FAQ emphasis and button**

Change the Contact heading, FAQ heading, and FAQ button to:

```html
<h2><em>Obtén</em> ayuda de soporte, ventas<br>o expertos.</h2>
<h2><em>¿Tienes preguntas?</em><br>Tenemos respuestas.</h2>
<a class="button button--blue" href="../cotizar/">Cotizar <span aria-hidden="true">→</span></a>
```

Replace the three Unicode Contact icons with these inline SVGs, in card order:

```html
<span class="contact-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5" width="18" height="14" rx="1"></rect><path d="M3 9h18"></path></svg></span>
<span class="contact-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 9h14l-1.2 10H6.2L5 9Z"></path><path d="m8 9 4-6 4 6"></path></svg></span>
<span class="contact-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 14v-2a8 8 0 0 1 16 0v2"></path><path d="M4 14a2 2 0 0 1 2-2h1v7H6a2 2 0 0 1-2-2v-3ZM20 14a2 2 0 0 0-2-2h-1v7h1a2 2 0 0 0 2-2v-3ZM17 19c0 1.1-.9 2-2 2h-3"></path></svg></span>
```

Replace each Contact link's `↗` with this copy/message icon:

```html
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="7" y="7" width="12" height="12" rx="1"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
```

Keep the five existing `<details>` elements and all current Contact destinations unchanged.

- [ ] **Step 6: Implement the three supplied layouts**

Replace the Services support/contact/FAQ rules with:

```css
.services-page .support-banner { position: relative; min-height: clamp(30rem, 42vw, 48rem); margin: 1.25rem; color: var(--white); background: var(--ink); border-radius: .75rem; overflow: hidden; }
.services-page .support-banner .home-video { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.services-page .support-banner::after { content: ''; position: absolute; inset: 0; background: rgba(0, 0, 0, .38); }
.services-page .support-banner__overlay { position: relative; z-index: 1; display: flex; flex-direction: column; justify-content: flex-end; align-items: center; gap: 1.25rem; min-height: clamp(30rem, 42vw, 48rem); padding-bottom: clamp(5rem, 9vw, 9rem); text-align: center; }
.services-page .support-banner h2 { max-width: 28ch; margin: 0; font-size: clamp(2rem, 3.2vw, 3.4rem); line-height: 1; letter-spacing: -.04em; text-transform: none; }

.services-page .directory > .page-width,
.services-page .faq-section > .page-width { width: min(calc(100% - (var(--gutter) * 2)), 85rem); }
.services-page .contact-section { position: relative; margin: 1.25rem; padding-block: var(--section); color: var(--white); background: var(--blue); border-radius: .75rem; overflow: hidden; }
.services-page .contact-section::before { content: ''; position: absolute; inset: 0; background: url("Bajaj Ecuador_files/68d45006e42304feb74e30e3_Hero B Background.png") center / min(62rem, 80%) 115% no-repeat; filter: invert(1); opacity: .45; }
.services-page .contact-section .page-width { position: relative; z-index: 1; }
.services-page .contact-section .eyebrow { text-align: center; }
.services-page .contact-section h2 { max-width: 24ch; margin: 1rem auto 0; font-size: clamp(2.5rem, 4vw, 4.25rem); line-height: .95; letter-spacing: -.05em; text-align: center; text-transform: none; }
.services-page .contact-section h2 em { display: inline; color: inherit; font-style: italic; }
.services-page .contact-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: .5rem; width: min(100%, 70rem); margin: 4rem auto 0; }
.services-page .contact-card { min-height: 16rem; padding: 2rem; background: var(--blue-dark); border: 0; border-radius: .75rem; }
.services-page .contact-icon { display: block; width: 2.25rem; height: 2.25rem; color: var(--white); }
.services-page .contact-icon svg { width: 100%; height: 100%; }
.services-page .contact-card h3 { margin: 2rem 0 .5rem; font-size: 1.4rem; text-transform: none; }
.services-page .contact-card p { margin: 0; color: rgba(255,255,255,.72); }
.services-page .contact-card a { display: inline-flex; align-items: center; gap: .75rem; margin-top: 1.5rem; padding: .75rem 1rem; color: var(--ink); background: var(--white); border: 0; border-radius: .5rem; font-size: .78rem; font-weight: 700; }
.services-page .contact-card a svg { flex: 0 0 auto; width: 1rem; height: 1rem; }

.services-page .faq-section { padding-block: var(--section); color: var(--ink); background: var(--white); }
.services-page .faq-layout { display: grid; grid-template-columns: 5fr 7fr; gap: clamp(3rem, 8vw, 8rem); }
.services-page .faq-intro { position: static; }
.services-page .faq-intro h2 { margin: 1rem 0 1.5rem; font-size: clamp(2rem, 2.8vw, 2.5rem); line-height: .96; letter-spacing: -.04em; text-transform: none; }
.services-page .faq-intro h2 em { display: inline; color: inherit; font-weight: 400; }
.services-page .faq-intro > p:not(.eyebrow) { max-width: 24rem; margin: 0 0 1.25rem; color: var(--muted); }
.services-page .faq-list { display: grid; gap: .5rem; border: 0; }
.services-page .faq-list details { background: var(--paper); border: 0; border-radius: .75rem; }
.services-page .faq-list summary { display: grid; grid-template-columns: 1fr auto; align-items: center; gap: 2rem; min-height: 5.5rem; padding: 1.7rem 2rem; list-style: none; cursor: pointer; font-size: 1rem; font-weight: 700; }
.services-page .faq-list summary::-webkit-details-marker { display: none; }
.services-page .faq-list summary span { color: var(--ink); font-size: 1.6rem; line-height: .7; transition: transform .2s ease; }
.services-page .faq-list details[open] summary span { transform: rotate(45deg); }
.services-page .faq-list details p { max-width: 45rem; margin: 0; padding: 0 4rem 1.7rem 2rem; color: var(--muted); }
```

Replace the current Services support/contact/FAQ rules inside `max-width: 48rem` with:

```css
.services-page .support-banner { min-height: 28rem; margin: .75rem; }
.services-page .support-banner__overlay { min-height: 28rem; padding: 2rem 1rem 4rem; }
.services-page .contact-section { margin: .75rem; }
.services-page .contact-grid,
.services-page .faq-layout { grid-template-columns: 1fr; }
.services-page .contact-card { min-height: 0; padding: 1.5rem; }
.services-page .faq-intro { position: static; }
```

- [ ] **Step 7: Run structure and syntax tests**

```bash
node --test tests/services-filter.test.js tests/services-layout.test.js
node --check services.js
node --check app.js
```

Expected: all tests pass and both syntax checks exit 0.

- [ ] **Step 8: Commit the lower sections**

```bash
git add servicios/index.html styles.css tests/services-layout.test.js docs/superpowers/plans/2026-07-15-services-visual-correction.md docs/superpowers/specs/2026-07-15-services-visual-correction-design.md
git commit -m "feat: match services support sections"
```

### Task 4: Verify the complete Services page

**Files:**
- Test: `servicios/index.html`
- Test: `styles.css`
- Test: `services.js`
- Test: all files in `Bajaj Ecuador_files/services/`

**Interfaces:**
- Consumes: completed Tasks 1-3.
- Produces: browser-verified Services page on `feat/static-replica` with no shared-file changes.

- [ ] **Step 1: Run the complete static verification**

```bash
node --test tests/services-filter.test.js tests/services-layout.test.js
node --check services.js
node --check app.js
python3 -c "from pathlib import Path; h=Path('servicios/index.html').read_text(); assert h.count('class=\"location-card') == 162; assert h.count('location-card--chain') == 7; assert h.count('<site-header>') == 1; assert h.count('<site-footer>') == 1"
git diff --check
git status --short
```

Expected: tests pass, checks exit 0, and status contains no changes to `app.js` or shared menu/footer files.

- [ ] **Step 2: Verify filtering in the browser**

At `http://127.0.0.1:4173/servicios/`, select Azuay and confirm non-Azuay cards have both `hidden === true` and computed `display === "none"`. Confirm the visible count and active filter label update; repeat with Taller, search text, and Limpiar todo.

- [ ] **Step 3: Verify the supplied desktop references**

At 1440px or wider, confirm regular cards use three columns, chain/distributor cards use five, text is legible, and cards use content-driven height. Confirm the inset rounded video, centered overlay, blue Contact section with three dark cards, and white two-column FAQ.

- [ ] **Step 4: Verify responsive behavior and runtime health**

At 390px, confirm one-column cards, Contact, and FAQ with no horizontal overflow. Confirm the video loads, native FAQ accordions open, the shared menu/footer remain unchanged, the server returns HTTP 200, and the console has no errors.
