# Design System: LifeDashboard (人生面板)

## 1. Visual Theme & Atmosphere
LifeDashboard embodies a **warm editorial-utilitarian calm** — reminiscent of a finely printed linen planner paired with a precision laboratory notebook. Density sits at a composed **Daily App Balanced (5/10)**, variance at **Structured Asymmetric (5/10)** (anchored by a `2:1` main-to-trend workspace split on desktop), and motion at **Restrained Tactile (3/10)** with instant state transitions when `prefers-reduced-motion` is active. Every status (`已记录`, `正在保存`, `结果还没确认`, `待复核`, `估算`) is communicated in explicit plain Chinese text alongside calm visual indicators — never relying on color alone or decorative AI flourishes.

## 2. Color Palette & Roles

### Light Mode (Default Surface System)
- **Warm Linen Canvas** (`#F7F7F2`) — Primary page background across desktop and mobile viewports
- **Crisp Paper Surface** (`#FCFBF8`) — Elevated container fill for slide-over detail drawers (`480px`), confirmation boxes, and active input wells
- **Pure Alabaster** (`#FFFFFF`) — Input field interior fill and primary button label text
- **Deep Harbor Ink** (`#182B35`) — Primary typography, headings, task titles, and active navigation text (high contrast against `#F7F7F2`)
- **Muted Slate Ink** (`#52656F`) — Secondary descriptions, acceptance rules (`每日至少 20 分钟，按学习记录累计`), timestamps, and units (`>= 4.5:1` contrast)
- **Mist Hairline** (`#DCE1DF`) — `1px` row dividers for task lists, record timelines, and panel boundaries
- **Verdigris Wash** (`#E4F0EE`) — Active navigation item background highlight and selected date pill fill

### Dark Mode (Night Review System)
- **Abyssal Slate Canvas** (`#17242B`) — Primary dark page background
- **Elevated Slate Surface** (`#1E2E37`) — Slide-over drawer, confirmation box, and trend container surface
- **Soft Mineral White** (`#F2F4F2`) — Primary dark-mode text and headings
- **Cool Mist Secondary** (`#A3B3BA`) — Secondary metadata, timestamps, and helper copy
- **Slate Hairline** (`#2B3E48`) — `1px` structural dividers and subtle borders
- **Deep Verdigris Wash** (`#1F3B3A`) — Active navigation item background in dark mode

### Brand Accent & Semantic Status Colors
- **Deep Verdigris Teal** (`#23645F`) — Single primary accent used for primary CTA buttons (`[发送]`, `[保存记录]`, `[确认修改]`, `[进入人生面板]`) paired with Pure White (`#FFFFFF`) text (`6.32:1` contrast ratio), active navigation indicator bar, focus rings, and clickable zero-line/data dots in trend charts
- **Pending Ochre** (`#8F5E00` in Light / `#E0A82E` in Dark) — Paired with explicit text labels for unconfirmed or review-needed states (`正在保存`, `结果还没确认`, `当期任务尚未确认`, `待复核`, `估算`)
- **Terracotta Alert** (`#B43E34` in Light / `#F0796E` in Dark) — Inline field validation errors and explicit `未保存` states

## 3. Typography Rules
- **Primary UI & CJK Font Stack**: `Geist`, `"PingFang SC"`, `"Hiragino Sans GB"`, `"Noto Sans SC"`, system sans-serif — clean, neutral, high-legibility Chinese and Latin letterforms.
- **Numeric & Timestamp Monospace**: `JetBrains Mono` / `Geist Mono` with `font-variant-numeric: tabular-nums` — mandatory for all durations (`0 / 20 分钟`), timestamps (`昨天 20:10`, `12 月 2 日 19:20`), date ranges (`11/26 — 12/02`), version badges (`第 1 版`), and diff values (`20 → 0`).
- **Strict Type Scale (`font-size / line-height`)**:
  - **Desktop Page Title**: `30px / 38px` (`font-weight: 600`, tight tracking `-0.015em`, one `<h1>` per page)
  - **Mobile Page Title**: `26px / 34px` (`font-weight: 600`)
  - **Section / Group Heading**: `20px / 28px` (`font-weight: 600`, e.g., `记一条`, `今日任务`, `最近记录`)
  - **Body & Task Copy**: `16px / 24px` (`font-weight: 400`, comfortable line length)
  - **Timestamps, Units & Receipt Meta**: `14px / 20px` (`font-weight: 400`)
