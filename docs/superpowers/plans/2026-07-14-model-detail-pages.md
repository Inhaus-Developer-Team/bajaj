# Bajaj Model Detail Pages Implementation Plan

> **For agentic workers:** Execute inline in this worktree. Subagents are disabled for this task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a complete animated detail page for each of the 13 motorcycles before the existing quote flow.

**Architecture:** Keep one semantic `index.html` per public model route so every page works without JavaScript. Reuse the existing shared header, footer, quote route, CSS file, and JavaScript file; model pages share class names and only their content differs.

**Tech Stack:** HTML5, CSS3, native JavaScript, existing local image assets.

## Global Constraints

- Cover all 13 official model routes under `modelos/`.
- Include hero, description, colors, gallery, price/specifications, promotions, highlights, feature callouts, comparison, and quote call to action.
- Preserve scroll reveals, hover transitions, gallery movement, color switching, and accessible reduced-motion behavior.
- Route quote calls to `../../cotizar/?model=<quote-slug>` so the existing form preselects the motorcycle.
- Add no framework, dependency, build step, backend, or test file.
- Do not change the existing simulated quote form behavior.

---

### Task 1: Shared model-detail presentation and motion

**Files:**
- Modify: `styles.css:164`
- Modify: `app.js:102`

**Interfaces:**
- Consumes: existing `.reveal`, `initReveal()`, `prefers-reduced-motion`, and `data-root` contracts.
- Produces: reusable `.product-*` layout classes and `initModelDetails()` for color tabs, galleries, highlights, and scroll progress.

- [ ] Extend the model-detail CSS with a full-width image hero, sticky quote action, animated color switcher, scroll-snap gallery, responsive specification grid, promotion cards, numbered highlight panels, hotspot cards, comparison table, and final quote panel.
- [ ] Add `data-model-color`, `data-model-image`, and `data-model-panel` handling in `initModelDetails()`; active tabs update `aria-selected`, image visibility, and the active class.
- [ ] Add the new model transforms to the existing `prefers-reduced-motion` override so content never remains hidden and motion-dependent interaction is disabled safely.
- [ ] Call `initModelDetails()` from the existing `DOMContentLoaded` listener.

### Task 2: Thirteen semantic model pages

**Files:**
- Modify: `modelos/pulsar-n-125/index.html`
- Modify: `modelos/pulsar-ns-200-2/index.html`
- Create: `modelos/ct-100-es/index.html`
- Create: `modelos/platina-100/index.html`
- Create: `modelos/ct-125-pro/index.html`
- Create: `modelos/discover-125-st/index.html`
- Create: `modelos/pulsar-ns-160/index.html`
- Create: `modelos/pulsar-180-fi/index.html`
- Create: `modelos/pulsar-ns-200-fi/index.html`
- Create: `modelos/pulsar-n250/index.html`
- Create: `modelos/pulsar-ns400z/index.html`
- Create: `modelos/dominar-250/index.html`
- Create: `modelos/dominar-400/index.html`

**Interfaces:**
- Consumes: shared site components, official model copy/specifications, local `Bajaj Ecuador_files/` images, and the quote slugs already supported by `app.js`.
- Produces: 13 direct model routes with the same semantic section order and model-specific content.

- [ ] Build every page with `<html lang="es" data-root="../../">`, the shared header/footer, a unique title/description, and model-specific canonical content.
- [ ] Use the exact official route names: `ct-100-es`, `platina-100`, `ct-125-pro`, `discover-125-st`, `pulsar-n-125`, `pulsar-ns-160`, `pulsar-180-fi`, `pulsar-ns-200-2`, `pulsar-ns-200-fi`, `pulsar-n250`, `pulsar-ns400z`, `dominar-250`, and `dominar-400`.
- [ ] Render each model's available colors as buttons and images, six headline specifications, three animated benefits, four feature callouts, and all official comparison rows.
- [ ] Reuse the same five promotion cards across every model page because they are shared content on the live site.
- [ ] Point every page's quote actions to its supported quote slug, including route-name differences such as `pulsar-n-125` to `pulsar-n125` and `pulsar-ns-200-2` to `pulsar-ns-200`.

### Task 3: Route every motorcycle card through its detail page

**Files:**
- Modify: `app.js:5-55`
- Modify: `index.html:74-79`
- Modify: `modelos/index.html:24-36`
- Modify: `categorias/todas/index.html:23-35`
- Modify: `categorias/utilitarias/index.html:23-26`
- Modify: `categorias/deportivas/index.html:23-29`
- Modify: `categorias/sport-touring/index.html:23-24`

**Interfaces:**
- Consumes: the 13 model routes from Task 2.
- Produces: model-card, mega-menu, and footer links that always open the detail page before quotation.

- [ ] Add each official detail-route slug to the shared `menuModels` data and use it for mega-menu links.
- [ ] Replace direct `cotizar/` links in every motorcycle grid with the corresponding `modelos/` route.
- [ ] Replace footer model links with the 13 detail routes while leaving the global `Cotizar` navigation item unchanged.

### Task 4: Direct verification without test files

**Files:**
- Verify only; create no test artifact.

- [ ] Run `rg --files modelos | sort` and confirm 14 model HTML files: the listing plus 13 details.
- [ ] Run a temporary standard-library link/resource check from the command line without saving it as a file.
- [ ] Serve the site with `python3 -m http.server` and inspect representative utility, sport, and sport-touring model pages at desktop and mobile widths.
- [ ] Verify a color tab changes its image, scroll reveals complete, reduced motion keeps sections visible, and each quote action reaches `/cotizar/?model=<slug>` with the correct preselection.
- [ ] Inspect browser console output and local HTTP responses for missing resources or runtime errors.
