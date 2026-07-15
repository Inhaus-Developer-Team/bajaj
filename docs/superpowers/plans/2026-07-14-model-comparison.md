# Model Comparison Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace all 13 dark motorcycle comparison sections with the approved light image-led design and add the approved technical-sheet dialog.

**Architecture:** Keep each page's existing semantic comparison table and data. A shared initializer in `app.js` adds the approved two-column presentation, reuses the current Bajaj image, selects two locally stored competitor images from a slug map, and creates one native dialog per product page. Shared responsive styling lives in `styles.css`.

**Tech Stack:** Static HTML, CSS, vanilla JavaScript, native `<dialog>`, existing local assets; no dependencies.

## Global Constraints

- Apply the comparison design to all 13 motorcycle detail pages.
- Use real images for the current Bajaj and both named competitors.
- Preserve existing table data, reveal animation, mobile behavior, and reduced-motion behavior.
- Do not transmit personal data from the technical-sheet form.
- Do not add dependencies, test files, or unrelated refactors.
- Do not stage or commit unrelated working-tree changes.

---

### Task 1: Local competitor image assets

**Files:**
- Create: `Bajaj Ecuador_files/modelos/comparacion/*.webp`
- Reference: `modelos/*/index.html`

**Interfaces:**
- Consumes: competitor names in the second and third model headers of the 13 existing tables.
- Produces: an asset map keyed by page slug with `{ competitors: [path, path] }` entries for `initModelComparison()`.

- [ ] **Step 1: List the 18 unique competitor models**

Use the existing table headers as the source of truth: Honda CB100, TVS Sport ES, Yamaha YB125, Honda CB1 Star, Honda CB Twister 125, TVS Raider 125, KTM Duke 250, Yamaha FZ250, Kawasaki Versys X300, KTM Adventure 390, Suzuki GSX150, Honda XBlade 160, Hero Hunk 125, Suzuki GSX250, TVS Apache RTR200, KTM Duke 200, Yamaha MT-03, and Kawasaki Z400.

- [ ] **Step 2: Obtain one official transparent or clean-background image per unique competitor**

Read the live Bajaj comparison pages first because they already identify and display the intended competitors. Prefer the image used by `https://www.bajajecuador.com/modelos/<page-slug>`; otherwise use the corresponding manufacturer's official product page. Save normalized local files with names such as `honda-cb100.webp` and `tvs-sport-es.webp`.

- [ ] **Step 3: Verify every local image is readable**

Run:

```bash
find 'Bajaj Ecuador_files/modelos/comparacion' -type f -name '*.webp' -print
```

Expected: 18 non-empty WebP files, one per unique competitor.

---

### Task 2: Shared comparison structure and image mapping

**Files:**
- Modify: `app.js` near `initModelDetails()` and the final initializer calls

**Interfaces:**
- Consumes: `.product-comparison`, its existing eyebrow, heading, `.product-comparison__scroll`, current `[data-model-image].is-active`, and the local competitor assets from Task 1.
- Produces: `initModelComparison(): void`, `.product-comparison__layout`, `.product-comparison__copy`, `.product-comparison__card`, and `.product-comparison__images`.

- [ ] **Step 1: Run a structural check that currently fails**

Run:

```bash
node --input-type=module -e 'import fs from "node:fs"; const js=fs.readFileSync("app.js","utf8"); if(!js.includes("function initModelComparison()")) throw new Error("comparison initializer missing")'
```

Expected: FAIL with `comparison initializer missing`.

- [ ] **Step 2: Add the shared initializer**

Add `initModelComparison()` with a literal slug-to-competitor-image map. For each comparison section it must:

```js
const comparisonModels = {
  'ct-100-es': ['honda-cb100.webp', 'tvs-sport-es.webp'],
  'ct-125-pro': ['yamaha-yb125.webp', 'honda-cb1-star.webp'],
  'discover-125-st': ['honda-cb-twister-125.webp', 'tvs-raider-125.webp'],
  'dominar-250': ['ktm-duke-250.webp', 'yamaha-fz250.webp'],
  'dominar-400': ['kawasaki-versys-x300.webp', 'ktm-adventure-390.webp'],
  'platina-100': ['honda-cb100.webp', 'tvs-sport-es.webp'],
  'pulsar-180-fi': ['suzuki-gsx150.webp', 'honda-xblade-160.webp'],
  'pulsar-n-125': ['honda-cb-twister-125.webp', 'hero-hunk-125.webp'],
  'pulsar-n250': ['yamaha-fz250.webp', 'suzuki-gsx250.webp'],
  'pulsar-ns-160': ['suzuki-gsx150.webp', 'honda-xblade-160.webp'],
  'pulsar-ns-200-2': ['tvs-apache-rtr200.webp', 'ktm-duke-200.webp'],
  'pulsar-ns-200-fi': ['tvs-apache-rtr200.webp', 'ktm-duke-200.webp'],
  'pulsar-ns400z': ['yamaha-mt03.webp', 'kawasaki-z400.webp']
};
```

The initializer moves the existing heading content into the left copy column, adds a unique `button[data-sheet-open]`, creates the image strip from the current Bajaj image plus the two mapped competitor assets, and moves the existing scroll/table wrapper into the card. It must preserve the table rather than recreate its data.

- [ ] **Step 3: Call the initializer once**

Add `initModelComparison();` after the custom elements have rendered and before technical-sheet dialog initialization.

- [ ] **Step 4: Re-run the structural check**

Expected: PASS with exit code 0.

---

### Task 3: Approved light comparison styling

**Files:**
- Modify: `styles.css:288-296` and relevant responsive rules