- **Banned Typography**: `Inter`, all serif fonts in UI/dashboard views, oversized screaming display headers, and `LABEL // YEAR` uppercase tech clichés.

## 4. Component Stylings
- **Buttons**: Gently rounded corners (`8px` radius), flat surface without outer glow. Primary buttons use Deep Verdigris Teal (`#23645F`) fill with `#FFFFFF` text; secondary actions (`[手动记一条]`, `[去记录]`, `[查看]`, `[极简模式]`) use subtle `1px` `#DCE1DF` outline on `#FCFBF8` surface with `#182B35` text. Minimum touch area `44 × 44px` on mobile.
- **Quick Input & Inline Receipt Zone**: Clean multi-line/single-line composer with clear primary/secondary button hierarchy (`[手动记一条]` is primary before AI setup; `[发送]` becomes primary once AI is enabled, keeping `[手动记一条]` adjacent). Inline receipt strip sits directly beneath the triggering control, displaying plain-text state + single-click provenance link (`已记录 · 日语听力 20 分钟 [查看记录]`).
- **Task & Record Rows**: Separated by `1px` Mist Hairline (`#DCE1DF`) dividers instead of boxed card grids. Left-aligned title, acceptance rule, and tabular progress (`0 / 20 分钟`); right-aligned action (`[去记录]` or `[标记完成]`). Long titles wrap naturally; on narrow screens actions drop cleanly to the next line.
- **Expandable Confirmation & Diff Boxes**: Independent `1px` bordered container (`12px` radius) highlighting before/after values (`实际分钟数 20 → 0`) and downstream impact (`将重新核算日语听力的进度`), paired with `[返回编辑]` and `[确认修改]`.
- **Trend Charts**: Minimal 7-day / range line & dot plot. Missing dates **break the line** (`周三 暂无记录` — never interpolated as zero); explicit `0` records render a **clickable `44×44px`-target solid dot directly on the zero baseline** (`周二 0 分钟 [查看 1 条来源]`). Clicking a date updates the value and source link in-place directly beneath the chart.
- **Slide-Over Detail Panel**: Desktop opens a `480px`-wide right-hand drawer over the persistent page context (`Esc` closes and restores focus to the triggering row). Mobile opens a full-height single-column sheet with a sticky bottom action bar (`[取消]` / `[保存记录]`) that stays visible above the on-screen keyboard.

## 5. Layout Principles
- **Desktop (`>= 1100px`, target `1440px`)**: Fixed `236px` left vertical navigation (`今天`, `任务`, `记录`, `数值`, `成就`, `报告`, and bottom-anchored `设置`). Content workspace uses CSS Grid with a **`2:1` column ratio** between the Primary Column (Input → Today's Tasks → Recent Records) and the Right Pinned Trends Column (max 2 trend modules), separated by a `24px` column gap. Horizontal outer padding is `24px` (`1100–1199px`) and `32px` (`>= 1200px`).
- **Tablet / Compact Desktop (`769–1099px`)**: Left navigation narrows to `168px`; content flows in a single column with `24px` horizontal padding, placing pinned trends beneath Today's Tasks.
- **Mobile (`<= 768px`, target `360px`)**: Single-column flow with `16px` horizontal margins, fixed 5-item bottom tab bar (`今天`, `任务`, `记录`, `回顾`, `更多`) with bold active label and `aria-current="page"`. First fold guarantees visibility of the Quick Input and the first task's `[去记录]` button.

## 6. Motion & Accessibility
- **Focus & Screen Readers**: Strict visual-to-DOM focus order; opening a drawer moves focus to the form, and `Esc` returns focus and scroll position to the exact trigger (`[去记录]`, `[查看]`, or report citation). Status updates announce once via polite live regions without stealing focus during background task/trend refreshes.
- **Reduced Motion**: Respect `prefers-reduced-motion: reduce` by disabling slide transitions and switching states instantaneously.

## 7. Anti-Patterns (Banned)
- No emojis anywhere in UI labels, navigation, or empty states
- No purple/blue neon gradients, outer glows, or glassmorphism blur cards
- No pure black (`#000000`) backgrounds or text
- No 3-equal-card KPI header rows or fabricated metrics (`99.9%`, fake streaks, invented charts)
- No interpolating missing days as `0` on trend lines
- No toast popups that vanish before the user can click `[查看记录]` — receipts stay inline next to the triggering control
