document.documentElement.classList.add('js');

const rootFrom = element => element.ownerDocument.documentElement.dataset.root || './';

const menuModels = [
  ['utilitarias', 'ct-100-es', '69307b01e5a1c8e8d430d1da_04.1 CT 100.webp', 'CT 100 ES', 'USD 1.679'],
  ['utilitarias', 'platina-100', '69307a6c9492948b5c7a6418_03.1. PLATINA 100.webp', 'PLATINA 100', 'USD 1.859'],
  ['utilitarias', 'ct-125-pro', '69307ea5a1847e392577450b_02. CT125.webp', 'CT 125 PRO', 'USD 1.999'],
  ['utilitarias', 'discover-125-st', '69307b68c3d1e547e9bfc6c6_05. DISCOVER 125.webp', 'DISCOVER 125 ST', 'USD 2.299'],
  ['deportivas', 'pulsar-n125', '6a1a0f37b1281a9ad6bd332c_PULSAR N125.webp', 'PULSAR N125', 'USD 2.549'],
  ['deportivas', 'pulsar-ns-160', '6a46c3e023690c60e9623c71_HIGHLIGHTS_160UG copia (1).webp', 'PULSAR NS 160', 'USD 3.699'],
  ['deportivas', 'pulsar-180-fi', '69307c538bd2509fddd4cc29_07. PULSAR 180 FI.webp', 'PULSAR 180 FI', 'USD 2.699'],
  ['deportivas', 'pulsar-ns-200', '6a1a0f4da5e9ac44f04e00f9_PUNTOS NS200.webp', 'PULSAR NS 200', 'USD 4.999'],
  ['deportivas', 'pulsar-ns-200-fi', '69307964073495e7db6679c5_10.1 PULSAR NS 200FI.webp', 'PULSAR NS 200 FI', 'USD 5.549'],
  ['deportivas', 'pulsar-n250', '69307ca27df5c3f65db7100d_11. PULSAR N250.webp', 'PULSAR N250', 'USD 5.199'],
  ['deportivas', 'pulsar-ns400z', '6941de68a13f56fbcfc935c3_ns400z.webp', 'PULSAR NS400Z', 'USD 6.999'],
  ['sport-touring', 'dominar-250', '69307cca5b5a37a6b2d10b56_12.1. DOMINAR 250.webp', 'DOMINAR 250', 'USD 5.289'],
  ['sport-touring', 'dominar-400', '69307d0fcdd677e3d38c3d8c_13.1 DOMINAR 400.webp', 'DOMINAR 400', 'USD 7.169']
];

class SiteHeader extends HTMLElement {
  connectedCallback() {
    const root = rootFrom(this);
    const links = `<a href="${root}modelos/">Modelos</a><a href="${root}empresa/">Empresa</a><a href="${root}blog/">Blog</a><a href="${root}servicios/">Centro de Atención</a><a href="${root}cotizar/">Cotizar</a>`;
    const cards = menuModels.map(([category, slug, image, name, price]) => `<a class="catalog-card" data-model-card data-category="${category}" href="${root}cotizar/${slug}/"${category === 'utilitarias' ? '' : ' hidden'}><img src="${root}Bajaj Ecuador_files/${image}" alt="Motocicleta Bajaj ${name}"><div><h3>${name}</h3><p>${price}</p></div></a>`).join('');
    this.innerHTML = `<header class="site-header"><div class="container nav-row"><a class="brand" href="${root}" aria-label="Bajaj Ecuador, inicio"><img src="${root}logo.svg" alt="Bajaj"></a><nav class="desktop-nav" aria-label="Navegación principal"><button class="nav-link nav-models" type="button" data-menu-trigger aria-expanded="false">Modelos<img src="${root}Bajaj Ecuador_files/68d45006e42304feb74e3125_Arrow_Down.svg" alt=""></button><a href="${root}empresa/">Empresa</a><a href="${root}blog/">Blog</a><a href="${root}servicios/">Centro de Atención</a></nav><a class="button button--blue quote-nav" href="${root}cotizar/">Cotizar</a><button class="menu-toggle" type="button" aria-expanded="false" aria-controls="mobile-menu"><span class="sr-only">Abrir menú</span></button></div><div class="mega-menu" data-menu inert><div class="container mega-menu__inner" data-model-tabs><div class="models-tabs mega-tabs" role="tablist" aria-label="Categorías de modelos"><button class="is-active" type="button" role="tab" data-model-filter="utilitarias" aria-selected="true">Utilitarias</button><button type="button" role="tab" data-model-filter="deportivas" aria-selected="false">Deportivas</button><button type="button" role="tab" data-model-filter="sport-touring" aria-selected="false">Sport Touring</button></div><div class="mega-model-grid">${cards}</div></div></div><nav class="mobile-panel" id="mobile-menu" aria-label="Menú móvil" inert>${links}</nav></header>`;
  }
}