**Interfaces:**
- Consumes: comparison structure produced by Task 2.
- Produces: approved desktop and mobile presentation without page-level horizontal overflow.

- [ ] **Step 1: Replace the dark comparison CSS**

Implement these layout contracts:

```css
.product-comparison { color: var(--ink); background: var(--white); }
.product-comparison__layout { display: grid; grid-template-columns: minmax(15rem, .28fr) minmax(0, 1fr); gap: clamp(2rem, 5vw, 5rem); align-items: start; }
.product-comparison__copy { position: sticky; top: 7rem; }
.product-comparison__copy .product-section-title { max-width: 15rem; font-size: clamp(2rem, 3vw, 3rem); font-style: normal; line-height: 1.05; letter-spacing: -.035em; text-transform: none; }
.product-comparison__card { padding: clamp(1.5rem, 3vw, 2rem); overflow: hidden; background: var(--paper); border-radius: .8rem; }
.product-comparison__images { display: grid; grid-template-columns: repeat(3, 1fr); margin-left: 13.5%; border-bottom: 1px solid var(--line); }
.product-comparison__images img { width: 100%; height: clamp(9rem, 15vw, 15rem); object-fit: contain; }
.product-comparison__scroll { overflow-x: auto; border: 0; border-radius: 0; }
.product-comparison table { min-width: 52rem; color: var(--ink); }
```

Use a 13.5% / 36.5% / 25% / 25% table column distribution. Blue applies only to the first two cells in the header row. Body cells use transparent backgrounds and subtle gray horizontal rules.

- [ ] **Step 2: Add mobile behavior**

At the existing mobile breakpoint, use one column, reset the sticky copy to `position: relative`, use a narrower image height, and keep horizontal scrolling inside `.product-comparison__scroll`.

- [ ] **Step 3: Verify the old dark treatment is absent**

Run:

```bash
rg -n "product-comparison.*#0b0b0d|product-comparison td:nth-child\(2\).*#0a3458" styles.css
```

Expected: no matches.

---

### Task 4: Native technical-sheet dialog

**Files:**
- Modify: `app.js`
- Modify: `styles.css`

**Interfaces:**
- Consumes: unique `button[data-sheet-open]` from Task 2 and current `#model-title`.
- Produces: `initTechSheetDialog(): void`, one `dialog[data-sheet-dialog]`, and a local success state.

- [ ] **Step 1: Run a structural check that currently fails**

Run:

```bash
node --input-type=module -e 'import fs from "node:fs"; const js=fs.readFileSync("app.js","utf8"); if(!js.includes("function initTechSheetDialog()")) throw new Error("technical sheet dialog missing")'
```

Expected: FAIL with `technical sheet dialog missing`.

- [ ] **Step 2: Implement the dialog initializer**

Create one native `<dialog>` containing:

```html
<form class="sheet-form">
  <input type="hidden" name="modelo">
  <label>Nombres<input name="nombres" autocomplete="name" required></label>
  <label>Teléfono<input name="telefono" type="tel" inputmode="tel" autocomplete="tel" required></label>
  <label>Correo<input name="correo" type="email" autocomplete="email" required></label>
  <label><input name="privacidad" type="checkbox" required> ...</label>
  <label><input name="newsletter" type="checkbox"> Suscripción al NewsLetter</label>
  <button type="submit">Enviar</button>
</form>
```

Open with `showModal()`, close with the explicit button, Escape, or a backdrop click, and let the native dialog restore focus. On valid submission, prevent network transmission and replace the form with a local confirmation message.

- [ ] **Step 3: Match the supplied popup**

Style a centered white dialog up to `40rem` wide, a dim gray backdrop, rounded inner form card, light-gray fields, full-width blue submit button, responsive padding, and visible keyboard focus states.

- [ ] **Step 4: Re-run the dialog structural check**

Expected: PASS with exit code 0.

---

### Task 5: Full verification

**Files:**
- Verify: `app.js`
- Verify: `styles.css`
- Verify: `modelos/*/index.html`
- Verify: `Bajaj Ecuador_files/modelos/comparacion/*.webp`

**Interfaces:**
- Consumes: Tasks 1-4.
- Produces: evidence that the 13 pages, dialog, mobile view, and assets work together.

- [ ] **Step 1: Validate JavaScript and whitespace**

Run:

```bash
node --check app.js
git diff --check
```

Expected: both exit 0.

- [ ] **Step 2: Validate all 13 pages and asset-map entries**

Run an inline Node assertion that counts 13 `.product-page` files, extracts their folder slugs, confirms every slug exists in `comparisonModels`, and confirms both mapped competitor files exist locally.

Expected: `Validated 13 comparison pages`.

- [ ] **Step 3: Desktop browser verification**

At `1280x720`, open `/modelos/ct-100-es/#comparacion`. Confirm the white two-column layout, three motorcycles, gray card, blue two-cell header, readable table, no horizontal page overflow, and no console errors.

- [ ] **Step 4: Dialog browser verification**

Open the CTA, verify the popup, required-field behavior, valid local submission, close button, Escape, backdrop close, and focus return.

- [ ] **Step 5: Second model and mobile verification**

Open `/modelos/pulsar-ns400z/#comparacion`, confirm its mapped competitor images, then test CT 100 ES at `390x844` for stacked copy, card-local table scrolling, usable dialog, and no horizontal page overflow.

- [ ] **Step 6: Confirm no test files were added**

Run:

```bash
git status --short | rg '(test|spec)'
```

Expected: only the approved design specification and this implementation plan may match; no runnable test files are added.
