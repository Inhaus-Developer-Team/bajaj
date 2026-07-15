# Model Quote Layout Design

## Goal

Improve the embedded quote section on all 13 motorcycle detail pages without changing its fields or behavior.

## Desktop layout

- Keep the approved two-column composition.
- Use a 38% motorcycle column and a 62% form column.
- Limit the quote heading to a compact responsive size so model names do not wrap into oversized isolated words.
- Center the motorcycle image within its column and keep the price directly below it.
- Present the form inside a spacious white card with consistent internal padding.
- Give text fields, selects, textarea, consent rows, and the submit button the full width available to their grid cells.
- Increase vertical rhythm between labels and controls while keeping paired fields in two columns.

## Responsive behavior

- Stack the motorcycle summary above the form below the existing tablet breakpoint.
- Keep the image, heading, fields, and button within the viewport without page-level horizontal overflow.
- Preserve current form validation, model preselection, submission behavior, and reduced-motion behavior.

## Scope

- Modify shared styles only unless a minimal shared class adjustment is required.
- Apply automatically to all 13 embedded model quote forms.
- Do not add dependencies, test files, or unrelated visual changes.

## Verification

- Compare CT 100 ES at a desktop viewport against the approved 38/62 composition.
- Verify a long model name does not create an oversized heading.
- Check a second model and a mobile viewport.
- Run CSS/JavaScript syntax and whitespace checks.
