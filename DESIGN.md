# DESIGN.md — Yoonikon Design System (YDS) v2.1

> Single Source of Truth (SSOT) for AI coding agents building Yoonikon Suite apps (React or standalone HTML).

## 1. Visual Theme & Philosophy
- **Identity**: Personal Core Design System — calm, high-contrast craft inspired by warm mineral paper (Light) and matte obsidian (Dark).
- **Primary Signal**: Pine Teal (`#005B4B`) carries primary actions and active states; Warm Gold (`#FFEDCB` / `#C58F2C`) is reserved for subtle emphasis.
- **Density**: Functional workspace density — tight, legible tabular data with clean 1px hairlines rather than heavy drop shadows.

## 2. Color Palette & Roles

| Semantic Role | Light Mode (Warm Ivory) | Dark Mode (Deep Obsidian) | Usage |
| :--- | :--- | :--- | :--- |
| **Canvas (Bg)** | `#F6F1EB` (`yoonikon.stone.50`) | `#100F0E` (`yoonikon.stone.950`) | Page background |
| **Surface (Card)** | `#FFFFFF` / `#EBE6DF` (`stone.100`) | `#1F1D1B` (`yoonikon.stone.900`) | Cards, modals, panels |
| **Border / Divider** | `#D9D4CC` (`stone.200`) | `#373431` (`stone.800`) | 1px structural borders |
| **Text Primary** | `#1F1D1B` (`stone.900`) | `#F6F1EB` (`stone.50`) | Headings, primary copy |
| **Text Muted** | `#6D6863` (`stone.600`) | `#BEB9B3` (`stone.300`) | Labels, metadata, captions |
| **Primary Brand** | `#005B4B` (`yoonikon.teal.500`) | `#3DA591` (`yoonikon.teal.400`) | Primary CTA, active tab, focus |
| **Primary Hover** | `#005042` (`yoonikon.teal.600`) | `#83CABD` (`yoonikon.teal.300`) | Interactive hover state |
| **Accent Gold** | `#C58F2C` (`gold.600`) / `#FFEDCB` (`gold.200`) | `#FFEDCB` (`gold.500`) | Highlight badges, key callouts |

### Standalone HTML Fallback (No-Build Apps)
When building single-file HTML apps (e.g., `receipt-ledger-app`), declare these CSS custom properties on `:root`:
```css
:root {
  --yds-bg: #f6f1eb;
  --yds-surface: #ffffff;
  --yds-border: #d9d4cc;
  --yds-text: #1f1d1b;
  --yds-muted: #6d6863;
  --yds-accent: #005b4b;
  --yds-gold: #c58f2c;
}
```

## 3. Typography Rules
- **UI Sans**: `Pretendard`, `-apple-system`, `BlinkMacSystemFont`, `"SF Pro Display"`, `Roboto`, `sans-serif`.
- **Mono (Data/Numbers)**: `JetBrains Mono`, `ui-monospace`, `SFMono-Regular`, `Menlo`, `Consolas`, `monospace`.

| Level | Size / Weight | Tracking / Leading | Rule |
| :--- | :--- | :--- | :--- |
| **Page Title (H1)** | `24px–30px` / `700–800` | `-0.03em` / `1.2` | Sentence case, no gradient text |
| **Section Title (H2)** | `16px–18px` / `600–700` | `-0.02em` / `1.3` | Paired with subtle 1px bottom divider |
| **Body** | `14px` / `400–500` | `normal` / `1.5` | Always sans-serif (never full monospace) |
| **Label / Metadata** | `12px` / `500–600` | `0.01em` / `1.3` | Muted stone tone |
| **Numbers / Currency / IDs** | `13px–14px` / `500–600` | `tabular-nums` | Always `font-mono tabular-nums` |

## 4. Component Architecture & Stylings
Import from `@yoonikon/design-system` when using React (`Button`, `Badge`, `Card`, `Input`, `Select`, `Switch`, `Tooltip`, `Modal`, `Drawer`, `SplitPane`, `DataTable`, `Timeline`, `MetricGauge`, `TerminalViewer`, `Skeleton`, `ThemeToggle`, `YoonikonMascot`).

- **Buttons**: `rounded-lg`, `h-9` (desktop) / `min-h-[44px]` (mobile touch), solid Pine Teal for Primary, 1px `#D9D4CC` border for Secondary, transparent hover tint for Ghost.
- **Cards**: `rounded-xl`, `1px solid` border (`#D9D4CC` / `#373431`), optional `.yds-brackets` subtle corner markers for structured data panels.
- **Inputs / Selects**: `rounded-lg`, 1px border, focus ring `ring-2 ring-[#005B4B]/25 border-[#005B4B]`.
- **Tables**: Sticky header, `tabular-nums` right-aligned numeric columns, horizontal scroll wrapper (`overflow-x-auto`) on mobile.
- **Modals / Drawers**: Backdrop `bg-black/50 backdrop-blur-xs`; bottom-sheet on mobile, centered dialog on desktop.

## 5. Layout & Spacing Principles
- **Grid Scale**: Strict `4 / 8 / 12 / 16 / 24px` (`gap-2`, `gap-3`, `gap-4`, `p-4`, `p-6`). No arbitrary pixel values (`p-[13px]`).
- **Max Width**: App workspaces `max-w-7xl mx-auto px-3 sm:px-6`.
- **Flat Hierarchy**: Prefer single-level cards separated by 1px borders or dividers; avoid nested card-in-card stacking.

## 6. Depth & Elevation
- **Default Surface**: Flat with `1px` hairline border — no heavy blur shadows.
- **Elevated / Floating (Modal, Popover, Tooltip)**: Crisp subtle shadow (`shadow-lg` / `shadow-2xl` on modals only) + `1px` border.
- **Transitions**: Fast, restrained `150ms–200ms ease-out` on hover/focus/open states.

## 7. Responsive Behavior (Mobile-First)
- **Breakpoints**: Mobile `< 640px` (`sm`), Tablet `640px–1024px` (`md`/`lg`), Desktop `>= 1024px`.
- **Modals**: Bottom-sheet on mobile (`items-end sm:items-center p-2 sm:p-4`, `rounded-t-2xl sm:rounded-2xl max-h-[92dvh] overflow-y-auto p-4 sm:p-6`).
- **SplitPane**: Auto-stack vertically on `< 768px`, pointer-drag resize on desktop.
- **Drawers**: `max-w-[92vw]` on mobile so close affordance remains reachable.
- **Touch Targets**: Interactive controls must be at least `40px–44px` tall on touch screens.

## 8. Do's and Don'ts (Unslop Rules)
- **DO** use Pine Teal (`#005B4B`) sparingly for primary actions and active state indicators.
- **DO** enforce `font-mono tabular-nums` for currency, dates, metrics, and table numbers.
- **DO** keep labels clear and direct in Korean or concise English.
- **DON'T** use purple/rainbow gradients, neon glow (`blur-md` outer glow), gradient text, or glossy blobs.
- **DON'T** add decorative emojis (`✨`, `🚀`, `🔥`) or `"New!"` / `"AI Powered"` badges to UI chrome; use 14–16px Lucide icons.
- **DON'T** use unprompted jargon (`Tactical`, `HUD`, `TELEMETRY`, `Enterprise`) in titles, headers, or copy.
- **DON'T** apply `animate-pulse` to decorative elements; reserve subtle motion for genuine loading skeletons or active status dots.
