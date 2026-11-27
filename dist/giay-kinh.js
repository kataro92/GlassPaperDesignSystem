/* @ds-bundle: {"format":4,"namespace":"GiayKinh","components":[{"name":"Button"},{"name":"Icon"},{"name":"GlassCard"},{"name":"HintBubble"},{"name":"PaperGroup"},{"name":"Switch"},{"name":"TextField"},{"name":"ChoiceCard"},{"name":"GlyphTile"},{"name":"DateTile"},{"name":"Tag"},{"name":"TabBar"}]} */
(function () {
  var React = window.React, h = React.createElement;
  function cx() { return Array.prototype.filter.call(arguments, Boolean).join(" "); }
  function omit(o, keys) { var r = {}; for (var k in o) if (keys.indexOf(k) < 0) r[k] = o[k]; return r; }

  function Icon(p) {
    var style = Object.assign({ "--gk-icon-src": "url(" + p.src + ")" }, p.style);
    return h("span", { className: cx("gk-icon", p.size && p.size !== "md" && "gk-icon--" + p.size, p.className), style: style, "aria-hidden": p.label ? undefined : "true", role: p.label ? "img" : undefined, "aria-label": p.label });
  }

  function Button(p) {
    var variant = p.variant || "primary", size = p.size || "md";
    var rest = omit(p, ["variant", "size", "icon", "loading", "block", "className", "children"]);
    return h("button", Object.assign({ type: "button" }, rest, {
      className: cx("gk-btn", "gk-btn--" + variant, size === "sm" && "gk-btn--sm", p.block && "gk-btn--block", p.className),
      disabled: p.disabled || p.loading, "aria-busy": p.loading ? "true" : undefined
    }), p.loading ? h("span", { className: "gk-spinner", "aria-hidden": "true" }) : p.icon ? h(Icon, { src: p.icon, size: "xs" }) : null, p.children);
  }

  function GlassCard(p) {
    var strong = p.strong !== false;
    return h(p.as || "section", { className: cx("gk-glass", strong && "gk-glass--strong", p.className), style: p.style, "aria-label": p["aria-label"] },
      p.title ? h("h3", { className: "gk-glass__title" }, p.title) : null, p.children);
  }

  function HintBubble(p) {
    return h(GlassCard, { className: cx("gk-hint-card", p.className), "aria-label": p.label || "Gợi ý" },
      h("div", { className: "gk-hint" },
        p.mascot ? h("img", { className: "gk-hint__mascot", src: p.mascot, alt: "" }) : h("span"),
        h("div", { className: "gk-hint__bubble", role: "note" }, p.children),
        p.action ? h("div", { className: "gk-hint__actions" }, p.action) : null));
  }

  function PaperGroup(p) {
    return h("details", { className: cx("gk-group", p.className), open: p.defaultOpen },
      h("summary", null,
        h("span", null, h("strong", null, p.title), p.summary ? h("small", null, p.summary) : null),
        p.chevron ? h(Icon, { src: p.chevron, size: "sm" }) : null),
      h("div", { className: "gk-group__body" }, p.children));
  }

  function Switch(p) {
    var rest = omit(p, ["label", "description", "className"]);
    return h("label", { className: cx("gk-switch", p.className) },
      h("span", { className: "gk-switch__text" }, h("strong", null, p.label), p.description ? h("small", null, p.description) : null),
      h("input", Object.assign({ type: "checkbox", role: "switch" }, rest)));
  }

  var fieldSeq = 0;
  function TextField(p) {
    var idRef = React.useRef(null);
    if (!idRef.current) idRef.current = p.id || "gk-field-" + (++fieldSeq);
    var id = idRef.current, hintId = id + "-hint";
    var rest = omit(p, ["label", "hint", "error", "className", "id"]);
    var msg = p.error || p.hint;
    return h("div", { className: cx("gk-field", p.error && "gk-field--error", p.className) },
      h("label", { className: "gk-field__label", htmlFor: id }, p.label),
      h("input", Object.assign({ id: id, "aria-invalid": p.error ? "true" : undefined, "aria-describedby": msg ? hintId : undefined }, rest)),
      msg ? h("span", { className: "gk-field__hint", id: hintId }, p.error ? "Lỗi: " + p.error : p.hint) : null);
  }

  function ChoiceCard(p) {
    var rest = omit(p, ["label", "description", "preview", "previewStyle", "className"]);
    return h("label", { className: cx("gk-choice", p.className) },
      h("input", Object.assign({ type: "radio" }, rest)),
      h("span", { className: "gk-choice__preview", style: p.previewStyle, "aria-hidden": "true" }, p.preview),
      h("strong", null, p.label),
      p.description ? h("small", null, p.description) : null);
  }

  function GlyphTile(p) {
    var cat = p.category || "consonant";
    return h("button", { type: "button", className: cx("gk-glyph", "gk-cat-" + cat, p.className), onClick: p.onClick, "aria-pressed": p.selected ? "true" : "false", "aria-label": p.glyph + ", " + p.roman + (p.name ? ", " + p.name : "") },
      h("span", { className: "gk-glyph__char", lang: "ko", "aria-hidden": "true" }, p.glyph),
      h("span", { className: "gk-glyph__roman", "aria-hidden": "true" }, p.roman),
      p.name ? h("span", { className: "gk-glyph__name", "aria-hidden": "true" }, p.name) : null);
  }

  function DateTile(p) {
    return h("div", { className: cx("gk-date", p.tone === "lunar" && "gk-date--lunar", p.corner && p.corner !== "none" && "gk-date--" + p.corner, p.className) },
      h("span", { className: "gk-date__label" }, p.label),
      h("span", { className: cx("gk-date__value", p.valueFont === "serif" && "gk-date__value--serif") }, p.value));
  }

  function Tag(p) {
    return h("span", { className: cx("gk-tag", p.tone && p.tone !== "neutral" && "gk-tag--" + p.tone, p.className) }, p.children);
  }

  function TabBar(p) {
    var items = p.items || [];
    var st = React.useState(p.active || (items[0] && items[0].key)), active = st[0], setActive = st[1];
    return h("nav", { className: cx("gk-tabbar", p.className), role: "tablist", "aria-label": p.label || "Điều hướng chính" },
      items.map(function (it) {
        var on = it.key === active;
        return h("button", { key: it.key, type: "button", role: "tab", className: "gk-tab", "aria-selected": on ? "true" : "false",
          onClick: function () { setActive(it.key); if (p.onChange) p.onChange(it.key); } },
          it.icon ? h(Icon, { src: it.icon, size: "sm" }) : null,
          it.badge != null ? h("span", { className: "gk-tab__badge" }, String(it.badge)) : null,
          h("span", null, it.label));
      }));
  }

  window.GiayKinh = Object.assign(window.GiayKinh || {}, {
    Button: Button, Icon: Icon, GlassCard: GlassCard, HintBubble: HintBubble, PaperGroup: PaperGroup, Switch: Switch,
    TextField: TextField, ChoiceCard: ChoiceCard, GlyphTile: GlyphTile, DateTile: DateTile, Tag: Tag, TabBar: TabBar
  });
})();