class SiteFooter extends HTMLElement {
  connectedCallback() {
    const root = rootFrom(this);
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
          <div class="footer-group"><p>Deportivas</p><a href="${root}modelos/pulsar-n-125/">PULSAR N125</a><a href="${root}modelos/pulsar-ns-200-2/">PULSAR NS 200</a><a href="${root}modelos/">PULSAR N250</a><a href="${root}modelos/">PULSAR NS400Z</a></div>
          <div class="footer-group"><p>Correo</p><a href="mailto:info@inmot.com.ec">info@inmot.com.ec</a></div>
        </div>
        <div class="footer-column">
          <div class="footer-group"><p>Utilitarias</p><a href="${root}cotizar/ct-100-es/">CT 100 ES</a><a href="${root}cotizar/platina-100/">PLATINA 100</a><a href="${root}cotizar/ct-125-pro/">CT 125 PRO</a></div>
          <div class="footer-group"><p>Sport Touring</p><a href="${root}cotizar/dominar-250/">DOMINAR 250</a><a href="${root}modelos/">DOMINAR 400</a></div>
        </div>
        <div class="footer-column">
          <div class="footer-group"><p>Sitio</p><a href="${root}modelos/">Modelos</a><a href="${root}servicios/">Servicios</a><a href="${root}empresa/">Empresa</a><a href="${root}blog/">Blog</a><a href="${root}cotizar/">Cotizar</a></div>
          <div class="footer-group"><p>Redes Sociales</p><div class="social-links"><a href="https://www.instagram.com/bajajec/" aria-label="Instagram">ig</a><a href="https://www.facebook.com/Bajaj.ec/?locale=es_LA" aria-label="Facebook">f</a><a href="https://www.linkedin.com/company/indianmotosec/?viewAsMember=true" aria-label="LinkedIn">in</a><a href="https://www.tiktok.com/@bajajecuador" aria-label="TikTok">♪</a><a href="https://www.youtube.com/@bajaj_ecuador" aria-label="YouTube">▶</a></div></div>
        </div>
      </div>
      <div class="container footer-bottom"><div class="legal-links"><a href="${root}politicas/aviso-de-privacidad/">Aviso de privacidad</a><a href="${root}politicas/politica-de-proteccion-de-datos-personales/">Protección de datos personales</a><a href="${root}politicas/terminos-y-condiciones/">Términos y condiciones</a><a href="${root}politicas/atencion-a-derechos/">Atención a derechos</a></div><span>Copyright 2026 © BAJAJ Ecuador.</span></div>
    </footer><a class="whatsapp" href="https://api.whatsapp.com/send/?phone=593991128607" target="_blank" rel="noreferrer">Escríbenos</a>`;
  }
}

customElements.define('site-header', SiteHeader);
customElements.define('site-footer', SiteFooter);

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

function initQuoteForms() {
  document.querySelectorAll('[data-quote-form]').forEach(form => {
    // 1. Preselect Model from Query Parameter (?model=slug)
    const params = new URLSearchParams(window.location.search);
    const modelParam = params.get('model');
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
          emailInput.className = 'text-field';
          if (emailMsg) emailMsg.textContent = '';
        } else if (isValid) {
          emailInput.className = 'text-field is-valid';
          if (emailMsg) {
            emailMsg.textContent = 'Email válido';
            emailMsg.style.color = '#28a745';
          }
        } else {
          emailInput.className = 'text-field is-invalid';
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
          emailInput.className = 'text-field is-invalid';
          emailInput.focus();
          return;
        }
      }

      if (formIsValid) {
        const successMsg = form.querySelector('[data-form-success]') || form.parentElement.querySelector('[data-form-success]');
        if (successMsg) {
          successMsg.hidden = false;
        }

        // ponytail: Hiding direct children of the form to keep the success message visible when it is nested.
        if (successMsg && form.contains(successMsg)) {
          Array.from(form.children).forEach(child => {
            if (child !== successMsg) {
              child.style.display = 'none';
            }
          });
        } else {
          form.style.display = 'none';
        }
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
  initReveal();
  initScrollers();
  initModelTabs();
  initQuoteForms();
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) document.querySelectorAll('.home-video').forEach(video => video.pause());
});
