# Refresh the Bajaj Ecuador replica
Branch: `feat/bajaj-site-refresh` · Delivery: one snapshot work unit, no remote publication
Verification: `node --test tests/*.test.js` and local browser checks · Forecast: under 400 authored lines, excluding captured Webflow output and media

## Specs
- S1: “vuelvas a revisar toda la pg, ver que ha cambiaod, actuizar todo y que sea vea identica a https://bajajecuador.com/” — compare the previous checkout with the public sitemap and linked pages, then refresh the existing replica.
- S2: “con todas las paginas actualizadas, motos, fotos videos y todo” — cover current public pages, category and motorcycle details, articles, styling, interaction and media. Preserve useful previous URLs where their official counterparts no longer resolve.
- S3: “recuerda usar siempre gentle-ai y engram” — use the local Gentle AI workflow and keep the project-scoped progress mirror.
- S4: “Make a page work from its own files so it can be published: nothing from other sites but Google Fonts, no localhost or local folder, only the files it uses” — package the standalone replica as a Deska artifact, without third-party tracking or submitting personal information.

## Tasks
- T1 · S1–S4 · inline · repository snapshot verified; Deska upload blocked — complete local site and tested ZIP retained.

## Log
- L1: “hola, en este proyecto habiamos replicado una pag, hace tiempos. quieor que vuelvas a revisar toda la pg, ver que ha cambiaod, actuizar todo y que sea vea identica a https://bajajecuador.com/ con todas las paginas actualizadas, motos, fotos videos y todo, recuerda usar siempre gentle-ai y engram”
- The official sitemap contains 56 URLs. Live motorcycle details and insurance pages also resolve outside the sitemap. The baseline has 47 content routes and hand-written approximations of the official markup.
- Preserve actual Webflow presentation and localize public resources rather than approximating all page templates by hand. The snapshot must not send analytics or form data. Do not publish.
- Live route inventory: 69 public pages, including all 56 sitemap entries, 13 motorcycle details, and six legacy redirect routes. The snapshot bundles nine direct videos; YouTube-only videos are outbound links.
- Verification: 10 tests pass, staged whitespace check is clean, and independent read-only validation found no missing HTML, CSS, or dynamic module references. Deska confirmed desktop hero/navigation/media bounds at 1440×900, mobile keyboard navigation at 390×844, a locally loaded gallery image, and the Pichincha directory filter. Quote/embedded forms are non-submitting.
- Deska rejected the full site (more than 100 files), the complete ZIP (file too large), and a 95-file lossless split (3 MB parts exceed the per-file limit). The verified 280 MB ZIP remains at `deska-export/bajaj-ecuador.zip` outside Git. No site was published.
