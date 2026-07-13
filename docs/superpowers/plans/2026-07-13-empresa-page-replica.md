# Empresa Page Replica Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the generic Empresa page with a responsive static replica of the live Bajaj Ecuador Empresa interface, including its desktop sticky-values animation.

**Architecture:** Keep the existing static-site architecture and shared custom-element header/footer. Store the two supplied photographs locally, replace only `empresa/index.html`, and add page-scoped `.company-` CSS to `styles.css`; the values motion uses native sticky positioning and the existing reveal behavior.

**Tech Stack:** Semantic HTML5, CSS Grid/Flexbox/sticky positioning, existing vanilla JavaScript reveal behavior, relative GitHub Pages paths.

## Global Constraints

- Keep branch `feat/static-replica` and the existing worktree.
- Do not add dependencies, frameworks, components, or new JavaScript.
- Do not create or run automated tests or checkers.
- Keep all asset paths relative and compatible with GitHub Pages.
- Preserve the shared header, models menu, footer, responsive behavior, and reduced-motion support.
- Use the supplied original photos from the Bajaj CDN, saved under `Bajaj Ecuador_files/`.

---

### Task 1: Store the supplied Empresa photographs locally

**Files:**
- Create: `Bajaj Ecuador_files/69553600a597ae56e058ba20_HIS-QUITO.jpg`
- Create: `Bajaj Ecuador_files/698b88cf8d22b130079f9cc1_wepper-Pines Ecuador (1).webp`

**Interfaces:**
- Consumes: the two user-supplied Website Files CDN URLs.
- Produces: stable relative image paths consumed by `empresa/index.html`.

- [ ] **Step 1: Download the exact photographs**

```bash
curl -L 'https://cdn.prod.website-files.com/68d45004e42304feb74e3006/69553600a597ae56e058ba20_HIS-QUITO.jpg' -o 'Bajaj Ecuador_files/69553600a597ae56e058ba20_HIS-QUITO.jpg'
curl -L 'https://cdn.prod.website-files.com/68d45004e42304feb74e3006/698b88cf8d22b130079f9cc1_wepper-Pines%20Ecuador%20(1).webp' -o 'Bajaj Ecuador_files/698b88cf8d22b130079f9cc1_wepper-Pines Ecuador (1).webp'
```

Expected: both files are stored in the existing asset folder; no CDN URL remains necessary in page markup.

- [ ] **Step 2: Commit the assets**

```bash
git add 'Bajaj Ecuador_files/69553600a597ae56e058ba20_HIS-QUITO.jpg' 'Bajaj Ecuador_files/698b88cf8d22b130079f9cc1_wepper-Pines Ecuador (1).webp'
git commit -m 'assets: add empresa photography'
```

---

### Task 2: Replace the Empresa content with the reference structure

**Files:**
- Modify: `empresa/index.html:13-50`

**Interfaces:**
- Consumes: the two local image paths from Task 1, existing `.button`, `.eyebrow`, `.reveal`, shared header, and shared footer styles.
- Produces: page sections targeted by the `.company-` selectors in Task 3.

- [ ] **Step 1: Replace the current `<main>` with six semantic sections**

Use `main.company-page` and these exact section contracts:

