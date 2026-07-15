document.documentElement.classList.add('js');

const rootFrom = element => element.ownerDocument.documentElement.dataset.root || './';

const models = {
  Utilitarias: ['CT 100 ES', 'PLATINA 100', 'CT 125 PRO', 'DISCOVER 125 ST'],
  Deportivas: ['PULSAR N125', 'PULSAR NS 160', 'PULSAR 180 FI', 'PULSAR NS 200', 'PULSAR N250', 'PULSAR NS400Z'],
  'Sport Touring': ['DOMINAR 250', 'DOMINAR 400']
};

const slug = value => value.toLowerCase().replace(/\s+/g, '-').replace('n125', 'n-125');

class SiteHeader extends HTMLElement {
  connectedCallback() {
    const root = rootFrom(this);
    const current = section => location.pathname.includes(`/${section}`) ? ' aria-current="page"' : '';
    const modelGroups = Object.entries(models).map(([group, items]) => `
      <div class="mega-group">
        <p>${group}</p>
        ${items.map(item => `<a href="${root}modelos/${slug(item)}/">${item}</a>`).join('')}
      </div>`).join('');

    this.innerHTML = `
      <header class="site-header">
        <div class="nav-row page-width">
          <a class="brand" href="${root}" aria-label="Bajaj Ecuador, inicio"><img src="${root}logo.svg" alt="Bajaj"></a>
          <nav class="desktop-nav" aria-label="Navegación principal">
            <button class="nav-link models-toggle" type="button" aria-expanded="false" aria-controls="models-menu">Modelos <span aria-hidden="true">⌄</span></button>
            <a href="${root}empresa/"${current('empresa')}>Empresa</a>
            <a href="${root}blog/"${current('blog')}>Blog</a>
            <a href="${root}servicios/"${current('servicios')}>Centro de Atención</a>
          </nav>
          <a class="button button--nav" href="${root}cotizar/">Cotizar</a>
          <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="mobile-menu"><span></span><span></span><span class="sr-only">Abrir menú</span></button>
        </div>
        <div class="mega-menu" id="models-menu" hidden><div class="page-width mega-grid">${modelGroups}</div></div>
        <nav class="mobile-menu" id="mobile-menu" aria-label="Menú móvil" hidden>
          <a href="${root}">Inicio</a><a href="${root}modelos/">Modelos</a><a href="${root}empresa/">Empresa</a><a href="${root}blog/">Blog</a><a href="${root}servicios/">Centro de Atención</a><a href="${root}cotizar/">Cotizar</a>
        </nav>
      </header>`;
  }
}

