# TabBar

The bottom navigation: a glass strip (`glass-fill-strong`, `glass-border` top edge) with three to five tabs, each a `icon-sm` icon over a `tab` label.

**Consumer provides** `items` (`key`, `label`, `icon` URL, optional `badge` count), the `active` key and `onChange`. Content behind it scrolls under the glass; pad the scroll view by 54px + the bottom safe area + `space-6`.

- Active tab: `accent`. Inactive: `ink-muted`. Labels are always shown.
- Badges use `warning` with `on-warning`, for counts that need action (cards due), never for decoration.
- Respects `env(safe-area-inset-bottom)`.
