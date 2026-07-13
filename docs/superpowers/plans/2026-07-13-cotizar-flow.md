# Bajaj Ecuador Static Replica — Cotizar Flow Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Implement the Webflow-like unified quote form at `/cotizar/index.html` with responsive styles, credit fields toggle, real-time email validation, simulated local submission, and fast redirects from individual model-specific subpages using Chrome DevTools for automated verification.

**Architecture:** A single unified form handles all quote requests. Dynamic JavaScript in `app.js` manages payment method toggles, pre-selection via URL parameters, email validations, and simulated submit states. Tiny redirect files inside model subfolders route users to the main page with their model preselected.

**Tech Stack:** HTML5, CSS3 (Vanilla), JavaScript (ES6+), Chrome DevTools MCP (for automated verification).

## Global Constraints

- Use relative internal links and asset paths at every route depth (e.g. `../` or `../../` depending on folder level).
- No new external dependencies or packages.
- Omit project test files (`test_*.js`, etc.), but verify each task automatically using Chrome DevTools MCP commands.
- Do not run the `isValidCI` Cédula checksum algorithm; Cédula is verified simply as a standard required text field.
- Perform clean email format validation visually (green/red borders).

---

### Task 1: Rebuilt Unified Form Markup

**Files:**
- Modify: `cotizar/index.html`

**Interfaces:**
- Produces: The full HTML5 form structure containing name, surname, ID, phone, email, city, interest model, buying timeframe, payment method, credit fields, notes, and consent checkboxes.

- [ ] **Step 1: Write the updated markup**
  Replace the contents of `cotizar/index.html` with a structure matching the live quote page layout:

```html
<!doctype html>
<html lang="es" data-root="../">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <meta name="description" content="Completa el formulario para cotizar tu moto Bajaj y aplicar a financiamiento.">
  <title>Cotizar | Bajaj Ecuador</title>
  <link rel="stylesheet" href="../styles.css">
  <script defer src="../app.js"></script>
</head>
<body class="body-gray">
  <site-header></site-header>
  <main>
    <section id="Cotizar" class="section last cotizar">
      <div class="container cotizar">
        <div class="pricing-hero---heading cotizar">
          <div class="pricing-hero---header">
            <div class="label-wrapper">
              <div class="dot black"></div>
              <p class="label">Tu Bajaj más cerca de ti</p>
            </div>
            <h1 class="heading-3">Cotizar</h1>
          </div>
          <div class="pricing-hero---paragraph">
            <p class="black-60">Completa este formulario para empezar el proceso o aplicar a un crédito. Un asesor se contactará!</p>
          </div>
        </div>
        <div class="details-b---wrapper extra cotizar">
          <div class="contact---block-form invert">
            <div class="contact---form">
              <form id="wf-form-Formulario-Bajaj-Webflow" data-quote-form novalidate>
                <!-- Hidden inputs replicating the Bajaj platform API expectations -->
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
                  <div class="form-block">
                    <label for="nombre" class="label">Nombre</label>
                    <input class="text-field gris" name="nombre" type="text" id="nombre" required>
                  </div>
                  <div class="form-block">
                    <label for="apellido" class="label">Apellido</label>
                    <input class="text-field gris" name="apellido" type="text" id="apellido" required>
                  </div>
                </div>

                <div class="form-block">
                  <label for="cedula" class="label">Cédula</label>
                  <input class="text-field gris" name="cedula" type="text" id="cedula" required>
                </div>

                <div class="form-block-wrapper">
                  <div class="form-block">
                    <label for="telefono" class="label">Teléfono</label>
                    <input class="text-field gris" name="telefono" type="tel" id="telefono" required>
                  </div>
                  <div class="form-block">
                    <label for="email" class="label">Email</label>
                    <input class="text-field gris" name="email" type="email" id="email" required>
                    <div id="mensaje-email" class="validation-message"></div>
                  </div>
                </div>

                <div class="form-block-wrapper">
                  <div class="form-block">
                    <label for="ciudad" class="label">Selecciona tu ciudad</label>
                    <div class="select-wrapper">
                      <select id="ciudad" name="ciudad" required class="select-field">
                        <option value="901">GUAYAQUIL</option>
                        <option value="701">MACHALA</option>
                        <option value="1701">QUITO</option>
                        <option value="101" selected>CUENCA</option>
                        <option value="910">MILAGRO</option>
                        <option value="1301">PORTOVIEJO</option>
                        <option value="1308">MANTA</option>
                        <option value="2301">SANTO DOMINGO</option>
                      </select>
                    </div>
                  </div>
                  <div class="form-block">
                    <label for="codproducto" class="label">Modelo de interés</label>
                    <div class="select-wrapper">
                      <select id="codproducto" name="codproducto" required class="select-field">
                        <option value="">Seleccione una...</option>
                        <option value="2343">PULSAR N125</option>
                        <option value="2330">PULSAR NS 160</option>
                        <option value="2297">PULSAR 180 Fl</option>
                        <option value="2293">PULSAR NS 200</option>
                        <option value="2290">PULSAR NS 200 Fl</option>
                        <option value="2298">PULSAR N250</option>
                        <option value="2301">PULSAR NS400z</option>
                        <option value="2300">CT 100 ES</option>
                        <option value="2295">PLATINA 100</option>
                        <option value="2291">CT 125 PRO</option>
                        <option value="2292">DISCOVER 125 ST</option>
                        <option value="2296">DOMINAR 250</option>
                        <option value="2294">DOMINAR 400</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div class="form-block-wrapper">
                  <div class="form-block">
                    <label for="tiempo_compra" class="label">Tiempo de compra</label>
                    <div class="select-wrapper">
                      <select id="tiempo_compra" name="tiempo_compra" required class="select-field">
                        <option value="">Seleccione una...</option>
                        <option value="25">DE FORMA INMEDIATA</option>
                        <option value="26">EN LOS PRÓXIMOS 15 DÍAS</option>
                        <option value="27">EN 30 DÍAS</option>
                        <option value="28">MÁS DE 30 DÍAS</option>
                      </select>
                    </div>
                  </div>
                  <div class="form-block">
                    <label for="forma_pago" class="label">Forma de pago</label>
                    <div class="select-wrapper">
                      <select id="forma_pago" name="forma_pago" required class="select-field">
                        <option value="">Seleccione una...</option>
                        <option value="9">Contado</option>
                        <option value="10">Crédito</option>
                        <option value="11">Tarjeta De Crédito</option>
                      </select>
                    </div>
                  </div>
                </div>

                <!-- Conditional credit fields wrapper -->
                <div id="credit-fields" class="credit-fields" style="display: none;">
                  <div class="form-block">
                    <label for="entrada" class="label">Entrada</label>
                    <input class="text-field" name="entrada" placeholder="$" type="number" id="entrada">
                  </div>
                  <div class="form-block">
                    <label for="plazo" class="label">Plazo</label>
                    <div class="select-wrapper">
                      <select id="plazo" name="plazo" class="select-field">
                        <option value="">Seleccione una...</option>
                        <option value="20">12 meses</option>
                        <option value="21">18 meses</option>
                        <option value="22">24 meses</option>
                        <option value="23">26 meses</option>
                        <option value="24">28 meses</option>
                        <option value="25">30 meses</option>
                        <option value="26">36 meses</option>
                      </select>
                    </div>
                  </div>
                  <div class="form-block">
                    <label for="ingreso" class="label">Ingreso</label>
                    <input class="text-field" name="ingreso" placeholder="$" type="number" id="ingreso">
                  </div>
                </div>

                <label for="notas" class="label">Notas a tener en cuenta antes del contacto</label>
                <textarea id="notas" name="notas" class="text-field area" rows="4"></textarea>

                <div class="checkboxes-wrapper">
                  <label class="form-checkbox-field">
                    <input type="checkbox" name="terminos" id="terminos" required>
                    <span class="checkbox-label">Al suscribirse, acepta nuestras <a href="../politicas/aviso-de-privacidad/" target="_blank">políticas de privacidad</a> y proporciona su consentimiento para recibir actualizaciones.</span>
                  </label>
                  <label class="form-checkbox-field">
                    <input type="checkbox" name="newsletter" id="newsletter">
                    <span class="checkbox-label">Suscripción al NewsLetter</span>
                  </label>
                </div>

                <button type="submit" class="button button--blue submit-button">Enviar</button>
              </form>
              <div class="success-message" data-form-success role="status" hidden>
                <strong>¡Gracias! Hemos recibido tu información.</strong><br><br>
                Enviamos a tu correo proporcionado la cotización solicitada. Adicionalmente, un asesor se comunicará contigo pronto para brindarte detalles sobre precios, planes de financiamiento y disponibilidad del modelo de tu interés.
              </div>
              <div class="error-message" data-form-error role="status" hidden>
                ¡Ups! Algo salió mal al procesar el formulario. Por favor, revisa los campos e inténtalo nuevamente.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </main>
  <site-footer></site-footer>
</body>
</html>
```

