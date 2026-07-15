document.documentElement.classList.add('js');

const rootFrom = element => element.ownerDocument.documentElement.dataset.root || './';

const menuModels = [
  ['utilitarias', 'ct-100-es', 'ct-100-es', '69307b01e5a1c8e8d430d1da_04.1 CT 100.webp', 'CT 100 ES', 'USD 1.679'],
  ['utilitarias', 'platina-100', 'platina-100', '69307a6c9492948b5c7a6418_03.1. PLATINA 100.webp', 'PLATINA 100', 'USD 1.859'],
  ['utilitarias', 'ct-125-pro', 'ct-125-pro', '69307ea5a1847e392577450b_02. CT125.webp', 'CT 125 PRO', 'USD 1.999'],
  ['utilitarias', 'discover-125-st', 'discover-125-st', '69307b68c3d1e547e9bfc6c6_05. DISCOVER 125.webp', 'DISCOVER 125 ST', 'USD 2.299'],
  ['deportivas', 'pulsar-n125', 'pulsar-n-125', '6a1a0f37b1281a9ad6bd332c_PULSAR N125.webp', 'PULSAR N125', 'USD 2.549'],
  ['deportivas', 'pulsar-ns-160', 'pulsar-ns-160', '6a46c3e023690c60e9623c71_HIGHLIGHTS_160UG copia (1).webp', 'PULSAR NS 160', 'USD 3.699'],
  ['deportivas', 'pulsar-180-fi', 'pulsar-180-fi', '69307c538bd2509fddd4cc29_07. PULSAR 180 FI.webp', 'PULSAR 180 FI', 'USD 2.699'],
  ['deportivas', 'pulsar-ns-200', 'pulsar-ns-200-2', '6a1a0f4da5e9ac44f04e00f9_PUNTOS NS200.webp', 'PULSAR NS 200', 'USD 4.999'],
  ['deportivas', 'pulsar-ns-200-fi', 'pulsar-ns-200-fi', '69307964073495e7db6679c5_10.1 PULSAR NS 200FI.webp', 'PULSAR NS 200 FI', 'USD 5.549'],
  ['deportivas', 'pulsar-n250', 'pulsar-n250', '69307ca27df5c3f65db7100d_11. PULSAR N250.webp', 'PULSAR N250', 'USD 5.199'],
  ['deportivas', 'pulsar-ns400z', 'pulsar-ns400z', '6941de68a13f56fbcfc935c3_ns400z.webp', 'PULSAR NS400Z', 'USD 6.999'],
  ['sport-touring', 'dominar-250', 'dominar-250', '69307cca5b5a37a6b2d10b56_12.1. DOMINAR 250.webp', 'DOMINAR 250', 'USD 5.289'],
  ['sport-touring', 'dominar-400', 'dominar-400', '69307d0fcdd677e3d38c3d8c_13.1 DOMINAR 400.webp', 'DOMINAR 400', 'USD 7.169']
];

class SiteHeader extends HTMLElement {
  connectedCallback() {
    const root = rootFrom(this);
    const quoteHref = document.querySelector('.product-page') ? '#cotizar' : `${root}cotizar/`;
    const links = `<a href="${root}modelos/">Modelos</a><a href="${root}empresa/">Empresa</a><a href="${root}blog/">Blog</a><a href="${root}servicios/">Centro de Atención</a><a href="${quoteHref}">Cotizar</a>`;
    const cards = menuModels.map(([category, , detailSlug, image, name, price]) => `<a class="catalog-card" data-model-card data-category="${category}" href="${root}modelos/${detailSlug}/"${category === 'utilitarias' ? '' : ' hidden'}><img src="${root}Bajaj Ecuador_files/${image}" alt="Motocicleta Bajaj ${name}"><div><h3>${name}</h3><p>${price}</p></div></a>`).join('');
    this.innerHTML = `<header class="site-header"><div class="container nav-row"><a class="brand" href="${root}" aria-label="Bajaj Ecuador, inicio"><img src="${root}logo.svg" alt="Bajaj"></a><nav class="desktop-nav" aria-label="Navegación principal"><button class="nav-link nav-models" type="button" data-menu-trigger aria-expanded="false">Modelos<img src="${root}Bajaj Ecuador_files/68d45006e42304feb74e3125_Arrow_Down.svg" alt=""></button><a href="${root}empresa/">Empresa</a><a href="${root}blog/">Blog</a><a href="${root}servicios/">Centro de Atención</a></nav><a class="button button--blue quote-nav" href="${quoteHref}">Cotizar</a><button class="menu-toggle" type="button" aria-expanded="false" aria-controls="mobile-menu"><span class="sr-only">Abrir menú</span></button></div><div class="mega-menu" data-menu inert><div class="container mega-menu__inner" data-model-tabs><div class="models-tabs mega-tabs" role="tablist" aria-label="Categorías de modelos"><button class="is-active" type="button" role="tab" data-model-filter="utilitarias" aria-selected="true">Utilitarias</button><button type="button" role="tab" data-model-filter="deportivas" aria-selected="false">Deportivas</button><button type="button" role="tab" data-model-filter="sport-touring" aria-selected="false">Sport Touring</button></div><div class="mega-model-grid">${cards}</div></div></div><nav class="mobile-panel" id="mobile-menu" aria-label="Menú móvil" inert>${links}</nav></header>`;
  }
}