class SiteFooter extends HTMLElement {
  connectedCallback() {
    const root = rootFrom(this);
    this.innerHTML = `
      <footer class="site-footer">
        <div class="page-width footer-top">
          <div class="footer-intro">
            <img class="footer-logo" src="${root}logo.svg" alt="Bajaj">
            <p class="eyebrow">Matriz</p>
            <a href="https://maps.app.goo.gl/JDiTv5HECyGkKvPy5" target="_blank" rel="noreferrer">Los Cipreces 4-15 y Ordoñez Lasso<br>Cuenca, EC.</a>
          </div>
          <form class="newsletter" data-newsletter>
            <label for="newsletter-email">Suscríbete para nuevas noticias y descuentos</label>
            <div><input id="newsletter-email" name="email" type="email" placeholder="correo@ejemplo.com" required><button type="submit">Unirme</button></div>
            <label class="newsletter-consent"><input type="checkbox" required> <span>Al suscribirse, acepta nuestra Política de Privacidad.</span></label>
            <p class="newsletter-message" data-newsletter-message hidden>Gracias por suscribirte.</p>
          </form>
        </div>
        <div class="page-width footer-grid">
          <div><p class="eyebrow">Deportivas</p><a href="${root}modelos/pulsar-ls-125/">PULSAR LS 125</a><a href="${root}modelos/pulsar-ns-160/">PULSAR NS 160</a><a href="${root}modelos/pulsar-180-fi/">PULSAR 180 FI</a><a href="${root}modelos/pulsar-ns-200-fi/">PULSAR NS 200 FI</a><a href="${root}modelos/pulsar-n250/">PULSAR N250</a><a href="${root}modelos/pulsar-ns400z/">PULSAR NS400Z</a></div>
          <div><p class="eyebrow">Utilitarias</p><a href="${root}modelos/ct-100-es/">CT 100 ES</a><a href="${root}modelos/platina-100/">PLATINA 100</a><a href="${root}modelos/discover-125-st/">DISCOVER 125 ST</a><a href="${root}modelos/ct-125-pro/">CT 125 PRO</a><p class="eyebrow footer-gap">Sport Touring</p><a href="${root}modelos/dominar-250/">DOMINAR 250</a><a href="${root}modelos/dominar-400/">DOMINAR 400</a></div>
          <div><p class="eyebrow">Sitio</p><a href="${root}modelos/">Modelos</a><a href="${root}servicios/">Servicios</a><a href="${root}empresa/">Empresa</a><a href="${root}blog/">Blog</a><a href="${root}cotizar/">Cotizar</a><p class="eyebrow footer-gap">Correo</p><a href="mailto:info@inmot.com.ec">info@inmot.com.ec</a></div>
          <div><p class="eyebrow">Redes Sociales</p><a href="https://www.instagram.com/bajajec/" target="_blank" rel="noreferrer">Instagram</a><a href="https://www.facebook.com/Bajaj.ec/" target="_blank" rel="noreferrer">Facebook</a><a href="https://www.linkedin.com/company/indianmotosec/" target="_blank" rel="noreferrer">LinkedIn</a><a href="https://www.tiktok.com/@bajajecuador" target="_blank" rel="noreferrer">TikTok</a><a href="https://www.youtube.com/@bajaj_ecuador" target="_blank" rel="noreferrer">YouTube</a></div>
        </div>
        <div class="page-width footer-legal">
          <div><a href="${root}politicas/aviso-de-privacidad/">Aviso de privacidad</a><a href="${root}politicas/politica-de-proteccion-de-datos-personales/">Protección de datos personales</a><a href="${root}politicas/terminos-y-condiciones/">Términos y condiciones</a><a href="${root}politicas/atencion-a-derechos/">Atención a derechos</a></div>
          <p>Copyright 2026 © BAJAJ Ecuador.</p>
        </div>
      </footer>
      <a class="whatsapp" href="https://api.whatsapp.com/send/?phone=593991128607" target="_blank" rel="noreferrer"><span>Escríbenos</span><img src="${root}Bajaj Ecuador_files/68fa90925e3607d3b9927cb0_Frame 3.svg" alt="WhatsApp"></a>`;
  }
}

customElements.define('site-header', SiteHeader);
customElements.define('site-footer', SiteFooter);

function setPanel(trigger, panel, open) {
  trigger.setAttribute('aria-expanded', String(open));
  panel.hidden = !open;
}

function initNavigation() {
  const menuButton = document.querySelector('.menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const modelsButton = document.querySelector('.models-toggle');
  const modelsMenu = document.getElementById('models-menu');

  menuButton?.addEventListener('click', () => setPanel(menuButton, mobileMenu, mobileMenu.hidden));
  modelsButton?.addEventListener('click', () => setPanel(modelsButton, modelsMenu, modelsMenu.hidden));
  mobileMenu?.addEventListener('click', event => {
    if (event.target.closest('a')) setPanel(menuButton, mobileMenu, false);
  });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    if (mobileMenu && !mobileMenu.hidden) setPanel(menuButton, mobileMenu, false);
    if (modelsMenu && !modelsMenu.hidden) setPanel(modelsButton, modelsMenu, false);
  });
}

function initNewsletter() {
  document.querySelector('[data-newsletter]')?.addEventListener('submit', event => {
    event.preventDefault();
    if (!event.currentTarget.reportValidity()) return;
    event.currentTarget.querySelector('[data-newsletter-message]').hidden = false;
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initNewsletter();
});
