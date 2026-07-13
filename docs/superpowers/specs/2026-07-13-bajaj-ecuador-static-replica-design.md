# Bajaj Ecuador Static Replica — Design

## Goal

Rebuild `https://www.bajajecuador.com/` from scratch as a faithful, responsive, static multipage website for GitHub Pages. Replace the existing Webflow capture in `index.html` with maintainable HTML, CSS, and native JavaScript while reusing the assets in `Bajaj Ecuador_files/`.

The replica covers the public interface only. Quote forms validate and display a simulated success state but never transmit or store data.

## Constraints

- Deploy on GitHub Pages, including repositories served from a subdirectory.
- Use relative internal links and asset paths at every route depth.
- Use no framework, package manager, build step, backend, analytics, cookies, Webflow runtime, or jQuery.
- Use the existing local images and SVG assets. The logo may be embedded as SVG.
- Preserve the original visual language and animations while respecting `prefers-reduced-motion`.
- Keep the site usable with keyboard navigation and meaningful HTML semantics.

## Public Routes

The implementation covers the 35 URLs published in the live sitemap:

### Primary pages

- `/`
- `/modelos/`
- `/empresa/`
- `/servicios/`
- `/blog/`
- `/cotizar/`

### Blog pages

- `/blog/bajaj-motos-recibe-visita-de-la-embajada-india-en-ecuador/`
- `/blog/bajaj-somos-de-calle/`
- `/blog/historia-de-bajaj-casi-un-siglo-moviendo-al-mundo/`
- `/blog-categories/articulos/`
- `/blog-categories/guias/`
- `/blog-categories/noticias/`

### Model detail pages

- `/modelos/pulsar-n-125/`
- `/modelos/pulsar-ns-200-2/`

### Quote pages

- `/cotizar/ct-100-es/`
- `/cotizar/ct-125-pro/`
- `/cotizar/discover-125-st/`
- `/cotizar/dominar-250/`
- `/cotizar/dominar-400/`
- `/cotizar/platina-100/`
- `/cotizar/pulsar-180-fi/`
- `/cotizar/pulsar-n125/`
- `/cotizar/pulsar-n250/`
- `/cotizar/pulsar-ns-160/`
- `/cotizar/pulsar-ns-200/`
- `/cotizar/pulsar-ns-200-fi/`
- `/cotizar/pulsar-ns400z/`

### Legal pages

- `/politicas/atencion-a-derechos/`
- `/politicas/aviso-de-privacidad/`
- `/politicas/politica-de-proteccion-de-datos-personales/`
- `/politicas/terminos-y-condiciones/`

### Category pages

- `/categorias/deportivas/`
- `/categorias/sport-touring/`
- `/categorias/todas/`
- `/categorias/utilitarias/`

## Architecture

Each public route has a small `index.html` so GitHub Pages serves clean directory URLs without rewrite rules. All pages share:

- `styles.css` for layout, responsive rules, states, and animation.
- `app.js` for shared components and minimal interaction.
- `Bajaj Ecuador_files/` for imagery and existing SVG icons.
- A route-depth value on each page so shared components create correct relative URLs.

Native custom elements render the shared header and footer. Page-specific content remains semantic HTML so primary content is available even if JavaScript fails. Similar pages use the same class structure and data attributes rather than separate page-specific stylesheets.

The site has six visual families:

1. Home.
2. Model and category listings.
3. Model detail.
4. Quote form.
5. Blog list and article.
6. Company, services, and legal/editorial content.

## Visual System

The replica retains the original Bajaj Ecuador character:

- Bajaj blue, black, white, and light neutral surfaces.
- Large condensed and italic headings with system-font fallbacks.
- Oversized photography, cropped with `object-fit: cover`.
- Angled or italic labels, strong rules, high-contrast calls to action, and generous vertical rhythm.
- Responsive grids that collapse naturally on tablet and mobile.
- A fixed or sticky navigation treatment where it does not obscure content.

The home page includes the original sequence: navigation, photographic hero, model categories, post-sale support, featured models, brand statement, FAQ, and footer.

## Shared Components

- Header with logo, desktop navigation, models mega-menu, quote call to action, and mobile menu.
- Footer with address, navigation, model groups, contact, social links, legal links, and copyright.
- Buttons with primary, light, and outline treatments.
- Model card with image, model name, category, and price.
- Section heading with label, title, and optional supporting text.
- Floating WhatsApp link.
- Quote form fields and local confirmation state.

## Page Behavior

- FAQ uses native `<details>` and `<summary>`.
- Carousels and galleries use CSS `scroll-snap`; JavaScript arrow controls only advance the native scroller.
- Forms use native HTML validation through `required`, semantic input types, and constraints.
- Quote submission is intercepted locally and shows a confirmation message without network requests.
- Model filters show and hide cards using data attributes.
- The mega-menu and mobile navigation use minimal JavaScript to manage expanded state, focus, and body scroll.
- External WhatsApp and social links remain external. Internal links point to the corresponding local routes.

## Animation

- Sections reveal softly as they enter the viewport.
- Hero media uses a restrained depth effect.
- Menus animate opacity and position.
- Cards and buttons use short hover and focus transitions.
- Scrollers move smoothly when the user has not requested reduced motion.
- `prefers-reduced-motion: reduce` disables nonessential transforms, parallax, and smooth scrolling.

Animation must never hide content permanently when JavaScript is unavailable.

## Accessibility and Failure Handling

- Use landmarks, heading hierarchy, labels, descriptive link text, and meaningful alternative text.
- All controls are reachable by keyboard and have visible focus states.
- Menu triggers expose their expanded state.
- Text and controls meet practical contrast requirements.
- Missing images keep their layout space and expose useful alternative text.
- Forms report invalid fields through browser-native validation and expose the simulated success state to assistive technology.
- Pages remain readable if JavaScript fails; enhanced navigation and animation may degrade without blocking core content.

## Verification

Verification will include:

- A standard-library-only site checker that scans all HTML files for broken local routes and assets.
- Local serving through `python3 -m http.server` to reproduce GitHub Pages-style HTTP behavior.
- Browser checks at desktop, tablet, and mobile widths.
- Interaction checks for menus, filters, FAQ, carousels, and quote confirmation.
- Browser console inspection for runtime and missing-resource errors.
- Reduced-motion and keyboard-navigation checks.

## Out of Scope

- Real form delivery, persistence, CRM integration, authentication, or payments.
- A CMS or administrative interface.
- Analytics and marketing trackers.
- Reproducing Webflow internals or importing its generated runtime.
- Additional pages not present in the public sitemap dated 2026-07-13.
