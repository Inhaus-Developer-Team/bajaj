const fs = require('fs');
const path = require('path');
const vm = require('vm');
const assert = require('assert');

// Simple DOM Mock
class MockElement {
  constructor(tagName, attrs = {}) {
    this.tagName = tagName.toUpperCase();
    this.attributes = attrs;
    this.children = [];
    this.style = {};
    this.listeners = {};
    this.hidden = false;
    this.parentElement = null;
    this.classList = {
      add: () => {},
      remove: () => {},
      toggle: () => {},
      contains: () => false
    };
  }

  focus() {}

  get disabled() {
    return this.attributes['disabled'] === 'true' || this.attributes['disabled'] === true;
  }

  set disabled(val) {
    if (val) {
      this.attributes['disabled'] = 'true';
    } else {
      delete this.attributes['disabled'];
    }
  }

  getAttribute(name) {
    return this.attributes[name] || null;
  }

  setAttribute(name, val) {
    this.attributes[name] = String(val);
  }

  removeAttribute(name) {
    delete this.attributes[name];
  }

  get className() {
    return this.attributes['class'] || '';
  }

  set className(val) {
    this.attributes['class'] = val;
  }

  get value() {
    return this.attributes['value'] || '';
  }

  set value(val) {
    this.attributes['value'] = val;
  }

  addEventListener(event, cb) {
    if (!this.listeners[event]) this.listeners[event] = [];
    this.listeners[event].push(cb);
  }

  dispatchEvent(event) {
    const name = typeof event === 'string' ? event : event.type;
    if (this.listeners[name]) {
      this.listeners[name].forEach(cb => cb({ preventDefault: () => {}, target: this }));
    }
  }

  appendChild(child) {
    child.parentElement = this;
    this.children.push(child);
  }

  querySelector(selector) {
    return this.querySelectorAll(selector)[0] || null;
  }

  querySelectorAll(selector) {
    let results = [];
    
    // Simple selectors matching
    const match = (el) => {
      if (selector === '[data-quote-form]' && el.attributes['data-quote-form'] !== undefined) return true;
      if (selector === '[name="email"]' && el.attributes['name'] === 'email') return true;
      if (selector === '#mensaje-email' && el.attributes['id'] === 'mensaje-email') return true;
      if (selector === '[name="codproducto"]' && el.attributes['name'] === 'codproducto') return true;
      if (selector === '[name="forma_pago"]' && el.attributes['name'] === 'forma_pago') return true;
      if (selector === '#credit-fields' && el.attributes['id'] === 'credit-fields') return true;
      if (selector === '[type="submit"]' && el.attributes['type'] === 'submit') return true;
      if (selector === '[data-form-success]' && el.attributes['data-form-success'] !== undefined) return true;
      return false;
    };

    const traverse = (el) => {
      if (match(el)) results.push(el);
      el.children.forEach(traverse);
    };

    this.children.forEach(traverse);
    return results;
  }

  contains(other) {
    let p = other;
    while (p) {
      if (p === this) return true;
      p = p.parentElement;
    }
    return false;
  }

  checkValidity() {
    return true;
  }

  reportValidity() {
    return true;
  }
}

// Set up global environment
const root = new MockElement('root');
const documentMock = {
  documentElement: new MockElement('html'),
  querySelectorAll: (selector) => root.querySelectorAll(selector),
  addEventListener: () => {}
};

global.document = documentMock;
global.window = {
  location: { search: '' },
  matchMedia: () => ({ matches: false }),
  Event: class Event { constructor(type) { this.type = type; } }
};
global.HTMLElement = class {};
global.customElements = {
  define: () => {}
};
global.Event = global.window.Event;

// Load app.js
const appCode = fs.readFileSync(path.join(__dirname, 'app.js'), 'utf8');
const context = vm.createContext(global);
vm.runInContext(appCode, context);

// RUN CHECKS
console.log("Running self-checks...");

