# GlyphTile

A tappable glass tile for one script character: the glyph in `glyph` (Noto Sans KR), its reading in the category color, and its name in `ink-muted`.

**Consumer provides** `glyph`, `roman`, an optional `name`, the `category` (`consonant`, `vowel`, `final`), `selected` for the one being played, and `onClick` (play audio).

- Category colors (`script-consonant`, `script-vowel`, `script-final`) color only the reading and the selected outline. The glyph stays `ink`.
- Category is never told by color alone: group tiles under a section heading ("Phụ âm cơ bản") or pair them with a category Tag.
- Four across at 375px with `space-3` gaps; let the grid set the height.
- The accessible name reads "ㄱ, g/k, Giyeok"; the inner spans are hidden from screen readers.
