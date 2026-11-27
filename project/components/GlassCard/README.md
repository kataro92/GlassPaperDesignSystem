# GlassCard

A frosted panel (`glass-fill-strong`, `glass-border`, a 1.5px `glass-highlight` sheen, `radius-lg`, `shadow-float`) that floats over a scene or the screen wash.

**Consumer provides** children, an optional `title`, and a background behind it worth blurring: the wash gradient (`wash-1` → `wash-4`) or a scene illustration. On plain `paper` glass has nothing to show; use PaperGroup there.

- Default is `strong`. Use `strong={false}` (`glass-fill`) only for short labels; body text needs the stronger fill.
- Inner padding is `space-card` (18px). Text on glass is `ink` or `ink-muted`, never script colors for running text.
- On Android without blur support the fill alone carries the surface, so never rely on the blur for contrast.
- Don't nest glass in glass, and don't add a colored left border.