class SiteFooter extends HTMLElement {
  connectedCallback() {
    const root = rootFrom(this);
    const quoteHref = document.querySelector('.product-page') ? '#cotizar' : `${root}cotizar/`;
    this.innerHTML = `<footer class="site-footer">
      <div class="container footer-grid">
        <div class="footer-column">
          <img class="footer-logo" src="${root}logo.svg" alt="Bajaj">
          <p>Matriz</p>
          <a class="footer-address" href="https://maps.app.goo.gl/JDiTv5HECyGkKvPy5">Los Cipreces 4-15 y Ordoñez Lasso<br>Cuenca, EC.</a>
          <div class="newsletter">
            <p>Suscríbete para nuevas noticias y descuentos</p>
            <div class="newsletter-row"><input type="email" aria-label="Correo electrónico" placeholder="correo@ejemplo.com"><button class="button button--blue" type="button">Unirme</button></div>
            <label class="newsletter-consent"><input type="checkbox"> <span>Al suscribirse, acepta nuestra Política de Privacidad y proporciona su consentimiento para recibir actualizaciones.</span></label>
          </div>
        </div>
        <div class="footer-column">
          <div class="footer-group"><p>Deportivas</p><a href="${root}modelos/pulsar-n-125/">PULSAR N125</a><a href="${root}modelos/pulsar-ns-160/">PULSAR NS 160</a><a href="${root}modelos/pulsar-180-fi/">PULSAR 180 FI</a><a href="${root}modelos/pulsar-ns-200-2/">PULSAR NS 200</a><a href="${root}modelos/pulsar-ns-200-fi/">PULSAR NS 200 FI</a><a href="${root}modelos/pulsar-n250/">PULSAR N250</a><a href="${root}modelos/pulsar-ns400z/">PULSAR NS400Z</a></div>
          <div class="footer-group"><p>Correo</p><a href="mailto:info@inmot.com.ec">info@inmot.com.ec</a></div>
        </div>
        <div class="footer-column">
          <div class="footer-group"><p>Utilitarias</p><a href="${root}modelos/ct-100-es/">CT 100 ES</a><a href="${root}modelos/platina-100/">PLATINA 100</a><a href="${root}modelos/ct-125-pro/">CT 125 PRO</a><a href="${root}modelos/discover-125-st/">DISCOVER 125 ST</a></div>
          <div class="footer-group"><p>Sport Touring</p><a href="${root}modelos/dominar-250/">DOMINAR 250</a><a href="${root}modelos/dominar-400/">DOMINAR 400</a></div>
        </div>
        <div class="footer-column">
          <div class="footer-group"><p>Sitio</p><a href="${root}modelos/">Modelos</a><a href="${root}servicios/">Servicios</a><a href="${root}empresa/">Empresa</a><a href="${root}blog/">Blog</a><a href="${quoteHref}">Cotizar</a></div>
          <div class="footer-group"><p>Redes Sociales</p><div class="social-links"><a href="https://www.instagram.com/bajajec/" aria-label="Instagram">ig</a><a href="https://www.facebook.com/Bajaj.ec/?locale=es_LA" aria-label="Facebook">f</a><a href="https://www.linkedin.com/company/indianmotosec/?viewAsMember=true" aria-label="LinkedIn">in</a><a href="https://www.tiktok.com/@bajajecuador" aria-label="TikTok">♪</a><a href="https://www.youtube.com/@bajaj_ecuador" aria-label="YouTube">▶</a></div></div>
        </div>
      </div>
      <div class="container footer-bottom"><div class="legal-links"><a href="${root}politicas/aviso-de-privacidad/">Aviso de privacidad</a><a href="${root}politicas/politica-de-proteccion-de-datos-personales/">Protección de datos personales</a><a href="${root}politicas/terminos-y-condiciones/">Términos y condiciones</a><a href="${root}politicas/atencion-a-derechos/">Atención a derechos</a></div><span>Copyright 2026 © BAJAJ Ecuador.</span></div>
    </footer><a class="whatsapp" href="https://api.whatsapp.com/send/?phone=593991128607" target="_blank" rel="noreferrer">Escríbenos</a>`;
  }
}

