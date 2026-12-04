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

.ld-nav-btn:hover {
  background: var(--ld-bg-card);
  color: var(--ld-text-primary);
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
  transition: all 0.15s ease;
}

.ld-filter-chip:hover {
  border-color: var(--ld-border-strong);
  color: var(--ld-text-primary);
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
  transition: border-color 0.15s ease, transform 0.15s ease;
}

.ld-card:hover {
  border-color: var(--ld-border-strong);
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
  background: linear-gradient(90deg, #3b82f6, #10b981);
  border-radius: 999px;
  transition: width 0.25s ease;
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
  transition: all 0.15s ease;
  text-decoration: none;
}

.ld-btn:hover:not(:disabled) {
  border-color: var(--ld-border-strong);
  background: var(--ld-bg-card-hover);
}

.ld-btn:disabled {
  opacity: 0.55;
  cursor: not-allowed;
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
  transition: r 0.12s ease;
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

.ld-nav-btn:hover {
  background: var(--ld-bg-elevated);
  color: var(--ld-text-primary);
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

.ld-btn:hover:not(:disabled) {
  background: var(--ld-bg-card-hover);
  border-color: var(--ld-text-muted);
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

.ld-recent-row:hover {
  background: var(--ld-bg-card-hover);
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

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    scroll-behavior: auto !important;
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
`;
