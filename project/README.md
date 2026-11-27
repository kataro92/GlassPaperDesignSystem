Giấy & Kính is one visual language for small, culturally rooted mobile apps written in Vietnamese. **Giấy** (paper) is the calm ground: warm paper, brown ink, a single đỏ son accent, numbers set like a printed calendar. **Kính** (glass) is the friendly layer on top: frosted cards, rounded touch targets, a guide character, and color-coded learning content. By night the paper becomes **Đêm sao**, ink-blue with a gold accent.

Use paper for reading and settings. Use glass only where there is something behind it worth seeing: a scene illustration or the screen wash.

## Content fundamentals

- Write in Vietnamese first, NFC-normalized, with full diacritics. Check đ/Đ and stacked marks (ữ, ậ) in every face before shipping.
- Address the reader warmly and directly, as a person who made the thing for them: "Chạm vào một chữ cái để nghe phát âm." Not a feature list.
- Sentence case everywhere: "Lịch tháng", "Nhắc ôn tập mỗi ngày". No title case, no all caps except tiny eyebrows if needed.
- Never use the em-dash (U+2014). Start a new sentence, or use a comma or colon. The en-dash is reserved for store names under a character limit.
- No emoji in UI copy. Delight comes from the illustrations and the guide character.
- Buttons are short verbs: "Đã hiểu", "Nghe lại", "Xoá nhắc nhở". Errors say what is wrong and how to fix it: "Giờ phải từ 00:00 đến 23:59".
- Keep the user's own terms: âm lịch, dương lịch, giờ hoàng đạo, patchim, phụ âm, nguyên âm.

## Color

- Ground every screen in `paper`. Put text in `ink`; secondary text in `ink-muted`.
- `accent` is đỏ son in the light theme and vàng sao in dark. Spend it on one primary Button, the selected state, the focus ring and the lunar numerals. Put `on-accent` on accent fills.
- Tint panels with `surface-solar` and `surface-lunar` as a pair: solar for the primary/dương side, lunar for the secondary/âm side.
- `surface-current` marks the single "now" (current hour, today). Text on it is `ink-current`; `ink-muted` reads only 4.06:1 there in light.
- `ornament` and `line` are decorative only. Borders of controls use `line-strong`, which keeps 3:1 on `paper`.
- Teaching categories use `script-consonant` (chàm), `script-vowel` (sen) and `script-final` (ngọc). Color the reading or an outline, never the glyph or running text, and always show the category's name nearby.
- Status: `tag-support-*` and `tag-care-*` for gentle good/caution tags; `warning` as a fill with `on-warning`; `danger` as text or outline, always with an explicit verb or icon, because in light it sits close to `accent`.
- Glass: `glass-fill-strong` behind any body text, `glass-fill` only behind short labels, edged with `glass-border` and a `glass-highlight` top sheen.
- The screen wash is a 135° gradient through `wash-1`, `wash-2`, `wash-3`, `wash-4`. Use it behind learning screens; use a scene illustration behind calendar screens.

## Typography

- **Viaoda Libre** (`--font-display`) is for numbers only: the hero date in `numeral-hero`, the paired lunar date in `numeral-lg` and `accent`, DateTile values in `numeral-md`.
- **Noto Serif** (`--font-serif`) carries identity: screen `title`, reading `heading`, and one `accent-line` per screen.
- **Be Vietnam Pro** (`--font-sans`) does everything else: `body`, `body-lg`, `label`, `button`, `caption`, `eyebrow`, `tab`. Use `display-sans` for big titles on learning tabs.
- **Noto Sans KR** (`--font-hangul`) sets Korean glyphs (`glyph`, `glyph-xl`). Mark Korean text with `lang="ko"`.
- Multiply body sizes by a `--reading-scale` setting and let layouts grow and scroll at 200% text. Never shrink type to fit.
- Fonts are bundled as local woff2 subsets (latin, latin-ext, vietnamese) with their licenses in `fonts/`. Noto Sans KR is loaded from Google Fonts.

## Spacing, radius, shadow

- Gutter `space-4` (16px). Gaps: `space-2` between tiles, `space-3` inside rows and between buttons, `space-6` between sections. GlassCard padding is `space-card` (18px).
- Radii grow with the surface: `radius-xs` fields and tags, `radius-sm` choice cards, `radius-md` buttons and paper groups, `radius-lg` glass cards and glyph tiles, `radius-xl` sheets.
- Paper tiles on paper take `shadow-paper` (a soft drop plus a light top inset). Glass over a scene takes `shadow-float`. Dialogs take `shadow-dialog` over `scrim`.

## Controls and states

- Every hit area is at least `tap-min` (44px). Buttons are `control-md` (52px), or `control-sm` (44px) in rows of three or more. Fields are `field-h` (48px).
- Focus: a solid 2px `accent` ring, offset 2px. It keeps at least 6:1 on `paper` and `surface-solar` in both themes.
- Pressed: scale 0.98 and opacity 0.85. Disabled: opacity 0.5 and `not-allowed`.
- Selected: an `accent` outline, or the accent fill for one-of-many items like the selected day.

## Motion

- Settle with `cubic-bezier(.22,.7,.18,1)` over 320ms (page and day turns); quick feedback is 120ms ease-out.
- Ambient motion (star twinkle, clouds, festive sparkles) pauses when a dialog opens or the app is in the background.
- Honor `prefers-reduced-motion` and an in-app "Giảm chuyển động" switch: hold scenes still and drop transitions.

## Imagery and the guide character

- Calendar screens use full-bleed painted scenes by day, season and festival, with a dark-theme variant of each. Darken scenes with a radial `paper-deep` shade behind text, never with a flat overlay over the whole picture.
- Learning screens use the wash and the guide character **Hangmi**, a tabby kitten with a ㅎ on its forehead. Pick the pose by intent (see the Mascot group). Hangmi appears in HintBubble, empty states and celebrations, never as decoration on a working screen.
- Ornaments come from the Đông Sơn drum: a ring of dots joined by tangent lines, drawn in `ornament`.

## Iconography

- Use the **Bộ A, nét mực bo tròn** set in the Icons group: 32 × 32 grid, 2px round-capped strokes, 90° chevrons. Render with the Icon component, which masks the SVG and fills it with `currentColor`.
- Sizes: `icon-md` (28px) for face actions, navigation and close; `icon-sm` (22px) in the TabBar and disclosures; 20px inside buttons.
- Icons are decorative: the enclosing control's text is its accessible name.
- The set has seven icons today. Draw any new icon on the same grid and stroke instead of mixing in another family.

## Checks before shipping

- 320, 375 and 430px widths, landscape, safe areas, and 200% text.
- Text contrast 4.5:1 (3:1 at 24px+) on the real background, in both themes.
- Vietnamese NFC and diacritics render in the intended face with no silent fallback.
- Keyboard focus is visible, dialogs trap and return focus, and screen readers announce every control.