class ModelQuote extends HTMLElement {
  connectedCallback() {
    const root = rootFrom(this);
    const model = this.dataset.model || '';
    const title = document.querySelector('#model-title')?.textContent.trim() || 'tu Bajaj';
    const image = document.querySelector('.product-color-stage [data-model-image].is-active')?.src || document.querySelector('.product-hero__image')?.src || '';
    const price = document.querySelector('.product-price')?.textContent.trim() || '';
    this.innerHTML = `<section class="section product-quote-form" aria-labelledby="quote-title">
      <div class="container quote-layout">
        <div class="quote-model reveal">
          <p>Tu Bajaj más cerca de ti</p>
          <h2 id="quote-title">Cotiza ${title}</h2>
          <img src="${image}" alt="${title}" loading="lazy">
          <p class="quote-price">${price}</p>
        </div>
        <div class="contact---block-form invert reveal">
          <div class="contact---form">
            <p class="eyebrow">Cotizar</p>
            <h3>Empieza el proceso</h3>
            <p class="quote-form-intro">Completa el formulario y un asesor se comunicará contigo.</p>
            <form data-quote-form data-model="${model}" method="POST" novalidate>
              <input type="hidden" name="canal" value="7">
              <input type="hidden" name="medio" value="5">
              <input type="hidden" name="tipo_integracion" value="0">
              <input type="hidden" name="direccion" value="0">
              <input type="hidden" name="plataforma" value="web">
              <input type="hidden" name="codciudad" value="">
              <input type="hidden" name="cod_forma_pago" value="">
              <input type="hidden" name="ciudadnombre" value="">
              <input type="hidden" name="forma_pago_dato" value="">
              <input type="hidden" name="tiempo_compra_nombre" value="">
              <div class="form-block-wrapper">
                <div class="form-block"><label for="nombre" class="label">Nombre</label><input class="text-field gris" name="nombre" type="text" id="nombre" required></div>
                <div class="form-block"><label for="apellido" class="label">Apellido</label><input class="text-field gris" name="apellido" type="text" id="apellido" required></div>
              </div>
              <div class="form-block"><label for="cedula" class="label">Cédula</label><input class="text-field gris" name="cedula" type="text" id="cedula" required></div>
              <div class="form-block-wrapper">
                <div class="form-block"><label for="telefono" class="label">Teléfono</label><input class="text-field gris" name="telefono" type="tel" id="telefono" required></div>
                <div class="form-block"><label for="email" class="label">Email</label><input class="text-field gris" name="email" type="email" id="email" required><div id="mensaje-email" class="validation-message"></div></div>
              </div>
              <div class="form-block-wrapper">
                <div class="form-block"><label for="ciudad" class="label">Selecciona tu ciudad</label><div class="select-wrapper"><select id="ciudad" name="ciudad" required class="select-field"><option value="901">GUAYAQUIL</option><option value="701">MACHALA</option><option value="1701">QUITO</option><option value="101" selected>CUENCA</option><option value="910">MILAGRO</option><option value="1301">PORTOVIEJO</option><option value="1308">MANTA</option><option value="2301">SANTO DOMINGO</option></select></div></div>
                <div class="form-block"><label for="codproducto" class="label">Modelo de interés</label><div class="select-wrapper"><select id="codproducto" name="codproducto" required class="select-field"><option value="">Seleccione una...</option><option value="2343">PULSAR N125</option><option value="2330">PULSAR NS 160</option><option value="2297">PULSAR 180 Fl</option><option value="2293">PULSAR NS 200</option><option value="2290">PULSAR NS 200 Fl</option><option value="2298">PULSAR N250</option><option value="2301">PULSAR NS400z</option><option value="2300">CT 100 ES</option><option value="2295">PLATINA 100</option><option value="2291">CT 125 PRO</option><option value="2292">DISCOVER 125 ST</option><option value="2296">DOMINAR 250</option><option value="2294">DOMINAR 400</option></select></div></div>
              </div>
              <div class="form-block-wrapper">
                <div class="form-block"><label for="tiempo_compra" class="label">Tiempo de compra</label><div class="select-wrapper"><select id="tiempo_compra" name="tiempo_compra" required class="select-field"><option value="">Seleccione una...</option><option value="25">DE FORMA INMEDIATA</option><option value="26">EN LOS PRÓXIMOS 15 DÍAS</option><option value="27">EN 30 DÍAS</option><option value="28">MÁS DE 30 DÍAS</option></select></div></div>
                <div class="form-block"><label for="forma_pago" class="label">Forma de pago</label><div class="select-wrapper"><select id="forma_pago" name="forma_pago" required class="select-field"><option value="">Seleccione una...</option><option value="9">Contado</option><option value="10">Crédito</option><option value="11">Tarjeta De Crédito</option></select></div></div>
              </div>
              <div id="credit-fields" class="credit-fields" style="display:none">
                <div class="form-block"><label for="entrada" class="label">Entrada</label><input class="text-field" name="entrada" placeholder="$" type="number" id="entrada"></div>
                <div class="form-block"><label for="plazo" class="label">Plazo</label><div class="select-wrapper"><select id="plazo" name="plazo" class="select-field"><option value="">Seleccione una...</option><option value="20">12 meses</option><option value="21">18 meses</option><option value="22">24 meses</option><option value="23">26 meses</option><option value="24">28 meses</option><option value="25">30 meses</option><option value="26">36 meses</option></select></div></div>
                <div class="form-block"><label for="ingreso" class="label">Ingreso</label><input class="text-field" name="ingreso" placeholder="$" type="number" id="ingreso"></div>
              </div>
              <label for="notas" class="label">Notas a tener en cuenta antes del contacto</label><textarea id="notas" name="notas" class="text-field area" rows="4"></textarea>
              <div class="checkboxes-wrapper">
                <label class="form-checkbox-field"><input type="checkbox" name="terminos" id="terminos" required><span class="checkbox-label">Acepto las <a href="${root}politicas/aviso-de-privacidad/" target="_blank">políticas de privacidad</a> y el contacto de un asesor.</span></label>
                <label class="form-checkbox-field"><input type="checkbox" name="newsletter" id="newsletter"><span class="checkbox-label">Suscripción al NewsLetter</span></label>
              </div>
              <button type="submit" class="button button--blue submit-button" disabled>Enviar</button>
            </form>
            <div class="success-message" data-form-success role="status" hidden><strong>¡Gracias! Hemos recibido tu información.</strong><br><br>Un asesor se comunicará contigo pronto para brindarte detalles sobre precios, financiamiento y disponibilidad.</div>
            <div class="error-message" data-form-error role="status" hidden>¡Ups! Algo salió mal. Revisa los campos e inténtalo nuevamente.</div>
          </div>
        </div>
      </div>
    </section>`;
  }
}

