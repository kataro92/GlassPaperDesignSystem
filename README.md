# Giấy & Kính · Glass Paper Design System

A warm, culturally rooted design system for mobile-first apps written in Vietnamese. It has a light theme (**Giấy**, "paper") and a dark theme (**Đêm sao**, "starry night"), 12 components, bundled fonts, icons and a guide character.

- **Giấy (paper)** is the calm ground for reading and settings: warm paper, brown ink, one đỏ son (vermilion) accent, and numbers set like a printed calendar.
- **Kính (glass)** is the friendly layer on top: frosted cards, roomy touch targets, a mascot, and color-coded learning content.
- **Đêm sao** turns the paper ink-blue at night and the accent gold.

It was distilled from two shipped apps: **Nhật Nguyệt** (Kalendar, a Vietnamese lunar calendar), which gives the paper, type and night theme, and **KKorea Hangul** (a Korean alphabet tutor), which gives the glass, learning colors and mascot.

**Demo:** clone the repo, run `npm run demo`, open <http://localhost:4173/demo/> and use the Sáng / Tối / Tự động switch. The demo has a calendar screen, a learning screen and a settings screen built only from this system, plus every button, color and type style.

---

## What's inside

```
dist/                      ← the drop-in files. Copy this folder or import from it.
  tokens.css               CSS variables for both themes, @font-face rules, .gk-type-* classes
  giay-kinh.css            component styles (class prefix gk-)
  giay-kinh.esm.js (+.d.ts) React components as an ES module (Vite, Next.js, Remix…)
  giay-kinh.js             the same components as a plain <script>: window.GiayKinh
  assets.js (+.d.ts)       icon and mascot URLs for bundlers
  tokens.js / tokens.json  tokens as plain values (React Native, Flutter, charts, canvas)
  tailwind-preset.cjs      Tailwind colors, spacing, radius, shadow, fonts mapped to the variables
  fonts/  icons/  mascot/  woff2 fonts with licenses, 7 SVG icons, 5 mascot poses
project/                   ← the source of truth. Edit here, then run npm run build.
  tokens.json              every color (light + dark), type style, space, radius, shadow, size
  README.md                the brand book: tone of voice, color, type, motion, imagery rules
  components/<Name>/       README.md (when and how to use it) + preview.html
  components/bundle.js/.css the component code and styles
  assets/  fonts/          originals of the icons, mascot and fonts
demo/index.html            the showcase page
AI_GUIDE.md                a compact rule sheet to give your AI coding tool
scripts/build.mjs          builds dist/ from project/
```

## Use it in another project

Pick the path that matches your stack. All of them need **`tokens.css` first**, then `giay-kinh.css` if you use the components.

### 1. Any web page, no build step (fastest for prototypes)

The repo is public, so jsDelivr serves `dist/` straight from GitHub:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/kataro92/GlassPaperDesignSystem@main/dist/tokens.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/kataro92/GlassPaperDesignSystem@main/dist/giay-kinh.css">

<body>
  <h1 class="gk-type-title">Lịch tháng</h1>
  <p class="gk-type-body" style="color: var(--ink-muted)">Mặc định theo thiết bị</p>
  <button class="gk-btn gk-btn--primary">Đã hiểu</button>
  <button class="gk-btn gk-btn--outline">Để sau</button>
  <section class="gk-glass gk-glass--strong">Kính mờ</section>
</body>
```

Replace `@main` with a commit hash or tag to pin a version. To use the React components without a bundler, add React 18 UMD and `dist/giay-kinh.js`, then read them from `window.GiayKinh`, as `demo/index.html` does.

### 2. React with Vite, Next.js or similar

Install straight from GitHub:

```bash
npm install github:kataro92/GlassPaperDesignSystem
```

```jsx
// once, at the app entry (main.jsx, app/layout.tsx…)
import "glass-paper-design-system/tokens.css";
import "glass-paper-design-system/giay-kinh.css";

// anywhere
import { Button, GlassCard, HintBubble, GlyphTile, TabBar } from "glass-paper-design-system";
import { icons, mascot } from "glass-paper-design-system/assets";

