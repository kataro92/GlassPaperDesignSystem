# Icon

Renders one icon from the Icons group as a mask filled with `currentColor`, so it follows the surrounding text color in both themes.

**Consumer provides** `src` (the icon's asset URL) and, only when the icon stands alone without a visible label, `label`. Otherwise it is `aria-hidden` and the enclosing button's text is the accessible name.

- Sizes: `md` = `icon-md` (28px) for face actions, navigation and close; `sm` = `icon-sm` (22px) for TabBar and PaperGroup chevrons; `xs` = 20px inside Buttons and text links.
- The hit area belongs to the parent control and is never smaller than `tap-min`.
- Color it by setting `color` on the parent: `ink` by default, `accent` when selected, `ink-muted` when inactive.
- Don't mix in another icon family's filled glyphs. If a needed icon is missing, draw it on the same 32 × 32 grid with a 2px round stroke.
