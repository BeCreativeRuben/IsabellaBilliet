# Design tokens — Isabella Billiet

Recorded 7 December 2026 (Europe/Brussels) before a subtle background lighten, so the current production colours can be restored in one step.

## Original background (production / pre-preview)

These are the values that were live on isabellabilliet.com and in `src/app/globals.css` on `origin/main` (`61683ce`).

| Token | Role | Hex | Notes |
| --- | --- | --- | --- |
| `--cream` | Page background (`--background`), body, header, footer, most sections | `#f4efe6` | Warm off-white, HSL ~38.6° / 39% / 92.9% |
| `--cream-dark` | Area around artwork cards, image placeholders, some section tints (`bg-cream-dark`, `bg-cream-dark/30`, `bg-cream-dark/40`) | `#e8e0d4` | Slightly deeper cream, HSL ~36° / 30% / 87.1% |

`--background` is `var(--cream)`, so body, header (`bg-cream/80`), footer (`bg-cream`) and section backgrounds follow `--cream`.

Ink and muted text were left unchanged: `--ink #1a1714`, `--ink-muted #5c564e`.

Dark-mode overrides (`--cream: #14110f` etc.) were not changed.

## Preview background (this branch)

Same hue family, about 2.5 percentage points more lightness, mixed ~35% toward white. Not pure `#FFFFFF`.

| Token | New hex | HSL (approx.) |
| --- | --- | --- |
| `--cream` | `#f8f5ef` | ~40° / 39% / 95.5% |
| `--cream-dark` | `#f0ebe3` | ~37° / 30% / 91.6% |

Contrast vs `--ink` / `--ink-muted` is slightly better than the original (cream+ink 15.58 → 16.40; muted 6.33 → 6.66).

## Revert in one line

Restore the original pair in `src/app/globals.css`:

```css
--cream: #f4efe6;
--cream-dark: #e8e0d4;
```