export function Welcome() {
  return (
    <div className="gk-wash" style={{ padding: 16 }}>
      <HintBubble mascot={mascot.wave} action={<Button variant="outline">Đã hiểu</Button>}>
        Chạm vào một chữ cái để nghe phát âm.
      </HintBubble>
      <Button variant="glass" icon={icons.month}>Lịch tháng</Button>
    </div>
  );
}
```

The module starts with `"use client"`, so it works in the Next.js App Router. Prefer copying over installing? Copy `dist/` into your project (for example as `src/giay-kinh/`) and import from the files directly.

### 3. Tailwind CSS

Load `tokens.css` as above, then add the preset:

```js
// tailwind.config.js (v3), or `@config "./tailwind.config.js";` in Tailwind v4
module.exports = {
  presets: [require("glass-paper-design-system/tailwind-preset")],
  content: ["./src/**/*.{js,jsx,ts,tsx,html}"],
};
```

```html
<div class="bg-paper text-ink rounded-gk-lg shadow-gk-float p-gk-card">
  <h2 class="font-serif text-accent">Tết Trung thu</h2>
  <p class="text-ink-muted">Ngày tốt cho khởi công.</p>
</div>
```

The colors are CSS variables, so they switch themes on their own; you rarely need `dark:`. Tailwind's opacity modifiers (`bg-accent/50`) don't work on variables, so use the token as it is.

### 4. React Native / Expo (or any non-CSS platform)

```js
import { tokens } from "glass-paper-design-system/tokens";
import { useColorScheme } from "react-native";

const c = tokens.color[useColorScheme() === "dark" ? "dark" : "light"];
// colors use the token names: c.paper, c.ink, c.accent, c["glass-fill-strong"], c["script-vowel"]…
// tokens.space["space-4"] === 16, tokens.radius["radius-lg"] === 22, tokens.type.body = { fontSize: 15, lineHeight: 25, … }
```

Load the fonts from `dist/fonts/` with `expo-font`. The React components are web-only; rebuild them in React Native from the same tokens and each component's `project/components/<Name>/README.md`.

### 5. Vibe coding with an AI assistant

1. Make the files reachable: install the package (path 2), copy `dist/`, or use the CDN links (path 1).
2. Copy [`AI_GUIDE.md`](AI_GUIDE.md) into your project as `CLAUDE.md`, `AGENTS.md`, `.cursor/rules/design.mdc`, `.github/copilot-instructions.md` or similar, or paste it into the chat.
3. Ask for screens in plain words. For example:

> Build the onboarding screen with the Giấy & Kính design system (rules in AI_GUIDE.md). Use the wash background, a HintBubble with the wave mascot, a 4-column GlyphTile grid and a primary Button "Bắt đầu". Use tokens only: no new colors, fonts or radii.

## Theming

Light is the default. Dark follows the device automatically. To let users choose, set `data-theme` on `<html>`:

```js
document.documentElement.dataset.theme = "dark";   // force Đêm sao
document.documentElement.dataset.theme = "light";  // force Giấy
delete document.documentElement.dataset.theme;     // follow the device (Tự động)
```

Never hard-code a hex value in a component. Use `var(--token)` so both themes stay correct.

## Tokens at a glance

| Role | Token | Light | Dark |
| --- | --- | --- | --- |
| Page ground | `--paper` | `#fff5e5` | `#10182d` |
| Tinted panels | `--surface-solar` / `--surface-lunar` | `#f1e8d8` / `#eadbc3` | `#19243d` / `#202944` |
| "Now" highlight | `--surface-current` + `--ink-current` | `#dbc49f` | `#394463` |
| Text | `--ink` / `--ink-muted` | `#392b25` / `#62594e` | `#e8edf9` / `#b1bfd8` |
| Accent (one per view) | `--accent` + `--on-accent` | `#8f392f` đỏ son | `#e7c88c` vàng sao |
| Control borders | `--line-strong` (dividers: `--line`) | `#8b7558` | `#667793` |
| Learning categories | `--script-consonant` / `-vowel` / `-final` | `#3a4fb8` / `#a8336a` / `#0e6e5c` | `#7aa0ff` / `#ff8ac0` / `#4be3c1` |
| Glass | `--glass-fill`, `--glass-fill-strong`, `--glass-border`, `--glass-highlight` | warm white at 55–72% | navy at 42–58% |
| Screen wash | `--wash-1` … `--wash-4` (class `gk-wash`) | peach → blush → mist | indigo → plum → teal |
| Status | `--tag-support-*`, `--tag-care-*`, `--warning`, `--danger` | | |

