# EVOTRIX — Brand Guidelines

## 1. Logo Concepts & Selected Direction
Three geometric `E+V` concepts were created under `brand/concepts/`:
- **Concept A (`concept-a-forward-cut.svg`)**: Forward-cut `E` transitioning into a dynamic `V` stroke.
- **Concept B (`concept-b-isometric-prism.svg`) — Selected Primary**: Isometric `E+V` prism distilled from the owner's architectural cube reference, using crisp vector facets that remain legible at `16px` favicon and `192px`/`512px` PWA icon sizes.
- **Concept C (`concept-c-orbital-chevron.svg`)**: Minimal interlocking `E` and `V` with cyan apex dot.

## 2. Logo Variants (`brand/exports/` & `public/brand/`)
- `evotrix-icon.svg` (icon-only, dark/brand)
- `evotrix-horizontal-dark.svg` (for light backgrounds)
- `evotrix-horizontal-light.svg` (for dark `#101426` backgrounds)
- `evotrix-mono.svg` (single-color monochrome)
- PNG exports (`192x192`, `512x512`, `32x32` favicon) generated in Phase 3/7 from the SVG source.

## 3. Clearspace & Minimum Size
- **Clearspace**: `0.25x` icon height on all four sides.
- **Minimum Size**: `16x16px` (icon-only), `120px` width (horizontal lockup).

## 4. Color Tokens & WCAG AA Contrast
| Token | Hex | Usage | Contrast Note |
|---|---|---|---|
| Midnight Navy | `#101426` | Primary dark surface, headings on light | 18.0:1 on `#FFFFFF` |
| Electric Violet | `#6855F5` | Primary CTA, brand accent | White text `#FFFFFF` on `#6855F5` (4.9:1 AA) |
| Cyan Accent | `#20C8D8` | Dark-surface highlight, secondary accent | 9.8:1 on `#101426`; use `#0E7C86` on light |
| White | `#FFFFFF` | Primary light surface, text on dark | — |
| Light Background | `#F7F8FC` | Section contrast surface | — |
| Secondary Text | `#525A70` | Body secondary copy on light (AA >=4.5:1) | Replaces `#737B91` for small body text |
| Muted Border/Label | `#737B91` | Subtle borders, icons, dark-mode muted text | >=4.5:1 on `#101426` |

## 5. Typography
- **Display / Headings**: `Plus Jakarta Sans` (`600`, `700`), tight tracking (`-0.02em`).
- **Body / UI**: `Inter` (`400`, `500`, `600`).
- **Code / Technical Tags**: `JetBrains Mono` (`400`, `500`).