- [ ] **Step 2: Run a local server and verify HTML structure via Chrome DevTools**
  Run local server in background:
  `python3 -m http.server 8000 &`
  Navigate using `chrome-devtools-mcp`:
  Tool: `navigate_page`
  Arguments: `{ "url": "http://localhost:8000/cotizar/" }`
  Tool: `take_snapshot`
  Verify that the form, all inputs, and select options are present.
  Close background server task if needed.

- [ ] **Step 3: Commit**
  `git add cotizar/index.html`
  `git commit -m "feat: add HTML structure for unified quote form"`

---

### Task 2: Form Layout Styling

**Files:**
- Modify: `styles.css`

**Interfaces:**
- Consumes: Unified HTML structure.
- Produces: CSS rules styling the gray body background, centered form block, desktop multi-column alignment, form fields, and checkboxes.

- [ ] **Step 1: Write styling modifications in `styles.css`**
  Append the following styles to `/styles.css` for form spacing, colors, and responsive layouts:

```css
/* Replicating Webflow Cotizar Form */
body.body-gray {
  background: var(--paper);
}

.cotizar .pricing-hero---heading {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  margin-bottom: 2rem;
}

.cotizar .pricing-hero---header {
  max-width: 560px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
}

.cotizar .label-wrapper {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background: rgba(11, 11, 12, 0.05);
  padding: 0.35rem 0.75rem;
  border-radius: 100px;
}

.cotizar .dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
}
.cotizar .dot.black {
  background: var(--ink);
}

.cotizar .label {
  margin: 0;
  font-size: 0.85rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.cotizar .heading-3 {
  margin: 0;
  font-size: clamp(2.5rem, 5vw, 4.5rem);
  font-style: italic;
  line-height: 1;
  text-transform: uppercase;
}

.cotizar .pricing-hero---paragraph {
  max-width: 400px;
  margin-top: 0.5rem;
  color: var(--muted);
  font-size: 1rem;
}

.details-b---wrapper.cotizar {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
}

.contact---block-form {
  width: min(100%, 720px);
  padding: 2.5rem;
  border-radius: 1rem;
  background: var(--white);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.04);
}

.form-block-wrapper {
  display: flex;
  gap: 1rem;
  width: 100%;
}

.form-block {
  display: flex;
  flex-direction: column;
  flex: 1;
  min-width: 0;
  margin-bottom: 1.25rem;
}

.contact---form label.label {
  display: block;
  margin-bottom: 0.5rem;
  color: var(--ink);
  font-size: 0.85rem;
  font-weight: 700;
  text-transform: uppercase;
}

.contact---form .text-field {
  width: 100%;
  height: 48px;
  padding: 0.5rem 1rem;
  border-radius: 8px;
  border: 1px solid var(--line);
  background-color: var(--paper);
  color: var(--ink);
  font-size: 1rem;
  font-weight: 500;
  line-height: 1.2;
  transition: border-color 0.2s ease, background-color 0.2s ease;
}

.contact---form .text-field:focus {
  outline: none;
  border-color: var(--blue);
  background-color: var(--white);
}

.contact---form select.select-field {
  appearance: none;
  background-image: url("data:image/svg+xml;charset=UTF-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%230b0b0c' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 1rem center;
  background-size: 1rem;
  padding-right: 2.5rem;
}

.contact---form textarea.text-field.area {
  height: auto;
  min-height: 100px;
  resize: vertical;
  padding: 1rem;
  margin-bottom: 1.25rem;
}

.credit-fields {
  display: flex;
  gap: 1rem;
  width: 100%;
  margin-bottom: 1.25rem;
  background: rgba(2, 86, 158, 0.04);
  padding: 1.25rem;
  border-radius: 8px;
  border-left: 4px solid var(--blue);
}

.credit-fields .form-block {
  margin-bottom: 0;
}

.checkboxes-wrapper {
  margin-bottom: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.form-checkbox-field {
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  font-weight: 500;
  font-size: 0.9rem;
  line-height: 1.4;
  cursor: pointer;
}

.form-checkbox-field input[type="checkbox"] {
  margin-top: 0.25rem;
  width: 1.15rem;
  height: 1.15rem;
  flex: 0 0 1.15rem;
  border-radius: 4px;
  border: 1px solid var(--line);
  cursor: pointer;
}

.form-checkbox-field .checkbox-label a {
  color: var(--blue);
  text-decoration: underline;
}

.contact---form .submit-button {
  width: 100%;
  height: 50px;
  font-size: 1rem;
}

.success-message {
  padding: 1.5rem;
  border-radius: 8px;
  background-color: #d4edda;
  border: 1px solid #c3e6cb;
  color: #155724;
  font-size: 1rem;
  line-height: 1.5;
  margin-top: 1.5rem;
}

.error-message {
  padding: 1.5rem;
  border-radius: 8px;
  background-color: #f8d7da;
  border: 1px solid #f5c6cb;
  color: #721c24;
  font-size: 1rem;
  line-height: 1.5;
  margin-top: 1.5rem;
}

/* Validation Visuals */
.contact---form .text-field.is-valid {
  border-color: #28a745 !important;
  background-color: #f4faf6 !important;
}

.contact---form .text-field.is-invalid {
  border-color: #dc3545 !important;
  background-color: #fdf5f6 !important;
}

.validation-message {
  font-size: 0.8rem;
  font-weight: bold;
  margin-top: 0.25rem;
}

/* Mobile Adjustments */
@media (max-width: 768px) {
  .contact---block-form {
    padding: 1.5rem;
  }
  .form-block-wrapper {
    flex-direction: column;
    gap: 0;
  }
  .credit-fields {
    flex-direction: column;
    gap: 1rem;
  }
}
```

