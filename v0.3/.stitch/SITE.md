# LifeDashboard (人生面板) — Project Constitution

## 1. Core Identity
- **Project Name**: LifeDashboard (人生面板)
- **Stitch Project ID**: `4922013001619043908` (`projects/4922013001619043908`)
- **Stitch Design System**: `assets/b682e88865e6415f8bf87919a18b1257`
- **Mission**: A calm, evidence-backed personal life dashboard where daily tasks and natural-language/manual logging live side-by-side, keeping receipts inline with every action and preserving auditable revision histories across metrics, achievements, and periodic reports.
- **Target Audience**: Self-directed learners and builders who track habits, study durations, milestones, and periodic reviews without gamified noise or opaque AI black boxes.
- **Voice**: Calm, factual, transparent, respectful, precision-oriented (克制、可核对、留有凭据、不打扰).

## 2. Visual Language
- **Vibe (Adjectives)**: **Editorial-Calm** (温润克制), **Evidence-Precise** (凭据清晰), **Utilitarian-Warm** (实用暖调).
- **Density**: Daily App Balanced (5/10) — hairline-divided task and record rows, generous reading rhythm, tabular monospace numbers, zero decorative clutter.
- **Theme Polarity**: Dual-mode native — Warm Rice-Paper Light (`#F7F7F2` / `#182B35`) and Abyssal Slate Dark (`#17242B` / `#F2F4F2`), unified by Deep Verdigris Teal (`#23645F`).

## 3. Architecture & File Structure
- **Project Root**: `/Users/zhk/.gemini/antigravity/scratch/lifedashboard`
- **Stitch Assets**:
  - `.stitch/DESIGN.md` — Semantic design system & anti-slop rules
  - `.stitch/SITE.md` — Project constitution, sitemap, and roadmap
  - `.stitch/metadata.json` — Stitch project & screen registry
  - `.stitch/designs/` — Downloaded Stitch HTML prototypes and screenshots
- **Frontend App Target**:
  - `src/main.ts` (or `src/App.tsx`) — App shell, responsive navigation (`236px` / `168px` sidebar vs `5-tab` mobile bottom bar), routing, Minimalist Mode state sharing
  - `src/panels/` — Tasks list, Records timeline, Slide-over `480px` Detail & Revision Diff Drawer
  - `src/planning-ui/` — Unified AI/Manual Quick Input & 7-state Inline Receipt Engine
  - `src/report-ui/` — Version-pinned Report Reader, Citation Inspector, Metrics gap/zero trend charts

## 4. Live Sitemap & Screen Matrix
- [x] `01-home-desktop` (`/`) — 1440px Today Standard View (Left nav + Input/Tasks/Recent + Pinned 7-day Trends)
- [x] `02-home-mobile` (`/`) — 360px Today Mobile View (First-fold Input + Task CTA + 5-item Bottom Nav)
- [x] `05-home-minimal` (`/?mode=minimal`) — Minimalist Focus Mode (Shared draft/in-flight/receipt state)
- [x] `03-record-drawer-diff` (`/records/:id` drawer) — 480px Desktop Slide-over Entry Form, Receipt v1 View & `20 → 0` Diff Confirmation
- [x] `07-tasks-desktop` (`/tasks`) — Grouped Tasks (`今天` / `即将到期` / `已结束`) with acceptance rules & `BUG-0501` unconfirmed refresh state
- [x] `08-records-desktop` (`/records`) — Date-grouped Records Timeline with source filter bar (by date / task) & explicit save states
- [x] `09-metrics-desktop` (`/metrics`) — Metric Trends with explicit `0` zero-line dots, missing-date line breaks (`暂无记录`), and `估算` badges
- [x] `04-report-evidence` & `06-night-review-dark` (`/reports` & `/review`) — Light & Dark Mode Report Readers with stale-source banner (`来源记录已有更新`), keyboard focus rings & v1 vs v2 citation comparison
- [x] `10-achievements-desktop` (`/achievements`) — Next Milestone threshold, progress, unlock dates, and `待复核` badges
- [x] `11-settings-desktop` (`/settings`) — Profile, Display/Theme, AI Module Permissions, Backup Export, local passphrase path hint, and secondary Wallet Ledger

## 5. The Roadmap (Backlog)
### High Priority (Phase 1 — Core Loop & Stitch Anchor Screens)
- Establish `DESIGN.md` in Stitch with exact `#F7F7F2` / `#182B35` / `#23645F` / `#17242B` tokens and tabular numeric rules.
- Design **Screen 1 (`今天` Desktop 1440px)**: 236px sidebar, `2:1` main/trend split, AI + Manual dual entry, `0 / 20 分钟` task row, recent record row, and 7-day trend showing Tuesday `0 分钟` dot vs Wednesday `暂无记录` gap.
- Design **Screen 2 (`今天` Mobile 360px)**: First-fold input + first task `[去记录]`, `44×44px` touch targets, 5-tab bottom bar (`今天 / 任务 / 记录 / 回顾 / 更多`).
- Design **Screen 3 (Record Slide-over Drawer & Revision Diff)**: 480px desktop drawer covering empty minutes vs `0` vs `20`, inline receipt, and `20 → 0` diff confirmation box.

### Medium Priority (Phase 2 — Domain Pages & Evidence Chain)
- Design **Screen 4 (`报告` Evidence Reader)**: Versioned daily report (`第 1 版`), stale-source alert (`来源记录已有更新 [生成新修订]`), and citation comparison (`第 1 版 · 20 分钟` vs `当前 · 第 2 版 · 0 分钟`).
- Design **Screen 5 (`任务` & `记录` Views)**: 3-group task view + periodic refresh fallback (`当期任务尚未确认 [重新读取任务]`) and filtered records list.
- Design **Screen 6 (`数值` & `成就` Views)**: Interactive date list fallback for dense charts, `估算` provenance markers, and `待复核` milestone states.

### Low Priority (Phase 3 — System & Edge Flows)
- Design **Screen 7 (`设置` / AI Permissions / Backup / Wallet & `登录` Passphrase Screen)**.
- Keyboard-only dark mode review audit (`Esc` focus return, `aria-live` single-announcement receipts, `prefers-reduced-motion`).

## 6. Creative Freedom Guidelines
- **Strict Invariants (Do Not Alter)**: Exact hex palette (`#F7F7F2`, `#182B35`, `#17242B`, `#F2F4F2`, `#23645F`), exact typography scale (`30/38`, `26/34`, `20/28`, `16/24`, `14/20`), exact breakpoint geometry (`236px` sidebar + `2:1` split at `>=1100px`; `168px` at `769–1099px`; `16px` padding + 5-tab bar at `<=768px`; `480px` right drawer), and all button/status copy in Simplified Chinese.
- **Allowed Design Polish**: Subtle tactile surfaces, refined hairline rhythm, clean SVG zero-line/gap trend visualization, clear keyboard focus rings, and calm paper-like spatial hierarchy.
