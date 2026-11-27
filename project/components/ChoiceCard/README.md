# ChoiceCard

A radio option shown as a small card with a visual preview, for picking one of two to four looks (theme, background, voice).

**Consumer provides** a shared `name`, a `value`, `label`, a short `description`, and a `preview` (glyph, numeral or thumbnail) with optional `previewStyle`. Wrap the cards in `<fieldset class="gk-choices">` with a `<legend>`.

- Selected: a 2px `accent` outline. Focus: the same outline, offset 3px.
- Theme previews intentionally show the literal colors of each theme, since they preview a theme that is not active.
- Three across at 375px. With more than four options, use a list instead.
