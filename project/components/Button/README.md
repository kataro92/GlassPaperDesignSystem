# Button

The one action control: a 52px pill-rounded rectangle (`radius-md`) with `button` type, 44px when `size="sm"`.

| Variant | Use when |
| --- | --- |
| `primary` | The thing this view is for. Accent fill with `on-accent` text. At most once per view. |
| `glass` | An action floating over a scene, illustration or the wash. Frosted `glass-fill-strong`. |
| `outline` | The secondary choice beside a primary, or a lone confirm inside a card ("Đã hiểu"). |
| `quiet` | Tertiary actions ("Để sau"). Text only until hover. |
| `danger` | Destructive actions. Outline in `danger`; the label is always an explicit verb ("Xoá nhắc nhở"). |

**Consumer provides** the label (sentence case, verb first, Vietnamese without em-dashes), an `onClick`, and optionally an `icon` URL from the Icons group.

- Use `size="sm"` for rows of three or more equal choices (review grades: Quên · Khó · Dễ). Never shrink below `control-sm`.
- `loading` disables the button, shows a spinner and sets `aria-busy`; keep the label so its width does not jump.
- Pressed state scales to 0.98 and drops to 0.85 opacity, matching both apps' touch feedback.
- Don't put two primaries in one view. Don't use accent text links where a Button is expected.