```html
<main class="company-page">
  <section class="company-hero">
    <div class="company-hero__copy reveal">
      <p class="eyebrow">Bajaj Indian Motos Inmot S.A.</p>
      <h1>Representante oficial de <em>Bajaj en Ecuador</em></h1>
      <p>Cuentamos con una sólida red nacional de tiendas propias, distribuidores, cadenas aliadas y servicio técnico especializado, respaldada por talleres autorizados y repuestos originales.</p>
      <a class="button button--blue" href="../servicios/">Conocer Distribuidores <span>→</span></a>
      <div class="company-hero__metric"><strong>+1k</strong><span>Posicionados en el top 10 del mercado ecuatoriano.</span></div>
    </div>
    <div class="company-hero__media reveal"><img src="../Bajaj Ecuador_files/69553600a597ae56e058ba20_HIS-QUITO.jpg" alt="Tienda Bajaj en Quito"></div>
  </section>

  <section class="company-values">
    <div class="container company-values__grid">
      <div class="company-values__stack company-values__stack--left">
        <article class="company-value company-value--left-top"><p class="eyebrow">Excelencia y calidad</p><p>Nos esforzamos por posicionarnos como referente de alto rendimiento, ofreciendo productos y servicios que cumplen con estándares exigentes y buscan satisfacción plena del cliente.</p></article>
        <article class="company-value company-value--left-bottom"><p>Las comunicaciones institucionales resaltan la importancia de la confianza, dedicación del equipo y colaboración entre colaboradores y aliados estratégicos para lograr resultados sostenibles y crecimiento conjunto.</p></article>
      </div>
      <div class="company-values__center"><p class="eyebrow">Nuestros valores</p><h2>Valores que guían <em>nuestro camino</em></h2><p>Todo lo que hacemos está orientado a inspirar confianza y satisfacción a través de productos y experiencias destacadas.</p><a class="button button--blue" href="../cotizar/">Cotizar <span>→</span></a></div>
      <div class="company-values__stack company-values__stack--right">
        <article class="company-value company-value--right-top"><p class="eyebrow">Integridad y ética</p><p>Nos regimos por principios organizacionales y un código de ética que aplica a todos los colaboradores, lo que implica responsabilidad, transparencia y comportamiento honesto en todas sus operaciones.</p></article>
        <article class="company-value company-value--right-bottom"><p>Impulsamos la modernización de nuestros procesos y adopción de tecnologías en transformación digital.</p><p class="company-value__label">Innovación</p></article>
      </div>
    </div>
  </section>

  <section class="company-history section"><div class="container company-history__grid">
    <div class="company-history__intro reveal"><p class="eyebrow">Historia</p><h2><em>Desarrollamos tecnología</em> propia para motores y componentes, contando con patentes exclusivas.</h2><p>Además, en la actualidad, participa en el codesarrollo y diseño de motocicletas de marcas como KTM, Triumph y Husqvarna, lo que la posiciona como un actor clave en la industria global de motocicletas.</p><a class="button button--blue" href="../cotizar/">Cotizar <span>→</span></a></div>
    <div class="company-timeline">
      <article><span>1945</span><h3>Fundación</h3><p>En la India por Jamnalal Bajaj, con la visión de hacer la movilidad accesible, eficiente y confiable. Gracias a una ingeniería sólida y a la innovación constante, la marca se consolidó como la marca de motocicletas #1 de la India y un referente a nivel global.</p></article>
      <article><span>2011</span><h3>Bajaj llegó oficialmente a Ecuador</h3><p>Conectando con un mercado que buscaba motocicletas potentes, durables y adaptadas a las exigencias reales del día a día. Desde entonces, la marca ha crecido de forma sostenida, posicionándose dentro del Top 10 de las motocicletas más vendidas en el país.</p></article>
      <article><span>Actualidad</span><h3>Sólida Red Nacional</h3><p>De tiendas propias, distribuidores, cadenas aliadas, servicio técnico especializado y repuestos originales, reafirmando su compromiso con la calidad, la confianza y la experiencia del motociclista ecuatoriano.</p></article>
    </div>
  </div></section>

  <section class="company-features section"><div class="container"><div class="company-section-heading"><p class="eyebrow">Características Bajaj</p><h2><em>Funciones potentes</em> diseñadas para tu crecimiento.</h2><a class="button" href="../cotizar/">Cotizar <span>→</span></a></div><div class="company-feature-grid">
    <article><h3>Credi Bajaj</h3><p>Credi Bajaj, puedes solicitarlo a nivel nacional por su extensa cobertura, facilidad de pago en puntos de venta o entidades financieras cercanas a tu localidad.</p></article>
    <article><h3>Favorita en 100 países</h3><p>Fuerte alianza con más de 80 distribuidores en el mundo en más de 100 países.</p></article>
    <article><h3>Respaldo de la marca</h3><p>Mundial, con tecnología, experiencia y solidez que te acompañan en cada kilómetro. Fabricante #1.</p></article>
    <article><h3>Garantía 60 meses</h3><p>BAJAJ te respalda hasta por 60 meses o 60.000 km, porque la confianza también se garantiza. Más amplia del mercado.</p></article>
    <article><h3>Hecho en India</h3><p>Fabricadas en India, país líder en ingeniería y producción de motos a nivel global.</p></article>
    <article><h3>Repuestos</h3><p>Gama de repuestos originales única del mercado.</p></article>
  </div></div></section>

  <section class="company-commitment section"><div class="container company-commitment__grid"><div class="company-map" aria-hidden="true"><span></span></div><div class="company-commitment__copy"><p class="eyebrow">Compromiso con el cliente</p><h2>Brindamos tecnología, durabilidad y respaldo <em>antes, durante y después de tu compra</em></h2><a class="button button--blue" href="../servicios/">Conocer Distribuidores <span>→</span></a><div><p>Nuestras tiendas en:</p><p>GUAYAS - PICHINCHA - AZUAY - MANABÍ - SANTO DOMINGO - EL ORO</p></div></div></div></section>

  <section class="company-insights section"><div class="container"><h2>Nuestras últimas perspectivas</h2><div class="article-grid">
    <a class="article-card" href="../blog/bajaj-motos-recibe-visita-de-la-embajada-india-en-ecuador/"><img src="../Bajaj Ecuador_files/697cd79c51e857bee3cee576_Taller_Machala01.jpeg" alt="Servicio técnico Bajaj"><div><p>Noticias</p><h3>Bajaj Motos recibe visita de la Embajada India en Ecuador</h3><p>Ecuador fortalece relaciones comerciales con India a través de su embajada.</p></div></a>
    <a class="article-card" href="../blog/historia-de-bajaj-casi-un-siglo-moviendo-al-mundo/"><img src="../Bajaj Ecuador_files/6985309ce86b5ca59082839b_PULSAR NS400Z gris.webp" alt="Motocicleta Bajaj NS400Z"><div><p>Guías</p><h3>Historia de BAJAJ: casi un siglo moviendo al mundo</h3><p>La evolución de Bajaj: innovación, alianzas estratégicas y presencia global.</p></div></a>
    <a class="article-card" href="../blog/bajaj-somos-de-calle/"><img src="../Bajaj Ecuador_files/69b9dc12833ef95b1e79a938_Banner.webp" alt="BAJAJ Somos de Calle"><div><p>Artículos</p><h3>BAJAJ: Somos de Calle</h3><p>Potencia y elegancia se encuentran en el manifiesto de Pulsar.</p></div></a>
  </div><img class="company-insights__image" src="../Bajaj Ecuador_files/698b88cf8d22b130079f9cc1_wepper-Pines Ecuador (1).webp" alt="Comunidad Bajaj Ecuador"></div></section>
</main>
```