customElements.define('site-header', SiteHeader);
customElements.define('site-footer', SiteFooter);
customElements.define('model-quote', ModelQuote);

function setOpen(trigger, panel, open) {
  trigger.setAttribute('aria-expanded', String(open));
  panel.inert = !open;
  panel.classList.toggle('is-open', open);
}

function initNavigation() {
  document.querySelectorAll('[data-menu-trigger]').forEach(trigger => {
    const panel = trigger.closest('.site-header').querySelector('[data-menu]');
    trigger.addEventListener('click', () => setOpen(trigger, panel, trigger.getAttribute('aria-expanded') !== 'true'));
  });
  document.querySelectorAll('.menu-toggle').forEach(trigger => {
    const panel = document.getElementById(trigger.getAttribute('aria-controls'));
    trigger.addEventListener('click', () => setOpen(trigger, panel, trigger.getAttribute('aria-expanded') !== 'true'));
  });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    document.querySelectorAll('[aria-expanded="true"]').forEach(trigger => {
      const panel = trigger.matches('[data-menu-trigger]') ? trigger.closest('.site-header').querySelector('[data-menu]') : document.getElementById(trigger.getAttribute('aria-controls'));
      if (panel) {
        setOpen(trigger, panel, false);
        trigger.focus();
      }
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
    const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
    scroller.scrollBy({ left: direction * scroller.clientWidth * .8, behavior });
  }));
}