- [ ] **Step 2: Start local server and take screenshot to verify design visual appeal**
  Run: `python3 -m http.server 8000 &`
  Navigate and screenshot:
  Tool: `navigate_page` -> `http://localhost:8000/cotizar/`
  Tool: `take_screenshot` -> save to `/Users/inhaus/.gemini/antigravity/brain/dffe305a-f0ee-4d49-87e4-c590a1531ec2/unified_form_styled.png`
  Verify the layout matches the visual mockups.

- [ ] **Step 3: Commit**
  `git add styles.css`
  `git commit -m "style: add responsive styles for unified quote form"`

---

### Task 3: Interactive JS Controller (Pre-selection, Credit fields, Validation)

**Files:**
- Modify: `app.js` (lines 137-155)

**Interfaces:**
- Consumes: Form events, Select elements, credit fields DOM nodes.
- Produces: Javascript event bindings in `app.js` that capture change, input, and submit events on the quote form.

- [ ] **Step 1: Write updated JavaScript controller code**
  Modify the `initQuoteForms` function and standard initialization in `app.js` to implement:
  - Reading `?model=<slug>` from `window.location.search`.
  - Mapping model slug names to their corresponding option ID values.
  - Toggling display of `#credit-fields` based on payment method selection.
  - Custom email input pattern validation.
  - Submission prevention and custom simulated confirmation messages.

  Replace lines 137 to 155 of `app.js` with:

```javascript
function initQuoteForms() {
  document.querySelectorAll('[data-quote-form]').forEach(form => {
    // 1. Preselect Model from Query Parameter (?model=slug)
    const params = new URLSearchParams(window.location.search);
    const modelParam = params.get('model');
    if (modelParam) {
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
        const emailIsValid = /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/.test(emailVal);
        if (!emailIsValid) {
          formIsValid = false;
          emailInput.className = 'text-field is-invalid';
          emailInput.focus();
          return;
        }
      }

      if (formIsValid) {
        // Hide form inputs wrapper or hide form itself
        form.style.display = 'none';
        
        // Show success state
        const successMsg = form.parentElement.querySelector('[data-form-success]');
        if (successMsg) {
          successMsg.hidden = false;
        }
      }
    });
  });
}
```

- [ ] **Step 2: Verify pre-selection and conditional fields toggle via Chrome DevTools**
  Run: `python3 -m http.server 8000 &`
  
  **Test preselection:**
  Tool: `navigate_page` -> `http://localhost:8000/cotizar/?model=pulsar-n125`
  Tool: `evaluate_script` -> `() => document.getElementById('codproducto').value`
  Expected: `"2343"` (which is the mapped code for Pulsar N125).

  **Test conditional fields reveal:**
  Tool: `evaluate_script` ->
  ```js
  () => {
    const select = document.getElementById('forma_pago');
    select.value = '10';
    select.dispatchEvent(new Event('change'));
    return document.getElementById('credit-fields').style.display;
  }
  ```
  Expected: `"flex"` or `"block"`.
  Take screenshot and save to `/Users/inhaus/.gemini/antigravity/brain/dffe305a-f0ee-4d49-87e4-c590a1531ec2/credit_fields_revealed.png`.

  **Test email validation borders:**
  Tool: `evaluate_script` ->
  ```js
  () => {
    const email = document.getElementById('email');
    email.value = 'invalidemail';
    email.dispatchEvent(new Event('input'));
    const isInvalid = email.classList.contains('is-invalid');
    email.value = 'test@example.com';
    email.dispatchEvent(new Event('input'));
    const isValid = email.classList.contains('is-valid');
    return { isInvalid, isValid };
  }
  ```
  Expected: `{ isInvalid: true, isValid: true }`.

  **Test submit state simulation:**
  Tool: `evaluate_script` ->
  ```js
  () => {
    const form = document.querySelector('[data-quote-form]');
    form.querySelector('[name="nombre"]').value = 'John';
    form.querySelector('[name="apellido"]').value = 'Doe';
    form.querySelector('[name="cedula"]').value = '1234567890';
    form.querySelector('[name="telefono"]').value = '0987654321';
    form.querySelector('[name="email"]').value = 'john@example.com';
    form.querySelector('[name="email"]').dispatchEvent(new Event('input'));
    form.querySelector('[name="tiempo_compra"]').value = '25';
    form.querySelector('[name="forma_pago"]').value = '9';
    form.querySelector('[name="terminos"]').checked = true;
    
    const submitBtn = form.querySelector('[type="submit"]');
    submitBtn.click();
    
    const successMsgVisible = !document.querySelector('[data-form-success]').hidden;
    const formHidden = form.style.display === 'none';
    return { successMsgVisible, formHidden };
  }
  ```
  Expected: `{ successMsgVisible: true, formHidden: true }`.

