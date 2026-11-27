# DateTile

The calendar corner: a small paper tile with an `eyebrow` label and a number in `numeral-md` (Viaoda Libre), docked to a screen corner.

**Consumer provides** `label`, `value`, the `corner` it docks to (only the inner corner is rounded), `tone` (`solar` for the dương side, `lunar` for the âm side) and `valueFont="serif"` when the value is words (a can-chi year in `accent`).

- Top tiles are solar and sit on the top edge; bottom tiles are lunar. Never mix tones on one edge.
- Use `corner="none"` for a free-standing tile in lists and widgets.
- Keep digits lining; don't set dates in the sans face.