function initModelTabs() {
  document.querySelectorAll('[data-model-tabs]').forEach(tabs => {
    const buttons = tabs.querySelectorAll('[data-model-filter]');
    const cards = tabs.querySelectorAll('[data-model-card]');
    buttons.forEach(button => button.addEventListener('click', () => {
      buttons.forEach(option => {
        const active = option === button;
        option.classList.toggle('is-active', active);
        option.setAttribute('aria-selected', String(active));
      });
      cards.forEach(card => { card.hidden = button.dataset.modelFilter !== 'todas' && card.dataset.category !== button.dataset.modelFilter; });
    }));
  });
}

function initModelComparison() {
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
  const slug = location.pathname.split('/').filter(Boolean).pop();
  const competitors = comparisonModels[slug];

  document.querySelectorAll('.product-comparison').forEach(section => {
    if (!competitors) return;
    const container = section.querySelector(':scope > .container');
    const eyebrow = container.querySelector(':scope > .eyebrow');
    const heading = container.querySelector(':scope > .product-section-title');
    const scroller = container.querySelector(':scope > .product-comparison__scroll');
    const names = [...scroller.querySelectorAll('thead th')].slice(1).map(cell => cell.textContent.trim());
    const currentImage = document.querySelector('.product-hotspots img');
    const root = rootFrom(section);

    const copy = document.createElement('div');
    copy.className = 'product-comparison__copy';
    eyebrow.textContent = 'Compara TU BAJAJ';
    copy.append(eyebrow, heading);
    const button = document.createElement('button');
    button.className = 'button button--blue product-comparison__button';
    button.type = 'button';
    button.dataset.sheetOpen = '';
    button.innerHTML = 'Ver Ficha Técnica <span aria-hidden="true">→</span>';
    copy.append(button);

    const images = document.createElement('div');
    images.className = 'product-comparison__images';
    const spacer = document.createElement('span');
    spacer.setAttribute('aria-hidden', 'true');
    images.append(spacer);
    [currentImage?.currentSrc || currentImage?.src, ...competitors.map(file => `${root}Bajaj Ecuador_files/modelos/comparacion/${file}`)].forEach((src, index) => {
      const image = document.createElement('img');
      image.src = src;
      image.alt = names[index] || '';
      image.loading = 'lazy';
      image.decoding = 'async';
      images.append(image);
    });

    const card = document.createElement('div');
    card.className = 'product-comparison__card';
    scroller.prepend(images);
    card.append(scroller);
    container.classList.add('product-comparison__layout');
    container.replaceChildren(copy, card);
  });
}

