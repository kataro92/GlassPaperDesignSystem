# TextField

A labelled single-line input: 48px tall (`field-h`), `line-strong` border, `radius-xs`, 16px text so iOS does not zoom.

**Consumer provides** `label`, any native input props (`value`, `onChange`, `inputMode`, `placeholder`), an optional `hint`, and `error` when invalid.

- `error` replaces the hint, turns the border `danger`, sets `aria-invalid` and prefixes the message with "Lỗi:" so color is not the only signal.
- Error copy says what is wrong and how to fix it: "Giờ phải từ 00:00 đến 23:59", not "Không hợp lệ".
- Placeholder shows the format, never the label.
