# Switch

An on/off setting that applies immediately: a 44 × 26 track with a `line-strong` border, `surface-lunar` off and `accent` on, inside a full-width 48px label row.

**Consumer provides** `label`, an optional `description`, and `checked`/`onChange` (or `defaultChecked`).

- It is a native checkbox with `role="switch"`; the whole row is the hit area.
- Use for settings that take effect at once. For a choice among three or more, use ChoiceCard.
- Don't put a Save button after switches.
