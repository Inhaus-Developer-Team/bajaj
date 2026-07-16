# Model Quote Layout Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Improve the embedded quote section on all 13 model pages with the approved 38/62 desktop composition and a spacious, consistently styled form.

**Architecture:** Keep the existing `ModelQuote` markup and form logic. Apply a narrow shared CSS override to the embedded `.product-quote-form`, while completing the missing base styles for native selects so they visually match text fields.

**Tech Stack:** Existing static HTML, CSS, and vanilla JavaScript; no dependencies.

## Global Constraints

- Keep the two-column desktop composition at a 38% motorcycle / 62% form ratio.
- Preserve all form fields, model preselection, validation, and submission behavior.
- Stack below the existing tablet breakpoint.
- Do not add dependencies, test files, or unrelated changes.

---

### Task 1: Desktop proportion and hierarchy

**Files:**
- Modify: `styles.css` in the embedded model quote rules near `.product-quote-form`

**Interfaces:**
- Consumes: existing `.product-quote-form`, `.quote-layout`, `.quote-model`, and `.contact---block-form` markup.
- Produces: the approved 38/62 desktop composition.

- [ ] **Step 1: Run the failing structural check**

```bash
node --input-type=module -e 'import fs from "node:fs"; const css=fs.readFileSync("styles.css","utf8"); if(!css.includes("minmax(16rem, 38fr) minmax(0, 62fr)")) throw new Error("38/62 quote layout missing")'
```

Expected: FAIL with `38/62 quote layout missing`.

- [ ] **Step 2: Add the minimal shared overrides**

```css
.product-quote-form .quote-layout {
  grid-template-columns: minmax(16rem, 38fr) minmax(0, 62fr);
  gap: clamp(2rem, 4vw, 4rem);
}
.product-quote-form .quote-model h2 {
  max-width: 9ch;
  font-size: clamp(2.75rem, 4vw, 4.25rem);
}
.product-quote-form .quote-model img {
  width: min(100%, 32rem);
  margin: 2rem auto 0;
  background: transparent;
}
.product-quote-form .contact---block-form {
  width: 100%;
  max-width: none;
  padding: clamp(2rem, 3vw, 3rem);
}
```

Keep the price directly below the centered image and reduce the form heading to a maximum of `3.25rem`.

- [ ] **Step 3: Re-run the structural check**

Expected: PASS with exit code 0.

---

### Task 2: Form control consistency and responsive verification

**Files:**
- Modify: `styles.css` near `.contact---form select.select-field` and existing responsive rules

**Interfaces:**
- Consumes: the existing `.form-block-wrapper`, `.select-wrapper`, `.select-field`, `.text-field`, checkbox, and submit markup.
- Produces: consistent full-width controls and a stacked mobile form.

- [ ] **Step 1: Complete the missing select styles**

```css
.contact---form .select-wrapper { width: 100%; }
.contact---form select.select-field {
  width: 100%;
  height: 3rem;
  padding: .5rem 2.5rem .5rem 1rem;
  color: var(--ink);
  background-color: var(--paper);
  border: 1px solid var(--line);
  border-radius: .5rem;
}
```

Use the same blue focus border as `.text-field` and keep paired fields in two columns on desktop.

- [ ] **Step 2: Preserve tablet/mobile stacking**

At `max-width: 62rem`, retain the existing one-column quote layout and static motorcycle summary. At `max-width: 768px`, retain the single-column paired fields and reduce card padding without changing the field order.

- [ ] **Step 3: Verify**

Run:

```bash
node --check app.js
git diff --check
```

Expected: both exit 0.

Open CT 100 ES at `1438x900`, verify the 38/62 split, compact title, centered motorcycle, full-width selects, and roomy form card. Check PULSAR NS400Z for a long name and CT 100 ES at `390x844` for stacking and no page-level horizontal overflow.
