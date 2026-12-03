---
name: fuwari-ui
description: >-
  Use this skill whenever the user asks to design, build, or restyle a web UI,
  admin dashboard, control panel, or embedded web interface in the Fuwari /
  blog.aclgh.top visual style (OKLCH --hue 130 sage green palette, borderless
  1rem cards, light/dark modes, and vertical accent bars).
---

# Fuwari UI Design System

Apply the Astro **Fuwari** (`https://blog.aclgh.top/`) aesthetic consistently across web apps, dashboards, and single-page embedded UIs.

## Bundled Reference Assets
- Design tokens & core component CSS: [tokens.css](./resources/tokens.css)
- Zero-dependency theme & hue switcher (`light` / `dark` / `auto` + `0–360` `--hue`): [theme.js](./resources/theme.js)

Read [tokens.css](./resources/tokens.css) when generating stylesheets so exact OKLCH values and component classes are reused rather than approximated.

## Core Design Rules

1. **Single-Hue OKLCH Palette (`--hue: 130` default)**
   - Parameterize every tint and accent through `--hue`.
   - **Light (`:root`)**: `--page-bg: oklch(0.95 0.01 var(--hue))`, `--card-bg: #ffffff`, `--primary: oklch(0.70 0.14 var(--hue))`, `--primary-strong: oklch(0.60 0.14 var(--hue))` for solid buttons/active tiles with white text.
   - **Dark (`:root.dark`)**: `--page-bg: oklch(0.16 0.014 var(--hue))`, `--card-bg: oklch(0.23 0.015 var(--hue))`, `--float-panel-bg: oklch(0.19 0.015 var(--hue))`, `--primary: oklch(0.75 0.14 var(--hue))`, `--deep-text: oklch(0.25 0.02 var(--hue))` for active solid button text.
   - Code blocks, log viewers, and dark canvases always sit on `--codeblock-bg` (`oklch(0.20 0.015 var(--hue))` light / `0.17` dark).

2. **Flat Borderless Surfaces**
   - `.card-base` uses `border-radius: 1rem`, **no border**, and **no box-shadow**; elevation comes purely from `--card-bg` vs `--page-bg`.
   - Reserve shadows for floating popovers (`.float-panel`), and set `--float-shadow: none` in dark mode (using `--line-divider` instead).

3. **Signature Layout & Components**
   - Full-bleed atmospheric top banner behind a flush top-edge `#navbar` (`max-width: 75rem`, `height: 4.5rem`, rounded bottom corners only) with Hue Slider + Light/Dark/Auto popover controls.
   - Overlapping 2-column `#main-grid` (`17.5rem` sidebar + fluid main column, `gap: 1rem`, collapsing to 1 column below `960px`).
   - Left `4px` rounded vertical `--primary` accent bar on card and widget headings (`.card-title::before`, `.widget-head::before`).
   - `32×32px` tinted `.meta-icon` squares (`rounded-md`, `--btn-regular-bg` + `--btn-content`) in metadata rows.
   - `.btn-plain.scale-animation` (`0.85 → 1.0` `::before` scale hover) and `.btn-regular` soft tinted pills.

4. **Embedded / Offline Constraints**
   - When targeting embedded servers (e.g., ESP32) or offline tools, do **not** load external CDNs or remote fonts/images. Use system sans/mono font stacks, inline SVGs, and inline `<head>` boot scripts to prevent light-to-dark flicker on refresh.

## Pitfalls & Verification Checklist
- **Solid button contrast**: Never put white text on `oklch(0.70 ...)` in light mode; always use `--primary-strong` (`L=0.60`).
- **Hue `0` edge case**: Check `!Number.isNaN(h)` instead of `h || 130` so hue `0` is preserved.
- **Class updates**: Toggle `.active` via `classList.toggle("active", cond)` instead of overwriting `className`.
- **Popover clipping**: Keep `.float-panel` elements outside `.card-base` containers that have `overflow: hidden`.
- **Visual check**: Verify desktop (`1440×900`) and mobile (`390×844`) for zero horizontal overflow, clean Light/Dark contrast, and interactive `--hue` switching.