- **Spacing:** `--space-1` 4, `-2` 8, `-3` 12, `-4` 16 (gutter), `--space-card` 18, `-5` 20, `-6` 24, `-8` 32.
- **Radius:** `--radius-xs` 8 (fields), `-sm` 12, `-md` 16 (buttons), `-lg` 22 (glass cards), `-xl` 30 (sheets), `-pill`.
- **Shadows:** `--shadow-paper`, `--shadow-float`, `--shadow-dialog`.
- **Sizes:** `--tap-min` 44, `--control-md` 52, `--control-sm` 44, `--field-h` 48, `--icon-md` 28, `--icon-sm` 22.
- **Fonts:** `--font-display` Viaoda Libre (numbers only), `--font-serif` Noto Serif (titles), `--font-sans` Be Vietnam Pro (everything else), `--font-hangul` Noto Sans KR (Korean).
- **Type classes:** `.gk-type-numeral-hero`, `-numeral-lg`, `-numeral-md`, `-title`, `-heading`, `-accent-line`, `-glyph-xl`, `-glyph`, `-display-sans`, `-body-lg`, `-body`, `-label`, `-button`, `-caption`, `-eyebrow`, `-tab`.

Every text color pair passes WCAG AA (4.5:1) in both themes. The full list with usage notes is in [`project/tokens.json`](project/tokens.json).

## Components

| Component | What it is | Key props |
| --- | --- | --- |
| `Button` | The one action control, 52px (44px with `size="sm"`) | `variant`: primary · glass · outline · quiet · danger, `size`, `icon`, `loading`, `block` |
| `Icon` | An SVG icon tinted with the current text color | `src`, `size`: md · sm · xs, `label` |
| `GlassCard` | A frosted panel over a scene or the wash | `strong`, `title` |
| `HintBubble` | Mascot plus speech bubble for tips | `mascot`, `action`, children |
| `PaperGroup` | Collapsible settings group on paper | `title`, `summary`, `chevron`, `defaultOpen` |
| `Switch` | An on/off setting that applies at once | `label`, `description`, `checked` / `defaultChecked`, `onChange` |
| `TextField` | Labelled input with hint and error | `label`, `hint`, `error`, input props |
| `ChoiceCard` | Radio option as a card with a preview | `name`, `value`, `label`, `description`, `preview` |
| `GlyphTile` | A tappable script character with its reading | `glyph`, `roman`, `name`, `category`, `selected`, `onClick` |
| `DateTile` | The calendar corner tile | `label`, `value`, `tone`: solar · lunar, `corner`, `valueFont` |
| `Tag` | A short non-interactive label | `tone`: neutral · support · care · accent · consonant · vowel · final |
| `TabBar` | Glass bottom navigation | `items` [{ key, label, icon, badge }], `active`, `onChange` |

Each component has guidelines in `project/components/<Name>/README.md` and typed props in `dist/giay-kinh.esm.d.ts`. Without React, write the same markup with the `gk-` classes from `dist/giay-kinh.css`.

## Design rules in one minute

- Ground screens in paper. Use glass only where something sits behind it worth blurring: the `gk-wash` gradient or an illustration.
- One accent per view: one primary button, the selection, the focus ring.
- Viaoda Libre is for numbers, Noto Serif for titles, Be Vietnam Pro for everything else.
- Learning colors mark categories. Always pair them with a word, and never color running text with them.
- Touch targets are at least 44px. The focus ring is a 2px accent outline. Respect reduced motion.
- Copy: Vietnamese first, sentence case, warm second person, short verb buttons ("Đã hiểu"), no emoji, no em-dash.

The full brand book is in [`project/README.md`](project/README.md).

## Changing the system

1. Edit `project/tokens.json` (colors, type, spacing), `project/components/bundle.css` (styles) or `project/components/bundle.js` (components).
2. Run `npm run build` to regenerate `dist/`.
3. Run `npm run demo` and check both themes at <http://localhost:4173/demo/>.

`dist/` is committed on purpose, so the CDN links and `npm install github:…` work without a build.

## Credits

- **Fonts:** Be Vietnam Pro, Noto Serif and Viaoda Libre are bundled under the SIL Open Font License; the license files are in `dist/fonts/`. Noto Sans KR is loaded from Google Fonts.
- **Icons** (Bộ A, rounded ink strokes) and the **Hangmi** mascot are original artwork from Nhật Nguyệt and KKorea Hangul.
