// Writes components/<Comp>/README.md and preview.html. Run: node make-components.js
const fs = require("fs");
const I = {
  close: "/_blob/1466c349b85d1bacb14af52808ec2546", culture: "/_blob/b0918f55e00551a58529fd9465150a10",
  down: "/_blob/94492043f6a06bb4693062513abdfca8", left: "/_blob/e95e84a15b1905a92de0f22511debcff",
  month: "/_blob/b1a5954e5bc6f0850b4a447ad85a2cca", right: "/_blob/7fc6d36582d465fabb9ad6a521b1dd98",
  settings: "/_blob/a5f129755998b100e8b3578513b49a75",
};
const M = { wave: "/_blob/83acaef1048c8412dfecb93775be7c3b", think: "/_blob/f309f3e8a8721ced8786b7dcc27b3a1b", speak: "/_blob/26a185cb9f4345052a6d3332f6adc716" };

const preview = (marker, rootClass, js) => `${marker}
<!doctype html>
<html>
<head><meta charset="utf-8"><title>preview</title></head>
<body>
<div id="root" class="${rootClass}"></div>
<script>
  var G = window.GiayKinh, h = React.createElement, I = ${JSON.stringify(I)}, M = ${JSON.stringify(M)};
  ReactDOM.createRoot(document.getElementById('root')).render(${js});
</script>
</body>
</html>
`;

