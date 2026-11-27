# Design system: Giấy & Kính (Glass Paper)

This project uses the Giấy & Kính design system. Follow these rules for every screen and component.
Source: https://github.com/kataro92/GlassPaperDesignSystem (brand book: `project/README.md`; tokens: `project/tokens.json`).

## Setup (already done, or do this first)

- Web: load `dist/tokens.css`, then `dist/giay-kinh.css`. React: `import "glass-paper-design-system/tokens.css"`, `import "glass-paper-design-system/giay-kinh.css"`, components from `"glass-paper-design-system"`, icon and mascot URLs from `"glass-paper-design-system/assets"`.
- No install: `https://cdn.jsdelivr.net/gh/kataro92/GlassPaperDesignSystem@main/dist/tokens.css` and `.../dist/giay-kinh.css`.
- React Native: `import { tokens } from "glass-paper-design-system/tokens"`, then `tokens.color.light` / `tokens.color.dark`.
- Theme: light by default, dark follows the device. Force one with `<html data-theme="dark">` or `"light"`.

## Hard rules

1. Use tokens only. Write colors as `var(--name)`, never hex, rgb or Tailwind palette colors. Spacing, radius, shadow and size come from `--space-*`, `--radius-*`, `--shadow-*` and `--tap-min`, `--control-md`, `--control-sm`, `--field-h`, `--icon-md`, `--icon-sm`. Don't invent new tokens.
2. Reuse the components before writing markup: Button, Icon, GlassCard, HintBubble, PaperGroup, Switch, TextField, ChoiceCard, GlyphTile, DateTile, Tag, TabBar. Without React, use the same `gk-` classes (`gk-btn gk-btn--primary`, `gk-glass gk-glass--strong`, `gk-wash`, `gk-tag gk-tag--support`…).
3. Fonts: `--font-display` (Viaoda Libre) for numbers only; `--font-serif` (Noto Serif) for screen titles and section headings; `--font-sans` (Be Vietnam Pro) for all other text; `--font-hangul` with `lang="ko"` for Korean. Prefer the `.gk-type-*` classes: numeral-hero, numeral-lg, numeral-md, title, heading, accent-line, glyph-xl, glyph, display-sans, body-lg, body, label, button, caption, eyebrow, tab.
4. Both themes must work. Test light and dark; never write a color that reads in only one.

## Color roles

- Ground: `--paper`. Deeper ground behind scenes: `--paper-deep`.
- Panels: `--surface-solar` (primary), `--surface-lunar` (secondary or paired). The single "now" item: `--surface-current` with `--ink-current` text.
- Text: `--ink`; secondary `--ink-muted`.
- Accent: `--accent` with `--on-accent` on top. Use it once per view: one primary Button, the selected state, the focus ring.
- Borders: `--line-strong` for inputs and controls; `--line` for decorative dividers. `--ornament` is decoration only, never text.
- Learning categories: `--script-consonant`, `--script-vowel`, `--script-final`. Color only readings or outlines, and always show the category word too.
- Status: Tag tones `support` and `care`; `--warning` as a fill with `--on-warning`; `--danger` as text or outline with an explicit verb ("Xoá").
- Glass: `--glass-fill-strong` behind body text, `--glass-fill` behind short labels only, with `--glass-border`. Put glass only over the `gk-wash` gradient or an illustration, never on plain paper.

## Layout and interaction

- Screen gutter `--space-4`; gaps `--space-2` (tiles), `--space-3` (rows, buttons), `--space-6` (sections). GlassCard padding `--space-card`.
- Radius grows with the surface: fields `--radius-xs`, choice cards `--radius-sm`, buttons `--radius-md`, cards and tiles `--radius-lg`, sheets `--radius-xl`.
- Touch targets are at least 44px. Buttons are 52px, or 44px (`size="sm"`) in rows of three or more.
- Focus: a 2px solid `--accent` outline, offset 2px. Pressed: scale 0.98 and opacity 0.85. Disabled: opacity 0.5.
- Motion: 120ms ease-out for feedback; 320ms `cubic-bezier(.22,.7,.18,1)` for page and day changes. Respect `prefers-reduced-motion`.
- Mobile first: check 320, 375 and 430px wide, safe areas, and 200% text without clipping.

## Copy

- Vietnamese first, with full diacritics (NFC). Sentence case. Speak warmly and directly to the user ("Chạm vào một chữ cái để nghe phát âm").
- Buttons are short verbs: "Đã hiểu", "Nghe lại", "Để sau", "Xoá nhắc nhở".
- Errors say what is wrong and how to fix it: "Giờ phải từ 00:00 đến 23:59".
- No emoji in UI and no em-dash (—). Use a comma, a colon or a new sentence.

## Imagery

- Icons: only the 7 Bộ A icons (`settings`, `month`, `culture`, `left`, `right`, `down`, `close`) through the Icon component, which tints them with `currentColor`. Draw any new icon on a 32 × 32 grid with a 2px round stroke.
- Mascot Hangmi (`mascot.wave`, `think`, `speak`, `read`, `celebrate`) appears in HintBubble, empty states and celebrations only. It is decorative (`alt=""`).
- Don't use purple-blue gradient heroes, emoji cards, colored left-border cards or stock illustrations.