function initTechSheetDialog() {
  const openers = document.querySelectorAll('[data-sheet-open]');
  if (!openers.length) return;
  const root = rootFrom(openers[0]);
  const model = document.querySelector('#model-title')?.textContent.trim() || 'Bajaj';
  const dialog = document.createElement('dialog');
  dialog.className = 'sheet-dialog';
  dialog.dataset.sheetDialog = '';
  dialog.setAttribute('aria-labelledby', 'sheet-dialog-title');
  dialog.setAttribute('aria-describedby', 'sheet-dialog-description');
  dialog.innerHTML = `<div class="sheet-dialog__panel">
    <button class="sheet-dialog__close" type="button" aria-label="Cerrar formulario" data-sheet-close>×</button>
    <h2 id="sheet-dialog-title"><em>Ver Ficha técnica</em> de este modelo</h2>
    <p id="sheet-dialog-description">Esta información llegará al correo que proporciones.</p>
    <form class="sheet-form">
      <input type="hidden" name="modelo" value="${model}">
      <label for="sheet-name">Nombres</label>
      <input id="sheet-name" name="nombres" autocomplete="name" placeholder="Ingrese sus nombres" required>
      <label for="sheet-phone">Teléfono</label>
      <input id="sheet-phone" name="telefono" type="tel" inputmode="tel" autocomplete="tel" placeholder="0999999999" required>
      <label for="sheet-email">Correo</label>
      <input id="sheet-email" name="correo" type="email" autocomplete="email" placeholder="correo@ejemplo.com" required>
      <label class="sheet-form__check"><input name="privacidad" type="checkbox" required><span>Al suscribirse, acepta nuestra <a href="${root}politicas/aviso-de-privacidad/" target="_blank">Política de Privacidad</a> y proporciona su consentimiento para recibir actualizaciones.</span></label>
      <label class="sheet-form__check"><input name="newsletter" type="checkbox"><span>Suscripción al NewsLetter</span></label>
      <button class="button button--blue" type="submit">Enviar</button>
    </form>
    <div class="sheet-dialog__success" role="status" hidden><strong>¡Solicitud recibida!</strong><p>La ficha técnica de ${model} llegará al correo proporcionado.</p></div>
  </div>`;
  document.body.append(dialog);

  const form = dialog.querySelector('form');
  const success = dialog.querySelector('.sheet-dialog__success');
  let opener;
  openers.forEach(button => button.addEventListener('click', () => {
    opener = button;
    form.reset();
    form.hidden = false;
    success.hidden = true;
    dialog.showModal();
  }));
  dialog.querySelector('[data-sheet-close]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => opener?.focus());
  form.addEventListener('submit', event => {
    event.preventDefault();
    form.hidden = true;
    success.hidden = false;
  });
}

function initModelDetails() {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  document.querySelectorAll('[data-model-colors]').forEach(colors => {
    const buttons = colors.querySelectorAll('[data-model-color]');
    const stage = colors.closest('.product-showroom__top').querySelector('[data-magnifier]');
    const images = stage.querySelectorAll('[data-model-image]');
    const lens = stage.querySelector('.product-magnifier');
    const activeImage = () => stage.querySelector('[data-model-image].is-active');
    const syncLens = () => {
      stage.classList.remove('is-magnifying');
      lens.style.backgroundImage = `url("${activeImage()?.currentSrc || activeImage()?.src || ''}")`;
    };
    console.assert(buttons.length === images.length, 'Each model color needs one image');

    buttons.forEach(button => button.addEventListener('click', () => {
      const selected = button.dataset.modelColor;
      buttons.forEach(option => {
        const active = option === button;
        option.classList.toggle('is-active', active);
        option.setAttribute('aria-selected', String(active));
      });
      images.forEach(image => {
        const active = image.dataset.modelImage === selected;
        image.classList.toggle('is-active', active);
        image.setAttribute('aria-hidden', String(!active));
      });
      syncLens();
    }));

    syncLens();
    if (!reduceMotion && window.matchMedia('(hover: hover)').matches) {
      stage.addEventListener('pointermove', event => {
        const image = activeImage();
        if (!image?.naturalWidth || !image.naturalHeight) return;
        const stageRect = stage.getBoundingClientRect();
        const imageRect = image.getBoundingClientRect();
        const scale = Math.min(imageRect.width / image.naturalWidth, imageRect.height / image.naturalHeight);
        const renderedWidth = image.naturalWidth * scale;
        const renderedHeight = image.naturalHeight * scale;
        const renderedLeft = imageRect.left + (imageRect.width - renderedWidth) / 2;
        const renderedTop = imageRect.top + (imageRect.height - renderedHeight) / 2;
        const imageX = event.clientX - renderedLeft;
        const imageY = event.clientY - renderedTop;
        if (imageX < 0 || imageY < 0 || imageX > renderedWidth || imageY > renderedHeight) {
          stage.classList.remove('is-magnifying');
          return;
        }
        const zoom = 2.35;
        const lensRadius = lens.offsetWidth / 2;
        lens.style.left = `${event.clientX - stageRect.left}px`;
        lens.style.top = `${event.clientY - stageRect.top}px`;
        lens.style.backgroundSize = `${renderedWidth * zoom}px ${renderedHeight * zoom}px`;
        lens.style.backgroundPosition = `${lensRadius - imageX * zoom}px ${lensRadius - imageY * zoom}px`;
        stage.classList.add('is-magnifying');
      });
      stage.addEventListener('pointerleave', () => stage.classList.remove('is-magnifying'));
    }
  });

  document.querySelectorAll('[data-gallery-dialog]').forEach(dialog => {
    const image = dialog.querySelector('img');
    const caption = dialog.querySelector('p');
    const openers = document.querySelectorAll('[data-gallery-open]');
    openers.forEach(button => button.addEventListener('click', () => {
      image.src = button.dataset.src;
      image.alt = button.dataset.alt;
      caption.textContent = button.dataset.alt;
      dialog.showModal();
    }));
    dialog.querySelector('[data-gallery-close]').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  });

  document.querySelectorAll('[data-benefit-story]').forEach(story => {
    const steps = [...story.querySelectorAll('[data-benefit-step]')];
    const images = [...story.querySelectorAll('[data-benefit-image]')];
    console.assert(steps.length === images.length, 'Each benefit needs one image');
    const activate = index => {
      steps.forEach((step, stepIndex) => step.classList.toggle('is-active', stepIndex === index));
      images.forEach((image, imageIndex) => image.classList.toggle('is-active', imageIndex === index));
    };
    steps.forEach((step, index) => {
      step.addEventListener('click', () => activate(index));
      step.addEventListener('focus', () => activate(index));
    });
    const desktopStory = window.matchMedia('(min-width: 48.01rem)');
    let frame = 0;
    const syncToScroll = () => {
      if (reduceMotion || !desktopStory.matches) return;
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const headerOffset = document.querySelector('site-header')?.offsetHeight || 0;
        const travel = Math.max(1, story.offsetHeight - (innerHeight - headerOffset));
        const progress = Math.max(0, Math.min(1, (headerOffset - story.getBoundingClientRect().top) / travel));
        activate(Math.min(steps.length - 1, Math.floor(progress * steps.length)));
      });
    };
    addEventListener('scroll', syncToScroll, { passive: true });
    addEventListener('resize', syncToScroll, { passive: true });
    syncToScroll();
  });

  document.querySelectorAll('.product-hotspots').forEach(group => {
    const buttons = [...group.querySelectorAll('[data-hotspot]')];
    const close = except => buttons.forEach(button => {
      if (button === except) return;
      button.setAttribute('aria-expanded', 'false');
      button.textContent = '+';
      document.getElementById(button.getAttribute('aria-controls')).hidden = true;
    });
    buttons.forEach(button => button.addEventListener('click', () => {
      const card = document.getElementById(button.getAttribute('aria-controls'));
      const opening = button.getAttribute('aria-expanded') !== 'true';
      close(button);
      button.setAttribute('aria-expanded', String(opening));
      button.textContent = opening ? '−' : '+';
      card.hidden = !opening;
    }));
  });
}

