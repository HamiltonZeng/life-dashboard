export const DASHBOARD_STYLES = `
:root,
[data-theme="dark"] {
  --ld-bg-base: #0b0f19;
  --ld-bg-panel: #111827;
  --ld-bg-card: #161f33;
  --ld-bg-card-hover: #1c2841;
  --ld-bg-elevated: #1e293b;
  --ld-bg-input: #0f172a;
  --ld-text-primary: #f1f5f9;
  --ld-text-secondary: #94a3b8;
  --ld-text-muted: #64748b;
  --ld-border: rgba(148, 163, 184, 0.16);
  --ld-border-strong: rgba(148, 163, 184, 0.28);
  --ld-accent: #3b82f6;
  --ld-accent-hover: #2563eb;
  --ld-accent-soft: rgba(59, 130, 246, 0.16);
  --ld-success: #10b981;
  --ld-success-soft: rgba(16, 185, 129, 0.16);
  --ld-warning: #f59e0b;
  --ld-warning-soft: rgba(245, 158, 11, 0.16);
  --ld-danger: #ef4444;
  --ld-danger-soft: rgba(239, 68, 68, 0.16);
  --ld-shadow: 0 10px 30px -10px rgba(0, 0, 0, 0.55);
  --ld-radius-sm: 6px;
  --ld-radius-md: 10px;
  --ld-radius-lg: 14px;
}

[data-theme="light"] {
  --ld-bg-base: #f1f5f9;
  --ld-bg-panel: #ffffff;
  --ld-bg-card: #ffffff;
  --ld-bg-card-hover: #f8fafc;
  --ld-bg-elevated: #f8fafc;
  --ld-bg-input: #ffffff;
  --ld-text-primary: #0f172a;
  --ld-text-secondary: #475569;
  --ld-text-muted: #64748b;
  --ld-border: rgba(15, 23, 42, 0.12);
  --ld-border-strong: rgba(15, 23, 42, 0.24);
  --ld-accent: #2563eb;
  --ld-accent-hover: #1d4ed8;
  --ld-accent-soft: rgba(37, 99, 235, 0.1);
  --ld-success: #059669;
  --ld-success-soft: rgba(5, 150, 105, 0.12);
  --ld-warning: #d97706;
  --ld-warning-soft: rgba(217, 119, 6, 0.12);
  --ld-danger: #dc2626;
  --ld-danger-soft: rgba(220, 38, 38, 0.12);
  --ld-shadow: 0 8px 24px -8px rgba(15, 23, 42, 0.12);
}

* {
  box-sizing: border-box;
}

html, body {
  margin: 0;
  padding: 0;
  background: var(--ld-bg-base);
  color: var(--ld-text-primary);
  font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Noto Sans CJK SC", sans-serif;
  font-size: 14px;
  line-height: 1.5;
  -webkit-font-smoothing: antialiased;
}

[data-reduced-motion="true"] *,
[data-reduced-motion="true"] *::before,
[data-reduced-motion="true"] *::after {
  animation-duration: 0.001ms !important;
  transition-duration: 0.001ms !important;
}

/* Shell Layout */
.ld-app-shell {
  display: flex;
  min-height: 100vh;
}

.ld-sidebar {
  width: 236px;
  flex-shrink: 0;
  background: var(--ld-bg-panel);
  border-right: 1px solid var(--ld-border);
  display: flex;
  flex-direction: column;
  position: sticky;
  top: 0;
  height: 100vh;
  padding: 16px 12px;
  z-index: 20;
}

.ld-brand-link {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  border-radius: var(--ld-radius-md);
  color: var(--ld-text-primary);
  text-decoration: none;
  font-weight: 700;
  font-size: 16px;
  letter-spacing: 0.02em;
  border: 1px solid transparent;
  background: transparent;
  cursor: pointer;
  width: 100%;
  text-align: left;
}

.ld-brand-link:hover,
.ld-brand-link.is-active {
  background: var(--ld-accent-soft);
  border-color: rgba(59, 130, 246, 0.35);
}

.ld-brand-emblem {
  width: 28px;
  height: 28px;
  border-radius: 8px;
  background: linear-gradient(135deg, #3b82f6, #8b5cf6);
  color: #fff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-weight: 800;
  font-size: 14px;
}

.ld-nav-list {
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-top: 16px;
  flex: 1;
}

.ld-nav-btn {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 10px 12px;
  border-radius: var(--ld-radius-md);
  border: 1px solid transparent;
  background: transparent;
  color: var(--ld-text-secondary);
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  text-align: left;
  transition: background 0.15s ease, color 0.15s ease, border-color 0.15s ease;
}

@media (hover: hover) and (pointer: fine) {
  .ld-nav-btn:hover {
    background: var(--ld-bg-card);
    color: var(--ld-text-primary);
  }
}

.ld-nav-btn.is-active {
  background: var(--ld-accent-soft);
  color: var(--ld-text-primary);
  border-color: rgba(59, 130, 246, 0.42);
  font-weight: 600;
}

.ld-nav-btn-left {
  display: inline-flex;
  align-items: center;
  gap: 10px;
}

.ld-nav-badge {
  font-size: 11px;
  padding: 1px 7px;
  border-radius: 999px;
  background: var(--ld-bg-elevated);
  color: var(--ld-text-secondary);
  border: 1px solid var(--ld-border);
}

.ld-nav-badge.is-warning {
  background: var(--ld-warning-soft);
  color: var(--ld-warning);
  border-color: rgba(245, 158, 11, 0.4);
}

.ld-sidebar-footer {
  border-top: 1px solid var(--ld-border);
  padding-top: 12px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.ld-user-pill {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 6px 8px;
  border-radius: var(--ld-radius-sm);
  background: var(--ld-bg-card);
  font-size: 12px;
  color: var(--ld-text-secondary);
}

/* Mobile Header & Bottom Dock */
.ld-mobile-topbar {
  display: none;
  align-items: center;
  justify-content: space-between;
  padding: 10px 14px;
  background: var(--ld-bg-panel);
  border-bottom: 1px solid var(--ld-border);
  position: sticky;
  top: 0;
  z-index: 25;
}

.ld-mobile-dock {
  display: none;
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  height: 58px;
  background: var(--ld-bg-panel);
  border-top: 1px solid var(--ld-border);
  padding: 4px 6px calc(4px + env(safe-area-inset-bottom, 0px));
  z-index: 30;
  justify-content: space-around;
  align-items: center;
}

.ld-dock-btn {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  padding: 4px 2px;
  border: none;
  background: transparent;
  color: var(--ld-text-secondary);
  font-size: 11px;
  border-radius: var(--ld-radius-sm);
  cursor: pointer;
}

.ld-dock-btn.is-active {
  color: var(--ld-accent);
  font-weight: 600;
}

/* Main Content Area */
.ld-main {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
}

/* Strictly Blank Home Page (P01) */
.ld-home-blank {
  flex: 1;
  min-height: calc(100vh - 2px);
}

.ld-panel-container {
  max-width: 1160px;
  width: 100%;
  margin: 0 auto;
  padding: 24px 28px 64px;
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.ld-panel-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
}

.ld-panel-title-group {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.ld-panel-title {
  margin: 0;
  font-size: 22px;
  font-weight: 700;
  letter-spacing: 0.01em;
}

.ld-panel-subtitle {
  margin: 0;
  font-size: 13px;
  color: var(--ld-text-secondary);
}

.ld-panel-actions {
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
}

/* Return Context & Draft Recovery Banners */
.ld-return-banner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 14px;
  border-radius: var(--ld-radius-md);
  background: var(--ld-accent-soft);
  border: 1px solid rgba(59, 130, 246, 0.4);
  font-size: 13px;
  flex-wrap: wrap;
}

.ld-draft-status-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 8px 12px;
  border-radius: var(--ld-radius-sm);
  background: var(--ld-bg-elevated);
  border: 1px solid var(--ld-border-strong);
  font-size: 12px;
  flex-wrap: wrap;
}

.ld-conflict-panel {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 12px 14px;
  border-radius: var(--ld-radius-md);
  background: var(--ld-danger-soft);
  border: 1px solid rgba(239, 68, 68, 0.5);
  font-size: 12.5px;
}

/* Module Filter Chips */
.ld-module-filter-bar {
  display: flex;
  align-items: center;
  gap: 8px;
  overflow-x: auto;
  padding-bottom: 4px;
}

.ld-filter-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border-radius: 999px;
  border: 1px solid var(--ld-border);
  background: var(--ld-bg-card);
  color: var(--ld-text-secondary);
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  white-space: nowrap;
  transition: color var(--ld6-dur, 120ms) var(--ld6-ease, cubic-bezier(0.25, 1, 0.5, 1)),
    background-color var(--ld6-dur, 120ms) var(--ld6-ease, cubic-bezier(0.25, 1, 0.5, 1)),
    border-color var(--ld6-dur, 120ms) var(--ld6-ease, cubic-bezier(0.25, 1, 0.5, 1));
}

@media (hover: hover) and (pointer: fine) {
  .ld-filter-chip:hover {
    border-color: var(--ld-border-strong);
    color: var(--ld-text-primary);
  }
}

.ld-filter-chip.is-active {
  background: var(--ld-accent);
  border-color: var(--ld-accent);
  color: #ffffff;
}

.ld-chip-count {
  font-size: 11px;
  padding: 0 6px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.14);
}

/* Subfilter / Toolbar */
.ld-subfilter-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
}

.ld-tab-group {
  display: inline-flex;
  background: var(--ld-bg-panel);
  border: 1px solid var(--ld-border);
  border-radius: var(--ld-radius-md);
  padding: 3px;
  gap: 2px;
  flex-wrap: wrap;
}

.ld-tab-btn {
  border: none;
  background: transparent;
  color: var(--ld-text-secondary);
  padding: 5px 12px;
  border-radius: var(--ld-radius-sm);
  font-size: 12.5px;
  font-weight: 500;
  cursor: pointer;
}

.ld-tab-btn.is-active {
  background: var(--ld-bg-card);
  color: var(--ld-text-primary);
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.2);
}

/* Module Badges & Color Tokens */
.ld-module-badge {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 3px 9px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 600;
  border: 1px solid transparent;
}

.ld-module-badge.is-compact {
  padding: 2px 7px;
  font-size: 11px;
}

.ld-color-blue { background: rgba(59, 130, 246, 0.14); border-color: rgba(59, 130, 246, 0.38); color: #60a5fa; }
.ld-color-green { background: rgba(16, 185, 129, 0.14); border-color: rgba(16, 185, 129, 0.38); color: #34d399; }
.ld-color-amber { background: rgba(245, 158, 11, 0.14); border-color: rgba(245, 158, 11, 0.38); color: #fbbf24; }
.ld-color-violet { background: rgba(139, 92, 246, 0.14); border-color: rgba(139, 92, 246, 0.38); color: #a78bfa; }
.ld-color-rose { background: rgba(244, 63, 94, 0.14); border-color: rgba(244, 63, 94, 0.38); color: #fb7185; }
.ld-color-cyan { background: rgba(6, 182, 212, 0.14); border-color: rgba(6, 182, 212, 0.38); color: #22d3ee; }
.ld-color-slate { background: rgba(100, 116, 139, 0.16); border-color: rgba(100, 116, 139, 0.4); color: #94a3b8; }

[data-theme="light"] .ld-color-blue { color: #1d4ed8; }
[data-theme="light"] .ld-color-green { color: #047857; }
[data-theme="light"] .ld-color-amber { color: #b45309; }
[data-theme="light"] .ld-color-violet { color: #6d28d9; }
[data-theme="light"] .ld-color-rose { color: #be123c; }
[data-theme="light"] .ld-color-cyan { color: #0e7490; }
[data-theme="light"] .ld-color-slate { color: #334155; }

/* Cards & Grids */
.ld-card-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 14px;
}

.ld-card-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.ld-card {
  background: var(--ld-bg-card);
  border: 1px solid var(--ld-border);
  border-radius: var(--ld-radius-lg);
  padding: 16px 18px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  transition: border-color var(--ld6-dur, 120ms) var(--ld6-ease, cubic-bezier(0.25, 1, 0.5, 1));
}

@media (hover: hover) and (pointer: fine) {
  .ld-card:hover {
    border-color: var(--ld-border-strong);
  }
}

.ld-card.is-selected {
  border-color: var(--ld-accent);
  box-shadow: 0 0 0 1px var(--ld-accent);
}

.ld-card.is-needs-review {
  border-color: rgba(245, 158, 11, 0.55);
}

.ld-card-top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 10px;
}

.ld-card-title {
  margin: 0;
  font-size: 15.5px;
  font-weight: 600;
  color: var(--ld-text-primary);
}

.ld-card-meta {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  font-size: 12px;
  color: var(--ld-text-secondary);
}

.ld-card-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding-top: 8px;
  border-top: 1px solid var(--ld-border);
  flex-wrap: wrap;
}

/* Status Pills */
.ld-badge {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 8px;
  border-radius: 999px;
  font-size: 11.5px;
  font-weight: 600;
  border: 1px solid var(--ld-border);
  background: var(--ld-bg-elevated);
  color: var(--ld-text-secondary);
}

.ld-badge-success {
  background: var(--ld-success-soft);
  color: var(--ld-success);
  border-color: rgba(16, 185, 129, 0.4);
}

.ld-badge-warning {
  background: var(--ld-warning-soft);
  color: var(--ld-warning);
  border-color: rgba(245, 158, 11, 0.45);
}

.ld-badge-info {
  background: var(--ld-accent-soft);
  color: var(--ld-accent);
  border-color: rgba(59, 130, 246, 0.4);
}

.ld-badge-danger {
  background: var(--ld-danger-soft);
  color: var(--ld-danger);
  border-color: rgba(239, 68, 68, 0.4);
}

/* Metric Big Value */
.ld-metric-value-box {
  display: flex;
  align-items: baseline;
  gap: 6px;
  margin: 4px 0;
}

.ld-metric-number {
  font-size: 28px;
  font-weight: 800;
  letter-spacing: -0.02em;
  color: var(--ld-text-primary);
}

.ld-metric-number.is-null {
  font-size: 18px;
  font-weight: 600;
  color: var(--ld-text-muted);
}

.ld-metric-unit {
  font-size: 13px;
  color: var(--ld-text-secondary);
  font-weight: 600;
}

/* Progress Bar */
.ld-progress-track {
  width: 100%;
  height: 7px;
  border-radius: 999px;
  background: var(--ld-bg-input);
  overflow: hidden;
  border: 1px solid var(--ld-border);
}

.ld-progress-fill {
  height: 100%;
  background: var(--ld-button, var(--ld-accent));
  border-radius: 999px;
  transform: scaleX(var(--ld-progress, 0));
  transform-origin: left;
  transition: transform var(--ld6-dur-lg, 180ms) var(--ld6-ease, cubic-bezier(0.25, 1, 0.5, 1));
}

/* Buttons */
.ld-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 7px 14px;
  border-radius: var(--ld-radius-md);
  font-size: 13px;
  font-weight: 600;
  border: 1px solid var(--ld-border);
  background: var(--ld-bg-elevated);
  color: var(--ld-text-primary);
  cursor: pointer;
  transition: color var(--ld6-dur, 120ms) var(--ld6-ease, cubic-bezier(0.25, 1, 0.5, 1)),
    background-color var(--ld6-dur, 120ms) var(--ld6-ease, cubic-bezier(0.25, 1, 0.5, 1)),
    border-color var(--ld6-dur, 120ms) var(--ld6-ease, cubic-bezier(0.25, 1, 0.5, 1)),
    opacity var(--ld6-dur, 120ms) var(--ld6-ease, cubic-bezier(0.25, 1, 0.5, 1));
  text-decoration: none;
}

@media (hover: hover) and (pointer: fine) {
  .ld-btn:hover:not(:disabled) {
    border-color: var(--ld-border-strong);
    background: var(--ld-bg-card-hover);
  }
}

.ld-btn:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}

.ld-btn:active:not(:disabled) {
  transform: scale(0.98);
}

.ld-btn-primary {
  background: var(--ld-accent);
  border-color: var(--ld-accent);
  color: #ffffff;
}

.ld-btn-primary:hover:not(:disabled) {
  background: var(--ld-accent-hover);
  border-color: var(--ld-accent-hover);
}

.ld-btn-success {
  background: var(--ld-success);
  border-color: var(--ld-success);
  color: #ffffff;
}

.ld-btn-danger {
  background: var(--ld-danger-soft);
  border-color: rgba(239, 68, 68, 0.45);
  color: var(--ld-danger);
}

.ld-btn-sm {
  padding: 4px 10px;
  font-size: 12px;
  border-radius: var(--ld-radius-sm);
}

/* Forms & Inputs */
.ld-form-grid {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.ld-form-row {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 12px;
}

.ld-field {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.ld-label {
  font-size: 12.5px;
  font-weight: 600;
  color: var(--ld-text-primary);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  flex-wrap: wrap;
}

.ld-label-hint {
  font-weight: 400;
  font-size: 11.5px;
  color: var(--ld-text-muted);
}

.ld-input,
.ld-select,
.ld-textarea {
  width: 100%;
  padding: 8px 11px;
  border-radius: var(--ld-radius-sm);
  border: 1px solid var(--ld-border-strong);
  background: var(--ld-bg-input);
  color: var(--ld-text-primary);
  font-size: 13.5px;
  font-family: inherit;
}

.ld-textarea {
  min-height: 76px;
  resize: vertical;
}

.ld-input:focus,
.ld-select:focus,
.ld-textarea:focus {
  outline: none;
  border-color: var(--ld-accent);
  box-shadow: 0 0 0 2px var(--ld-accent-soft);
}

/* Modal / Drawer Overlay */
.ld-modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(5, 8, 16, 0.72);
  backdrop-filter: blur(3px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
  z-index: 70;
}

.ld-modal {
  background: var(--ld-bg-panel);
  border: 1px solid var(--ld-border-strong);
  border-radius: var(--ld-radius-lg);
  box-shadow: var(--ld-shadow);
  width: 100%;
  max-width: 640px;
  max-height: 90vh;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.ld-modal-header {
  padding: 14px 18px;
  border-bottom: 1px solid var(--ld-border);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-shrink: 0;
}

.ld-modal-title {
  margin: 0;
  font-size: 16px;
  font-weight: 700;
}

.ld-modal-body {
  padding: 16px 18px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 14px;
  flex: 1;
  min-height: 0;
}

.ld-modal-footer {
  padding: 12px 18px;
  border-top: 1px solid var(--ld-border);
  background: var(--ld-bg-panel);
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 10px;
  flex-shrink: 0;
  flex-wrap: wrap;
}

/* Empty & Error States */
.ld-empty-state {
  background: var(--ld-bg-card);
  border: 1px dashed var(--ld-border-strong);
  border-radius: var(--ld-radius-lg);
  padding: 40px 24px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
}

.ld-empty-icon {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  background: var(--ld-accent-soft);
  color: var(--ld-accent);
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.ld-empty-title {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
}

.ld-empty-desc {
  margin: 0;
  max-width: 440px;
  font-size: 13px;
  color: var(--ld-text-secondary);
}

.ld-empty-actions {
  display: flex;
  gap: 10px;
  margin-top: 6px;
  flex-wrap: wrap;
  justify-content: center;
}

.ld-error-banner {
  background: var(--ld-danger-soft);
  border: 1px solid rgba(239, 68, 68, 0.45);
  color: var(--ld-text-primary);
  padding: 10px 14px;
  border-radius: var(--ld-radius-md);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  font-size: 13px;
  flex-wrap: wrap;
}

.ld-error-code {
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-weight: 700;
  color: var(--ld-danger);
  margin-right: 8px;
}

/* Login Screen */
.ld-login-screen {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  background: radial-gradient(circle at top, rgba(59, 130, 246, 0.14), transparent 55%), var(--ld-bg-base);
}

.ld-login-card {
  width: 100%;
  max-width: 420px;
  background: var(--ld-bg-panel);
  border: 1px solid var(--ld-border-strong);
  border-radius: var(--ld-radius-lg);
  padding: 28px 24px;
  box-shadow: var(--ld-shadow);
  display: flex;
  flex-direction: column;
  gap: 16px;
}

/* Toast Notification */
.ld-toast-container {
  position: fixed;
  bottom: 24px;
  right: 24px;
  z-index: 80;
  display: flex;
  flex-direction: column;
  gap: 8px;
  max-width: 380px;
  pointer-events: none;
}

.ld-toast {
  background: var(--ld-bg-panel);
  border: 1px solid var(--ld-border-strong);
  border-left: 4px solid var(--ld-accent);
  border-radius: var(--ld-radius-md);
  padding: 12px 14px;
  box-shadow: var(--ld-shadow);
  font-size: 13px;
  pointer-events: auto;
}

.ld-toast.is-unlock {
  border-left-color: #f59e0b;
}

/* Timeline view */
.ld-timeline {
  position: relative;
  padding-left: 20px;
  border-left: 2px solid var(--ld-border-strong);
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.ld-timeline-item {
  position: relative;
}

.ld-timeline-item::before {
  content: "";
  position: absolute;
  left: -26px;
  top: 18px;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--ld-accent);
  border: 2px solid var(--ld-bg-base);
}

/* Table for settings dependency check & support matrix */
.ld-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 13px;
}

.ld-table th,
.ld-table td {
  padding: 10px 12px;
  border-bottom: 1px solid var(--ld-border);
  text-align: left;
}

.ld-table th {
  color: var(--ld-text-secondary);
  font-weight: 600;
  font-size: 12px;
}

/* AI generation (T2/T3): config summary, validation issues, candidate preview */
.ld-ai-config-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 10px;
}

.ld-ai-kv {
  display: flex;
  flex-direction: column;
  gap: 3px;
  padding: 10px 12px;
  border-radius: var(--ld-radius-md);
  background: var(--ld-bg-elevated);
  border: 1px solid var(--ld-border);
  font-size: 12px;
}

.ld-ai-kv-label {
  color: var(--ld-text-secondary);
  font-size: 11.5px;
}

.ld-ai-kv-value {
  color: var(--ld-text-primary);
  font-weight: 600;
  word-break: break-all;
}

.ld-ai-honest-banner {
  padding: 10px 12px;
  border-radius: var(--ld-radius-md);
  border: 1px solid var(--ld-border-strong);
  background: var(--ld-bg-elevated);
  font-size: 12.5px;
  line-height: 1.65;
  color: var(--ld-text-secondary);
}

.ld-ai-honest-banner.is-warning {
  border-color: rgba(245, 158, 11, 0.45);
  background: var(--ld-warning-soft);
  color: var(--ld-text-primary);
}

.ld-ai-issue-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.ld-ai-issue {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  flex-wrap: wrap;
  padding: 8px 10px;
  border-radius: var(--ld-radius-sm);
  border: 1px solid rgba(239, 68, 68, 0.35);
  background: var(--ld-danger-soft);
  font-size: 12px;
  line-height: 1.55;
}

.ld-ai-issue.is-warning {
  border-color: rgba(245, 158, 11, 0.35);
  background: var(--ld-warning-soft);
}

.ld-ai-issue-code {
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 11px;
  padding: 1px 6px;
  border-radius: 999px;
  border: 1px solid var(--ld-border);
  background: var(--ld-bg-input);
  color: var(--ld-text-primary);
  white-space: nowrap;
}

.ld-ai-candidate-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 12px;
}

.ld-ai-count-row {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.ld-ai-count {
  padding: 3px 9px;
  border-radius: 999px;
  border: 1px solid var(--ld-border);
  background: var(--ld-bg-elevated);
  font-size: 12px;
  color: var(--ld-text-secondary);
}

.ld-ai-list {
  margin: 4px 0 0;
  padding-left: 16px;
  font-size: 12px;
  line-height: 1.65;
  color: var(--ld-text-secondary);
}

.ld-ai-busy {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 14px 16px;
  border-radius: var(--ld-radius-md);
  border: 1px dashed var(--ld-border-strong);
  background: var(--ld-bg-elevated);
  font-size: 13px;
  color: var(--ld-text-secondary);
}

.ld-ai-busy-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--ld-accent);
  animation: ld-ai-pulse 1.1s ease-in-out infinite;
}

@keyframes ld-ai-pulse {
  0%, 100% { opacity: 0.35; transform: scale(0.85); }
  50% { opacity: 1; transform: scale(1.1); }
}

[data-reduced-motion="true"] .ld-ai-busy-dot {
  animation: none;
  opacity: 1;
}

.ld-ai-job-table td,
.ld-ai-job-table th {
  vertical-align: top;
}

/* v0.2 Phase 1: Standard Home, Minimal Mode, AI Disabled Containers, 3D Static Slot & Profile */
.ld-home-grid {
  display: grid;
  grid-template-columns: 1.35fr 1fr;
  gap: 18px;
  align-items: start;
}

.ld-home-col {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.ld-home-minimal {
  flex: 1;
  min-height: calc(100vh - 4px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px 18px;
}

.ld-minimal-ai-stage {
  width: 100%;
  max-width: 680px;
  margin: auto;
}

.ld-ai-disabled-box {
  border: 1px solid var(--ld-border-strong);
  background: linear-gradient(180deg, var(--ld-bg-card), var(--ld-bg-elevated));
}

.ld-avatar-static-slot {
  border-style: dashed;
}

.ld-avatar-figure {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 14px;
  border-radius: var(--ld-radius-md);
  background: var(--ld-bg-elevated);
  border: 1px solid var(--ld-border);
}

.ld-avatar-emblem {
  width: 56px;
  height: 56px;
  border-radius: 14px;
  background: var(--ld-accent-soft);
  color: var(--ld-accent);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.ld-avatar-caption {
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 13px;
}

.ld-home-warning-banner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 14px;
  border-radius: var(--ld-radius-md);
  background: var(--ld-warning-soft);
  border: 1px solid rgba(245, 158, 11, 0.45);
  font-size: 13px;
  flex-wrap: wrap;
}

.ld-profile-unsaved-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 14px;
  border-radius: var(--ld-radius-md);
  background: var(--ld-warning-soft);
  border: 1px solid rgba(245, 158, 11, 0.5);
  font-size: 13px;
  flex-wrap: wrap;
}

.ld-unsaved-leave-guard {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 12px 16px;
  border-radius: var(--ld-radius-md);
  background: var(--ld-danger-soft);
  border: 1px solid rgba(239, 68, 68, 0.55);
  font-size: 13px;
  flex-wrap: wrap;
}

/* Responsive Mobile Layout (including 360px narrow screen & non-occlusion) */
@media (max-width: 768px) {
  .ld-app-shell {
    flex-direction: column;
  }
  .ld-sidebar {
    display: none;
  }
  .ld-mobile-topbar {
    display: flex;
  }
  .ld-mobile-dock {
    display: flex;
  }
  .ld-panel-container {
    padding: 14px 12px 92px;
  }
  .ld-home-grid {
    grid-template-columns: 1fr;
  }
  .ld-home-minimal {
    align-items: flex-start;
    padding: 16px 12px 88px;
    min-height: auto;
  }
  .ld-card-grid {
    grid-template-columns: 1fr;
  }
  .ld-form-row {
    grid-template-columns: 1fr;
  }
  .ld-modal-backdrop {
    align-items: flex-start;
    padding: 10px 8px calc(68px + env(safe-area-inset-bottom, 0px));
  }
  .ld-modal {
    max-height: calc(100vh - 82px);
  }
  .ld-toast-container {
    bottom: 68px;
    left: 12px;
    right: 12px;
    max-width: none;
  }
}

/* v0.2 Phase 2: Trends, Periodic Tasks, Series Milestones, Wallet & Observation Diff */
.ld-trend-chart-wrap {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 12px;
  border-radius: var(--ld-radius-md);
  background: var(--ld-bg-elevated);
  border: 1px solid var(--ld-border);
}

.ld-trend-svg {
  width: 100%;
  height: 190px;
  display: block;
  overflow: visible;
  user-select: none;
  touch-action: manipulation;
}

.ld-trend-point {
  cursor: pointer;
  transform-box: fill-box;
  transform-origin: center;
  transition: transform var(--ld6-dur, 120ms) var(--ld6-ease, cubic-bezier(0.25, 1, 0.5, 1));
}

@media (hover: hover) and (pointer: fine) {
  .ld-trend-point:hover {
    transform: scale(1.6);
  }
}

.ld-trend-point:focus-visible {
  outline: 2px solid var(--ld-accent);
  outline-offset: 3px;
}

.ld-trend-tooltip {
  padding: 10px 12px;
  border-radius: var(--ld-radius-sm);
  background: var(--ld-bg-card);
  border: 1px solid var(--ld-border-strong);
  font-size: 12px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.ld-trend-controls {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;
}

.ld-wallet-summary-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: 10px;
}

.ld-wallet-stat-box {
  padding: 12px 14px;
  border-radius: var(--ld-radius-md);
  background: var(--ld-bg-elevated);
  border: 1px solid var(--ld-border);
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.ld-wallet-stat-val {
  font-size: 22px;
  font-weight: 700;
  color: var(--ld-text-primary);
  font-variant-numeric: tabular-nums;
}

.ld-series-milestone-track {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 8px;
  margin-top: 6px;
}

.ld-milestone-node {
  padding: 10px 12px;
  border-radius: var(--ld-radius-sm);
  background: var(--ld-bg-elevated);
  border: 1px solid var(--ld-border);
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.ld-milestone-node.is-unlocked {
  border-color: rgba(16, 185, 129, 0.55);
  background: rgba(16, 185, 129, 0.08);
}

.ld-milestone-node.is-needs-review {
  border-color: rgba(245, 158, 11, 0.6);
  background: rgba(245, 158, 11, 0.08);
}

.ld-color-swatch {
  display: inline-block;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.28);
  vertical-align: middle;
}

.ld-obs-diff-box {
  padding: 10px 12px;
  border-radius: var(--ld-radius-sm);
  background: var(--ld-bg-elevated);
  border: 1px solid var(--ld-border-strong);
  font-size: 12px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.ld-ai-context-box {
  padding: 10px 14px;
  border-radius: var(--ld-radius-md);
  background: var(--ld-bg-elevated);
  border: 1px dashed var(--ld-border-strong);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
}

/* ==========================================================================
   v0.5 Editorial Calm Design System (Stitch Synced · Light & Night Review Dark)
   ========================================================================== */

:root,
[data-theme="light"] {
  --ld-bg-base: #f7f7f2;
  --ld-bg-panel: #fcfbf8;
  --ld-bg-card: #ffffff;
  --ld-bg-card-hover: #f3f5f1;
  --ld-bg-elevated: #f0f2ed;
  --ld-bg-input: #ffffff;
  --ld-text-primary: #182b35;
  --ld-text-secondary: #394e53;
  --ld-text-muted: #485e62;
  --ld-border: #dce1df;
  --ld-border-strong: #bfc9c6;
  --ld-accent: #23645f;
  --ld-accent-hover: #194e4a;
  --ld-accent-soft: #e5f0ee;
  --ld-button: #23645f;
  --ld-button-hover: #194e4a;
  --ld-success: #20634b;
  --ld-success-soft: #e6f2ed;
  --ld-warning: #7a4f00;
  --ld-warning-soft: #fcf3e3;
  --ld-danger: #9e302a;
  --ld-danger-soft: #fbeae9;
  --ld-shadow: 0 12px 32px -12px rgba(24, 43, 53, 0.14);
  --ld-radius-sm: 6px;
  --ld-radius-md: 8px;
  --ld-radius-lg: 10px;
}

[data-theme="dark"] {
  --ld-bg-base: #17242b;
  --ld-bg-panel: #1e2e37;
  --ld-bg-card: #21333d;
  --ld-bg-card-hover: #273c47;
  --ld-bg-elevated: #253944;
  --ld-bg-input: #192830;
  --ld-text-primary: #f2f4f2;
  --ld-text-secondary: #c7d5d4;
  --ld-text-muted: #a3b3ba;
  --ld-border: #2b3e48;
  --ld-border-strong: #3c5562;
  --ld-accent: #8dd6ca;
  --ld-accent-hover: #b2e6dd;
  --ld-accent-soft: rgba(141, 214, 202, 0.14);
  --ld-button: #23645f;
  --ld-button-hover: #2b7a74;
  --ld-success: #8ed6b2;
  --ld-success-soft: rgba(142, 214, 178, 0.14);
  --ld-warning: #f2c472;
  --ld-warning-soft: rgba(242, 196, 114, 0.14);
  --ld-danger: #ffa8a2;
  --ld-danger-soft: rgba(255, 168, 162, 0.14);
  --ld-shadow: 0 14px 36px -10px rgba(6, 12, 16, 0.55);
}

/* ==========================================================================
   v0.6 Ledger Calm Design Tokens (Unslop Audit · 纸面 + 墨绿 + 赭石)
   映射 --ld-* 语义令牌到 --ld6-*，让全站浅色与深色表面彻底统一。
   ========================================================================== */

:root,
[data-theme="light"] {
  --ld6-paper: #f7f6f1;
  --ld6-card: #fffefa;
  --ld6-hair: #e3e1d6;
  --ld6-hair-strong: #cfcec2;
  --ld6-ink: #182b35;
  --ld6-ink-2: #4a5f5e;
  --ld6-ink-3: #5d6a66;
  --ld6-accent: #23645f;
  --ld6-accent-weak: #e7f0ee;
  --ld6-ochre: #8a5a2b;
  --ld6-btn-bg: #23645f;
  --ld6-btn-ink: #ffffff;
  --ld6-danger: #9e302a;
  --ld6-f-display: 24px;
  --ld6-f-title: 15px;
  --ld6-f-body: 13px;
  --ld6-f-meta: 12px;
  --ld6-f-micro: 11px;
  --ld6-r-card: 10px;
  --ld6-r-ctl: 8px;
  --ld6-r-mark: 4px;
  --ld6-space-1: 4px;
  --ld6-space-2: 8px;
  --ld6-space-3: 12px;
  --ld6-space-4: 16px;
  --ld6-space-5: 20px;
  --ld6-space-6: 24px;
  --ld6-space-8: 32px;
  --ld6-space-10: 40px;
  --ld6-dur: 120ms;
  --ld6-dur-lg: 180ms;
  --ld6-ease: cubic-bezier(0.25, 1, 0.5, 1);

  --ld-bg-base: var(--ld6-paper);
  --ld-bg-panel: var(--ld6-paper);
  --ld-bg-card: var(--ld6-card);
  --ld-bg-card-hover: #f3f1ea;
  --ld-bg-elevated: #efede6;
  --ld-bg-input: #fffefa;
  --ld-border: var(--ld6-hair);
  --ld-border-strong: var(--ld6-hair-strong);
  --ld-text-primary: var(--ld6-ink);
  --ld-text-secondary: var(--ld6-ink-2);
  --ld-text-muted: var(--ld6-ink-3);
  --ld-accent: var(--ld6-accent);
  --ld-accent-hover: #1b4f4b;
  --ld-accent-weak: var(--ld6-accent-weak);
  --ld-button-ink: var(--ld6-btn-ink);
  --ld-success: #23645f;
  --ld-warning: #8a5a2b;
  --ld-danger: #9e302a;
  --ld-shadow: 0 10px 28px -14px rgba(24, 43, 53, 0.14);
}

[data-theme="dark"] {
  --ld6-paper: #141715;
  --ld6-card: #1b1f1c;
  --ld6-hair: #2c312d;
  --ld6-hair-strong: #3b413c;
  --ld6-ink: #eceee9;
  --ld6-ink-2: #b3bab2;
  --ld6-ink-3: #8b948b;
  --ld6-accent: #8dd6ca;
  --ld6-accent-weak: rgba(141, 214, 202, 0.10);
  --ld6-ochre: #c58a4e;
  --ld6-btn-bg: #e6e9e2;
  --ld6-btn-ink: #141715;
  --ld6-danger: #ffa8a2;

  --ld-bg-base: var(--ld6-paper);
  --ld-bg-panel: var(--ld6-paper);
  --ld-bg-card: var(--ld6-card);
  --ld-bg-card-hover: #212622;
  --ld-bg-elevated: #232824;
  --ld-bg-input: #171b18;
  --ld-border: var(--ld6-hair);
  --ld-border-strong: var(--ld6-hair-strong);
  --ld-text-primary: var(--ld6-ink);
  --ld-text-secondary: var(--ld6-ink-2);
  --ld-text-muted: var(--ld6-ink-3);
  --ld-accent: var(--ld6-accent);
  --ld-accent-hover: #a7e4da;
  --ld-accent-weak: var(--ld6-accent-weak);
  --ld-button-ink: var(--ld6-btn-ink);
  --ld-success: #79b896;
  --ld-warning: #c58a4e;
  --ld-danger: #ffa8a2;
  --ld-shadow: 0 14px 36px -12px rgba(0, 0, 0, 0.45);
}

html,
body,
html[data-theme] body,
.ld-app-shell {
  background-color: var(--ld-bg-base);
  color: var(--ld-text-primary);
  font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", "Noto Sans CJK SC", "Microsoft YaHei", system-ui, sans-serif;
  font-size: 16px;
  line-height: 24px;
  font-variant-numeric: tabular-nums;
  overflow-x: clip;
}

button,
input,
textarea,
select {
  font: inherit;
}

code,
time,
.ld-tabular,
.ld-metric-number,
.ld-wallet-stat-val,
.ld-nav-badge,
.ld-chip-count {
  font-variant-numeric: tabular-nums;
}

:focus-visible {
  outline: 2px solid var(--ld-accent);
  outline-offset: 2px;
}

[hidden] {
  display: none !important;
}

/* Typography Scale (Spec: Desktop Title 30/38, Mobile 26/34, Section 20/28, Body 16/24, Meta 14/20) */
.ld-panel-title,
.ld-main h1 {
  margin: 0;
  font-size: 30px;
  line-height: 38px;
  font-weight: 600;
  letter-spacing: -0.01em;
  color: var(--ld-text-primary);
}

.ld-group-heading,
.ld-section-heading,
.ld-home-col > section > .ld-card-top .ld-card-title,
.ld-planning .ld-card-top h2,
[data-report-root] > h2,
[data-planning-settings] > h2 {
  margin: 0;
  font-size: 20px;
  line-height: 28px;
  font-weight: 600;
  color: var(--ld-text-primary);
}

.ld-group-heading {
  margin: 12px 0 4px;
  padding-bottom: 6px;
  border-bottom: 1px solid var(--ld-border);
}

.ld-panel-subtitle,
.ld-card-meta,
.ld-label,
.ld-recent-row time,
.ld-table {
  font-size: 14px;
  line-height: 20px;
}

/* Brand & Left Sidebar Navigation */
.ld-sidebar {
  width: 236px;
  background: var(--ld-bg-panel);
  border-right: 1px solid var(--ld-border);
  padding: 20px 14px 16px;
}

.ld-sidebar-brand {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 4px 10px 16px;
  border-bottom: 1px solid var(--ld-border);
  color: var(--ld-text-primary);
  font-size: 17px;
  font-weight: 600;
  letter-spacing: 0.01em;
}

.ld-brand-emblem {
  width: 26px;
  height: 26px;
  border-radius: 6px;
  background: var(--ld-button);
  color: #ffffff;
  font-size: 13px;
  font-weight: 700;
  flex-shrink: 0;
}

.ld-brand-link {
  border-radius: var(--ld-radius-sm);
  border: 1px solid transparent;
}

.ld-brand-link:hover,
.ld-brand-link.is-active {
  background: var(--ld-accent-soft);
  border-color: transparent;
}

.ld-nav-list {
  margin-top: 12px;
  gap: 2px;
}

.ld-nav-btn {
  padding: 9px 12px;
  border-radius: var(--ld-radius-sm);
  border: 0;
  font-size: 15px;
  line-height: 22px;
  color: var(--ld-text-secondary);
}

@media (hover: hover) and (pointer: fine) {
  .ld-nav-btn:hover {
    background: var(--ld-bg-elevated);
    color: var(--ld-text-primary);
  }
}

.ld-nav-btn.is-active {
  background: var(--ld-accent-soft);
  color: var(--ld-text-primary);
  font-weight: 600;
  box-shadow: inset 3px 0 0 var(--ld-accent);
}

.ld-nav-badge {
  font-size: 12px;
  line-height: 18px;
  padding: 1px 7px;
  background: var(--ld-bg-base);
  border-color: var(--ld-border);
}

.ld-sidebar-footer {
  border-top: 1px solid var(--ld-border);
  padding-top: 12px;
  gap: 8px;
}

.ld-user-pill {
  padding: 6px 10px;
  background: transparent;
  border: 1px solid var(--ld-border);
  border-radius: var(--ld-radius-sm);
  font-size: 13px;
}

/* Buttons & Controls */
.ld-btn {
  padding: 7px 14px;
  border-radius: var(--ld-radius-sm);
  font-size: 14px;
  line-height: 20px;
  font-weight: 500;
  border: 1px solid var(--ld-border-strong);
  background: var(--ld-bg-card);
  color: var(--ld-text-primary);
}

@media (hover: hover) and (pointer: fine) {
  .ld-btn:hover:not(:disabled) {
    background: var(--ld-bg-card-hover);
    border-color: var(--ld-text-muted);
  }
}

.ld-btn-sm {
  padding: 4px 10px;
  font-size: 13px;
  line-height: 18px;
}

.ld-btn-primary,
.ld-btn-primary:hover:not(:disabled),
.ld-btn-primary:disabled {
  background: var(--ld-button);
  border-color: var(--ld-button);
  color: #ffffff;
  font-weight: 600;
}

.ld-btn-primary:hover:not(:disabled) {
  background: var(--ld-button-hover);
  border-color: var(--ld-button-hover);
}

.ld-btn-success,
.ld-btn-danger,
.ld-btn-warning {
  background: var(--ld-bg-elevated);
  color: var(--ld-text-primary);
  border-color: var(--ld-border-strong);
}

.ld-btn-danger {
  color: var(--ld-danger);
  border-color: var(--ld-danger);
  background: var(--ld-danger-soft);
}

.ld-input,
.ld-select,
.ld-textarea {
  padding: 8px 12px;
  border-radius: var(--ld-radius-sm);
  border: 1px solid var(--ld-border-strong);
  background: var(--ld-bg-input);
  color: var(--ld-text-primary);
  font-size: 15px;
  line-height: 22px;
}

.ld-progress-track {
  height: 6px;
  background: var(--ld-bg-elevated);
  border: 0;
}

.ld-progress-fill {
  background: var(--ld-button);
}

[data-theme="dark"] .ld-progress-fill {
  background: var(--ld-accent);
}

/* Filter Chips & Tabs */
.ld-filter-chip {
  padding: 5px 12px;
  font-size: 13px;
  line-height: 18px;
  background: var(--ld-bg-panel);
  border-color: var(--ld-border);
}

.ld-filter-chip.is-active {
  background: var(--ld-button);
  border-color: var(--ld-button);
  color: #ffffff;
}

.ld-tab-group {
  background: var(--ld-bg-elevated);
  border-color: var(--ld-border);
  border-radius: var(--ld-radius-sm);
  padding: 3px;
}

.ld-tab-btn {
  font-size: 13px;
  line-height: 18px;
  padding: 5px 12px;
  border-radius: 4px;
}

.ld-tab-btn.is-active {
  background: var(--ld-bg-card);
  color: var(--ld-text-primary);
  font-weight: 600;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.06);
}

/* Editorial Cards, Hairline Rows & Quick Composer */
.ld-card {
  background: var(--ld-bg-card);
  border: 1px solid var(--ld-border);
  border-radius: var(--ld-radius-md);
  padding: 18px 20px;
  box-shadow: none;
}

.ld-planning {
  background: var(--ld-bg-card);
  border: 1px solid var(--ld-border);
  border-radius: var(--ld-radius-md);
  padding: 18px 20px !important;
  max-width: 100%;
  min-width: 0;
  overflow-wrap: anywhere;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.ld-main > .ld-planning {
  max-width: 1256px;
  width: calc(100% - 64px);
  margin: 20px auto 0;
}

.ld-planning details {
  border-top: 1px solid var(--ld-border);
  padding-top: 6px;
  font-size: 14px;
}

.ld-home-col,
.ld-panel-container,
.ld-card {
  min-width: 0;
  overflow-wrap: anywhere;
}

.ld-home-secondary > summary,
.ld-task-more > summary,
details[data-report-section] > summary,
.ld-planning details > summary {
  cursor: pointer;
  font-weight: 600;
  font-size: 14px;
  line-height: 20px;
  color: var(--ld-text-secondary);
  padding: 4px 0;
}

.ld-task-more {
  position: relative;
}

.ld-task-more[open] {
  padding-top: 4px;
}

.ld-task-more[open] button {
  display: inline-flex;
  margin: 4px 6px 0 0;
}

/* Hairline Task & Record Rows */
.ld-home-col #ld-home-tasks .ld-card-list {
  gap: 0;
}

.ld-home-col [data-home-task-card] {
  background: transparent;
  box-shadow: none;
  border-width: 0 0 1px 0;
  border-style: solid;
  border-color: var(--ld-border);
  border-radius: 0;
  padding: 12px 0;
  gap: 6px;
}

.ld-home-col [data-home-task-card]:first-child {
  border-top: 1px solid var(--ld-border);
}

.ld-home-col [data-home-task-card]:last-child {
  border-bottom: 0;
  padding-bottom: 2px;
}

[data-task-card],
[data-record-card] {
  box-shadow: none;
  border-radius: var(--ld-radius-md);
  border: 1px solid var(--ld-border);
  padding: 14px 18px;
}

.ld-recent-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  width: 100%;
  padding: 10px 2px;
  text-align: left;
  cursor: pointer;
  color: var(--ld-text-primary);
  border: 0;
  border-bottom: 1px solid var(--ld-border);
  background: transparent;
  font-size: 15px;
  line-height: 22px;
}

@media (hover: hover) and (pointer: fine) {
  .ld-recent-row:hover {
    background: var(--ld-bg-card-hover);
  }
}

.ld-recent-row:last-of-type {
  border-bottom: 0;
}

.ld-recent-row time {
  color: var(--ld-text-secondary);
  white-space: nowrap;
  font-size: 14px;
}

/* Inline Save Receipt & Return Banners */
.ld-submitted-text,
.ld-save-receipt {
  color: var(--ld-text-secondary);
  overflow-wrap: anywhere;
}

.ld-save-receipt {
  margin: 12px 32px 0;
  padding: 10px 14px;
  background: var(--ld-bg-card);
  border: 1px solid var(--ld-border);
  border-left: 3px solid var(--ld-success);
  border-radius: var(--ld-radius-sm);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  font-size: 14px;
}

.ld-return-banner {
  background: var(--ld-accent-soft);
  border: 1px solid var(--ld-border-strong);
  border-left: 3px solid var(--ld-accent);
  border-radius: var(--ld-radius-sm);
}

/* Minimalist Mode Stage */
.ld-home-minimal {
  min-height: 100dvh;
  padding: 32px 24px;
  background: var(--ld-bg-base);
}

.ld-minimal-ai-stage {
  width: 100%;
  max-width: 720px;
  margin: auto;
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.ld-minimal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

/* Trend Plot & Reports */
[data-home-trend-card] .ld-trend-svg,
#ld-home-trends .ld-trend-svg {
  height: auto;
  aspect-ratio: 300 / 132;
}

.ld-trend-chart-wrap {
  background: var(--ld-bg-panel);
  border: 1px solid var(--ld-border);
}

.ld-trend-tooltip {
  font-size: 14px;
  line-height: 20px;
  gap: 6px;
  background: var(--ld-bg-card);
  border: 1px solid var(--ld-border);
}

[data-home-trend-card] .ld-trend-tooltip button,
#ld-home-trends .ld-trend-tooltip button {
  align-self: flex-start;
}

.ld-home-grid .ld-empty-state {
  padding: 16px;
  min-height: 0;
  border-style: solid;
  border-color: var(--ld-border);
  gap: 6px;
}

.ld-home-grid .ld-empty-icon {
  display: none;
}

/* Report Reader & Record History Audit */
[data-report-root] {
  gap: 16px;
}

[data-report-root] details[data-report-section] {
  border-top: 1px solid var(--ld-border);
  padding-top: 10px;
}

[data-record-history] details[data-history-version] {
  border: 1px solid var(--ld-border);
  border-radius: var(--ld-radius-sm);
  padding: 10px 12px;
  margin-top: 8px;
  background: var(--ld-bg-panel);
}

[data-record-history] details[data-history-version][open] {
  border-color: var(--ld-border-strong);
  background: var(--ld-bg-card);
}

[data-record-history] summary {
  cursor: pointer;
  font-weight: 600;
}

.ld-planning textarea,
.ld-modal input {
  scroll-margin-block: 20vh;
}

/* Right-Side 480px Slide-Over Drawer (Desktop >= 769px) & Keyboard-Safe Sheet (Mobile <= 768px) */
.ld-modal {
  background: var(--ld-bg-panel);
  overscroll-behavior: contain;
}

.ld-modal > [data-edit-diff] {
  margin: 0 20px 10px;
  padding: 12px 14px;
  border: 1px solid var(--ld-border-strong);
  border-left: 3px solid var(--ld-accent);
  border-radius: var(--ld-radius-sm);
  background: var(--ld-bg-elevated);
  max-height: 34dvh;
  overflow-y: auto;
  flex-shrink: 0;
}

.ld-modal > [data-edit-diff] h3 {
  margin: 0 0 4px;
  font-size: 16px;
}

.ld-modal > [data-edit-diff] p,
.ld-modal > [data-edit-diff] ul {
  margin: 4px 0 8px;
  font-size: 14px;
}

@media (min-width: 769px) {
  .ld-modal-backdrop {
    justify-content: flex-end;
    align-items: stretch;
    padding: 0;
    background: rgba(24, 43, 53, 0.24);
    backdrop-filter: none;
  }
  [data-theme="dark"] .ld-modal-backdrop {
    background: rgba(8, 14, 18, 0.52);
  }
  .ld-modal {
    width: 480px;
    max-width: 100vw;
    height: 100dvh;
    max-height: 100dvh;
    border-radius: 0;
    border-top: 0;
    border-right: 0;
    border-bottom: 0;
    border-left: 1px solid var(--ld-border-strong);
    box-shadow: -12px 0 36px rgba(15, 23, 42, 0.14);
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }
  .ld-modal-header {
    padding: 16px 22px;
  }
  .ld-modal-body {
    padding: 18px 22px;
    flex: 1;
    min-height: 0;
    overflow-y: auto;
  }
  .ld-modal-footer {
    padding: 14px 22px;
    flex-shrink: 0;
  }
}

/* 3-Tier Responsive Breakpoints (Spec: >=1200 32px, 1100-1199 24px 2:1, 769-1099 168px nav 1-col, <=768 16px 5-dock) */
@media (min-width: 1100px) {
  .ld-sidebar {
    width: 236px;
  }
  .ld-home-grid {
    display: grid;
    grid-template-columns: minmax(0, 2fr) minmax(0, 1fr);
    align-items: start;
    gap: 24px;
  }
  .ld-panel-container {
    max-width: 1320px;
    padding: 26px 24px 64px;
  }
  .ld-save-receipt {
    margin-inline: 24px;
  }
  .ld-main > .ld-planning {
    width: calc(100% - 48px);
  }
}

@media (min-width: 1200px) {
  .ld-panel-container {
    padding: 28px 32px 64px;
  }
  .ld-save-receipt {
    margin-inline: 32px;
  }
  .ld-main > .ld-planning {
    width: calc(100% - 64px);
  }
}

@media (min-width: 769px) and (max-width: 1099px) {
  .ld-sidebar {
    width: 168px;
    padding: 16px 10px;
  }
  .ld-nav-btn {
    padding: 8px 10px;
    font-size: 14px;
  }
  .ld-panel-container {
    padding: 24px 24px 64px;
  }
  .ld-save-receipt {
    margin-inline: 24px;
  }
  .ld-main > .ld-planning {
    width: calc(100% - 48px);
  }
  .ld-home-grid {
    display: flex;
    flex-direction: column;
    gap: 20px;
  }
  .ld-home-col {
    display: contents;
  }
  .ld-home-grid > .ld-home-col > * {
    width: 100%;
    order: 6;
  }
  .ld-home-grid [data-planning-root] { order: 0; }
  .ld-home-grid #ld-home-tasks { order: 1; }
  .ld-home-grid #ld-home-trends { order: 2; }
  .ld-home-grid #ld-home-recent { order: 3; }
  .ld-home-grid #ld-home-metrics { order: 4; }
}

@media (max-width: 768px) {
  .ld-app-shell {
    min-height: 100dvh;
  }
  .ld-panel-title,
  .ld-main h1 {
    font-size: 26px;
    line-height: 34px;
  }
  .ld-mobile-topbar {
    padding: 8px 16px;
    background: var(--ld-bg-panel);
  }
  .ld-panel-container {
    max-width: 100%;
    padding: 14px 16px 88px;
    gap: 14px;
  }
  .ld-save-receipt {
    margin: 10px 16px 0;
  }
  .ld-main > .ld-planning {
    width: calc(100% - 32px);
    margin: 12px 16px 0;
  }
  .ld-planning {
    padding: 14px 16px !important;
    gap: 8px;
  }
  .ld-card {
    padding: 14px 16px;
  }
  .ld-home-grid {
    display: flex;
    flex-direction: column;
    gap: 14px;
  }
  .ld-home-col {
    display: contents;
    max-width: 100%;
  }
  .ld-home-grid > .ld-home-col > * {
    width: 100%;
    order: 6;
  }
  .ld-home-grid [data-planning-root] { order: 0; }
  .ld-home-grid #ld-home-tasks { order: 1; }
  .ld-home-grid #ld-home-trends { order: 2; }
  .ld-home-grid #ld-home-recent { order: 3; }
  .ld-home-grid #ld-home-metrics { order: 4; }
  .ld-btn,
  .ld-dock-btn,
  .ld-recent-row,
  summary {
    min-height: 44px;
  }
  .ld-mobile-dock {
    height: calc(58px + env(safe-area-inset-bottom, 0px));
    padding: 4px 8px calc(4px + env(safe-area-inset-bottom, 0px));
    background: var(--ld-bg-panel);
    border-top: 1px solid var(--ld-border);
  }
  .ld-dock-btn {
    font-size: 12px;
    line-height: 16px;
    color: var(--ld-text-secondary);
  }
  .ld-dock-btn.is-active {
    color: var(--ld-accent);
    font-weight: 700;
  }
  /* Keyboard-safe full-height sheet on mobile so footer submit stays visible at 360x490 */
  .ld-modal-backdrop {
    align-items: stretch;
    justify-content: stretch;
    padding: 0;
    background: var(--ld-bg-panel);
  }
  .ld-modal {
    width: 100%;
    max-width: 100vw;
    height: 100dvh;
    max-height: 100dvh;
    border-radius: 0;
    border: 0;
    box-shadow: none;
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }
  .ld-modal-header {
    padding: 12px 16px;
    flex-shrink: 0;
  }
  .ld-modal-body {
    padding: 12px 16px;
    flex: 1;
    min-height: 0;
    overflow-y: auto;
  }
  .ld-modal > [data-edit-diff] {
    margin: 0 16px 8px;
    max-height: 30dvh;
  }
  .ld-modal-footer {
    padding: 10px 16px calc(10px + env(safe-area-inset-bottom, 0px));
    flex-shrink: 0;
  }
  .ld-card-top,
  .ld-panel-actions,
  .ld-card-footer {
    flex-wrap: wrap;
  }
  .ld-panel-container input,
  .ld-panel-container select,
  .ld-modal input,
  .ld-modal select {
    max-width: 100%;
  }
}

/* ==========================================================================
   v0.6 Ledger Calm — 全局视觉系统（纸面 + 墨绿 + 赭石 · 五页全收敛）
   ========================================================================== */

/* 登录页：纯纸底背景 + 轻量卡片，去除顶部光晕 */
.ld-login-screen {
  background: var(--ld6-paper, var(--ld-bg-base));
}
.ld-login-card {
  background: var(--ld6-card, var(--ld-bg-card));
  border: 1px solid var(--ld6-hair, var(--ld-border));
  border-radius: var(--ld6-r-card, 10px);
  box-shadow: none;
}

/* 几何账簿标识，替代方形首字母 L */
.ld-brand-emblem {
  width: 18px;
  height: 18px;
  border-radius: var(--ld6-r-mark, 4px);
  border: 1.5px solid var(--ld6-ink, var(--ld-text-primary));
  background: transparent;
  color: transparent;
  font-size: 0;
  line-height: 0;
  position: relative;
  display: inline-block;
  flex: 0 0 auto;
  overflow: hidden;
}
.ld-brand-emblem.is-sm {
  width: 16px;
  height: 16px;
}
.ld-brand-emblem::before {
  content: "";
  position: absolute;
  left: 3px;
  right: 3px;
  top: 4px;
  height: 1.5px;
  background: var(--ld6-ink, var(--ld-text-primary));
}
.ld-brand-emblem::after {
  content: "";
  position: absolute;
  left: 3px;
  width: 6px;
  top: 9px;
  height: 1.5px;
  background: var(--ld6-accent, var(--ld-accent));
}

/* 侧栏与导航：无框文字导航 + 仅活跃左细线提示 */
.ld-sidebar {
  width: 224px;
  padding: 20px 14px;
  background: var(--ld6-paper, var(--ld-bg-panel));
  border-right: 1px solid var(--ld6-hair, var(--ld-border));
}
.ld-sidebar-brand {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 4px 10px 16px;
  font-size: 14px;
  font-weight: 500;
  color: var(--ld6-ink, var(--ld-text-primary));
}
.ld-sidebar-nav {
  gap: 2px;
}
.ld-nav-btn {
  padding: 8px 10px 8px 12px;
  border-radius: var(--ld6-r-ctl, 8px);
  border: 0;
  background: transparent;
  color: var(--ld6-ink-2, var(--ld-text-secondary));
  font-size: var(--ld6-f-body, 13px);
  font-weight: 400;
  position: relative;
}
.ld-nav-btn.is-active {
  background: var(--ld-bg-elevated);
  border: 0;
  color: var(--ld6-ink, var(--ld-text-primary));
  font-weight: 500;
  box-shadow: none;
}
.ld-nav-btn.is-active::before {
  content: "";
  position: absolute;
  left: 0;
  top: 7px;
  bottom: 7px;
  width: 2.5px;
  border-radius: 2px;
  background: var(--ld6-accent, var(--ld-accent));
}
.ld-nav-badge {
  border: 0;
  background: transparent;
  color: var(--ld6-ink-3, var(--ld-text-muted));
  font-family: ui-monospace, "SF Mono", Menlo, monospace;
  font-size: var(--ld6-f-micro, 11px);
  font-variant-numeric: tabular-nums;
  padding: 0 2px;
}
.ld-nav-badge.is-warning {
  color: var(--ld6-ochre, var(--ld-warning));
  background: transparent;
  border: 0;
}
.ld-user-pill {
  border: 0;
  border-top: 1px solid var(--ld6-hair, var(--ld-border));
  border-radius: 0;
  background: transparent;
  padding: 12px 4px 4px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
.ld-mobile-topbar {
  background: var(--ld6-paper, var(--ld-bg-panel));
  border-bottom: 1px solid var(--ld6-hair, var(--ld-border));
}
.ld-mobile-dock {
  background: var(--ld6-card, var(--ld-bg-card));
  border-top: 1px solid var(--ld6-hair, var(--ld-border));
}

/* 主区域排版节奏 */
.ld-main-inner {
  max-width: 1080px;
}
.ld-panel-header {
  align-items: baseline;
  padding-bottom: 14px;
  border-bottom: 1px solid var(--ld6-hair, var(--ld-border));
  margin-bottom: 18px;
}
.ld-panel-title {
  font-size: var(--ld6-f-display, 24px);
  font-weight: 500;
  letter-spacing: -0.01em;
}
.ld-panel-subtitle {
  font-size: var(--ld6-f-meta, 12px);
  color: var(--ld6-ink-3, var(--ld-text-muted));
}
.ld-card-title {
  font-size: var(--ld6-f-title, 15px);
  font-weight: 500;
}

.ld-home-grid {
  grid-template-columns: minmax(0, 1fr) 360px;
  gap: var(--ld6-space-6, 24px);
}
.ld-home-col {
  gap: var(--ld6-space-6, 24px);
}

.ld-card {
  padding: var(--ld6-space-5, 20px);
  border-radius: var(--ld6-r-card, 10px);
  background: var(--ld6-card, var(--ld-bg-card));
  border: 1px solid var(--ld6-hair, var(--ld-border));
  box-shadow: none;
}

/* 记一条：唯一实心主操作 */
#ld-home-standard .ld-home-col:first-child > section:first-child {
  order: -1;
}

/* 实心主按钮（浅色墨绿白字 / 深色暖白墨黑字） */
.ld-btn-primary,
.ld-btn.ld-btn-primary {
  background: var(--ld6-btn-bg, var(--ld-accent));
  border-color: var(--ld6-btn-bg, var(--ld-accent));
  color: var(--ld6-btn-ink, #ffffff);
}
@media (hover: hover) and (pointer: fine) {
  .ld-btn-primary:hover:not(:disabled),
  .ld-btn.ld-btn-primary:hover:not(:disabled) {
    background: #1b4f4b;
    border-color: #1b4f4b;
    color: #ffffff;
  }
  [data-theme="dark"] .ld-btn-primary:hover:not(:disabled),
  [data-theme="dark"] .ld-btn.ld-btn-primary:hover:not(:disabled) {
    background: #d3d7ce;
    border-color: #d3d7ce;
    color: #141715;
  }
}

/* 进度条微调 */
.ld-progress-track {
  height: 4px;
  background: var(--ld-bg-elevated);
}
.ld-progress-fill {
  background: var(--ld6-accent, var(--ld-accent));
}

/* 图标小按钮 & 文字链接动作 */
.ld-icon-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  padding: 0;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: var(--ld6-ink-3, var(--ld-text-muted));
  cursor: pointer;
  transition: color var(--ld6-dur, 120ms) var(--ld6-ease, cubic-bezier(0.25, 1, 0.5, 1)),
    background-color var(--ld6-dur, 120ms) var(--ld6-ease, cubic-bezier(0.25, 1, 0.5, 1));
}
.ld6-link {
  border: 0;
  background: transparent;
  padding: 0;
  color: var(--ld6-ink-3, var(--ld-text-muted));
  font-size: var(--ld6-f-meta, 12px);
  font-weight: 400;
  cursor: pointer;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: 4px;
  transition: color var(--ld6-dur, 120ms) var(--ld6-ease, cubic-bezier(0.25, 1, 0.5, 1));
}
.ld6-link.is-active {
  color: var(--ld6-ink, var(--ld-text-primary));
  font-weight: 500;
}
@media (hover: hover) and (pointer: fine) {
  .ld-icon-btn:hover {
    color: var(--ld6-ink, var(--ld-text-primary));
    background: var(--ld-bg-elevated);
  }
  .ld6-link:hover {
    color: var(--ld6-accent, var(--ld-accent));
  }
}

/* ==========================================================================
   v0.6 共享组件：点标 / 纯文字筛选 tab / 状态点 + 修正紫色 specificity 泄漏
   ========================================================================== */

.ld-status-dot {
  display: inline-block;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--ld6-accent, var(--ld-accent));
  flex: 0 0 6px;
}
.ld-status-dot.is-off {
  background: var(--ld6-ink-3, var(--ld-text-muted));
  opacity: 0.55;
}
.ld-status-dot.is-warning {
  background: var(--ld6-ochre, var(--ld-warning));
}
.ld-status-dot.is-danger {
  background: var(--ld6-danger, var(--ld-danger));
}

.ld-module-badge {
  padding: 0;
  border-radius: 0;
  border: 0;
  background: transparent;
  font-size: var(--ld6-f-meta, 12px);
  font-weight: 500;
  color: var(--ld6-ink-2, var(--ld-text-secondary));
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
.ld-module-badge.is-compact {
  padding: 0;
  font-size: var(--ld6-f-micro, 11px);
}
.ld-module-dot {
  display: inline-block;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--ld6-ink-3, var(--ld-text-muted));
  flex: 0 0 6px;
}
.ld-color-green .ld-module-dot,
.ld-color-cyan .ld-module-dot {
  background: #4e7d73;
}
.ld-color-blue .ld-module-dot {
  background: #536f7d;
}
.ld-color-amber .ld-module-dot {
  background: #8a643b;
}
.ld-color-rose .ld-module-dot {
  background: #8f5c58;
}
.ld-color-violet .ld-module-dot,
.ld-color-slate .ld-module-dot {
  background: var(--ld6-ink-3, #7a827d);
}

/* Specificity (0,2,0) matches & overrides earlier [data-theme="light"] .ld-color-* rules */
[data-theme="light"] .ld-color-blue,
[data-theme="light"] .ld-color-green,
[data-theme="light"] .ld-color-amber,
[data-theme="light"] .ld-color-violet,
[data-theme="light"] .ld-color-rose,
[data-theme="light"] .ld-color-cyan,
[data-theme="light"] .ld-color-slate,
[data-theme="dark"] .ld-color-blue,
[data-theme="dark"] .ld-color-green,
[data-theme="dark"] .ld-color-amber,
[data-theme="dark"] .ld-color-violet,
[data-theme="dark"] .ld-color-rose,
[data-theme="dark"] .ld-color-cyan,
[data-theme="dark"] .ld-color-slate,
.ld-module-badge.ld-color-blue,
.ld-module-badge.ld-color-green,
.ld-module-badge.ld-color-amber,
.ld-module-badge.ld-color-violet,
.ld-module-badge.ld-color-rose,
.ld-module-badge.ld-color-cyan,
.ld-module-badge.ld-color-slate {
  background: transparent;
  border-color: transparent;
  color: var(--ld6-ink-2, var(--ld-text-secondary));
}

/* 模块筛选条：纯文字 tab + 2px 底部线 */
.ld-module-filter-bar {
  display: flex;
  align-items: baseline;
  gap: 20px;
  border-bottom: 1px solid var(--ld6-hair, var(--ld-border));
  padding-bottom: 0;
  overflow-x: auto;
}
.ld-filter-chip {
  padding: 0 0 10px;
  border-radius: 0;
  border: 0;
  background: transparent;
  color: var(--ld6-ink-3, var(--ld-text-muted));
  font-size: var(--ld6-f-body, 13px);
  font-weight: 400;
  position: relative;
  white-space: nowrap;
}
.ld-filter-chip.is-active {
  background: transparent;
  border-color: transparent;
  color: var(--ld6-ink, var(--ld-text-primary));
  font-weight: 500;
}
.ld-filter-chip.is-active::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: -1px;
  height: 2px;
  background: var(--ld6-accent, var(--ld-accent));
  border-radius: 1px;
}
.ld-chip-count {
  font-size: var(--ld6-f-micro, 11px);
  padding: 0;
  background: transparent;
  color: var(--ld6-ink-3, var(--ld-text-muted));
  font-family: ui-monospace, "SF Mono", Menlo, monospace;
  font-variant-numeric: tabular-nums;
}

/* 通用次级 tab 组：去浅底外框，改无框文字 tab */
.ld-tab-group {
  background: transparent;
  border: 0;
  border-radius: 0;
  padding: 0;
  display: inline-flex;
  align-items: baseline;
  gap: 16px;
  flex-wrap: wrap;
}
.ld-tab-btn {
  padding: 4px 0;
  border: 0;
  border-radius: 0;
  background: transparent;
  color: var(--ld6-ink-3, var(--ld-text-muted));
  font-size: var(--ld6-f-body, 13px);
  font-weight: 400;
  position: relative;
  box-shadow: none;
  cursor: pointer;
  transition: color var(--ld6-dur, 120ms) var(--ld6-ease, cubic-bezier(0.25, 1, 0.5, 1));
}
.ld-tab-btn.is-active {
  background: transparent;
  border-color: transparent;
  color: var(--ld6-ink, var(--ld-text-primary));
  font-weight: 500;
  box-shadow: none;
}
.ld-tab-btn.is-active::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: -2px;
  height: 1.5px;
  background: var(--ld6-accent, var(--ld-accent));
}
@media (hover: hover) and (pointer: fine) {
  .ld-tab-btn:hover {
    color: var(--ld6-ink, var(--ld-text-primary));
    background: transparent;
  }
}

/* 状态徽标：点 + 文字（去胶囊边框/背景） */
.ld-badge {
  padding: 0;
  border-radius: 0;
  border: 0;
  background: transparent;
  font-size: var(--ld6-f-meta, 12px);
  font-weight: 400;
  color: var(--ld6-ink-2, var(--ld-text-secondary));
  display: inline-flex;
  align-items: center;
  gap: 6px;
}
.ld-badge-success {
  background: transparent;
  color: var(--ld6-ink-2, var(--ld-text-secondary));
  border-color: transparent;
}
.ld-badge-warning {
  background: transparent;
  color: var(--ld6-ochre, var(--ld-warning));
  border-color: transparent;
}
.ld-badge-info {
  background: transparent;
  color: var(--ld6-accent, var(--ld-accent));
  border-color: transparent;
}
.ld-badge-danger {
  background: transparent;
  color: var(--ld6-danger, var(--ld-danger));
  border-color: transparent;
}

/* ==========================================================================
   v0.6 账本列表、更多菜单、图表与多页布局
   ========================================================================== */

.ld-ledger-card {
  padding: 4px 20px;
}
.ld-row-task {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto 76px auto auto;
  align-items: center;
  gap: 12px;
  padding: 11px 0;
  border-top: 1px solid var(--ld6-hair, var(--ld-border));
}
.ld-row-task:first-child {
  border-top: 0;
}
.ld-row-task.is-selected {
  box-shadow: inset 2px 0 0 var(--ld6-accent, var(--ld-accent));
  padding-left: 8px;
}
.ld-row-task-main {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.ld-row-task-title {
  font-size: var(--ld6-f-body, 13px);
  font-weight: 500;
  color: var(--ld6-ink, var(--ld-text-primary));
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.ld-row-task-meta {
  font-size: var(--ld6-f-meta, 12px);
  color: var(--ld6-ink-3, var(--ld-text-muted));
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}
.ld-num {
  font-family: ui-monospace, "SF Mono", Menlo, monospace;
  font-variant-numeric: tabular-nums;
  text-align: right;
  white-space: nowrap;
}

.ld-task-more {
  position: relative;
  display: inline-flex;
  align-items: center;
}
.ld-task-more > summary {
  list-style: none;
}
.ld-task-more > summary::-webkit-details-marker {
  display: none;
}
.ld-task-more-menu {
  position: absolute;
  right: 0;
  top: calc(100% + 4px);
  z-index: 20;
  min-width: 120px;
  background: var(--ld6-card, var(--ld-bg-card));
  border: 1px solid var(--ld6-hair-strong, var(--ld-border-strong));
  border-radius: var(--ld6-r-ctl, 8px);
  padding: 6px;
  box-shadow: var(--ld-shadow);
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.ld-task-more-menu .ld6-link,
.ld-task-more-menu button {
  width: 100%;
  justify-content: flex-start;
  padding: 5px 8px;
  border-radius: 6px;
  font-size: var(--ld6-f-meta, 12px);
  color: var(--ld6-ink-2, var(--ld-text-secondary));
  text-align: left;
}
@media (hover: hover) and (pointer: fine) {
  .ld-task-more-menu button:hover {
    background: var(--ld-bg-elevated);
    color: var(--ld6-ink, var(--ld-text-primary));
  }
}

/* 记录账本行与工具栏 */
.ld-rec-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  flex-wrap: wrap;
}
.ld-rec-toolbar-left {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}
.ld-date-grp,
.ld-group-heading.ld-date-grp {
  font-size: var(--ld6-f-meta, 12px);
  font-weight: 500;
  color: var(--ld6-ink-3, var(--ld-text-muted));
  padding: 6px 0 2px;
  margin-top: 10px;
  border-bottom: 0;
}
.ld-color-swatch {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  opacity: 0.7;
}
.ld-row-rec {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 96px 76px auto;
  align-items: center;
  gap: 12px;
  padding: 11px 0;
  border-top: 1px solid var(--ld6-hair, var(--ld-border));
}
.ld-row-rec:first-child {
  border-top: 0;
}
.ld-row-rec.is-selected {
  box-shadow: inset 2px 0 0 var(--ld6-accent, var(--ld-accent));
  padding-left: 8px;
}
.ld-row-rec-main {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.ld-row-rec-title {
  font-size: var(--ld6-f-body, 13px);
  font-weight: 500;
  color: var(--ld6-ink, var(--ld-text-primary));
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.ld-row-rec-sub {
  font-size: var(--ld6-f-meta, 12px);
  color: var(--ld6-ink-3, var(--ld-text-muted));
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

/* 数值页非对称主次分栏与去嵌套边框 */
.ld-metrics-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: var(--ld6-space-6, 24px);
  align-items: start;
}
.ld-metrics-grid.has-asymmetric {
  grid-template-columns: minmax(0, 1fr) 360px;
}
.ld-trend-chart-wrap {
  background: transparent;
  border: 0;
  border-radius: 0;
  padding: 4px 0 0;
}
.ld-trend-tooltip {
  background: transparent;
  border: 0;
  border-top: 1px solid var(--ld6-hair, var(--ld-border));
  border-radius: 0;
  padding: 10px 0 0;
  margin-top: 10px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  font-size: var(--ld6-f-meta, 12px);
  color: var(--ld6-ink-2, var(--ld-text-secondary));
}
.ld-trend-point {
  cursor: pointer;
  transform-box: fill-box;
  transform-origin: center;
  transition: transform var(--ld6-dur, 120ms) var(--ld6-ease, cubic-bezier(0.25, 1, 0.5, 1));
}
@media (hover: hover) and (pointer: fine) {
  .ld-trend-point:hover {
    transform: scale(1.4);
  }
}

/* 首页次要趋势条与卡片底栏 */
.ld-mini-bars {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.ld-mini-bar-row {
  display: grid;
  grid-template-columns: 38px minmax(0, 1fr) 44px;
  align-items: center;
  gap: 8px;
  font-size: var(--ld6-f-micro, 11px);
  color: var(--ld6-ink-3, var(--ld-text-muted));
  font-family: ui-monospace, "SF Mono", Menlo, monospace;
  font-variant-numeric: tabular-nums;
}
.ld-mini-bar-track {
  height: 4px;
  border-radius: 2px;
  background: var(--ld-bg-elevated);
  overflow: hidden;
}
.ld-mini-bar-fill {
  height: 100%;
  border-radius: 2px;
  background: var(--ld6-accent, var(--ld-accent));
  transform: scaleX(var(--ld-progress, 0));
  transform-origin: left;
}
.ld-card-foot {
  margin-top: 12px;
  padding-top: 10px;
  border-top: 1px solid var(--ld6-hair, var(--ld-border));
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
}

/* 成就概览与里程碑去霓虹绿 */
.ld-wallet-summary-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0;
  border-top: 1px solid var(--ld6-hair, var(--ld-border));
  border-bottom: 1px solid var(--ld6-hair, var(--ld-border));
  padding: 10px 0;
}
.ld-wallet-stat-box {
  background: transparent;
  border: 0;
  border-left: 1px solid var(--ld6-hair, var(--ld-border));
  border-radius: 0;
  padding: 4px 16px;
}
.ld-wallet-stat-box:first-child {
  border-left: 0;
  padding-left: 0;
}
.ld-milestone-node {
  background: transparent;
  border: 1px solid var(--ld6-hair, var(--ld-border));
  border-radius: var(--ld6-r-ctl, 8px);
  padding: 10px 12px;
}
.ld-milestone-node.is-unlocked {
  background: transparent;
  border-color: var(--ld6-hair-strong, var(--ld-border-strong));
}
.ld-milestone-node.is-needs-review {
  background: transparent;
  border-color: var(--ld6-ochre, var(--ld-warning));
}

/* 报告页分段卡片与 68ch 叙事排版 */
[data-report-root] {
  display: flex;
  flex-direction: column;
  gap: 18px;
}
[data-report-root] .ld-card {
  gap: 12px;
}
.ld-report-narrative {
  max-width: 68ch;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.ld-report-narrative h3,
.ld-report-narrative h4 {
  font-size: var(--ld6-f-title, 15px);
  font-weight: 500;
  color: var(--ld6-ink, var(--ld-text-primary));
  margin: 6px 0 0;
}
.ld-report-narrative p,
.ld-report-narrative li {
  font-size: var(--ld6-f-body, 13px);
  line-height: 1.75;
  color: var(--ld6-ink, var(--ld-text-primary));
}
.ld-report-details > summary {
  list-style: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  font-size: var(--ld6-f-title, 15px);
  font-weight: 500;
  color: var(--ld6-ink, var(--ld-text-primary));
}
.ld-report-details > summary > span:first-child {
  margin-right: auto;
}
.ld-report-details > summary::-webkit-details-marker {
  display: none;
}
.ld-card.ld-report-details {
  display: block;
}
.ld-card.ld-report-details[open] > summary {
  margin-bottom: 10px;
}
.ld-report-details > summary::after {
  content: "›";
  color: var(--ld6-ink-3, var(--ld-text-muted));
  font-size: 16px;
  line-height: 1;
  transition: transform var(--ld6-dur, 120ms) var(--ld6-ease, cubic-bezier(0.25, 1, 0.5, 1));
}
.ld-report-details[open] > summary::after {
  transform: rotate(90deg);
}

@media (max-width: 1080px) {
  .ld-home-grid,
  .ld-metrics-grid,
  .ld-metrics-grid.has-asymmetric {
    grid-template-columns: minmax(0, 1fr);
  }
}

@media (max-width: 640px) {
  .ld-row-task {
    grid-template-columns: minmax(0, 1fr) auto;
    gap: 6px 10px;
  }
  .ld-row-rec {
    grid-template-columns: minmax(0, 1fr) auto;
    gap: 4px 10px;
  }
  .ld-wallet-summary-grid {
    grid-template-columns: minmax(0, 1fr);
    gap: 10px;
  }
  .ld-wallet-stat-box {
    border-left: 0;
    border-top: 1px solid var(--ld6-hair, var(--ld-border));
    padding: 8px 0 0;
  }
  .ld-wallet-stat-box:first-child {
    border-top: 0;
    padding-top: 0;
  }
}

/* ==========================================================================
   v0.7 Botanical Alpine Editorial Design System
   Warm Parchment + Deep Forest Pine + Burnt Amber + Self-Hosted Editorial Fonts
   ========================================================================== */

:root,
[data-theme="light"] {
  --ld-font-serif: "STIX Two Text", "Noto Serif SC", "Songti SC", "STSong", "Noto Serif CJK SC", "Source Han Serif SC", Georgia, "Times New Roman", serif;
  --ld-font-sans: "Inter", "Noto Sans SC", -apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", "Noto Sans CJK SC", "Microsoft YaHei", system-ui, sans-serif;
  --ld-font-mono: ui-monospace, "SF Mono", Menlo, Consolas, monospace;

  --ld-bg-base: #F4EFE3;
  --ld-bg-panel: #F4EFE3;
  --ld-bg-card: #FBF8F1;
  --ld-bg-card-hover: #F5EFE2;
  --ld-bg-elevated: #EFEAD9;
  --ld-bg-plot: #F3EDE0;
  --ld-bg-input: #FFFFFF;
  --ld-border: #E5DEC9;
  --ld-border-strong: #CFC5AC;

  --ld-text-primary: #172A22;
  --ld-text-secondary: #3D5048;
  --ld-text-muted: #5C6760;
  --ld-text-echo: #7E8277;

  --ld-pine: #143C2E;
  --ld-pine-deep: #0E2C21;
  --ld-accent: #184937;
  --ld-accent-hover: #12372A;
  --ld-accent-soft: #E3E5DB;
  --ld-accent-weak: #E3E5DB;
  --ld-button: #184937;
  --ld-button-hover: #12372A;
  --ld-button-ink: #FFFFFF;

  --ld-amber: #D97336;
  --ld-amber-deep: #C4632B;
  --ld-sage-cta: #E3E5DB;
  --ld-sage-cta-hover: #D7DACD;

  --ld-sidebar-bg: #143C2E;
  --ld-sidebar-text: #F5EFE4;
  --ld-sidebar-muted: rgba(245, 239, 228, 0.80);
  --ld-sidebar-pill-bg: #F5EFE4;
  --ld-sidebar-pill-text: #143C2E;

  --ld-success: #184937;
  --ld-success-soft: rgba(24, 73, 55, 0.11);
  --ld-warning: #9F4B18;
  --ld-warning-soft: rgba(217, 115, 54, 0.14);
  --ld-danger: #9E302A;
  --ld-danger-soft: rgba(158, 48, 42, 0.10);
  --ld-shadow: 0 10px 28px -12px rgba(20, 60, 46, 0.14);
  --ld-radius-sm: 8px;
  --ld-radius-md: 12px;
  --ld-radius-lg: 16px;

  /* Sync legacy v0.6 aliases */
  --ld6-paper: var(--ld-bg-base);
  --ld6-card: var(--ld-bg-card);
  --ld6-hair: var(--ld-border);
  --ld6-hair-strong: var(--ld-border-strong);
  --ld6-ink: var(--ld-text-primary);
  --ld6-ink-2: var(--ld-text-secondary);
  --ld6-ink-3: var(--ld-text-muted);
  --ld6-accent: var(--ld-accent);
  --ld6-accent-weak: var(--ld-accent-soft);
  --ld6-ochre: var(--ld-warning);
  --ld6-btn-bg: var(--ld-button);
  --ld6-btn-ink: var(--ld-button-ink);
  --ld6-danger: var(--ld-danger);
  --ld6-r-card: 14px;
  --ld6-r-ctl: 10px;
}

[data-theme="dark"] {
  --ld-bg-base: #111815;
  --ld-bg-panel: #111815;
  --ld-bg-card: #18231E;
  --ld-bg-card-hover: #1F2D27;
  --ld-bg-elevated: #1E2C26;
  --ld-bg-plot: #141E1A;
  --ld-bg-input: #131C18;
  --ld-border: #2A3B33;
  --ld-border-strong: #3A5146;

  --ld-text-primary: #EDE8DC;
  --ld-text-secondary: #C1CCC4;
  --ld-text-muted: #9EACA2;
  --ld-text-echo: #8E9B92;

  --ld-pine: #143328;
  --ld-pine-deep: #0D231B;
  --ld-accent: #58B89A;
  --ld-accent-hover: #70C8AC;
  --ld-accent-soft: rgba(88, 184, 154, 0.14);
  --ld-accent-weak: rgba(88, 184, 154, 0.14);
  --ld-button: #225E49;
  --ld-button-hover: #2B755B;
  --ld-button-ink: #F7F3EA;

  --ld-amber: #E28A4E;
  --ld-amber-deep: #D2773C;
  --ld-sage-cta: #1E2C26;
  --ld-sage-cta-hover: #263830;

  --ld-sidebar-bg: #132B22;
  --ld-sidebar-text: #EDE8DC;
  --ld-sidebar-muted: rgba(237, 232, 220, 0.78);
  --ld-sidebar-pill-bg: #EDE8DC;
  --ld-sidebar-pill-text: #143C2E;

  --ld-success: #6ECBA8;
  --ld-success-soft: rgba(88, 184, 154, 0.14);
  --ld-warning: #E89B62;
  --ld-warning-soft: rgba(226, 138, 78, 0.14);
  --ld-danger: #F29A94;
  --ld-danger-soft: rgba(242, 154, 148, 0.14);
  --ld-shadow: 0 14px 36px -12px rgba(0, 0, 0, 0.52);

  --ld6-paper: var(--ld-bg-base);
  --ld6-card: var(--ld-bg-card);
  --ld6-hair: var(--ld-border);
  --ld6-hair-strong: var(--ld-border-strong);
  --ld6-ink: var(--ld-text-primary);
  --ld6-ink-2: var(--ld-text-secondary);
  --ld6-ink-3: var(--ld-text-muted);
  --ld6-accent: var(--ld-accent);
  --ld6-accent-weak: var(--ld-accent-soft);
  --ld6-ochre: var(--ld-warning);
  --ld6-btn-bg: var(--ld-button);
  --ld6-btn-ink: var(--ld-button-ink);
  --ld6-danger: var(--ld-danger);
}

/* Base Font Stack & Tabular Numerals */
html,
body,
html[data-theme] body,
.ld-app-shell {
  background-color: var(--ld-bg-base);
  color: var(--ld-text-primary);
  font-family: var(--ld-font-sans);
  font-size: 14.5px;
  line-height: 1.55;
  font-variant-numeric: tabular-nums;
  -webkit-font-smoothing: antialiased;
  overflow-x: clip;
}

code,
pre,
.ld-num,
.ld-error-code,
.ld-ai-issue-code,
.ld-nav-badge,
.ld-chip-count {
  font-family: var(--ld-font-mono);
  font-variant-numeric: tabular-nums;
}

/* Editorial Serif Headings & Display Numerals */
.ld-panel-title,
.ld-main h1,
.ld-card-title,
.ld-planning .ld-card-top h2,
.ld-group-heading,
.ld-modal-title,
.ld-login-card h1,
.ld-hero-title,
.ld-hero-motto,
.ld-metric-number,
.ld-metric-number--display {
  font-family: var(--ld-font-serif);
}

.ld-metric-number,
.ld-metric-number--display,
.ld-wallet-stat-val {
  font-variant-numeric: tabular-nums lining-nums;
}

/* Outer Shell Framing (supports .ld-shell-wrap, .ld-shell-body, and direct .ld-app-shell) */
.ld-shell-wrap {
  max-width: 1380px;
  width: 100%;
  margin: 0 auto;
  padding: 16px 20px 28px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  min-height: 100dvh;
}

.ld-shell-wrap > .ld-app-shell {
  max-width: none;
  margin: 0;
  padding: 0;
  min-height: 0;
  flex: 1;
}

.ld-shell-body {
  display: flex;
  gap: 20px;
  align-items: stretch;
  flex: 1;
  min-width: 0;
}

@media (min-width: 769px) {
  .ld-app-shell {
    max-width: 1380px;
    width: 100%;
    margin: 0 auto;
    padding: 16px 20px 28px;
    min-height: 100dvh;
    display: flex;
    gap: 20px;
    align-items: flex-start;
  }

  .ld-app-shell:has(> .ld-hero-banner) {
    display: grid;
    grid-template-columns: 228px minmax(0, 1fr);
    grid-template-rows: auto minmax(0, 1fr);
    grid-template-areas:
      "hero hero"
      "sidebar main";
    gap: 16px 20px;
    align-items: start;
  }

  .ld-app-shell:has(> .ld-hero-banner) > .ld-hero-banner {
    grid-area: hero;
  }

  .ld-app-shell:has(> .ld-hero-banner) > .ld-sidebar {
    grid-area: sidebar;
  }

  .ld-app-shell:has(> .ld-hero-banner) > #ld-main-region,
  .ld-app-shell:has(> .ld-hero-banner) > .ld-main {
    grid-area: main;
  }

  .ld-app-shell:has(> .ld-shell-body) {
    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  .ld-app-shell:has(#ld-home-minimal) .ld-hero-banner {
    display: none;
  }

  .ld-app-shell:has(#ld-home-minimal) {
    grid-template-rows: minmax(0, 1fr);
    grid-template-areas: "sidebar main";
  }

  .ld-panel-container {
    max-width: 100%;
    padding: 4px 2px 48px;
    gap: 16px;
  }

  .ld-save-receipt {
    margin: 0 0 12px;
  }

  .ld-main > .ld-planning {
    width: 100%;
    margin: 0 0 16px;
  }
}

@media (min-width: 769px) and (max-width: 1099px) {
  .ld-app-shell:has(> .ld-hero-banner) {
    grid-template-columns: 184px minmax(0, 1fr);
    gap: 14px 16px;
  }
}

/* ==========================================================================
   Hero Banner (.ld-hero-banner)
   ========================================================================== */
.ld-hero-banner {
  position: relative;
  width: 100%;
  height: 144px;
  border-radius: 16px;
  border: 1px solid var(--ld-border);
  background: linear-gradient(96deg, #FBF8F1 0%, #F4EFE3 52%, #EFE8D8 100%);
  box-shadow: 0 8px 24px -14px rgba(20, 60, 46, 0.14);
  overflow: hidden;
  display: flex;
  align-items: center;
}

[data-theme="dark"] .ld-hero-banner {
  background: linear-gradient(96deg, #18231E 0%, #141E1A 54%, #111815 100%);
  box-shadow: 0 10px 28px -14px rgba(0, 0, 0, 0.5);
}

.ld-hero-content {
  position: relative;
  z-index: 3;
  display: flex;
  align-items: center;
  gap: 22px;
  padding: 0 28px;
  max-width: 68%;
}

.ld-hero-accent-bar {
  width: 2.5px;
  height: 52px;
  border-radius: 2px;
  background: var(--ld-amber);
  opacity: 0.78;
  flex-shrink: 0;
}

.ld-hero-title-group {
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
}

.ld-hero-title {
  font-size: 36px;
  line-height: 1.08;
  font-weight: 700;
  letter-spacing: 0.04em;
  color: var(--ld-pine);
}

[data-theme="dark"] .ld-hero-title {
  color: var(--ld-text-primary);
}

.ld-hero-subtitle {
  margin-top: 6px;
  font-family: var(--ld-font-sans);
  font-size: 10.5px;
  font-weight: 500;
  letter-spacing: 0.34em;
  text-transform: uppercase;
  color: var(--ld-text-muted);
}

.ld-hero-divider {
  width: 1px;
  height: 52px;
  background: var(--ld-border-strong);
  flex-shrink: 0;
}

.ld-hero-motto-wrap {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.ld-hero-motto {
  margin: 0;
  font-size: 17.5px;
  line-height: 1.42;
  font-weight: 500;
  color: var(--ld-text-primary);
  display: flex;
  flex-direction: column;
}

.ld-hero-motto-arc {
  width: 138px;
  height: 12px;
  color: var(--ld-amber);
  display: block;
  margin-top: -1px;
}

.ld-hero-visual {
  position: absolute;
  inset: 0;
  pointer-events: none;
  overflow: hidden;
}

.ld-hero-orbit {
  position: absolute;
  right: 268px;
  top: -18px;
  width: 176px;
  height: 176px;
  border-radius: 50%;
  border: 1px solid rgba(23, 42, 34, 0.16);
  z-index: 1;
}

[data-theme="dark"] .ld-hero-orbit {
  border-color: rgba(237, 232, 220, 0.16);
}

.ld-hero-sun {
  position: absolute;
  right: 214px;
  top: 8px;
  width: 134px;
  height: 134px;
  border-radius: 50%;
  background: radial-gradient(circle at 38% 35%, #E38446 0%, #D97336 64%, #C4632B 100%);
  z-index: 1;
}

[data-theme="dark"] .ld-hero-sun {
  background: radial-gradient(circle at 38% 35%, #E28A4E 0%, #CC6C33 66%, #A85222 100%);
  opacity: 0.92;
}

.ld-hero-mountain {
  position: absolute;
  right: 0;
  bottom: -2px;
  height: 110%;
  width: auto;
  max-width: 60%;
  object-fit: contain;
  object-position: right bottom;
  z-index: 2;
  pointer-events: none;
}

[data-theme="dark"] .ld-hero-mountain {
  filter: brightness(0.74) contrast(1.06) saturate(0.92);
}

.ld-hero-corner-tag {
  position: absolute;
  top: 14px;
  right: 22px;
  z-index: 3;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  font-family: var(--ld-font-sans);
  font-size: 9.5px;
  line-height: 1.35;
  font-weight: 500;
  letter-spacing: 0.24em;
  color: var(--ld-text-muted);
  pointer-events: none;
}

.ld-hero-corner-tag::after {
  content: "";
  width: 18px;
  height: 1px;
  background: var(--ld-border-strong);
  margin-top: 4px;
}

@media (min-width: 769px) and (max-width: 1099px) {
  .ld-hero-banner {
    height: 128px;
  }
  .ld-hero-content {
    gap: 14px;
    padding: 0 20px;
    max-width: 62%;
  }
  .ld-hero-title {
    font-size: 28px;
  }
  .ld-hero-subtitle {
    font-size: 9.5px;
    letter-spacing: 0.24em;
  }
  .ld-hero-motto {
    font-size: 15px;
  }
  .ld-hero-sun {
    width: 108px;
    height: 108px;
    right: 144px;
  }
  .ld-hero-orbit {
    width: 144px;
    height: 144px;
    right: 184px;
  }
  .ld-hero-mountain {
    max-width: 48%;
  }
}

/* ==========================================================================
   Rounded Forest-Green Sidebar (aside.ld-sidebar)
   ========================================================================== */
.ld-sidebar {
  width: 228px;
  height: auto;
  min-height: calc(100dvh - 196px);
  max-height: calc(100dvh - 32px);
  position: sticky;
  top: 16px;
  padding: 18px 14px 16px;
  border-radius: 16px;
  background: var(--ld-sidebar-bg);
  border: 1px solid rgba(255, 255, 255, 0.08);
  box-shadow: 0 14px 32px -16px rgba(14, 44, 33, 0.44);
  overflow: hidden;
  --ld-text-primary: var(--ld-sidebar-text);
  --ld-text-secondary: var(--ld-sidebar-muted);
  --ld-text-muted: var(--ld-sidebar-muted);
  --ld6-ink: var(--ld-sidebar-text);
  --ld6-ink-2: var(--ld-sidebar-muted);
  --ld6-ink-3: var(--ld-sidebar-muted);
}

[data-theme="dark"] .ld-sidebar {
  border-color: var(--ld-border);
  box-shadow: 0 16px 36px -14px rgba(0, 0, 0, 0.56);
}

@media (min-width: 769px) and (max-width: 1099px) {
  .ld-sidebar {
    width: 184px;
    padding: 16px 10px 14px;
  }
}

.ld-sidebar::before,
.ld-sidebar-orbit {
  content: "";
  position: absolute;
  left: -20px;
  bottom: 24px;
  width: 236px;
  height: 236px;
  border-radius: 50%;
  border: 1px solid rgba(245, 239, 228, 0.14);
  pointer-events: none;
  z-index: 0;
}

.ld-sidebar::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 224px;
  background: url("/assets/media/sidebar-mountain.webp") center bottom / cover no-repeat;
  opacity: 0.92;
  pointer-events: none;
  z-index: 0;
  mask-image: linear-gradient(180deg, transparent 0%, rgba(0, 0, 0, 0.42) 32%, #000 74%);
  -webkit-mask-image: linear-gradient(180deg, transparent 0%, rgba(0, 0, 0, 0.42) 32%, #000 74%);
}

.ld-sidebar:has(.ld-sidebar-atmosphere)::before,
.ld-sidebar:has(.ld-sidebar-atmosphere)::after {
  display: none;
}

.ld-sidebar-atmosphere {
  position: absolute;
  inset: 0;
  pointer-events: none;
  overflow: hidden;
  z-index: 0;
}

.ld-sidebar-mountain-img {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  width: 100%;
  height: 224px;
  object-fit: cover;
  object-position: center bottom;
  opacity: 0.92;
  mask-image: linear-gradient(180deg, transparent 0%, rgba(0, 0, 0, 0.42) 32%, #000 74%);
  -webkit-mask-image: linear-gradient(180deg, transparent 0%, rgba(0, 0, 0, 0.42) 32%, #000 74%);
}

.ld-sidebar-brand,
.ld-nav-list,
.ld-sidebar-footer {
  position: relative;
  z-index: 2;
}

.ld-sidebar-brand {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 2px 6px 14px;
  margin-bottom: 4px;
  border-bottom: 1px solid rgba(245, 239, 228, 0.14);
  color: var(--ld-sidebar-text);
  font-family: var(--ld-font-serif);
  font-size: 17px;
  font-weight: 600;
  letter-spacing: 0.02em;
}

.ld-sidebar-brand-text {
  display: flex;
  flex-direction: column;
  line-height: 1.15;
}

.ld-sidebar-brand-sub {
  font-family: var(--ld-font-sans);
  font-size: 9px;
  font-weight: 500;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--ld-sidebar-muted);
  margin-top: 2px;
}

/* White rounded-square serif L emblem inside sidebar; dark pine L emblem on light surfaces */
.ld-brand-emblem {
  width: 34px;
  height: 34px;
  border-radius: 10px;
  border: 0;
  background: var(--ld-pine);
  color: #FBF8F1;
  font-family: var(--ld-font-serif);
  font-style: italic;
  font-weight: 700;
  font-size: 19px;
  line-height: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: 0 0 auto;
  overflow: hidden;
  box-shadow: 0 2px 6px rgba(14, 44, 33, 0.16);
}

.ld-brand-emblem.is-sm {
  width: 26px;
  height: 26px;
  border-radius: 7px;
  font-size: 15px;
}

.ld-brand-emblem:empty::before {
  content: "L";
  position: static;
  width: auto;
  height: auto;
  background: transparent;
  color: inherit;
}

.ld-brand-emblem::after {
  display: none;
}

.ld-sidebar .ld-brand-emblem {
  background: #FBF8F1;
  color: #143C2E;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.18);
}

[data-theme="dark"] .ld-login-card .ld-brand-emblem,
[data-theme="dark"] .ld-mobile-topbar .ld-brand-emblem {
  background: var(--ld-accent);
  color: #0E1A15;
}

.ld-nav-list {
  margin-top: 10px;
  gap: 4px;
  overflow-y: auto;
}

.ld-nav-btn {
  padding: 9px 12px;
  border-radius: 10px;
  border: 0;
  background: transparent;
  color: var(--ld-sidebar-muted);
  font-size: 14px;
  line-height: 20px;
  font-weight: 500;
}

@media (hover: hover) and (pointer: fine) {
  .ld-nav-btn:hover {
    background: rgba(245, 239, 228, 0.11);
    color: var(--ld-sidebar-text);
  }
}

.ld-nav-btn.is-active {
  background: var(--ld-sidebar-pill-bg);
  color: var(--ld-sidebar-pill-text);
  font-weight: 600;
  box-shadow: 0 3px 10px -3px rgba(0, 0, 0, 0.25);
}

.ld-nav-btn.is-active::before {
  display: none;
}

.ld-nav-badge {
  border-radius: 999px;
  padding: 1px 7px;
  font-size: 11px;
  line-height: 16px;
  background: rgba(245, 239, 228, 0.14);
  color: var(--ld-sidebar-text);
  border: 0;
}

.ld-nav-btn.is-active .ld-nav-badge {
  background: rgba(20, 60, 46, 0.12);
  color: #143C2E;
}

.ld-nav-badge.is-warning {
  background: rgba(217, 115, 54, 0.28);
  color: #FFE0CA;
}

.ld-nav-btn.is-active .ld-nav-badge.is-warning {
  background: rgba(196, 99, 43, 0.16);
  color: #A84A18;
}

/* Protected high-contrast footer over sidebar-mountain.webp */
.ld-sidebar-footer {
  margin: auto -14px -16px;
  padding: 22px 14px 16px;
  border-top: 1px solid rgba(245, 239, 228, 0.14);
  background: linear-gradient(180deg, rgba(16, 48, 37, 0.15) 0%, rgba(14, 42, 32, 0.78) 38%, rgba(12, 36, 27, 0.94) 100%);
  gap: 8px;
}

@media (min-width: 769px) and (max-width: 1099px) {
  .ld-sidebar-footer {
    margin: auto -10px -14px;
    padding: 18px 10px 14px;
  }
}

.ld-sidebar-footer .ld-user-pill {
  background: rgba(12, 35, 27, 0.72);
  backdrop-filter: blur(6px);
  border: 1px solid rgba(245, 239, 228, 0.18);
  border-radius: 10px;
  padding: 7px 10px;
  color: #F5EFE4;
  --ld-text-secondary: #F5EFE4;
}

.ld-sidebar-footer .ld-icon-btn {
  color: rgba(245, 239, 228, 0.92);
  width: 30px;
  height: 30px;
  border-radius: 999px;
  border: 1px solid rgba(245, 239, 228, 0.22);
  background: rgba(245, 239, 228, 0.08);
}

.ld-sidebar-footer .ld6-link {
  color: rgba(245, 239, 228, 0.92);
  padding: 4px 10px;
  border-radius: 999px;
  border: 1px solid rgba(245, 239, 228, 0.20);
  background: rgba(245, 239, 228, 0.06);
  font-size: 12px;
}

@media (hover: hover) and (pointer: fine) {
  .ld-sidebar-footer .ld-icon-btn:hover,
  .ld-sidebar-footer .ld6-link:hover {
    color: #FFFFFF;
    background: rgba(245, 239, 228, 0.14);
  }
}

/* ==========================================================================
   Panel Headers, Editorial Titles & "/" Orange Slash Headings
   ========================================================================== */
.ld-panel-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px 18px;
  padding-bottom: 14px;
  border-bottom: 1px solid var(--ld-border);
  margin-bottom: 6px;
  flex-wrap: wrap;
}

.ld-panel-title-group {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.ld-panel-title,
.ld-main h1 {
  margin: 0;
  font-size: 31px;
  line-height: 1.2;
  font-weight: 700;
  letter-spacing: 0.01em;
  color: var(--ld-text-primary);
  display: inline-flex;
  align-items: baseline;
  gap: 10px;
  flex-wrap: wrap;
}

.ld-panel-title-en {
  font-family: var(--ld-font-serif);
  font-style: italic;
  font-weight: 400;
  font-size: 27px;
  line-height: 1;
  color: var(--ld-text-echo);
  letter-spacing: 0.01em;
  user-select: none;
}

.ld-panel-meta {
  display: flex;
  flex-direction: column;
  gap: 2px;
  font-size: 12.5px;
  line-height: 1.45;
  color: var(--ld-text-muted);
}

.ld-panel-subtitle {
  margin: 0;
  font-size: 13px;
  line-height: 1.45;
  color: var(--ld-text-muted);
}

.ld-mobile-hero-strip {
  display: none;
}

.ld-panel-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}

/* Burnt-amber diagonal "/" prefix on light card titles across ALL pages */
.ld-slash-title,
.ld-card-top > .ld-card-title,
.ld-card-top > div > .ld-card-title,
.ld-planning .ld-card-top > h2,
.ld-login-card h1 {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-weight: 600;
  color: var(--ld-text-primary);
}

.ld-slash-title::before,
.ld-card-top > .ld-card-title::before,
.ld-card-top > div > .ld-card-title::before,
.ld-planning .ld-card-top > h2::before,
.ld-login-card h1::before {
  content: "/";
  color: var(--ld-amber);
  font-family: var(--ld-font-sans);
  font-weight: 500;
  font-size: 0.95em;
  line-height: 1;
  flex-shrink: 0;
}

.ld-slash-mark {
  color: var(--ld-amber);
  font-family: var(--ld-font-sans);
  font-weight: 500;
  flex-shrink: 0;
}

.ld-no-slash::before,
.ld-slash-title:has(.ld-slash-mark)::before,
.ld-card-title:has(.ld-slash-mark)::before,
.ld-trend-card--pinned .ld-trend-card-header .ld-card-title::before,
.ld-trend-card--pinned > .ld-card-top .ld-card-title::before,
#ld-home-trends > .ld-card-top .ld-card-title::before {
  display: none;
}

/* ==========================================================================
   Cards, Pills & Buttons (Warm Parchment / Deep Forest / Soft Sage)
   ========================================================================== */
.ld-card {
  background: var(--ld-bg-card);
  border: 1px solid var(--ld-border);
  border-radius: 14px;
  padding: 18px 20px;
  box-shadow: 0 3px 14px -8px rgba(20, 60, 46, 0.08);
}

[data-theme="dark"] .ld-card {
  box-shadow: 0 6px 20px -10px rgba(0, 0, 0, 0.42);
}

.ld-card-title {
  font-size: 16.5px;
  line-height: 1.35;
  font-weight: 600;
}

.ld-btn {
  border-radius: 999px;
  padding: 6px 15px;
  font-size: 13px;
  line-height: 1.45;
  font-weight: 500;
  border: 1px solid var(--ld-border-strong);
  background: var(--ld-bg-card);
  color: var(--ld-text-primary);
}

@media (hover: hover) and (pointer: fine) {
  .ld-btn:hover:not(:disabled) {
    background: var(--ld-bg-elevated);
    border-color: var(--ld-border-strong);
  }
}

.ld-btn-sm {
  padding: 4px 12px;
  font-size: 12px;
  line-height: 1.4;
}

.ld-btn-pill {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 6px 14px;
  border-radius: 999px;
  border: 1px solid var(--ld-border-strong);
  background: var(--ld-bg-card);
  color: var(--ld-text-primary);
  font-size: 13px;
  line-height: 1.4;
  font-weight: 500;
  cursor: pointer;
  text-decoration: none;
  transition: background-color 120ms ease, border-color 120ms ease, color 120ms ease;
}

.ld-btn-soft {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  padding: 5px 12px;
  border-radius: 999px;
  border: 1px solid var(--ld-border);
  background: var(--ld-bg-elevated);
  color: var(--ld-text-secondary);
  font-size: 12px;
  line-height: 1.35;
  font-weight: 500;
  cursor: pointer;
  text-decoration: none;
  transition: background-color 120ms ease, border-color 120ms ease, color 120ms ease;
}

@media (hover: hover) and (pointer: fine) {
  .ld-btn-pill:hover:not(:disabled) {
    background: var(--ld-bg-elevated);
  }
  .ld-btn-soft:hover:not(:disabled) {
    background: var(--ld-bg-card-hover);
    border-color: var(--ld-border-strong);
    color: var(--ld-text-primary);
  }
}

.ld-btn-primary,
.ld-btn.ld-btn-primary,
.ld-btn-primary:disabled {
  background: var(--ld-button);
  border-color: var(--ld-button);
  color: var(--ld-button-ink);
  font-weight: 600;
}

[data-theme="dark"] .ld-btn-primary,
[data-theme="dark"] .ld-btn.ld-btn-primary {
  border-color: #367B62;
}

@media (hover: hover) and (pointer: fine) {
  .ld-btn-primary:hover:not(:disabled),
  .ld-btn.ld-btn-primary:hover:not(:disabled) {
    background: var(--ld-button-hover);
    border-color: var(--ld-button-hover);
    color: var(--ld-button-ink);
  }
}

.ld-chip-pill {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 2px 10px;
  border-radius: 999px;
  background: var(--ld-bg-elevated);
  border: 1px solid var(--ld-border);
  color: var(--ld-text-secondary);
  font-size: 11.5px;
  line-height: 1.5;
  font-weight: 500;
}

/* Inputs & Selects */
.ld-input,
.ld-select,
.ld-textarea {
  background: var(--ld-bg-input);
  border: 1px solid var(--ld-border-strong);
  border-radius: 10px;
  color: var(--ld-text-primary);
  font-size: 14px;
  line-height: 1.5;
}

.ld-input:focus,
.ld-select:focus,
.ld-textarea:focus {
  border-color: var(--ld-accent);
  box-shadow: 0 0 0 3px var(--ld-accent-soft);
}

/* Module Filter Bar & Tab Group */
.ld-module-filter-bar {
  border-bottom: 1px solid var(--ld-border);
  gap: 18px;
}

.ld-filter-chip.is-active {
  color: var(--ld-text-primary);
  font-weight: 600;
}

.ld-filter-chip.is-active::after {
  background: var(--ld-amber);
  height: 2px;
}

.ld-tab-btn.is-active {
  color: var(--ld-text-primary);
  font-weight: 600;
}

.ld-tab-btn.is-active::after {
  background: var(--ld-accent);
  height: 2px;
}

/* ==========================================================================
   Home Grid & AI Composer Card (.ld-planning)
   ========================================================================== */
.ld-home-grid {
  grid-template-columns: minmax(0, 1.38fr) minmax(320px, 1fr);
  gap: 18px;
  align-items: start;
}

.ld-home-col {
  gap: 16px;
}

.ld-planning {
  position: relative;
  overflow: hidden;
  background: var(--ld-bg-card);
  border: 1px solid var(--ld-border);
  border-radius: 14px;
  padding: 20px 22px !important;
  box-shadow: 0 3px 14px -8px rgba(20, 60, 46, 0.08);
  gap: 12px;
}

.ld-planning > * {
  position: relative;
  z-index: 2;
}

.ld-planning::after {
  content: "";
  position: absolute;
  right: 0;
  bottom: 0;
  width: min(82%, 490px);
  height: 152px;
  background: url("/assets/media/composer-mountain.webp") right bottom / cover no-repeat;
  opacity: 0.72;
  pointer-events: none;
  z-index: 0;
  mask-image: linear-gradient(155deg, transparent 10%, rgba(0, 0, 0, 0.45) 48%, rgba(0, 0, 0, 0.94) 100%);
  -webkit-mask-image: linear-gradient(155deg, transparent 10%, rgba(0, 0, 0, 0.45) 48%, rgba(0, 0, 0, 0.94) 100%);
}

.ld-planning:has(.ld-composer-atmosphere)::after {
  display: none;
}

.ld-composer-atmosphere {
  position: absolute;
  right: 0;
  bottom: 0;
  width: min(82%, 490px);
  height: 152px;
  pointer-events: none;
  z-index: 0;
  overflow: hidden;
}

.ld-composer-mountain-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: right bottom;
  opacity: 0.72;
  mask-image: linear-gradient(155deg, transparent 10%, rgba(0, 0, 0, 0.45) 48%, rgba(0, 0, 0, 0.94) 100%);
  -webkit-mask-image: linear-gradient(155deg, transparent 10%, rgba(0, 0, 0, 0.45) 48%, rgba(0, 0, 0, 0.94) 100%);
}

[data-theme="dark"] .ld-planning::after,
[data-theme="dark"] .ld-composer-mountain-img {
  opacity: 0.34;
  filter: brightness(0.45) contrast(1.08) saturate(0.82);
}

.ld-planning .ld-textarea {
  background: rgba(255, 255, 255, 0.95);
  border: 1px solid var(--ld-border);
  border-radius: 10px;
  padding: 11px 14px;
  min-height: 46px !important;
  box-shadow: inset 0 1px 2px rgba(23, 42, 34, 0.03);
}

[data-theme="dark"] .ld-planning .ld-textarea {
  background: rgba(19, 28, 24, 0.92);
  border-color: var(--ld-border-strong);
}

.ld-planning form button[data-action="open-create-record"] {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 14px;
  border-radius: 999px;
  border: 1px solid var(--ld-border-strong);
  background: rgba(251, 248, 241, 0.94);
  color: var(--ld-text-primary);
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
}

@media (hover: hover) and (pointer: fine) {
  .ld-planning form button[data-action="open-create-record"]:hover {
    background: var(--ld-bg-elevated);
    color: var(--ld-text-primary);
  }
}

[data-theme="dark"] .ld-planning form button[data-action="open-create-record"] {
  background: rgba(24, 35, 30, 0.92);
}

.ld-planning form button[type="submit"] {
  min-width: 84px;
  padding: 7px 18px;
}

/* Home Header & Section Action Pills */
#ld-home-standard .ld-panel-actions .ld6-link,
#ld-home-tasks > .ld-card-top > .ld6-link,
#ld-home-recent > .ld-card-top > .ld6-link,
#ld-minimal-exit-btn {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 5px 13px;
  border-radius: 999px;
  border: 1px solid var(--ld-border-strong);
  background: var(--ld-bg-card);
  color: var(--ld-text-primary);
  font-size: 12.5px;
  font-weight: 500;
}

@media (hover: hover) and (pointer: fine) {
  #ld-home-standard .ld-panel-actions .ld6-link:hover,
  #ld-home-tasks > .ld-card-top > .ld6-link:hover,
  #ld-home-recent > .ld-card-top > .ld6-link:hover,
  #ld-minimal-exit-btn:hover {
    background: var(--ld-bg-elevated);
    color: var(--ld-text-primary);
  }
}

/* Home Today Tasks Row Action Pill */
#ld-home-tasks [data-action="home-task-go-record"],
#ld-home-tasks [data-action="task-complete-manual"] {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  padding: 5px 14px;
  border-radius: 999px;
  background: var(--ld-button);
  border: 1px solid var(--ld-button);
  color: var(--ld-button-ink);
  font-size: 12.5px;
  font-weight: 500;
  white-space: nowrap;
}

@media (hover: hover) and (pointer: fine) {
  #ld-home-tasks [data-action="home-task-go-record"]:hover,
  #ld-home-tasks [data-action="task-complete-manual"]:hover {
    background: var(--ld-button-hover);
    border-color: var(--ld-button-hover);
    color: var(--ld-button-ink);
  }
}

/* Soft Sage Full-Width Report Footer CTA */
.ld-report-banner-cta {
  width: 100%;
  min-height: 46px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 12px 18px;
  border-radius: 14px;
  background: var(--ld-sage-cta);
  border: 1px solid var(--ld-border);
  color: var(--ld-text-primary);
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 120ms ease, border-color 120ms ease;
}

@media (hover: hover) and (pointer: fine) {
  .ld-report-banner-cta:hover {
    background: var(--ld-sage-cta-hover);
    border-color: var(--ld-border-strong);
  }
}

/* ==========================================================================
   Pinned Trends Dark-Header Card (.ld-trend-card--pinned & #ld-home-trends)
   ========================================================================== */
.ld-trend-card--pinned,
#ld-home-trends.ld-card {
  background: var(--ld-pine);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 16px;
  padding: 16px;
  color: #F5EFE4;
  gap: 12px;
  --ld-text-muted: rgba(245, 239, 228, 0.80);
  --ld-text-secondary: rgba(245, 239, 228, 0.86);
}

[data-theme="dark"] .ld-trend-card--pinned,
[data-theme="dark"] #ld-home-trends.ld-card {
  border-color: var(--ld-border);
}

.ld-trend-card--pinned .ld-trend-card-header .ld-card-title,
.ld-trend-card--pinned > .ld-card-top .ld-card-title,
#ld-home-trends > .ld-card-top .ld-card-title {
  color: #FFFFFF;
  font-family: var(--ld-font-serif);
  font-size: 18px;
  font-weight: 600;
}

.ld-trend-card--pinned .ld-trend-card-header .ld-panel-subtitle,
.ld-trend-card--pinned > .ld-card-top .ld-panel-subtitle {
  color: rgba(245, 239, 228, 0.78);
}

.ld-trend-card--pinned .ld-trend-manage-btn,
#ld-home-trends > .ld-card-top > .ld6-link,
#ld-home-trends > .ld-card-top > .ld-btn {
  padding: 5px 12px;
  border-radius: 999px;
  border: 1px solid rgba(245, 239, 228, 0.36);
  background: rgba(255, 255, 255, 0.07);
  color: #F5EFE4;
  font-size: 12px;
  font-weight: 500;
}

@media (hover: hover) and (pointer: fine) {
  .ld-trend-card--pinned .ld-trend-manage-btn:hover,
  #ld-home-trends > .ld-card-top > .ld6-link:hover,
  #ld-home-trends > .ld-card-top > .ld-btn:hover {
    background: rgba(245, 239, 228, 0.16);
    color: #FFFFFF;
  }
}

/* Inner Warm Ivory Trend Box inside Dark-Header Pinned Card */
.ld-trend-inner-card,
#ld-home-trends [data-home-trend-card] {
  background: var(--ld-bg-card);
  color: var(--ld-text-primary);
  border-radius: 12px;
  padding: 14px 16px;
  border: 1px solid var(--ld-border);
  --ld-text-primary: #172A22;
  --ld-text-secondary: #3D5048;
  --ld-text-muted: #5C6760;
  --ld6-ink: #172A22;
  --ld6-ink-2: #3D5048;
  --ld6-ink-3: #5C6760;
}

[data-theme="dark"] .ld-trend-inner-card,
[data-theme="dark"] #ld-home-trends [data-home-trend-card] {
  --ld-text-primary: #EDE8DC;
  --ld-text-secondary: #C1CCC4;
  --ld-text-muted: #9EACA2;
  --ld6-ink: #EDE8DC;
  --ld6-ink-2: #C1CCC4;
  --ld6-ink-3: #9EACA2;
}

#ld-home-trends [data-home-trend-card] + [data-home-trend-card] {
  border-top: 1px solid var(--ld-border) !important;
  padding-top: 14px !important;
}

.ld-trend-inner-title,
#ld-home-trends [data-home-trend-card] .ld-card-title {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-family: var(--ld-font-serif);
  font-size: 15.5px;
  font-weight: 600;
  color: var(--ld-text-primary);
}

.ld-trend-inner-title::before,
#ld-home-trends [data-home-trend-card] .ld-card-title::before {
  content: "";
  width: 2.5px;
  height: 1em;
  border-radius: 2px;
  background: var(--ld-amber);
  flex-shrink: 0;
}

/* Beige Plot Well & Refined SVG Dots */
.ld-trend-chart-wrap {
  background: var(--ld-bg-plot);
  border: 1px solid var(--ld-border);
  border-radius: 10px;
  padding: 12px 12px 10px;
}

.ld-trend-tooltip {
  background: var(--ld-bg-elevated);
  border: 0;
  border-radius: 10px;
  padding: 10px 12px;
  margin-top: 10px;
  color: var(--ld-text-primary);
}

#ld-home-trends [data-home-trend-card] .ld6-link,
.ld-trend-inner-card .ld6-link {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 4px 11px;
  border-radius: 999px;
  border: 1px solid var(--ld-border);
  background: var(--ld-bg-elevated);
  color: var(--ld-text-primary);
  font-size: 12px;
  font-weight: 500;
}

#ld-home-trends .ld-trend-tooltip .ld6-link,
.ld-trend-inner-card .ld-trend-tooltip .ld6-link {
  background: var(--ld-bg-card);
  border-color: var(--ld-border-strong);
}

@media (hover: hover) and (pointer: fine) {
  #ld-home-trends [data-home-trend-card] .ld6-link:hover,
  .ld-trend-inner-card .ld6-link:hover {
    background: var(--ld-bg-card-hover);
    border-color: var(--ld-border-strong);
    color: var(--ld-text-primary);
  }
}

.ld-trend-point.is-null circle.ld-trend-null-dot {
  fill: var(--ld-bg-plot);
  stroke: var(--ld-text-muted);
  stroke-width: 1.4;
  stroke-dasharray: 2 2;
}

.ld-trend-point.is-selected circle.ld-trend-active-dot {
  fill: var(--ld-amber);
  stroke: var(--ld-bg-card);
  stroke-width: 1.6;
}

/* ==========================================================================
   Personal Metric KPI Card & Ascending Sage Stairs (.ld-metric-kpi-card)
   ========================================================================== */
.ld-metric-kpi-card {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.ld-metric-kpi-tags {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}

.ld-metric-kpi-sample {
  margin-left: auto;
  font-size: 12px;
  color: var(--ld-text-muted);
}

.ld-metric-kpi-row {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
}

.ld-metric-kpi-left {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.ld-metric-kpi-name {
  font-size: 14px;
  font-weight: 500;
  color: var(--ld-text-secondary);
}

.ld-metric-number,
.ld-metric-number--display {
  font-size: 38px;
  line-height: 1.04;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: var(--ld-text-primary);
}

.ld-metric-stairs {
  width: 98px;
  height: 62px;
  display: flex;
  align-items: flex-end;
  gap: 6px;
  flex-shrink: 0;
}

.ld-metric-stair-bar {
  flex: 1;
  height: var(--ld-stair-h, 50%);
  border-radius: 5px 5px 2px 2px;
  background: linear-gradient(180deg, rgba(164, 182, 164, 0.72) 0%, rgba(164, 182, 164, 0.16) 100%);
  transition: height 180ms ease, opacity 180ms ease;
}

.ld-metric-stair-bar.is-active {
  background: linear-gradient(180deg, rgba(24, 73, 55, 0.68) 0%, rgba(24, 73, 55, 0.18) 100%);
}

[data-theme="dark"] .ld-metric-stair-bar {
  background: linear-gradient(180deg, rgba(88, 184, 154, 0.42) 0%, rgba(88, 184, 154, 0.08) 100%);
}

[data-theme="dark"] .ld-metric-stair-bar.is-active {
  background: linear-gradient(180deg, rgba(88, 184, 154, 0.78) 0%, rgba(88, 184, 154, 0.18) 100%);
}

.ld-metric-kpi-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  padding-top: 6px;
}

.ld-metric-kpi-actions > * {
  flex: 1 1 auto;
}

/* ==========================================================================
   Subpages, Login, Minimal Mode, Tables & Modals Harmonization
   ========================================================================== */
.ld-login-screen {
  background:
    radial-gradient(circle at 86% 14%, rgba(217, 115, 54, 0.11), transparent 36%),
    radial-gradient(circle at 12% 88%, rgba(20, 60, 46, 0.08), transparent 42%),
    var(--ld-bg-base);
}

[data-theme="dark"] .ld-login-screen {
  background:
    radial-gradient(circle at 86% 14%, rgba(226, 138, 78, 0.10), transparent 36%),
    radial-gradient(circle at 12% 88%, rgba(88, 184, 154, 0.08), transparent 42%),
    var(--ld-bg-base);
}

.ld-login-card {
  background: var(--ld-bg-card);
  border: 1px solid var(--ld-border);
  border-radius: 16px;
  padding: 30px 26px;
  box-shadow: var(--ld-shadow);
}

.ld-login-card .ld-icon-btn {
  width: 36px;
  height: 36px;
  border-radius: 999px;
  border: 1px solid var(--ld-border-strong);
  background: var(--ld-bg-elevated);
  color: var(--ld-text-primary);
}

@media (hover: hover) and (pointer: fine) {
  .ld-login-card .ld-icon-btn:hover {
    background: var(--ld-bg-card-hover);
    border-color: var(--ld-text-muted);
  }
}

/* Unified collapsible <details> cards (tasks filters, templates, settings, reports) */
details.ld-card,
details.ld-report-details {
  display: block;
  padding: 14px 18px;
}

details.ld-card > summary,
details.ld-report-details > summary {
  list-style: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 0;
  margin: 0;
  min-height: 24px;
  font-family: var(--ld-font-serif);
  font-size: 16px;
  line-height: 1.35;
  font-weight: 600;
  color: var(--ld-text-primary);
}

details.ld-card > summary::marker,
details.ld-card > summary::-webkit-details-marker,
details.ld-report-details > summary::marker,
details.ld-report-details > summary::-webkit-details-marker {
  display: none;
  content: "";
}

details.ld-card > summary:not(:has(.ld-slash-title))::before,
details.ld-report-details > summary:not(:has(.ld-slash-title))::before {
  content: "/";
  color: var(--ld-amber);
  font-family: var(--ld-font-sans);
  font-weight: 500;
  flex-shrink: 0;
}

details.ld-card > summary > span:first-child,
details.ld-report-details > summary > span:first-child {
  margin-right: auto;
}

details.ld-card > summary::after,
details.ld-report-details > summary::after {
  content: "›";
  margin-left: auto;
  color: var(--ld-text-muted);
  font-family: var(--ld-font-sans);
  font-size: 17px;
  line-height: 1;
  transition: transform var(--ld6-dur, 120ms) var(--ld6-ease, cubic-bezier(0.25, 1, 0.5, 1));
}

details.ld-card > summary:has(> span:nth-child(2))::after,
details.ld-report-details > summary:has(> span:nth-child(2))::after {
  margin-left: 6px;
}

details.ld-card[open] > summary,
details.ld-report-details[open] > summary {
  margin-bottom: 10px;
}

details.ld-card[open] > summary::after,
details.ld-report-details[open] > summary::after {
  transform: rotate(90deg);
}

.ld-report-narrative {
  max-width: none;
  width: 100%;
}

.ld-table thead th {
  background: var(--ld-bg-elevated);
  color: var(--ld-text-secondary);
  border-bottom: 1px solid var(--ld-border-strong);
}

.ld-table th:first-child {
  border-top-left-radius: 8px;
}

.ld-table th:last-child {
  border-top-right-radius: 8px;
}

.ld-modal {
  background: var(--ld-bg-card);
  border-color: var(--ld-border-strong);
}

@media (min-width: 769px) {
  .ld-modal-backdrop {
    background: rgba(20, 42, 33, 0.28);
  }
  [data-theme="dark"] .ld-modal-backdrop {
    background: rgba(6, 12, 9, 0.58);
  }
}

.ld-modal-header {
  background: var(--ld-bg-card);
  border-bottom: 1px solid var(--ld-border);
}

.ld-modal-footer {
  background: var(--ld-bg-elevated);
  border-top: 1px solid var(--ld-border);
}

/* Fallback padding for un-wrapped modal fragments */
.ld-modal > h2 {
  margin: 0;
  padding: 16px 22px 10px;
  font-size: 19px;
}

.ld-modal > .ld-btn,
.ld-modal > section {
  margin: 0 22px 12px;
}

/* ==========================================================================
   Mobile Responsive Polishing (<= 768px down to 360px)
   ========================================================================== */
@media (max-width: 768px) {
  .ld-shell-wrap {
    padding: 0;
    gap: 0;
  }

  .ld-app-shell {
    flex-direction: column;
    padding: 0;
    gap: 0;
    max-width: 100%;
  }

  .ld-sidebar {
    display: none;
  }

  .ld-mobile-topbar {
    display: flex;
    padding: 8px 14px;
    background: var(--ld-bg-base);
    border-bottom: 1px solid var(--ld-border);
  }

  .ld-mobile-topbar .ld-icon-btn {
    min-width: 44px;
    min-height: 44px;
  }

  /* Compact editorial mobile banner on <= 768px (zero overflow at 360px) */
  .ld-hero-banner {
    width: calc(100% - 24px);
    margin: 10px 12px 0;
    height: auto;
    min-height: 66px;
    border-radius: 12px;
    padding: 10px 14px;
  }

  .ld-hero-content {
    max-width: 78%;
    padding: 0;
    gap: 10px;
  }

  .ld-hero-accent-bar {
    height: 32px;
  }

  .ld-hero-title {
    font-size: 21px;
  }

  .ld-hero-subtitle {
    margin-top: 3px;
    font-size: 9px;
    letter-spacing: 0.2em;
  }

  .ld-hero-divider,
  .ld-hero-motto-wrap,
  .ld-hero-corner-tag,
  .ld-hero-orbit {
    display: none;
  }

  .ld-hero-sun {
    width: 62px;
    height: 62px;
    right: 26px;
    top: 6px;
    opacity: 0.85;
    z-index: 1;
  }

  .ld-hero-mountain {
    height: 104%;
    max-width: 50%;
    opacity: 0.94;
    z-index: 2;
    object-fit: cover;
    object-position: right bottom;
  }

  .ld-app-shell:has(.ld-mobile-hero-strip) .ld-hero-banner {
    display: none;
  }

  .ld-mobile-hero-strip {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    margin: 10px 12px 0;
    padding: 10px 14px;
    border-radius: 12px;
    border: 1px solid var(--ld-border);
    background: var(--ld-bg-card);
  }

  .ld-main {
    padding-bottom: calc(96px + env(safe-area-inset-bottom, 0px));
  }

  .ld-panel-container {
    padding: 12px 12px 24px;
    gap: 14px;
  }

  .ld-panel-title,
  .ld-main h1 {
    font-size: 26px;
  }

  .ld-panel-title-en {
    font-size: 22px;
  }

  .ld-card,
  .ld-planning {
    padding: 14px 16px !important;
  }

  details.ld-card,
  details.ld-report-details {
    padding: 12px 16px !important;
  }

  details.ld-card > summary,
  details.ld-report-details > summary {
    min-height: 36px;
    font-size: 15px;
  }

  .ld-modal-header .ld-btn-sm {
    min-height: 36px;
    min-width: auto;
    width: auto;
    height: auto;
    padding: 7px 14px;
    border-radius: 999px;
  }

  .ld-row-task {
    grid-template-columns: minmax(0, 1fr) auto auto auto;
    gap: 8px 8px;
  }

  .ld-row-task > .ld-row-task-main {
    grid-column: 1 / -1;
  }

  .ld-row-task > span:empty {
    display: none;
  }

  .ld-row-task > .ld-badge {
    justify-self: start;
  }

  .ld-row-task > .ld-num {
    justify-self: start;
  }

  .ld-row-task > div:has(> button),
  .ld-row-task > .ld-task-more {
    justify-self: end;
  }

  .ld-row-task > .ld-task-more > summary {
    min-height: 36px;
    min-width: 36px;
    padding: 5px 10px;
  }

  .ld-trend-card--pinned,
  #ld-home-trends.ld-card {
    padding: 12px !important;
  }

  .ld-mobile-dock {
    height: calc(60px + env(safe-area-inset-bottom, 0px));
    padding: 4px 6px calc(4px + env(safe-area-inset-bottom, 0px));
    background: var(--ld-bg-card);
    border-top: 1px solid var(--ld-border);
    box-shadow: 0 -6px 20px -12px rgba(20, 60, 46, 0.16);
  }

  .ld-dock-btn {
    min-height: 44px;
    border-radius: 10px;
    color: var(--ld-text-muted);
    gap: 3px;
  }

  .ld-dock-btn.is-active {
    color: var(--ld-accent);
    background: var(--ld-accent-soft);
    font-weight: 600;
  }

  .ld-metric-number,
  .ld-metric-number--display {
    font-size: 32px;
  }

  .ld-metric-stairs {
    width: 78px;
    height: 50px;
    gap: 4px;
  }
}

@media (max-width: 520px) {
  .ld-panel-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }

  .ld-panel-meta {
    text-align: left;
    align-items: flex-start;
  }
}

/* Reduced motion preservation */
[data-reduced-motion="true"] .ld-btn,
[data-reduced-motion="true"] .ld-btn-pill,
[data-reduced-motion="true"] .ld-btn-soft,
[data-reduced-motion="true"] .ld-report-banner-cta,
[data-reduced-motion="true"] .ld-metric-stair-bar,
[data-reduced-motion="true"] .ld6-link,
[data-reduced-motion="true"] .ld-nav-btn,
[data-reduced-motion="true"] .ld-filter-chip,
[data-reduced-motion="true"] .ld-tab-btn,
[data-reduced-motion="true"] .ld-icon-btn,
[data-reduced-motion="true"] .ld-card {
  transition-property: color, background-color, border-color, opacity !important;
  transition-duration: var(--ld6-dur, 120ms) !important;
  transform: none !important;
}

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    scroll-behavior: auto !important;
    animation-duration: 0.01ms !important;
  }
  .ld-btn:active:not(:disabled),
  .ld-trend-point:hover {
    transform: none;
  }
}
`;