For the six feature cards, use the exact labels and descriptions already approved: Credi Bajaj, Garantía 60 meses, Favorita en 100 países, Hecho en India, Respaldo de la marca, and Repuestos.

- [ ] **Step 2: Preserve the shared chrome**

Leave `<site-header>`, `<site-footer>`, the stylesheet link, the script link, and `data-root="../"` unchanged.

---

### Task 3: Implement the desktop composition, sticky values motion, and responsive layout

**Files:**
- Modify: `styles.css:198-214`
- Modify: `styles.css:324-389`

**Interfaces:**
- Consumes: every `.company-` class from Task 2.
- Produces: a desktop 1200 px composition and linear mobile fallback without JavaScript.

- [ ] **Step 1: Replace the generic company styles with page-scoped rules**

Implement these exact layout values:

```css
.company-page { overflow: clip; }
.company-hero { width: min(100% - 5rem, var(--container)); min-height: 39rem; margin-inline: auto; padding-block: 2.5rem 1.25rem; display: grid; grid-template-columns: 1fr 1fr; gap: 4rem; align-items: center; }
.company-hero h1 { max-width: 11ch; margin: 1rem 0 1.75rem; font-size: clamp(3rem, 4vw, 4rem); font-weight: 500; line-height: .98; letter-spacing: -.045em; }
.company-hero__media { height: 36.75rem; padding: 3.5rem; background: #07101f; border-radius: .75rem; }
.company-hero__media img { height: 100%; object-fit: cover; border-radius: .75rem; }
.company-values { padding-block: 9rem; }
.company-values__grid { display: grid; grid-template-columns: 21.25rem minmax(0, 1fr) 21.25rem; gap: 4.5rem; align-items: start; }
.company-values__stack { display: grid; gap: .5rem; }
.company-value { min-height: 25rem; padding: 1.25rem; color: #fff; background: var(--blue); display: flex; flex-direction: column; justify-content: space-between; }
.company-value--left-top { border-radius: 12.5rem .75rem .75rem; }
.company-value--left-bottom { border-radius: .75rem .75rem .75rem 12.5rem; }
.company-value--right-top { border-radius: .75rem 12.5rem .75rem .75rem; }
.company-value--right-bottom { border-radius: .75rem .75rem 12.5rem; }
.company-values__center { position: sticky; top: calc(50vh - 8rem); min-height: 16rem; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; }
.company-history__grid { display: grid; grid-template-columns: 5fr 7fr; gap: 8rem; align-items: start; }
.company-history__intro { position: sticky; top: 8rem; }
.company-timeline article { position: relative; min-height: 17.75rem; padding: 0 0 3rem 2.75rem; border-left: 1px solid var(--line); }
.company-features { margin-inline: .75rem; color: #fff; background: radial-gradient(circle at 75% 30%, #3778bd, #051426 62%); }
.company-feature-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: .5rem; }
.company-feature-grid article { min-height: 14rem; padding: 2rem; background: rgba(2, 15, 31, .74); border: 1px solid rgba(255,255,255,.08); border-radius: .75rem; display: flex; flex-direction: column; justify-content: flex-end; }
.company-commitment__grid { display: grid; grid-template-columns: 1fr 1fr; gap: 4rem; min-height: 36rem; }
.company-map { min-height: 31rem; border-radius: .75rem; background-color: #7da2ce; background-image: radial-gradient(circle, #fff 2px, transparent 2.5px); background-size: 12px 12px; clip-path: polygon(9% 37%, 24% 16%, 43% 26%, 57% 12%, 75% 25%, 94% 18%, 91% 61%, 71% 72%, 55% 96%, 37% 80%, 19% 91%, 8% 67%); }
.company-insights__image { margin-top: 4rem; max-height: 42rem; object-fit: cover; border-radius: .75rem; }
```