- [ ] **Step 3: Commit**
  `git add app.js`
  `git commit -m "feat: implement form logic, pre-selection, and toggle events in app.js"`

---

### Task 4: Setup Model Folder Redirects

**Files:**
- Modify: The 13 individual model files in `cotizar/` listed below:
  - `cotizar/ct-100-es/index.html`
  - `cotizar/ct-125-pro/index.html`
  - `cotizar/discover-125-st/index.html`
  - `cotizar/dominar-250/index.html`
  - `cotizar/dominar-400/index.html`
  - `cotizar/platina-100/index.html`
  - `cotizar/pulsar-180-fi/index.html`
  - `cotizar/pulsar-n125/index.html`
  - `cotizar/pulsar-n250/index.html`
  - `cotizar/pulsar-ns-160/index.html`
  - `cotizar/pulsar-ns-200/index.html`
  - `cotizar/pulsar-ns-200-fi/index.html`
  - `cotizar/pulsar-ns400z/index.html`

**Interfaces:**
- Consumes: The `?model=` query mapping in `app.js`.
- Produces: Seamless browser-level redirects mapping from subfolders back to `/cotizar/index.html?model=<slug>`.

- [ ] **Step 1: Write helper script or replace contents of all 13 files**
  Replace the full content of each of the 13 `index.html` files inside their respective folders.
  
  Example structure for `cotizar/ct-100-es/index.html`:
  ```html
  <!doctype html>
  <html lang="es">
  <head>
    <meta charset="utf-8">
    <meta http-equiv="refresh" content="0; url=../?model=ct-100-es">
    <title>Redireccionando...</title>
    <script>window.location.replace("../?model=ct-100-es");</script>
  </head>
  <body>
    <p>Redireccionando al formulario de cotización. Si no eres redirigido, haz <a href="../?model=ct-100-es">clic aquí</a>.</p>
  </body>
  </html>
  ```

  Run a quick shell command or write a python helper script to overwrite these files dynamically:

```bash
python3 -c '
import os
from pathlib import Path

slugs = "ct-100-es ct-125-pro discover-125-st dominar-250 dominar-400 platina-100 pulsar-180-fi pulsar-n125 pulsar-n250 pulsar-ns-160 pulsar-ns-200 pulsar-ns-200-fi pulsar-ns400z".split()

for slug in slugs:
    p = Path("cotizar") / slug / "index.html"
    content = f"""<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <meta http-equiv="refresh" content="0; url=../?model={slug}">
  <title>Redireccionando...</title>
  <script>window.location.replace("../?model={slug}");</script>
</head>
<body>
  <p>Redireccionando al formulario de cotización. Si no eres redirigido, haz <a href="../?model={slug}">clic aquí</a>.</p>
</body>
</html>"""
    p.parent.mkdir(parents=True, exist_ok=True)
    p.write_text(content, encoding="utf-8")
    print(f"Overwritten {p}")
'
```

- [ ] **Step 2: Verify redirects automatically**
  Run: `python3 -m http.server 8000 &`
  
  **Test model folders landing page redirect:**
  Tool: `navigate_page` -> `http://localhost:8000/cotizar/platina-100/`
  Tool: `evaluate_script` -> `() => window.location.href`
  Expected: `"http://localhost:8000/cotizar/?model=platina-100"`
  Tool: `evaluate_script` -> `() => document.getElementById('codproducto').value`
  Expected: `"2295"` (which maps to PLATINA 100).

- [ ] **Step 3: Commit**
  `git add cotizar`
  `git commit -m "feat: replace individual quote files with redirects to main form"`
