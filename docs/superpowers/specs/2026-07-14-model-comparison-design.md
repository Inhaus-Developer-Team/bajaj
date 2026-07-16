# Model Comparison Design

## Goal

Replace the dark comparison block on all 13 motorcycle detail pages with the light comparison layout supplied by the user, including real images for the Bajaj model and its two listed competitors. Add the supplied technical-sheet popup to the comparison CTA.

## Desktop layout

- Use a white section with a two-column container.
- The left column contains the eyebrow, a compact two-line heading, and the `Ver Ficha Técnica` button.
- The right column is a rounded light-gray card.
- The card begins with three motorcycle images aligned to the three model columns.
- The existing comparison data remains unchanged below the images.
- Only the `Modelo` cell and the current Bajaj model cell use the blue header treatment shown in the reference.
- Body rows use dark text, subtle gray separators, and no highlighted Bajaj column.

## Responsive behavior

- Below the desktop breakpoint, stack the copy above the card.
- Keep all three motorcycles visible when space permits.
- Let the table scroll horizontally on narrow screens without causing page-level horizontal overflow.
- Preserve the existing reveal animation and reduced-motion behavior.

## Images

- Use a local image of the current Bajaj motorcycle and local images of the two competitors named in that page's table.
- Source the competitor images from their official manufacturer or official Ecuador product pages where available.
- Store the comparison images with the existing model assets and provide meaningful alt text.

## Technical-sheet dialog

- The comparison CTA opens one shared native `<dialog>` matching the supplied popup.
- The dialog contains names, telephone, email, privacy consent, optional newsletter consent, and a submit button.
- Associate the submission with the current motorcycle through a hidden model value.
- Use native required-field validation and the existing local simulated-success behavior; do not transmit personal data to a real endpoint.
- Support close button, Escape, backdrop click, focus trapping supplied by `<dialog>`, and focus return to the CTA.

## Implementation scope

- Update the shared CSS and JavaScript once.
- Add the minimal comparison image markup and current-model metadata to the 13 detail pages.
- Do not introduce dependencies, test files, or unrelated refactors.

## Verification

- Verify all 13 pages contain three valid local comparison images and the shared dialog trigger.
- Check the CT 100 ES layout against the supplied desktop reference.
- Open, validate, submit, and close the dialog with mouse and keyboard.
- Check a second motorcycle and a mobile viewport.
- Run JavaScript syntax, local-reference, and whitespace checks.