Add the remaining typography and detail rules exactly as follows:

```css
.company-hero__copy > p:not(.eyebrow) { max-width: 29rem; color: var(--muted); line-height: 1.18; }
.company-hero__metric { display: flex; align-items: center; gap: 1rem; margin-top: 5rem; }
.company-hero__metric strong { display: grid; width: 3rem; height: 3rem; color: #fff; background: var(--ink); border-radius: 50%; place-items: center; }
.company-values__center h2, .company-section-heading h2, .company-commitment__copy h2 { margin: 1rem 0 1.5rem; font-size: clamp(2.5rem, 4vw, 4.5rem); font-weight: 500; line-height: 1; letter-spacing: -.04em; }
.company-values__center > p:not(.eyebrow) { max-width: 24rem; color: var(--muted); }
.company-history__intro h2 { margin: 1rem 0 1.5rem; font-size: clamp(2.5rem, 4vw, 4rem); line-height: 1; }
.company-timeline article::before { content: ""; position: absolute; left: -.3rem; top: .35rem; width: .55rem; height: .55rem; background: var(--muted); border-radius: 50%; }
.company-timeline span { color: var(--muted); font-size: 1.25rem; font-weight: 700; }
.company-timeline h3 { margin: 1.25rem 0 .5rem; font-size: 2rem; }
.company-section-heading { max-width: 34rem; margin: 0 auto 4rem; text-align: center; }
.company-feature-grid h3 { margin: 0 0 1.5rem; font-size: 1.4rem; text-transform: uppercase; }
.company-feature-grid p { margin: 0; color: rgba(255,255,255,.82); line-height: 1.45; }
.company-commitment__copy { display: flex; flex-direction: column; justify-content: space-between; }
.company-insights h2 { margin: 0 0 2rem; font-size: 1.5rem; }
```

- [ ] **Step 2: Add responsive behavior**

Use these responsive rules:

```css
@media (max-width: 62rem) {
  .company-hero, .company-history__grid, .company-commitment__grid { grid-template-columns: 1fr; }
  .company-hero__media { height: 34rem; }
  .company-values__grid { grid-template-columns: 1fr 1fr; gap: .5rem; }
  .company-values__center { position: static; grid-column: 1 / -1; grid-row: 1; margin-bottom: 3rem; }
  .company-history__intro { position: static; }
  .company-feature-grid { grid-template-columns: repeat(2, 1fr); }
}
@media (max-width: 48rem) {
  .company-hero { width: min(100% - 2.5rem, var(--container)); gap: 2rem; }
  .company-hero__media { height: 28rem; padding: 1rem; }
  .company-values { padding-block: 5rem; }
  .company-values__grid, .company-feature-grid { grid-template-columns: 1fr; }
  .company-values__center { grid-column: auto; }
  .company-value { min-height: 20rem; border-radius: .75rem; }
  .company-history__grid, .company-commitment__grid { gap: 3rem; }
  .company-map { min-height: 24rem; }
}
```

- [ ] **Step 3: Preserve reduced motion**

Extend the existing reduced-motion block with:

```css
.company-values__center, .company-history__intro { position: static; }
```

- [ ] **Step 4: Commit the completed page**

```bash
git add empresa/index.html styles.css
git commit -m 'fix: match empresa page visual reference'
```

---

### Task 4: Visual review without automated tests

**Files:**
- Inspect: `empresa/index.html`
- Inspect: `styles.css`
- Inspect: `Bajaj Ecuador_files/`

**Interfaces:**
- Consumes: completed Tasks 1-3.
- Produces: a visually reviewed GitHub Pages-ready page.

- [ ] **Step 1: Start a localhost-only preview**

```bash
python3 -m http.server 4173 --bind 127.0.0.1
```

Expected: `http://127.0.0.1:4173/empresa/` loads with the shared header and footer.

- [ ] **Step 2: Review desktop composition**

At 1280 × 720, confirm the hero matches the two-column reference, the center of Valores remains sticky while all four blue cards scroll, the timeline remains aligned, all six feature cards are visible, and both supplied photographs load locally.

- [ ] **Step 3: Review mobile composition**

At 390 × 844, confirm all sections become linear, no horizontal overflow appears, sticky positioning is disabled, headings remain readable, and the mobile navigation still opens.

- [ ] **Step 4: Stop the preview and confirm repository state**

Stop the temporary server. Confirm the branch remains `feat/static-replica` and only the planned Empresa assets, markup, CSS, specification, and plan commits are present.