// Check 1: Nested success message form (Subpage)
{
  const form = new MockElement('form', { 'data-quote-form': '', 'novalidate': '' });
  const emailInput = new MockElement('input', { 'name': 'email', 'type': 'email' });
  emailInput.value = 'test@example.com';
  const submitBtn = new MockElement('button', { 'type': 'submit', 'disabled': 'true' });
  const successMsg = new MockElement('p', { 'data-form-success': '' });
  successMsg.hidden = true;

  form.appendChild(emailInput);
  form.appendChild(submitBtn);
  form.appendChild(successMsg);
  
  const formParent = new MockElement('div');
  formParent.appendChild(form);
  root.children = [formParent];

  // Initialize
  context.initQuoteForms();

  // Test 1: Submit button enabled on init
  assert.strictEqual(submitBtn.disabled, false, "Submit button should be enabled on init");

  // Test 2: Submission hides inputs/buttons but keeps success message visible
  form.dispatchEvent('submit');
  
  assert.strictEqual(successMsg.hidden, false, "Success message should be unhidden");
  assert.notStrictEqual(form.style.display, 'none', "Form should NOT be hidden when successMsg is inside it");
  assert.strictEqual(emailInput.style.display, 'none', "Email input should be hidden");
  assert.strictEqual(submitBtn.style.display, 'none', "Submit button should be hidden");
}

// Check 2: Sibling success message form (Main Page)
{
  const form = new MockElement('form', { 'data-quote-form': '', 'novalidate': '' });
  const emailInput = new MockElement('input', { 'name': 'email', 'type': 'email' });
  emailInput.value = 'test@example.com';
  const submitBtn = new MockElement('button', { 'type': 'submit', 'disabled': 'true' });
  const successMsg = new MockElement('div', { 'data-form-success': '' });
  successMsg.hidden = true;

  form.appendChild(emailInput);
  form.appendChild(submitBtn);
  
  const formParent = new MockElement('div');
  formParent.appendChild(form);
  formParent.appendChild(successMsg);
  root.children = [formParent];

  // Initialize
  context.initQuoteForms();

  // Test 1: Submit button enabled on init
  assert.strictEqual(submitBtn.disabled, false, "Submit button should be enabled on init");

  // Test 2: Submission hides form and shows success message
  form.dispatchEvent('submit');
  
  assert.strictEqual(successMsg.hidden, false, "Success message should be unhidden");
  assert.strictEqual(form.style.display, 'none', "Form should be hidden when successMsg is a sibling");
}

// Check 3: Preselect Model from Query Parameter
{
  global.window.location.search = '?model=platina-100';
  const form = new MockElement('form', { 'data-quote-form': '', 'novalidate': '' });
  const selectProduct = new MockElement('select', { 'name': 'codproducto' });
  const option = new MockElement('option', { 'value': '2295' });
  selectProduct.appendChild(option);
  form.appendChild(selectProduct);
  
  const formParent = new MockElement('div');
  formParent.appendChild(form);
  root.children = [formParent];

  // Initialize
  context.initQuoteForms();

  // Test: Model select value is populated from query parameter
  assert.strictEqual(selectProduct.value, '2295', "Model select value should be '2295' for model=platina-100");
}

// Check 4: Redirection HTML files verify
{
  const slugs = "ct-100-es ct-125-pro discover-125-st dominar-250 dominar-400 platina-100 pulsar-180-fi pulsar-n125 pulsar-n250 pulsar-ns-160 pulsar-ns-200 pulsar-ns-200-fi pulsar-ns400z".split(" ");
  for (const slug of slugs) {
    const htmlPath = path.join(__dirname, 'cotizar', slug, 'index.html');
    assert.strictEqual(fs.existsSync(htmlPath), true, `Redirection HTML file for ${slug} should exist`);
    const content = fs.readFileSync(htmlPath, 'utf8');
    assert.ok(content.includes(`meta http-equiv="refresh" content="0; url=../?model=${slug}"`), `${slug} HTML should contain meta refresh redirect`);
    assert.ok(content.includes(`window.location.replace("../?model=${slug}")`), `${slug} HTML should contain JS window.location.replace`);
    assert.ok(content.includes(`href="../?model=${slug}"`), `${slug} HTML should contain fallback link`);
  }
}

console.log("All assertions passed successfully!");