function initQuoteForms() {
  document.querySelectorAll('[data-quote-form]').forEach(form => {
    // 1. Preselect Model from Query Parameter (?model=slug)
    const params = new URLSearchParams(window.location.search);
    const modelParam = params.get('model') || form.dataset.model;
    if (modelParam) {
      // ponytail: Hardcoded model slug mapping. If models are dynamic, this should be fetched or generated from the backend.
      // Map slug names to option values
      const slugMap = {
        'pulsar-n125': '2343',
        'pulsar-ns-160': '2330',
        'pulsar-180-fi': '2297',
        'pulsar-ns-200': '2293',
        'pulsar-ns-200-fi': '2290',
        'pulsar-n250': '2298',
        'pulsar-ns400z': '2301',
        'ct-100-es': '2300',
        'platina-100': '2295',
        'ct-125-pro': '2291',
        'discover-125-st': '2292',
        'dominar-250': '2296',
        'dominar-400': '2294'
      };
      const modelVal = slugMap[modelParam.toLowerCase()];
      const selectProduct = form.querySelector('[name="codproducto"]');
      if (selectProduct && modelVal) {
        selectProduct.value = modelVal;
        // Also fire change event to populate inputs if needed
        selectProduct.dispatchEvent(new Event('change'));
      }
    }

    // 2. Sync select elements with hidden input tags for backend api replication
    const syncFields = () => {
      const getVal = name => (form.querySelector(`[name="${name}"]`)?.value || '').trim();
      const getText = name => {
        const el = form.querySelector(`[name="${name}"]`);
        return el ? (el.options[el.selectedIndex]?.text || '').trim() : '';
      };
      const setVal = (name, val) => {
        const el = form.querySelector(`[name="${name}"]`);
        if (el) el.value = val || '';
      };

      // Ciudad
      setVal('codciudad', getVal('ciudad'));
      setVal('ciudadnombre', getText('ciudad'));

      // Tiempo de compra
      setVal('tiempo_compra_nombre', getText('tiempo_compra'));

      // Forma de pago
      setVal('cod_forma_pago', getVal('forma_pago'));
      setVal('forma_pago_dato', getText('forma_pago'));
    };

    form.querySelectorAll('select, input').forEach(el => {
      el.addEventListener('change', syncFields);
      el.addEventListener('input', syncFields);
    });
    // Sync default options immediately on load
    syncFields();

    // 3. Payment Method (Forma de Pago) Toggle for Credit Fields
    const paymentSelect = form.querySelector('[name="forma_pago"]');
    const creditWrapper = form.querySelector('#credit-fields');
    if (paymentSelect && creditWrapper) {
      paymentSelect.addEventListener('change', () => {
        const isCredit = paymentSelect.value === '10'; // 10 = Crédito
        creditWrapper.style.display = isCredit ? 'flex' : 'none';
        
        // Toggle required attributes on credit fields
        const creditInputs = creditWrapper.querySelectorAll('input, select');
        creditInputs.forEach(input => {
          if (isCredit) {
            input.setAttribute('required', 'true');
          } else {
            input.removeAttribute('required');
            input.value = ''; // clear values when hidden
          }
        });
      });
    }

    // 4. Email validation patterns (dynamic borders and text messages)
    const emailInput = form.querySelector('[name="email"]');
    const emailMsg = form.querySelector('#mensaje-email');
    if (emailInput) {
      emailInput.addEventListener('input', () => {
        const val = emailInput.value.trim();
        // ponytail: Naive regex validation for email. Doesn't verify MX records or local part requirements.
        const isValid = /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/.test(val);
        if (val === '') {
          emailInput.classList.remove('is-valid', 'is-invalid');
          if (emailMsg) emailMsg.textContent = '';
        } else if (isValid) {
          emailInput.classList.add('is-valid');
          emailInput.classList.remove('is-invalid');
          if (emailMsg) {
            emailMsg.textContent = 'Email válido';
            emailMsg.style.color = '#28a745';
          }
        } else {
          emailInput.classList.add('is-invalid');
          emailInput.classList.remove('is-valid');
          if (emailMsg) {
            emailMsg.textContent = 'Email inválido';
            emailMsg.style.color = '#dc3545';
          }
        }
      });
    }

    // 5. Intercept Submit Event and Show simulated success page
    form.addEventListener('submit', event => {
      event.preventDefault();

      // Basic validation checks
      let formIsValid = true;

      // Check browser validity
      if (!form.checkValidity()) {
        formIsValid = false;
        form.reportValidity();
        return;
      }

      // Check custom email validation
      if (emailInput) {
        const emailVal = emailInput.value.trim();
        // ponytail: Naive regex validation for email. Doesn't verify MX records or local part requirements.
        const emailIsValid = /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/.test(emailVal);
        if (!emailIsValid) {
          formIsValid = false;
          emailInput.classList.add('is-invalid');
          emailInput.classList.remove('is-valid');
          emailInput.focus();
          return;
        }
      }

      if (formIsValid) {
        const successMsg = form.parentElement.querySelector('[data-form-success]');
        if (successMsg) {
          successMsg.hidden = false;
        }
        form.style.display = 'none';
      }
    });

    // Enable submit button on initialization
    const submitBtn = form.querySelector('[type="submit"]');
    if (submitBtn) {
      submitBtn.disabled = false;
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initModelComparison();
  initTechSheetDialog();
  initReveal();
  initScrollers();
  initModelTabs();
  initModelDetails();
  initQuoteForms();
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) document.querySelectorAll('.home-video').forEach(video => video.pause());
});
