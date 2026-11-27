# PaperGroup

A collapsible settings group on paper: a 52px summary row with title and one-line summary, opening to a body. Built on `<details>`, so keyboard and screen reader behaviour is native.

**Consumer provides** `title`, a short `summary` of the current value, the `down` icon URL as `chevron`, and the body content (Switches, TextFields, ChoiceCards).

- Closed: `paper` with a `line` border and `radius-md`. Open: the summary turns `surface-solar` with a divider.
- Stack groups with `space-3` between them. Keep group titles to one or two words.
- Use on paper. Over a scene, put content in a GlassCard instead.