const C = {
  Button: {
    marker: '<!-- @dsCard group="Actions" height=200 subtitle="primary · glass · outline · quiet · danger" -->',
    root: "gk-wash gk-stage",
    js: `h(React.Fragment, null,
      h(G.Button, { variant: 'primary' }, 'Đã hiểu'),
      h(G.Button, { variant: 'glass', icon: I.month }, 'Lịch tháng'),
      h(G.Button, { variant: 'outline' }, 'Nghe lại'),
      h(G.Button, { variant: 'quiet' }, 'Để sau'),
      h(G.Button, { variant: 'danger' }, 'Xoá nhắc nhở'),
      h(G.Button, { variant: 'primary', size: 'sm' }, 'Dễ'),
      h(G.Button, { variant: 'outline', size: 'sm' }, 'Khó'),
      h(G.Button, { variant: 'primary', loading: true }, 'Đang lưu'),
      h(G.Button, { variant: 'primary', disabled: true }, 'Tiếp tục'))`,
    readme: `# Button

The one action control: a 52px pill-rounded rectangle (\`radius-md\`) with \`button\` type, 44px when \`size="sm"\`.

| Variant | Use when |
| --- | --- |
| \`primary\` | The thing this view is for. Accent fill with \`on-accent\` text. At most once per view. |
| \`glass\` | An action floating over a scene, illustration or the wash. Frosted \`glass-fill-strong\`. |
| \`outline\` | The secondary choice beside a primary, or a lone confirm inside a card ("Đã hiểu"). |
| \`quiet\` | Tertiary actions ("Để sau"). Text only until hover. |
| \`danger\` | Destructive actions. Outline in \`danger\`; the label is always an explicit verb ("Xoá nhắc nhở"). |

**Consumer provides** the label (sentence case, verb first, Vietnamese without em-dashes), an \`onClick\`, and optionally an \`icon\` URL from the Icons group.

- Use \`size="sm"\` for rows of three or more equal choices (review grades: Quên · Khó · Dễ). Never shrink below \`control-sm\`.
- \`loading\` disables the button, shows a spinner and sets \`aria-busy\`; keep the label so its width does not jump.
- Pressed state scales to 0.98 and drops to 0.85 opacity, matching both apps' touch feedback.
- Don't put two primaries in one view. Don't use accent text links where a Button is expected.
`,
  },
  Icon: {
    marker: '<!-- @dsCard group="Foundations" height=96 subtitle="Bộ A · nét mực bo tròn" -->',
    root: "gk-stage",
    js: `h(React.Fragment, null, ['settings','month','culture','left','right','down','close'].map(function (k) { return h('span', { key: k, style: { display: 'inline-flex', flexDirection: 'column', alignItems: 'center', gap: 6, minWidth: 64, color: 'var(--ink)', fontSize: 12 } }, h(G.Icon, { src: I[k] }), h('span', { style: { color: 'var(--ink-muted)' } }, k)); }), h('span', { style: { color: 'var(--accent)', display: 'inline-flex' } }, h(G.Icon, { src: I.month, label: 'Lịch tháng' })))`,
    readme: `# Icon

Renders one icon from the Icons group as a mask filled with \`currentColor\`, so it follows the surrounding text color in both themes.

**Consumer provides** \`src\` (the icon's asset URL) and, only when the icon stands alone without a visible label, \`label\`. Otherwise it is \`aria-hidden\` and the enclosing button's text is the accessible name.

- Sizes: \`md\` = \`icon-md\` (28px) for face actions, navigation and close; \`sm\` = \`icon-sm\` (22px) for TabBar and PaperGroup chevrons; \`xs\` = 20px inside Buttons and text links.
- The hit area belongs to the parent control and is never smaller than \`tap-min\`.
- Color it by setting \`color\` on the parent: \`ink\` by default, \`accent\` when selected, \`ink-muted\` when inactive.
- Don't mix in another icon family's filled glyphs. If a needed icon is missing, draw it on the same 32 × 32 grid with a 2px round stroke.
`,
  },
  GlassCard: {
    marker: '<!-- @dsCard group="Surfaces" height=230 -->',
    root: "gk-wash gk-stage gk-stage--col",
    js: `h(React.Fragment, null,
      h(G.GlassCard, { title: 'Hôm nay là Hoàng đạo' }, h('p', { style: { margin: 0 } }, 'Ngày tốt cho khởi công và xuất hành. Giờ tốt: Tý, Sửu, Mão.')),
      h(G.GlassCard, { strong: false }, h('span', { style: { color: 'var(--ink-muted)' } }, 'Kính nhạt: chỉ dùng cho nhãn ngắn trên nền cảnh.')))`,
    readme: `# GlassCard

A frosted panel (\`glass-fill-strong\`, \`glass-border\`, a 1.5px \`glass-highlight\` sheen, \`radius-lg\`, \`shadow-float\`) that floats over a scene or the screen wash.

**Consumer provides** children, an optional \`title\`, and a background behind it worth blurring: the wash gradient (\`wash-1\` → \`wash-4\`) or a scene illustration. On plain \`paper\` glass has nothing to show; use PaperGroup there.

- Default is \`strong\`. Use \`strong={false}\` (\`glass-fill\`) only for short labels; body text needs the stronger fill.
- Inner padding is \`space-card\` (18px). Text on glass is \`ink\` or \`ink-muted\`, never script colors for running text.
- On Android without blur support the fill alone carries the surface, so never rely on the blur for contrast.
- Don't nest glass in glass, and don't add a colored left border.
`,
  },
  HintBubble: {
    marker: '<!-- @dsCard group="Surfaces" height=210 subtitle="Hangmi guidance" -->',
    root: "gk-wash gk-stage gk-stage--col",
    js: `h(G.HintBubble, { mascot: M.wave, action: h(G.Button, { variant: 'outline' }, 'Đã hiểu') }, 'Chạm vào một chữ cái để nghe phát âm. Dùng nút chuyển chế độ để xem nhóm theo âm.')`,
    readme: `# HintBubble

A GlassCard with the mascot on the left and a speech bubble on the right, for first-run guidance and gentle tips.

**Consumer provides** the hint text (one or two sentences, second person, friendly: "Chạm vào…"), a \`mascot\` image URL from the Mascot group matching the mood, and an \`action\`, usually an outline Button "Đã hiểu".

- One HintBubble per screen, at the top, dismissible. Remember dismissal per screen.
- Pick the pose by intent: \`hangmi-wave\` greets, \`hangmi-think\` explains, \`hangmi-speak\` for pronunciation, \`hangmi-read\` for reading, \`hangmi-celebrate\` for completion.
- The image is decorative (\`alt=""\`); the bubble has \`role="note"\`.
- In the calendar product, omit \`mascot\`: the calendar's voice is the paper itself.
`,
  },
  PaperGroup: {
    marker: '<!-- @dsCard group="Surfaces" height=250 -->',
    root: "gk-stage gk-stage--col",
    js: `h(React.Fragment, null,
      h(G.PaperGroup, { title: 'Giao diện', summary: 'Sáng, Tối hoặc theo thiết bị', chevron: I.down, defaultOpen: true },
        h(G.Switch, { label: 'Giảm chuyển động', description: 'Giữ cảnh nền đứng yên', defaultChecked: true })),
      h(G.PaperGroup, { title: 'Nhắc nhở', summary: 'Ngày rằm, mùng một và ngày giỗ', chevron: I.down }, 'Chưa có nhắc nhở.'))`,
    readme: `# PaperGroup

A collapsible settings group on paper: a 52px summary row with title and one-line summary, opening to a body. Built on \`<details>\`, so keyboard and screen reader behaviour is native.

**Consumer provides** \`title\`, a short \`summary\` of the current value, the \`down\` icon URL as \`chevron\`, and the body content (Switches, TextFields, ChoiceCards).

- Closed: \`paper\` with a \`line\` border and \`radius-md\`. Open: the summary turns \`surface-solar\` with a divider.
- Stack groups with \`space-3\` between them. Keep group titles to one or two words.
- Use on paper. Over a scene, put content in a GlassCard instead.
`,
  },
  Switch: {
    marker: '<!-- @dsCard group="Inputs" height=150 -->',
    root: "gk-stage gk-stage--col",
    js: `h(React.Fragment, null,
      h(G.Switch, { label: 'Nhắc ôn tập mỗi ngày', description: '20:00, khi có thẻ đến hạn', defaultChecked: true }),
      h(G.Switch, { label: 'Hiện giờ hoàng đạo' }),
      h(G.Switch, { label: 'Đồng bộ iCloud', description: 'Cần đăng nhập Apple ID', disabled: true }))`,
    readme: `# Switch

An on/off setting that applies immediately: a 44 × 26 track with a \`line-strong\` border, \`surface-lunar\` off and \`accent\` on, inside a full-width 48px label row.

**Consumer provides** \`label\`, an optional \`description\`, and \`checked\`/\`onChange\` (or \`defaultChecked\`).

- It is a native checkbox with \`role="switch"\`; the whole row is the hit area.
- Use for settings that take effect at once. For a choice among three or more, use ChoiceCard.
- Don't put a Save button after switches.
`,
  },
  TextField: {
    marker: '<!-- @dsCard group="Inputs" height=230 -->',
    root: "gk-stage gk-stage--col",
    js: `h(React.Fragment, null,
      h(G.TextField, { label: 'Ngày sinh', placeholder: 'dd/mm/yyyy', hint: 'Theo lịch dương', inputMode: 'numeric' }),
      h(G.TextField, { label: 'Giờ sinh', defaultValue: '25:10', error: 'Giờ phải từ 00:00 đến 23:59' }))`,
    readme: `# TextField

A labelled single-line input: 48px tall (\`field-h\`), \`line-strong\` border, \`radius-xs\`, 16px text so iOS does not zoom.

**Consumer provides** \`label\`, any native input props (\`value\`, \`onChange\`, \`inputMode\`, \`placeholder\`), an optional \`hint\`, and \`error\` when invalid.

- \`error\` replaces the hint, turns the border \`danger\`, sets \`aria-invalid\` and prefixes the message with "Lỗi:" so color is not the only signal.
- Error copy says what is wrong and how to fix it: "Giờ phải từ 00:00 đến 23:59", not "Không hợp lệ".
- Placeholder shows the format, never the label.
`,
  },
  ChoiceCard: {
    marker: '<!-- @dsCard group="Inputs" height=190 -->',
    root: "gk-stage gk-stage--col",
    js: `h('fieldset', { className: 'gk-choices' }, h('legend', null, 'Giao diện'),
      h(G.ChoiceCard, { name: 'theme', value: 'light', label: 'Sáng', description: 'Giấy và mực', preview: '25', previewStyle: { background: '#efe1c9', color: '#8f392f' } }),
      h(G.ChoiceCard, { name: 'theme', value: 'dark', label: 'Tối', description: 'Đêm sao', preview: '25', previewStyle: { background: '#10182d', color: '#e7c88c' } }),
      h(G.ChoiceCard, { name: 'theme', value: 'system', label: 'Tự động', description: 'Theo thiết bị', defaultChecked: true, preview: '25', previewStyle: { background: 'linear-gradient(110deg, #efe1c9 50%, #17213a 50%)', color: '#b79a66' } }))`,
    readme: `# ChoiceCard

A radio option shown as a small card with a visual preview, for picking one of two to four looks (theme, background, voice).

**Consumer provides** a shared \`name\`, a \`value\`, \`label\`, a short \`description\`, and a \`preview\` (glyph, numeral or thumbnail) with optional \`previewStyle\`. Wrap the cards in \`<fieldset class="gk-choices">\` with a \`<legend>\`.

- Selected: a 2px \`accent\` outline. Focus: the same outline, offset 3px.
- Theme previews intentionally show the literal colors of each theme, since they preview a theme that is not active.
- Three across at 375px. With more than four options, use a list instead.
`,
  },
  GlyphTile: {
    marker: '<!-- @dsCard group="Learning" height=290 subtitle="script-consonant · script-vowel · script-final" -->',
    root: "gk-wash gk-stage gk-stage--col",
    js: `h('div', { className: 'gk-glyphs' },
      h(G.GlyphTile, { glyph: 'ㄱ', roman: 'g/k', name: 'Giyeok', category: 'consonant' }),
      h(G.GlyphTile, { glyph: 'ㄴ', roman: 'n', name: 'Nieun', category: 'consonant', selected: true }),
      h(G.GlyphTile, { glyph: 'ㅏ', roman: 'a', name: 'A', category: 'vowel' }),
      h(G.GlyphTile, { glyph: 'ㅓ', roman: 'eo', name: 'Eo', category: 'vowel' }),
      h(G.GlyphTile, { glyph: 'ㅂ', roman: 'p', name: 'Patchim', category: 'final' }),
      h(G.GlyphTile, { glyph: 'ㅇ', roman: 'ng', name: 'Patchim', category: 'final' }),
      h(G.GlyphTile, { glyph: 'ㅅ', roman: 's', name: 'Siot', category: 'consonant' }),
      h(G.GlyphTile, { glyph: 'ㅗ', roman: 'o', name: 'O', category: 'vowel' }))`,
    readme: `# GlyphTile

A tappable glass tile for one script character: the glyph in \`glyph\` (Noto Sans KR), its reading in the category color, and its name in \`ink-muted\`.

**Consumer provides** \`glyph\`, \`roman\`, an optional \`name\`, the \`category\` (\`consonant\`, \`vowel\`, \`final\`), \`selected\` for the one being played, and \`onClick\` (play audio).

- Category colors (\`script-consonant\`, \`script-vowel\`, \`script-final\`) color only the reading and the selected outline. The glyph stays \`ink\`.
- Category is never told by color alone: group tiles under a section heading ("Phụ âm cơ bản") or pair them with a category Tag.
- Four across at 375px with \`space-3\` gaps; let the grid set the height.
- The accessible name reads "ㄱ, g/k, Giyeok"; the inner spans are hidden from screen readers.
`,
  },
  DateTile: {
    marker: '<!-- @dsCard group="Calendar" height=150 -->',
    root: "gk-stage",
    js: `h(React.Fragment, null,
      h(G.DateTile, { label: 'Tháng', value: '9', corner: 'tl' }),
      h(G.DateTile, { label: 'Năm', value: '2026', corner: 'tr' }),
      h(G.DateTile, { label: 'Tháng', value: '8', corner: 'bl', tone: 'lunar' }),
      h(G.DateTile, { label: 'Năm', value: 'Bính Ngọ', corner: 'br', tone: 'lunar', valueFont: 'serif' }))`,
    readme: `# DateTile

The calendar corner: a small paper tile with an \`eyebrow\` label and a number in \`numeral-md\` (Viaoda Libre), docked to a screen corner.

**Consumer provides** \`label\`, \`value\`, the \`corner\` it docks to (only the inner corner is rounded), \`tone\` (\`solar\` for the dương side, \`lunar\` for the âm side) and \`valueFont="serif"\` when the value is words (a can-chi year in \`accent\`).

- Top tiles are solar and sit on the top edge; bottom tiles are lunar. Never mix tones on one edge.
- Use \`corner="none"\` for a free-standing tile in lists and widgets.
- Keep digits lining; don't set dates in the sans face.
`,
  },
  Tag: {
    marker: '<!-- @dsCard group="Display" height=96 -->',
    root: "gk-stage",
    js: `h(React.Fragment, null,
      h(G.Tag, null, 'Kim'), h(G.Tag, { tone: 'support' }, 'Tương sinh'), h(G.Tag, { tone: 'care' }, 'Cần lưu ý'), h(G.Tag, { tone: 'accent' }, 'Hôm nay'),
      h(G.Tag, { tone: 'consonant' }, 'Phụ âm'), h(G.Tag, { tone: 'vowel' }, 'Nguyên âm'), h(G.Tag, { tone: 'final' }, 'Patchim'))`,
    readme: `# Tag

A short non-interactive label: 12px medium text on a 6px-rounded fill.

| Tone | Use when |
| --- | --- |
| \`neutral\` | Plain metadata (element, category). |
| \`support\` | Good, compatible, mastered. \`tag-support-ink\` on \`tag-support-bg\`. |
| \`care\` | Take care, conflict, due. \`tag-care-ink\` on \`tag-care-bg\`. |
| \`accent\` | The one "now" marker (Hôm nay). |
| \`consonant\`, \`vowel\`, \`final\` | Teaching categories, outlined in their script color. |

**Consumer provides** one to three words. Support and care differ in hue and in wording; always write the word ("Tương sinh", "Cần lưu ý"), never a bare color chip.
`,
  },
  TabBar: {
    marker: '<!-- @dsCard group="Navigation" height=150 -->',
    root: "gk-wash",
    js: `h('div', { style: { paddingTop: 60 } }, h(G.TabBar, { active: 'month', items: [
      { key: 'today', label: 'Hôm nay', icon: I.culture },
      { key: 'month', label: 'Lịch tháng', icon: I.month },
      { key: 'review', label: 'Ôn tập', icon: I.right, badge: 12 },
      { key: 'settings', label: 'Cài đặt', icon: I.settings } ] }))`,
    readme: `# TabBar

The bottom navigation: a glass strip (\`glass-fill-strong\`, \`glass-border\` top edge) with three to five tabs, each a \`icon-sm\` icon over a \`tab\` label.

**Consumer provides** \`items\` (\`key\`, \`label\`, \`icon\` URL, optional \`badge\` count), the \`active\` key and \`onChange\`. Content behind it scrolls under the glass; pad the scroll view by 54px + the bottom safe area + \`space-6\`.

- Active tab: \`accent\`. Inactive: \`ink-muted\`. Labels are always shown.
- Badges use \`warning\` with \`on-warning\`, for counts that need action (cards due), never for decoration.
- Respects \`env(safe-area-inset-bottom)\`.
`,
  },
};

const root = __dirname + "/project/components/";
for (const [name, c] of Object.entries(C)) {
  fs.writeFileSync(root + name + "/README.md", c.readme);
  fs.writeFileSync(root + name + "/preview.html", preview(c.marker, c.root, c.js));
}
console.log("wrote", Object.keys(C).length, "components");
