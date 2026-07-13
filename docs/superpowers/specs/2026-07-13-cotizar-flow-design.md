# Bajaj Ecuador Static Replica — Cotizar Flow Design

## Goal

Implement the complete quote form flow on `/cotizar/` matching the design and layout of `https://www.bajajecuador.com/cotizar` as closely as possible. 

To remain DRY and avoid duplicating 200+ lines of HTML across 14 pages, we will implement a unified form page at `/cotizar/index.html`. The 13 individual model folders (e.g. `/cotizar/platina-100/index.html`) will perform a client-side redirect to the main page with a query parameter (e.g., `/cotizar/?model=platina-100`), which pre-selects the corresponding model in the dropdown.

## Requirements & Constraints

1. **Unified Form at `/cotizar/index.html`:** Replicate the Webflow quote page structure.
2. **Model-Specific Redirects:** Clean redirect using `<script>` and `<meta>` fallback from individual model subfolders to the main page with `?model=<slug>`.
3. **Pre-Selection via Query Param:** JavaScript reads `?model=<slug>`, maps it to the product option value, and pre-selects it.
4. **Forma de Pago (Payment Method) Conditional Fields:** 
   - If "Crédito" is selected, dynamically show the `.credit-fields` container containing "Entrada", "Plazo", and "Ingreso" inputs.
   - If other options are selected, hide `.credit-fields`.
5. **No Cédula Validation Algorithm:** Omit the `isValidCI` checksum algorithm verification. The Cédula input will be a standard required input field without custom green/red border styling or valid/invalid message labels.
6. **Email Validation:** Retain standard email format validation (dynamic green border for valid email pattern, red border for invalid email pattern, and feedback message).
7. **Simulated Form Submission:** Intercept submission, show `.success-message` locally, and do not perform any real network transmission.

## File Changes

### 1. `styles.css`
* Add layout styles for `.contact---block-form`, `.form-block-wrapper`, `.form-block`, and `.credit-fields`.
* Match the light gray background, padded card layout, and inputs border states.
* Ensure responsive adjustments so desktop is a multi-column flex/grid and mobile is stacked.

### 2. `app.js`
* Upgrade form submission handler and initialization.
* Implement query parameter detection: read `?model=<slug>` and set `select#codproducto` value.
* Implement toggle handler for `#credit-fields` when `#forma_pago` changes to `"10"`.
* Implement email validation visual feedback on input.

### 3. `cotizar/index.html`
* Replace the model cards grid with the unified form container.

### 4. 13 Model Redirect Files (`cotizar/<model-slug>/index.html`)
* Replace each file contents with a redirect structure.

## Verification Plan

### Manual Verification
1. Open `/cotizar/` and verify that the layout displays the header, footer, and the complete quote form centered.
2. Verify that clicking "Forma de pago" and selecting "Crédito" dynamically displays "Entrada", "Plazo", and "Ingreso" fields, while choosing "Contado" hides them.
3. Open a model-specific URL like `/cotizar/pulsar-n125/` and verify it immediately redirects to `/cotizar/?model=pulsar-n125` and the model dropdown pre-selects "PULSAR N125".
4. Enter an invalid email and check for the red feedback border, and verify a valid email shows a green border. Check that Cédula behaves as a standard required text field without any custom validation labels.
5. Fill the form, submit, and confirm that the success alert message appears locally.
