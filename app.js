document.documentElement.classList.add('js');

const rootFrom = element => element.ownerDocument.documentElement.dataset.root || './';

class SiteHeader extends HTMLElement {
  connectedCallback() {
    const root = rootFrom(this);
    const links = `<a href="${root}modelos/">Modelos</a><a href="${root}empresa/">Empresa</a><a href="${root}blog/">Blog</a><a href="${root}servicios/">Centro de Atención</a><a href="${root}cotizar/">Cotizar</a>`;
    this.innerHTML = `<header class="site-header"><div class="container nav-row"><a class="brand" href="${root}" aria-label="Bajaj Ecuador, inicio"><img src="${root}logo.svg" alt="Bajaj"></a><nav class="desktop-nav" aria-label="Navegación principal"><button class="nav-link" type="button" data-menu-trigger aria-expanded="false">Modelos</button><a href="${root}empresa/">Empresa</a><a href="${root}blog/">Blog</a><a href="${root}servicios/">Centro de Atención</a></nav><a class="button button--blue quote-nav" href="${root}cotizar/">Cotizar</a><button class="menu-toggle" type="button" aria-expanded="false" aria-controls="mobile-menu"><span class="sr-only">Abrir menú</span></button></div><div class="mega-menu" data-menu inert><div class="container mega-grid"><a href="${root}categorias/utilitarias/">Utilitarias</a><a href="${root}categorias/deportivas/">Deportivas</a><a href="${root}categorias/sport-touring/">Sport Touring</a><a href="${root}modelos/">Ver todos los modelos</a></div></div><nav class="mobile-panel" id="mobile-menu" aria-label="Menú móvil" inert>${links}</nav></header>`;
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
  if (open && trigger.matches('[data-menu-trigger]')) requestAnimationFrame(() => panel.querySelector('a')?.focus());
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

function initFilters() {
  const buttons = document.querySelectorAll('[data-filter]');
  buttons.forEach(button => button.addEventListener('click', () => {
    const value = button.dataset.filter;
    buttons.forEach(option => {
      const active = option === button;
      option.classList.toggle('button--blue', active);
      option.setAttribute('aria-pressed', String(active));
    });
    document.querySelectorAll('[data-category]').forEach(card => { card.hidden = value !== 'todas' && card.dataset.category !== value; });
  }));
}

function initQuoteForms() {
  document.querySelectorAll('[data-quote-form]').forEach(form => {
    form.addEventListener('submit', event => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      form.querySelector('[data-form-success]').hidden = false;
    });
    form.querySelector('[type="submit"]').disabled = false;
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initReveal();
  initScrollers();
  initFilters();
  initQuoteForms();
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) document.querySelectorAll('.home-video').forEach(video => video.pause());
});
