import {
  BOTANICAL_EDITORIAL_MEDIA,
  MODULE_COLORS,
  MODULE_ICON_LABELS,
  PANEL_TITLE_EN,
  type ModuleColorName,
  type ModuleIconName
} from './tokens.js';

export function escapeHtml(value: unknown): string {
  if (value === null || value === undefined) return '';
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

const ICON_SVG_PATHS: Record<string, string> = {
  home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20h14V9.5"/><path d="M9.5 20v-6h5v6"/>',
  chart: '<path d="M3 3v18h18"/><path d="m7 14 4-4 3 3 5-6"/>',
  report: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><line x1="8" x2="16" y1="13" y2="13"/><line x1="8" x2="13" y1="17" y2="17"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.08a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51h.08a1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.08a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
  moon: '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
  book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
  dumbbell: '<path d="m6.5 6.5 11 11"/><path d="m21 21-1-1"/><path d="m3 3 1 1"/><path d="m18 22 4-4"/><path d="m2 6 4-4"/><path d="m3 10 7-7"/><path d="m14 21 7-7"/>',
  wallet: '<path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"/><path d="M3 5v14a2 2 0 0 0 2 2h16v-5"/><path d="M18 12a2 2 0 0 0 0 4h4v-4Z"/>',
  sparkles: '<path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3L12 3Z"/><path d="M5 3v4"/><path d="M3 5h4"/>',
  trophy: '<path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>',
  flag: '<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" x2="4" y1="22" y2="15"/>',
  leaf: '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>',
  music: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
  chat: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
  star: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
  'chevron-right': '<path d="m9.5 6 6 6-6 6"/>',
  'chevron-down': '<path d="m6 9.5 6 6 6-6"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4"/><path d="M8 2v4"/><path d="M3 10h18"/>',
  'check-square': '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="m9 12 2 2 4-4"/>',
  'file-text': '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h8"/><path d="M8 17h5"/>',
  'trending-up': '<path d="m22 7-8.5 8.5-5-5L2 17"/><path d="M16 7h6v6"/>',
  'bar-chart': '<path d="M6 20v-7"/><path d="M12 20V7"/><path d="M18 20v-4"/>',
  zap: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
  user: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  send: '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
  edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4Z"/>',
  play: '<polygon points="6 4 20 12 6 20 6 4"/>',
  'arrow-right': '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  'log-out': '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/>'
};

export function renderIcon(icon: string, size = 16): string {
  const path = ICON_SVG_PATHS[icon] ?? ICON_SVG_PATHS.star;
  const label = MODULE_ICON_LABELS[(icon as ModuleIconName)] ?? icon;
  return `<svg class="ld-icon" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" data-icon="${escapeHtml(label)}">${path}</svg>`;
}

export interface ModuleVisual {
  id: string;
  name: string;
  icon: string;
  color: string;
  status?: string;
}

export function renderModuleBadge(mod: ModuleVisual | undefined, compact = false): string {
  if (!mod) {
    return `<span class="ld-module-badge ld-color-slate"><span class="ld-module-dot" aria-hidden="true"></span><span>未知模块</span></span>`;
  }
  const colorKey: ModuleColorName = (mod.color as ModuleColorName) in MODULE_COLORS ? (mod.color as ModuleColorName) : 'slate';
  const statusSuffix = mod.status && mod.status !== 'enabled'
    ? `<span class="ld-module-status-tag">(${mod.status === 'archived' ? '已归档' : '已停用'})</span>`
    : '';
  return `<span class="ld-module-badge ld-color-${colorKey}${compact ? ' is-compact' : ''}" data-module-id="${escapeHtml(mod.id)}"><span class="ld-module-dot" aria-hidden="true"></span><span>${escapeHtml(mod.name)}</span>${statusSuffix}</span>`;
}

export function renderModuleFilterBar(
  modules: ModuleVisual[],
  activeModuleId: string | null,
  countsByModule?: Record<string, number>,
  includeInactive = false
): string {
  const visibleModules = includeInactive
    ? modules
    : modules.filter(m => !m.status || m.status === 'enabled' || m.id === activeModuleId);
  const totalCount = countsByModule
    ? Object.values(countsByModule).reduce((a, b) => a + b, 0)
    : null;

  const allBtn = `<button type="button" class="ld-filter-chip ${activeModuleId === null ? 'is-active' : ''}" role="tab" aria-selected="${activeModuleId === null}" data-action="filter-module" data-module-id="">
    <span>全部</span>
    ${totalCount !== null ? `<span class="ld-chip-count">${totalCount}</span>` : ''}
  </button>`;

  const modBtns = visibleModules
    .map(m => {
      const colorKey: ModuleColorName = (m.color as ModuleColorName) in MODULE_COLORS ? (m.color as ModuleColorName) : 'slate';
      const active = activeModuleId === m.id;
      const count = countsByModule ? (countsByModule[m.id] ?? 0) : null;
      return `<button type="button" class="ld-filter-chip ld-chip-${colorKey} ${active ? 'is-active' : ''}" role="tab" aria-selected="${active}" data-action="filter-module" data-module-id="${escapeHtml(m.id)}">
        <span>${escapeHtml(m.name)}</span>
        ${m.status && m.status !== 'enabled' ? `<span class="ld-chip-state">${m.status === 'archived' ? '归档' : '停用'}</span>` : ''}
        ${count !== null ? `<span class="ld-chip-count">${count}</span>` : ''}
      </button>`;
    })
    .join('');

  return `<div class="ld-module-filter-bar" role="tablist" aria-label="按模块筛选">${allBtn}${modBtns}</div>`;
}

export interface EmptyStateOptions {
  icon?: ModuleIconName;
  title: string;
  description: string;
  primaryActionLabel?: string;
  primaryActionData?: string;
  secondaryActionLabel?: string;
  secondaryActionData?: string;
}

export function renderEmptyState(opts: EmptyStateOptions): string {
  return `<div class="ld-empty-state">
    <div class="ld-empty-icon">${renderIcon(opts.icon ?? 'sparkles', 28)}</div>
    <h3 class="ld-empty-title">${escapeHtml(opts.title)}</h3>
    <p class="ld-empty-desc">${escapeHtml(opts.description)}</p>
    <div class="ld-empty-actions">
      ${opts.primaryActionLabel ? `<button type="button" class="ld-btn ld-btn-primary" ${opts.primaryActionData ?? ''}>${escapeHtml(opts.primaryActionLabel)}</button>` : ''}
      ${opts.secondaryActionLabel ? `<button type="button" class="ld-btn ld-btn-secondary" ${opts.secondaryActionData ?? ''}>${escapeHtml(opts.secondaryActionLabel)}</button>` : ''}
    </div>
  </div>`;
}

export interface ErrorBannerOptions {
  code?: string;
  message: string;
  requestId?: string;
  retryAction?: string;
}

export function renderErrorBanner(opts: ErrorBannerOptions): string {
  return `<div class="ld-error-banner" role="alert">
    <div class="ld-error-content">
      <span class="ld-error-code">${escapeHtml(opts.code ?? 'ERROR')}</span>
      <span class="ld-error-msg">${escapeHtml(opts.message)}</span>
      ${opts.requestId ? `<span class="ld-error-req">请求 ID: ${escapeHtml(opts.requestId)}</span>` : ''}
    </div>
    ${opts.retryAction ? `<button type="button" class="ld-btn ld-btn-sm ld-btn-secondary" data-action="${escapeHtml(opts.retryAction)}">重试</button>` : ''}
  </div>`;
}

export interface StaticAvatarSlotOptions {
  characterId?: string;
  nickname?: string;
  actionId?: string;
  reducedMotion?: boolean;
  modelAssetRef?: string | null;
}

export function renderStaticAvatarSlot(opts: StaticAvatarSlotOptions = {}): string {
  const charId = opts.characterId || 'local-character';
  const actionId = opts.reducedMotion ? 'idle' : opts.actionId || 'idle';
  return `<div class="ld-card ld-avatar-static-slot" id="ld-home-avatar-slot" data-home-section="avatar" data-avatar-renderer="static" data-character-id="${escapeHtml(charId)}" data-action-id="${escapeHtml(actionId)}" data-reduced-motion="${String(Boolean(opts.reducedMotion))}" data-model-asset-ref="null">
    <div class="ld-card-top">
      <div>
        <h3 class="ld-card-title">个人形象槽位（静态占位）</h3>
        <p class="ld-panel-subtitle">AvatarRendererPort 已挂载静态回退 · model_asset_ref = null</p>
      </div>
      <span class="ld-badge">3D 渲染未开放</span>
    </div>
    <div class="ld-avatar-figure" aria-label="个人形象静态占位">
      <div class="ld-avatar-emblem">${renderIcon('sparkles', 28)}</div>
      <div class="ld-avatar-caption">
        <strong>${escapeHtml(opts.nickname || '本地角色')}</strong>
        <span>动作状态：<code>${escapeHtml(actionId)}</code> · 零外部模型下载</span>
      </div>
    </div>
    <div class="ld-card-meta">
      <span>3D 模型、动作编辑与代币商城兑换将在后续版本开放；当前不加载外部 3D 引擎或模型资源。</span>
    </div>
  </div>`;
}

// ---------------------------------------------------------------------------
// Botanical Alpine Editorial Helpers
// ---------------------------------------------------------------------------

export interface HeroBannerOptions {
  title?: string;
  subtitle?: string;
  mottoLines?: readonly string[];
  imageSrc?: string;
  cornerTag?: readonly [string, string];
  compact?: boolean;
  className?: string;
}

/** Renders the full-width top Botanical Alpine Editorial hero banner. */
export function renderHeroBanner(options: HeroBannerOptions = {}): string {
  const title = options.title ?? '人生面板';
  const subtitle = options.subtitle ?? 'LIFE DASHBOARD';
  const mottoLines = options.mottoLines ?? ['把每一次练习变成', '看得见的进度'];
  const imageSrc = options.imageSrc ?? BOTANICAL_EDITORIAL_MEDIA.heroMountain;
  const cornerTag = options.cornerTag ?? ['LIFE', 'DASHBOARD'];
  const cls = ['ld-hero-banner', options.compact ? 'is-compact' : '', options.className ?? '']
    .filter(Boolean)
    .join(' ');

  return `<header class="${escapeHtml(cls)}" aria-label="${escapeHtml(title)}品牌横幅">
    <div class="ld-hero-visual" aria-hidden="true">
      <div class="ld-hero-orbit"></div>
      <div class="ld-hero-sun"></div>
      <img class="ld-hero-mountain" src="${escapeHtml(imageSrc)}" alt="" loading="eager" decoding="async" />
    </div>
    <div class="ld-hero-content">
      <span class="ld-hero-accent-bar" aria-hidden="true"></span>
      <div class="ld-hero-title-group">
        <span class="ld-hero-title">${escapeHtml(title)}</span>
        <span class="ld-hero-subtitle">${escapeHtml(subtitle)}</span>
      </div>
      <span class="ld-hero-divider" aria-hidden="true"></span>
      <div class="ld-hero-motto-wrap">
        <p class="ld-hero-motto">${mottoLines.map(line => `<span>${escapeHtml(line)}</span>`).join('')}</p>
        <svg class="ld-hero-motto-arc" viewBox="0 0 144 14" fill="none" aria-hidden="true">
          <path d="M2 11.5C46 9.5 96 6.2 141 2" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
        </svg>
      </div>
    </div>
    <div class="ld-hero-corner-tag" aria-hidden="true">
      <span>${escapeHtml(cornerTag[0])}</span>
      <span>${escapeHtml(cornerTag[1])}</span>
    </div>
  </header>`;
}

export interface PanelTitleOptions {
  tag?: 'h1' | 'h2';
  id?: string;
  className?: string;
}

/** Renders a serif Chinese panel heading with a muted italic English echo. */
export function renderPanelTitle(
  title: string,
  enSubtitle?: string,
  options: PanelTitleOptions = {}
): string {
  const tag = options.tag === 'h2' ? 'h2' : 'h1';
  const en = enSubtitle ?? PANEL_TITLE_EN[title] ?? '';
  const cls = ['ld-panel-title', options.className ?? ''].filter(Boolean).join(' ');
  const idAttr = options.id ? ` id="${escapeHtml(options.id)}"` : '';
  return `<${tag} class="${escapeHtml(cls)}"${idAttr}><span class="ld-panel-title-zh">${escapeHtml(title)}</span>${
    en ? `<span class="ld-panel-title-en" aria-hidden="true">${escapeHtml(en)}</span>` : ''
  }</${tag}>`;
}

export interface SlashTitleOptions {
  tag?: 'h2' | 'h3' | 'h4';
  id?: string;
  className?: string;
}

/** Renders a light-card heading styled with the burnt-amber `/` marker. */
export function renderSlashTitle(title: string, options: SlashTitleOptions = {}): string {
  const tag = options.tag ?? 'h3';
  const cls = ['ld-card-title', 'ld-slash-title', options.className ?? ''].filter(Boolean).join(' ');
  const idAttr = options.id ? ` id="${escapeHtml(options.id)}"` : '';
  return `<${tag} class="${escapeHtml(cls)}"${idAttr}>${escapeHtml(title)}</${tag}>`;
}

export interface MetricStairsOptions {
  activeFromIndex?: number;
  className?: string;
  ariaLabel?: string;
}

const DEFAULT_STAIR_RATIOS = [0.24, 0.4, 0.58, 0.78, 0.98];

/** Renders the ascending 5-bar sage-green stair graphic for metric KPI cards. */
export function renderMetricStairs(
  values?: readonly number[],
  options: MetricStairsOptions = {}
): string {
  let ratios = DEFAULT_STAIR_RATIOS;
  if (values && values.length > 0) {
    const sliced = values.slice(-5);
    const padded =
      sliced.length < 5
        ? [...Array<number>(5 - sliced.length).fill(0), ...sliced]
        : sliced;
    const maxVal = Math.max(...padded.map(v => (Number.isFinite(v) ? Math.abs(v) : 0)), 0);
    if (maxVal > 0) {
      ratios = padded.map((v, idx) => {
        const norm = Number.isFinite(v) && v > 0 ? v / maxVal : 0;
        const floor = DEFAULT_STAIR_RATIOS[idx] * 0.45;
        return Math.max(floor, Math.min(1, norm));
      });
    }
  }
  const activeFrom =
    typeof options.activeFromIndex === 'number' ? options.activeFromIndex : Number.POSITIVE_INFINITY;
  const cls = ['ld-metric-stairs', options.className ?? ''].filter(Boolean).join(' ');
  const ariaAttrs = options.ariaLabel
    ? `role="img" aria-label="${escapeHtml(options.ariaLabel)}"`
    : 'aria-hidden="true"';

  return `<div class="${escapeHtml(cls)}" ${ariaAttrs}>${ratios
    .map((r, idx) => {
      const pct = Math.max(18, Math.min(100, Math.round(r * 100)));
      const activeCls = idx >= activeFrom ? ' is-active' : '';
      return `<span class="ld-metric-stair-bar${activeCls}" style="--ld-stair-h:${pct}%;"></span>`;
    })
    .join('')}</div>`;
}

/** Renders the pointer-events-none misty alpine layer inside the dark pine sidebar. */
export function renderSidebarAtmosphere(
  imageSrc: string = BOTANICAL_EDITORIAL_MEDIA.sidebarMountain
): string {
  return `<div class="ld-sidebar-atmosphere" aria-hidden="true">
    <div class="ld-sidebar-orbit"></div>
    <img class="ld-sidebar-mountain-img" src="${escapeHtml(imageSrc)}" alt="" loading="lazy" decoding="async" />
  </div>`;
}

/** Renders the pointer-events-none misty conifer layer in the bottom-right of the AI composer card. */
export function renderComposerAtmosphere(
  imageSrc: string = BOTANICAL_EDITORIAL_MEDIA.composerMountain
): string {
  return `<div class="ld-composer-atmosphere" aria-hidden="true">
    <img class="ld-composer-mountain-img" src="${escapeHtml(imageSrc)}" alt="" loading="lazy" decoding="async" />
  </div>`;
}

export interface ReportBannerCtaOptions {
  route?: string;
  action?: string;
  className?: string;
}

/** Renders the full-width soft sage CTA footer bar for navigating to Reports. */
export function renderReportBannerCta(
  label = '查看报告',
  options: ReportBannerCtaOptions = {}
): string {
  const route = options.route ?? '/reports';
  const action = options.action ?? 'nav-route';
  const cls = ['ld-report-banner-cta', options.className ?? ''].filter(Boolean).join(' ');
  return `<button type="button" class="${escapeHtml(cls)}" data-action="${escapeHtml(action)}" data-route="${escapeHtml(route)}">
    <span>${escapeHtml(label)}</span>
    ${renderIcon('arrow-right', 15)}
  </button>`;
}
