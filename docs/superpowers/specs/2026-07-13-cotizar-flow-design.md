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

### Automated Verification via Chrome DevTools
1. Use the already running local server on `http://localhost:8000/`.
2. Use Chrome DevTools MCP to navigate to `http://localhost:8000/cotizar/` and verify the unified form elements are present.
3. Use Chrome DevTools MCP to select "Crédito" in the payment method dropdown and verify the credit-fields are visible in the DOM.
4. Navigate to `http://localhost:8000/cotizar/pulsar-n125/` and verify it automatically redirects to `http://localhost:8000/cotizar/?model=pulsar-n125` and the model select option for "PULSAR N125" is selected.
5. Use scripts/actions to enter valid and invalid email addresses, verifying that valid email displays a green border and invalid displays a red border.
6. Submit the form via Chrome DevTools and verify that the success message `.success-message` is revealed and the submit button is disabled.
