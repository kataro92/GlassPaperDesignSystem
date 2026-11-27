// Generates project/tokens.json. Run from this folder: node make-tokens.js
const R = {
  latin: "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD",
  "latin-ext": "U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C0, U+2113, U+2C60-2C7F, U+A720-A7FF",
  vietnamese: "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+0300-0301, U+0303-0304, U+0308-0309, U+0323, U+0329, U+1EA0-1EF9, U+20AB",
};
const fonts = [];
for (const s of Object.keys(R)) {
  for (const w of ["400", "500", "600"]) fonts.push({ family: "Be Vietnam Pro", file: `fonts/be-vietnam-pro-${s}-${w}-normal.woff2`, weight: w, style: "normal", unicodeRange: R[s] });
  fonts.push({ family: "Noto Serif Variable", file: `fonts/noto-serif-${s}-wght-normal.woff2`, weight: "100 900", style: "normal", unicodeRange: R[s] });
  fonts.push({ family: "Viaoda Libre", file: `fonts/viaoda-libre-${s}-400-normal.woff2`, weight: "400", style: "normal", unicodeRange: R[s] });
}
const t = (name, light, dark, usage) => ({ name, value: { light, dark }, usage });

const tokens = {
  name: "Giấy & Kính",
  version: 1,
  meta: { source: "Synthesized from Kalendar (Nhật Nguyệt) src/design-tokens.css, src/color-theme.css, src/settings.css and KKoreaHangul src/constants/theme.ts, src/components/glass/*" },
  color: {
    themes: [{ id: "light", name: "Giấy" }, { id: "dark", name: "Đêm sao" }],
    tokens: [
      t("paper", "#fff5e5", "#10182d", "Page ground: warm paper by day, ink-blue night in dark."),
      t("paper-deep", "#f6e9d3", "#0b1022", "Ground behind full-bleed scenes and under glass; one step deeper than paper."),
      t("surface-solar", "#f1e8d8", "#19243d", "Primary tinted panel: open disclosure header, DateTile, selected row."),
      t("surface-lunar", "#eadbc3", "#202944", "Second tinted panel for the paired or secondary tile (lunar side), and the switch track."),
      t("surface-current", "#dbc49f", "#394463", "The single 'now' highlight (current hour, today). Put ink-current on it, never ink-muted (4.06:1 in light)."),
      t("ink", "#392b25", "#e8edf9", "Body text and headings on paper, surface-solar, surface-lunar and glass. 12.6:1 light, 15:1 dark on paper."),
      t("ink-muted", "#62594e", "#b1bfd8", "Secondary text, captions, inactive tab labels on paper, surface-solar and surface-lunar (5:1 or better in both themes)."),
      t("ink-current", "#2e241d", "#f4e3c2", "Text on surface-current."),
      t("accent", "#8f392f", "#e7c88c", "Đỏ son by day, vàng sao by night. Primary buttons, selected state, links, focus ring, lunar numerals. 7:1 light, 11:1 dark on paper."),
      t("on-accent", "#fff5e5", "#151b2c", "Text and icons on an accent fill."),
      t("ornament", "#a68a5d", "#a99570", "Decorative motifs only (Đông Sơn dot ring, rules, bezel). Never text: 3:1 in light."),
      t("line", "#c9bda9", "#36435e", "Hairline dividers and card edges. Decorative only (1.7:1); control borders use line-strong."),
      t("line-strong", "#8b7558", "#667793", "Borders of text fields, outline buttons and switches; 3:1 or better on paper in both themes."),
      t("script-consonant", "#3a4fb8", "#7aa0ff", "Chàm. Teaching category 1 (Hangul consonants). Text on paper and glass: 6.5:1 light, 7:1 dark. Always beside its label."),
      t("script-vowel", "#a8336a", "#ff8ac0", "Sen. Teaching category 2 (vowels). Text on paper and glass: 5.8:1 light, 8.1:1 dark. Always beside its label."),
      t("script-final", "#0e6e5c", "#4be3c1", "Ngọc. Teaching category 3 (batchim, final consonant). Text on paper and glass: 5.7:1 light, 11:1 dark. Always beside its label."),
      t("tag-support-bg", "#e7eadc", "#223a36", "Fill of a supportive or positive Tag."),
      t("tag-support-ink", "#3c542f", "#c3e7c6", "Text on tag-support-bg (6.9:1 light, 9:1 dark)."),
      t("tag-care-bg", "#f4e3d4", "#422d3a", "Fill of a take-care Tag."),
      t("tag-care-ink", "#79392d", "#f1c4be", "Text on tag-care-bg (6.9:1 light, 8:1 dark)."),
      t("warning", "#f5a623", "#ffc24b", "Warning fill (streak at risk, review due). Put on-warning on it; never warning-colored text on paper."),
      t("on-warning", "#2e241d", "#151b2c", "Text on warning."),
      t("danger", "#a42a1f", "#ff7a8f", "Destructive actions and errors, as text or outline on paper (6.6:1 light, 7.8:1 dark). Sits close to accent in light, so always pair it with an icon or a verb such as Xoá."),
      t("glass-fill", "rgba(255,245,229,0.55)", "rgba(40,42,70,0.42)", "Frosted surface over a blurred scene or the wash (GlassCard, TabBar)."),
      t("glass-fill-strong", "rgba(255,245,229,0.72)", "rgba(48,50,82,0.58)", "Raised glass for hint cards, sheets and any card with body text directly on it."),
      t("glass-border", "rgba(255,255,255,0.65)", "rgba(255,255,255,0.16)", "1px edge of glass surfaces."),
      t("glass-highlight", "rgba(255,255,255,0.9)", "rgba(255,255,255,0.28)", "1.5px sheen along the top inside edge of glass."),
      t("wash-1", "#fbe9cc", "#141634", "Screen wash gradient, first stop (top-left)."),
      t("wash-2", "#f7e1d6", "#241a44", "Screen wash, second stop."),
      t("wash-3", "#f3e6ef", "#1c2140", "Screen wash, third stop."),
      t("wash-4", "#e9eef5", "#122437", "Screen wash, last stop (bottom-right)."),
      t("scrim", "rgba(57,43,37,0.32)", "rgba(3,7,19,0.72)", "Backdrop behind dialogs and sheets."),
    ],
  },
  type: {
    fonts,
    families: {
      display: "\"Viaoda Libre\", \"Noto Serif Variable\", Georgia, serif",
      serif: "\"Noto Serif Variable\", Georgia, serif",
      sans: "\"Be Vietnam Pro\", -apple-system, BlinkMacSystemFont, \"Segoe UI\", sans-serif",
      hangul: "\"Noto Sans KR\", \"Apple SD Gothic Neo\", \"Malgun Gothic\", sans-serif",
    },
    groups: [
      { name: "Numerals", family: "display", styles: [
        { name: "numeral-hero", fontSize: "160px", lineHeight: 1, fontWeight: 400, sample: "25", usage: "The one hero number on a screen (the solar date). In app code use clamp(138px, 44vw, 184px)." },
        { name: "numeral-lg", fontSize: "128px", lineHeight: 1, fontWeight: 400, sample: "15", usage: "The paired hero number (lunar date), in accent." },
        { name: "numeral-md", fontSize: "48px", lineHeight: 1, fontWeight: 400, sample: "2026", usage: "Numbers inside DateTile." },
      ] },
      { name: "Serif", family: "serif", styles: [
        { name: "title", fontSize: "28px", lineHeight: "36px", fontWeight: 500, sample: "Một ngày · Hai nhịp lịch", usage: "Screen or sheet title. One per screen." },
        { name: "heading", fontSize: "22px", lineHeight: "31px", fontWeight: 500, sample: "Phụ âm cơ bản", usage: "Section headings on reading pages." },
        { name: "accent-line", fontSize: "21px", lineHeight: "28px", fontWeight: 500, sample: "Tết Trung thu", usage: "One short highlighted phrase (festival name, day message), in accent." },
      ] },
      { name: "Hangul", family: "hangul", styles: [
        { name: "glyph-xl", fontSize: "56px", lineHeight: 1.1, fontWeight: 500, sample: "한글", usage: "The word or syllable being studied." },
        { name: "glyph", fontSize: "40px", lineHeight: 1.1, fontWeight: 500, sample: "ㄱ ㅏ ㅂ", usage: "Glyph inside GlyphTile." },
      ] },
      { name: "Text", family: "sans", styles: [
        { name: "display-sans", fontSize: "34px", lineHeight: "42px", fontWeight: 600, sample: "Bảng chữ cái Hangul", usage: "Large page title on learning tabs, where the serif would feel formal." },
        { name: "body-lg", fontSize: "16px", lineHeight: "26px", fontWeight: 400, sample: "Chạm vào một chữ cái để nghe phát âm.", usage: "Hint text and reading passages." },
        { name: "body", fontSize: "15px", lineHeight: "25px", fontWeight: 400, sample: "Lịch âm dương Việt Nam, có ngày tốt và giờ hoàng đạo.", usage: "Default text. Multiply by --reading-scale for large-text users." },
        { name: "label", fontSize: "15px", lineHeight: "22px", fontWeight: 600, sample: "Giao diện", usage: "Row titles, card titles, compact button text." },
        { name: "button", fontSize: "16px", lineHeight: "22px", fontWeight: 600, sample: "Đã hiểu", usage: "Button label at md size." },
        { name: "caption", fontSize: "12px", lineHeight: "19px", fontWeight: 400, sample: "Mặc định theo thiết bị", usage: "Helper text under rows, in ink-muted." },
        { name: "eyebrow", fontSize: "11px", lineHeight: "16px", fontWeight: 500, sample: "Tháng", usage: "Small label above a number in DateTile, in ink-muted." },
        { name: "tab", fontSize: "10px", lineHeight: "14px", fontWeight: 600, sample: "Ôn tập", usage: "TabBar labels only." },
      ] },
    ],
  },
  spacing: { tokens: [
    { name: "space-1", value: "4px", usage: "Icon to label; tag block padding." },
    { name: "space-2", value: "8px", usage: "Gap between tiles and choice cards." },
    { name: "space-3", value: "12px", usage: "Gap inside rows and between buttons; compact button inline padding." },
    { name: "space-4", value: "16px", usage: "Screen gutter; PaperGroup padding." },
    { name: "space-card", value: "18px", usage: "GlassCard inner padding." },
    { name: "space-5", value: "20px", usage: "Button inline padding at md." },
    { name: "space-6", value: "24px", usage: "Between sections; clearance above the TabBar." },
    { name: "space-8", value: "32px", usage: "Between major blocks on a long page." },
  ] },
  radius: { tokens: [
    { name: "radius-xs", value: "8px", usage: "Text fields, tags, thumbnails." },
    { name: "radius-sm", value: "12px", usage: "ChoiceCard and small tiles." },
    { name: "radius-md", value: "16px", usage: "Buttons, DateTile, PaperGroup." },
    { name: "radius-lg", value: "22px", usage: "GlassCard, GlyphTile." },
    { name: "radius-xl", value: "30px", usage: "Sheets and dialogs." },
    { name: "radius-pill", value: "999px", usage: "Switch track, badges." },
  ] },
  shadow: { tokens: [
    { name: "shadow-paper", value: { light: "0 6px 16px rgba(81,52,30,0.11), inset 0 1px 0 rgba(255,255,255,0.8)", dark: "0 6px 24px rgba(3,8,23,0.25), inset 0 1px 0 rgba(197,213,255,0.05)" }, usage: "Paper tiles on paper (DateTile)." },
    { name: "shadow-float", value: { light: "0 8px 18px rgba(81,52,30,0.14)", dark: "0 8px 18px rgba(0,0,0,0.4)" }, usage: "Glass cards over a scene or the wash." },
    { name: "shadow-dialog", value: { light: "0 24px 80px rgba(57,43,37,0.25)", dark: "0 24px 80px rgba(0,0,0,0.53)" }, usage: "Dialogs and sheets." },
  ] },
  size: { note: "Hit areas and fixed control sizes.", tokens: [
    { name: "tap-min", value: "44px", usage: "Minimum hit area for every control." },
    { name: "control-md", value: "52px", usage: "Button and PaperGroup header height." },
    { name: "control-sm", value: "44px", usage: "Compact button height, in rows of three or more." },
    { name: "field-h", value: "48px", usage: "Text field and select height." },
    { name: "icon-md", value: "28px", usage: "Face actions, navigation, close." },
    { name: "icon-sm", value: "22px", usage: "TabBar and disclosure icons." },
  ] },
};
require("fs").writeFileSync(__dirname + "/project/tokens.json", JSON.stringify(tokens, null, 1) + "\n");
console.log("tokens.json written:", tokens.color.tokens.length, "colors,", fonts.length, "font faces");
