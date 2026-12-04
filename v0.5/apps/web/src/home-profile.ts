import {planning} from './planning-ui.js';
import {
  COMPLETION_MODE_META,
  escapeHtml,
  FIELD_TYPE_META,
  METRIC_AGGREGATION_META,
  METRIC_WINDOW_META,
  renderEmptyState,
  renderErrorBanner,
  renderIcon,
  renderMetricStairs,
  renderModuleBadge,
  renderPanelTitle,
  renderReportBannerCta,
  renderSlashTitle,
  renderStaticAvatarSlot,
  SUBMISSION_STATE_META,
  TASK_CATEGORY_META,
  TASK_STATUS_META
} from '../../../packages/ui/src/index.js';
import {
  isTaskOrTemplatePinned,
  renderColorSwatchBadge,
  renderMetricTrendSection,
  renderPanelAiContextBar,
  renderPeriodicTaskStatus,
  renderTaskRewardPill,
  renderWalletSummaryCard
} from './phase2-views.js';
import type { AppState } from './state.js';
import {
  buildConfigDraftKey,
  getPendingConfigMutation,
  getStorageIssue,
  loadAiDraft
} from './storage.js';
import type {
  AiDraftScope,
  BootstrapData,
  HomeAchievementRow,
  HomeData,
  HomePreferencesData,
  HomeWarning,
  MetricRow,
  ModuleRow,
  ProfileData,
  TaskRow
} from './types.js';

function findModule(data: BootstrapData | null, id: string): ModuleRow | undefined {
  return data?.modules.find(m => m.id === id);
}

export function formatHomeTime(iso: string | null | undefined): string {
  if (!iso) return '—';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return String(iso);
  return d.toLocaleString('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit'
  });
}

export function getTodayInZone(timezone: string, now = new Date()): string {
  try {
    const parts = new Intl.DateTimeFormat('en-CA', {
      timeZone: timezone,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    }).formatToParts(now);
    const y = parts.find(p => p.type === 'year')?.value;
    const m = parts.find(p => p.type === 'month')?.value;
    const d = parts.find(p => p.type === 'day')?.value;
    if (y && m && d) return `${y}-${m}-${d}`;
  } catch {
    // Fallback to local date
  }
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

export function formatChineseMonthDayWeekday(timezone: string, now = new Date()): string {
  try {
    const parts = new Intl.DateTimeFormat('zh-CN', {
      timeZone: timezone,
      month: 'numeric',
      day: 'numeric',
      weekday: 'short'
    }).formatToParts(now);
    const m = parts.find(p => p.type === 'month')?.value;
    const d = parts.find(p => p.type === 'day')?.value;
    const w = parts.find(p => p.type === 'weekday')?.value;
    if (m && d && w) return `${m} 月 ${d} 日 ${w}`;
  } catch {
    // Fallback below
  }
  return getTodayInZone(timezone, now);
}

function formatIsoDateAndWeekday(timezone: string, now = new Date()): string {
  const dateStr = getTodayInZone(timezone, now);
  try {
    const weekday = new Intl.DateTimeFormat('zh-CN', {
      timeZone: timezone,
      weekday: 'long'
    }).format(now);
    if (weekday) return `${dateStr} ${weekday}`;
  } catch {
    // Fallback below
  }
  return formatChineseMonthDayWeekday(timezone, now);
}

export function buildFallbackHomeFromBootstrap(
  state: AppState,
  data: BootstrapData | null
): HomeData {
  const userId = state.user?.id ?? 'user-1';
  const profile: ProfileData = state.profile ?? {
    id: userId,
    version: 1,
    nickname: state.user?.name ?? '本地用户',
    bio: null,
    timezone: state.user?.timezone ?? 'Asia/Shanghai',
    static_avatar_ref: null,
    module_fields: []
  };
  const preferences: HomePreferencesData = state.homePreferences ?? {
    id: userId,
    version: 1,
    minimal_mode: false,
    pinned_metric_ids: [],
    pinned_task_ids: [],
    pinned_trends: []
  };

  if (!data) {
    return {
      cursor: 0,
      profile,
      preferences,
      metrics: [],
      tasks: [],
      recent_achievements: [],
      warnings: [],
      wallet: null,
      avatar: { enabled: false, model_asset_ref: null }
    };
  }

  const enabledModIds = new Set(
    data.modules.filter(m => m.status === 'enabled').map(m => m.id)
  );
  const availableMetrics = data.metrics.filter(m => enabledModIds.has(m.module_id));
  const pinOrder = <T extends { id: string }>(rows: T[], ids: string[]): T[] => [
    ...ids.map(id => rows.find(r => r.id === id)).filter((x): x is T => Boolean(x)),
    ...rows.filter(r => !ids.includes(r.id))
  ];
  const metrics = pinOrder(availableMetrics, preferences.pinned_metric_ids);

  const openTasks = data.tasks.filter(
    t =>
      enabledModIds.has(t.module_id) &&
      t.status !== 'cancelled' &&
      t.status !== 'skipped'
  );
  // Period validity, template activation and pin ordering require the authoritative home projection.
  const tasks: TaskRow[] = [];

  const recent_achievements: HomeAchievementRow[] = [];
  const sortedAwards = [...data.achievement_awards]
    .filter(a => a.state === 'unlocked')
    .sort((a, b) => Date.parse(b.unlocked_at) - Date.parse(a.unlocked_at));

  for (const award of sortedAwards) {
    const def = data.achievement_definitions.find(d => d.id === award.achievement_id);
    if (!def || !enabledModIds.has(def.module_id)) continue;
    const metric = availableMetrics.find(m => m.id === def.metric_id);
    if (!metric) continue;
    recent_achievements.push({
      ...award,
      definition: def.definition,
      module_id: def.module_id
    });
    if (recent_achievements.length >= 10) break;
  }

  const warnings: HomeWarning[] = [
    ...preferences.pinned_metric_ids
      .filter(id => !availableMetrics.some(m => m.id === id))
      .map(id => ({ kind: 'metric' as const, id, code: 'PIN_UNAVAILABLE' as const })),
    ...preferences.pinned_task_ids
      .filter(id => !openTasks.some(t => t.id === id))
      .map(id => ({ kind: 'task' as const, id, code: 'PIN_UNAVAILABLE' as const }))
  ];

  return {
    cursor: data.cursor,
    profile,
    preferences,
    metrics,
    tasks,
    recent_achievements,
    warnings,
    wallet: null,
    avatar: { enabled: false, model_asset_ref: null }
  };
}

export function renderDisabledAiContainer(
  scope: AiDraftScope,
  state: AppState,
  options: { inMinimalMode?: boolean } = {}
): string {
  const draftText = loadAiDraft(scope);
  const storageErr = getStorageIssue();
  const isHome = scope === 'home';
  const boxId = isHome ? 'ld-home-ai-box' : 'ld-records-ai-box';
  const inputId = isHome ? 'ld-home-ai-input' : 'ld-records-ai-input';
  const sendBtnId = isHome ? 'ld-home-ai-send-btn' : 'ld-records-ai-send-btn';
  const title = isHome ? 'AI 对话助手' : '与 AI 记录（自然语言候选预览）';
  const subtitle = isHome
    ? '统一上下文对话容器 · AI 将在 v0.3 开放，当前阶段不调用任何模型、不生成虚构回复'
    : '输入自然语言生成结构化记录候选将在 v0.3 开放；当前阶段仅保存本机待发送草稿，不会自动写入记录事实';
  const placeholder = isHome
    ? '输入你想询问或待处理的事项（草稿保存在当前浏览器，切换标准/极简模式不会丢失）…'
    : '例如：今天跑了 3 公里，用了 20 分钟（草稿仅保存在本地浏览器，v0.3 开放候选确认入库）…';

  const draftBadgeClass = storageErr
    ? 'ld-badge-danger'
    : draftText.trim().length > 0
      ? 'ld-badge-info'
      : '';
  const draftBadgeText = storageErr
    ? storageErr
    : draftText.trim().length > 0
      ? '已保存本机待发送草稿'
      : '草稿为空';

  return `<section class="ld-card ld-ai-disabled-box" id="${boxId}" data-ai-container="${scope}" data-ai-enabled="false" ${isHome ? 'data-home-section="ai-chat"' : ''}>
    <div class="ld-card-top">
      <div>
        <h3 class="ld-card-title">${escapeHtml(title)}</h3>
        <p class="ld-panel-subtitle">${escapeHtml(subtitle)}</p>
      </div>
      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
        <span class="ld-badge ld-badge-warning" data-ai-disabled-badge="${scope}">AI 将在 v0.3 开放</span>
        <span class="ld-badge ${draftBadgeClass}" data-ai-draft-status="${scope}">${escapeHtml(draftBadgeText)}</span>
        ${
          options.inMinimalMode
            ? `<button type="button" class="ld-btn ld-btn-sm" data-action="toggle-minimal-mode" id="ld-minimal-exit-btn">退出极简模式</button>`
            : ''
        }
      </div>
    </div>
    <label class="ld-field">
      <span class="ld-label">
        <span>本地待发送输入草稿</span>
        <span class="ld-label-hint">服务端能力 <code>${isHome ? 'ai_chat' : 'ai_recording'} = ${String(Boolean(isHome ? state.capabilities?.ai_chat : state.capabilities?.ai_recording))}</code></span>
      </span>
      <textarea class="ld-textarea" id="${inputId}" data-ai-draft-input="${scope}" rows="3" placeholder="${escapeHtml(placeholder)}">${escapeHtml(draftText)}</textarea>
    </label>
    <div class="ld-card-footer">
      <div class="ld-card-meta">
        <span>草稿仅保存在当前浏览器本地存储，不触发模型调用或计费。</span>
      </div>
      <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
        <button type="button" class="ld-btn ld-btn-sm" data-action="save-ai-draft" data-ai-scope="${scope}">保存草稿</button>
        <button type="button" class="ld-btn ld-btn-sm" data-action="clear-ai-draft" data-ai-scope="${scope}">清空草稿</button>
        <button type="button" class="ld-btn ld-btn-sm ld-btn-primary" id="${sendBtnId}" data-action="${isHome ? 'send-ai-chat' : 'send-ai-record'}" disabled aria-disabled="true">
          ${isHome ? '发送（v0.3 开放）' : '生成记录候选（v0.3 开放）'}
        </button>
      </div>
    </div>
  </section>`;
}

function computeEffectiveHomeWarnings(home: HomeData): HomeWarning[] {
  const fromServer = Array.isArray(home.warnings) ? home.warnings : [];
  const seen = new Set(fromServer.map(w => `${w.kind}:${w.id}`));
  const combined: HomeWarning[] = [...fromServer];

  for (const id of home.preferences.pinned_metric_ids) {
    if (!home.metrics.some(m => m.id === id) && !seen.has(`metric:${id}`)) {
      combined.push({ kind: 'metric', id, code: 'PIN_UNAVAILABLE' });
      seen.add(`metric:${id}`);
    }
  }
  for (const id of home.preferences.pinned_task_ids) {
    if (!home.tasks.some(t => t.id === id) && !seen.has(`task:${id}`)) {
      combined.push({ kind: 'task', id, code: 'PIN_UNAVAILABLE' });
      seen.add(`task:${id}`);
    }
  }
  return combined;
}


function formatHomeMonthDayTime(iso: string, timezone: string): string {
  try {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: timezone || 'Asia/Shanghai',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    }).formatToParts(new Date(iso));
    const map = new Map(parts.map(p => [p.type, p.value]));
    const hh = map.get('hour') === '24' ? '00' : (map.get('hour') ?? '00');
    return `${map.get('month') ?? '01'}-${map.get('day') ?? '01'} ${hh}:${map.get('minute') ?? '00'}`;
  } catch {
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return iso.slice(5, 16).replace('T', ' ');
    const p = (n: number) => String(n).padStart(2, '0');
    return `${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`;
  }
}

export function renderRecentRecords(data: BootstrapData | null, timezone: string): string {
  const rows = (data?.records ?? []).filter(r => r.status === 'confirmed' && !r.deleted_at)
    .sort((a, b) => Date.parse(b.occurred_at) - Date.parse(a.occurred_at)).slice(0, 5);
  if (!rows.length) return '<p class="ld-card-meta" style="margin:4px 0 0;">还没有已确认的记录。</p>';
  return rows.map(r => {
    const type = data?.record_types.find(t => t.id === r.record_type_id);
    const mod = findModule(data, r.module_id);
    const fields = (type?.fields ?? []).filter(f => r.values[f.key] != null && r.values[f.key] !== '').slice(0, 2);
    const value = fields.map(f => `${typeof r.values[f.key] === 'boolean' ? `${f.label}：${r.values[f.key] ? '是' : '否'}` : `${f.label} ${r.values[f.key]}${f.unit ? ` ${f.unit}` : ''}`}`).join(' · ');
    return `<button type="button" class="ld-recent-row" data-action="open-record-detail" data-record-id="${escapeHtml(r.id)}"><span style="display:inline-flex;align-items:center;gap:8px;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${renderIcon(mod?.icon ?? 'book', 15)}<span style="min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;"><strong>${escapeHtml(type?.name ?? '记录')}</strong>${value ? ` <span class="ld-num" style="color:var(--ld-text-secondary);font-size:13px;">${escapeHtml(value)}</span>` : ''}</span></span><time class="ld-num" style="font-size:12px;color:var(--ld-text-muted);" datetime="${escapeHtml(r.occurred_at)}">${escapeHtml(formatHomeMonthDayTime(r.occurred_at, timezone))}</time></button>`;
  }).join('');
}

function renderHomePinnedMetricsCard(
  state: AppState,
  data: BootstrapData | null,
  home: HomeData,
  prefs: HomePreferencesData
): string {
  const allMetrics = home.metrics.length > 0 ? home.metrics : (data?.metrics ?? []);
  const pinnedIds = prefs.pinned_metric_ids ?? [];
  const pinnedMetrics = pinnedIds
    .map(id => allMetrics.find(m => m.id === id))
    .filter((m): m is MetricRow => Boolean(m))
    .slice(0, 4);

  const bodyHtml =
    pinnedMetrics.length === 0
      ? `<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;padding-top:4px;">
          <span class="ld-card-meta">还没有固定数值到首页（最多显示 4 项）。</span>
          <button type="button" class="ld-btn-soft" data-action="nav-route" data-route="/metrics">去数值面板固定</button>
        </div>`
      : pinnedMetrics
          .map((m, idx) => {
            const mod = findModule(data, m.module_id);
            const winMeta = METRIC_WINDOW_META[m.definition.window] ?? {
              label: m.definition.window,
              shortLabel: m.definition.window
            };
            const aggMeta = METRIC_AGGREGATION_META[m.definition.aggregation] ?? {
              label: m.definition.aggregation,
              description: ''
            };
            const hasValue = m.computed.value !== null && m.computed.value !== undefined;
            const trendForStairs =
              state.metricTrends[m.id] ??
              home.trends?.find(entry => entry.pin.metric_id === m.id)?.result;
            const bucketNums = trendForStairs?.buckets
              .slice(-5)
              .map(b => (b.value !== null && b.value !== undefined ? Number(b.value) : 0));
            const hasNonZeroBucket = Boolean(
              bucketNums && bucketNums.some(n => Number.isFinite(n) && n > 0)
            );
            const stairsHtml = renderMetricStairs(hasNonZeroBucket ? bucketNums : undefined, {
              activeFromIndex: 3,
              ariaLabel: `${m.definition.name} 趋势阶梯图`
            });

            return `<article class="ld-metric-kpi-card" data-home-metric-card="${escapeHtml(m.id)}" ${idx > 0 ? 'style="padding-top:14px;border-top:1px solid var(--ld-border);"' : ''}>
              <div class="ld-metric-kpi-tags">
                <span class="ld-chip-pill">${renderModuleBadge(mod, true)}</span>
                <span class="ld-chip-pill">${escapeHtml(winMeta.shortLabel)}</span>
                <span class="ld-chip-pill">${escapeHtml(aggMeta.label)} (${escapeHtml(m.definition.aggregation)})</span>
                <span class="ld-metric-kpi-sample ld-num">样本 ${m.computed.sample_count} 条</span>
              </div>
              <div class="ld-metric-kpi-row">
                <div class="ld-metric-kpi-left">
                  <div class="ld-metric-kpi-name">${escapeHtml(m.definition.name)}</div>
                  <div class="ld-metric-value-box">
                    ${
                      hasValue
                        ? `<span class="ld-metric-number ld-metric-number--display">${escapeHtml(m.computed.value)}</span><span class="ld-metric-unit">${escapeHtml(m.definition.unit)}</span>`
                        : `<span class="ld-metric-number ld-metric-number--display is-null">暂无数据</span>`
                    }
                  </div>
                </div>
                ${stairsHtml}
              </div>
              <div class="ld-card-meta ld-num">
                周期: ${escapeHtml(m.computed.period || m.definition.window)} · 更新于 ${escapeHtml(formatHomeTime(m.computed.evaluated_at))}
              </div>
              <div class="ld-metric-kpi-actions">
                <button type="button" class="ld-btn-soft" data-action="home-metric-sources" data-metric-id="${escapeHtml(m.id)}">查看来源记录 (${m.computed.source_record_ids.length})</button>
                <button type="button" class="ld-btn-soft" data-action="home-metric-detail" data-metric-id="${escapeHtml(m.id)}">数值详情</button>
                <button type="button" class="ld-btn-soft" data-action="home-toggle-pin-metric" data-metric-id="${escapeHtml(m.id)}">取消固定</button>
              </div>
            </article>`;
          })
          .join('');

  return `<section class="ld-card" id="ld-home-metrics" data-home-section="metrics">
    <div class="ld-card-top">
      <div>
        <h3 class="ld-card-title ld-slash-title">个人数值 (${pinnedMetrics.length})</h3>
        <p class="ld-panel-subtitle">最多显示四项固定数值</p>
      </div>
      <button type="button" class="ld-btn-pill ld-btn-sm" data-action="nav-route" data-route="/metrics">
        <span>查看全部 (${allMetrics.length})</span>${renderIcon('chevron-right', 13)}
      </button>
    </div>
    ${bodyHtml}
  </section>`;
}

export function renderHomePanel(
  state: AppState,
  data: BootstrapData | null,
  explicitHome?: HomeData | null,
  renderReports?: () => string
): string {
  const home = explicitHome ?? state.home ?? buildFallbackHomeFromBootstrap(state, data);
  const prefs = state.homePreferences ?? home.preferences;
  const profile = state.profile ?? home.profile;

  if (prefs.minimal_mode) {
    return `<main class="ld-main ld-home-minimal" id="ld-home-minimal" data-home-mode="minimal" aria-label="首页（极简模式）">
      <div class="ld-minimal-ai-stage">
        <div class="ld-minimal-header">
          <div>
            ${renderPanelTitle('今天', 'Today')}
            <p class="ld-panel-subtitle">${escapeHtml(formatIsoDateAndWeekday(profile.timezone))} · ${escapeHtml(profile.nickname || '本地用户')} · ${escapeHtml(profile.timezone || 'Asia/Shanghai')}</p>
          </div>
          <button type="button" class="ld6-link ld-btn-pill" data-action="toggle-minimal-mode" id="ld-minimal-exit-btn">${renderIcon('zap', 14)}<span>返回标准首页</span></button>
        </div>
        ${planning.render('home')}
      </div>
    </main>`;
  }

  const warnings = computeEffectiveHomeWarnings(home);
  const pinnedTaskIds = prefs.pinned_task_ids ?? [];
  const displayedTasks: TaskRow[] = home.tasks;
  const periodicStatus = renderPeriodicTaskStatus(state);
  const todayIso = getTodayInZone(profile.timezone);

  const warningsBanner =
    warnings.length > 0
      ? `<div class="ld-home-warning-banner" id="ld-home-pin-warnings" data-home-warnings="${warnings.length}" role="status">
          <div>
            <strong>有 ${warnings.length} 个首页固定项已归档或停用，已自动隐藏。</strong>
          </div>
          <button type="button" class="ld-btn ld-btn-sm" data-action="home-clean-unavailable-pins">清理固定项</button>
        </div>`
      : '';

  const tasksHtml =
    displayedTasks.length === 0
      ? `<div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;padding-top:4px;">
          <span class="ld-card-meta">今天还没有任务，可随时新建待办或固定周期目标。</span>
          <button type="button" class="ld-btn-soft" data-action="nav-route" data-route="/tasks">创建任务</button>
        </div>`
      : `<div class="ld-ledger-list">
          ${displayedTasks
            .map(t => {
              const statusMeta = TASK_STATUS_META[t.status] ?? { label: t.status, tone: 'neutral' };
              const pinState = isTaskOrTemplatePinned(state, t);
              const isPinned = pinnedTaskIds.includes(t.id) || pinState.isPinned;
              const pinIdx = pinnedTaskIds.indexOf(t.id);
              const dotClass = t.needs_review
                ? 'is-warning'
                : t.status === 'completed'
                  ? ''
                  : 'is-off';
              const progressText = t.progress?.target
                ? `${escapeHtml(String(t.progress.value ?? '0'))} / ${escapeHtml(t.progress.target)}${t.locked_rule?.kind === 'sum' ? ` ${escapeHtml(t.locked_rule.unit)}` : ''}`
                : '';
              const checkboxHtml =
                t.status === 'completed'
                  ? `<span class="ld-task-check is-checked" aria-label="已完成" title="已完成" style="display:inline-flex;align-items:center;justify-content:center;width:18px;height:18px;border-radius:5px;background:var(--ld-accent);color:#fff;font-size:11px;font-weight:700;flex:0 0 auto;margin-top:2px;">✓</span>`
                  : t.definition.completion_mode === 'manual' && ['pending', 'in_progress', 'partial'].includes(t.status)
                    ? `<button type="button" data-action="task-complete-manual" data-task-id="${escapeHtml(t.id)}" aria-label="标记完成 ${escapeHtml(t.definition.title)}" title="标记完成" style="width:18px;height:18px;border-radius:5px;border:1.5px solid var(--ld-border-strong);background:var(--ld-bg-input);cursor:pointer;flex:0 0 auto;margin-top:2px;padding:0;"></button>`
                    : `<span aria-hidden="true" style="width:18px;height:18px;border-radius:5px;border:1.5px solid var(--ld-border-strong);background:var(--ld-bg-input);display:inline-block;flex:0 0 auto;margin-top:2px;"></span>`;
              const primaryAction =
                t.definition.completion_mode !== 'manual' && t.status !== 'cancelled' && t.status !== 'skipped'
                  ? `<button type="button" class="ld-btn-pill ld-btn-primary" data-action="home-task-go-record" data-task-id="${escapeHtml(t.id)}">${renderIcon('play', 11)}<span>去记录</span></button>`
                  : t.definition.completion_mode === 'manual' && ['pending', 'in_progress', 'partial'].includes(t.status)
                    ? `<button type="button" class="ld-btn-pill ld-btn-primary" data-action="task-complete-manual" data-task-id="${escapeHtml(t.id)}">${renderIcon('check-square', 12)}<span>标记完成</span></button>`
                    : '';
              return `<div class="ld-row-task" data-home-task-card="${escapeHtml(t.id)}" data-pinned="${String(isPinned)}">
                <div class="ld-row-task-main" style="flex-direction:row;align-items:flex-start;gap:10px;">
                  ${checkboxHtml}
                  <div style="min-width:0;display:flex;flex-direction:column;gap:3px;">
                    <div class="ld-row-task-title">${escapeHtml(t.definition.title)}</div>
                    <div class="ld-row-task-meta">
                      <span class="ld-badge"><span class="ld-status-dot ${dotClass}" aria-hidden="true"></span><span>${escapeHtml(statusMeta.label)}</span></span>
                      ${t.needs_review ? '<span class="ld-badge ld-badge-warning">待复核</span>' : ''}
                      ${isPinned ? '<span>已固定</span>' : ''}
                    </div>
                  </div>
                </div>
                <span></span>
                <span class="ld-num" style="font-size:12px;color:var(--ld-text-secondary);">${progressText}</span>
                <div>${primaryAction}</div>
                <details class="ld-task-more">
                  <summary class="ld-btn-soft" style="padding:4px 10px;" aria-label="更多操作" title="更多操作">${renderIcon('chevron-right', 13)}<span>更多</span></summary>
                  <div class="ld-task-more-menu">
                    <button type="button" class="ld6-link" data-action="home-task-detail" data-task-id="${escapeHtml(t.id)}">查看任务详情</button>
                    ${
                      isPinned && pinIdx > 0
                        ? `<button type="button" class="ld6-link" data-action="home-move-pin-task" data-task-id="${escapeHtml(t.id)}" data-dir="up" title="前移">前移 ↑</button>`
                        : ''
                    }
                    ${
                      isPinned && pinIdx >= 0 && pinIdx < pinnedTaskIds.length - 1
                        ? `<button type="button" class="ld6-link" data-action="home-move-pin-task" data-task-id="${escapeHtml(t.id)}" data-dir="down" title="后移">后移 ↓</button>`
                        : ''
                    }
                    <button type="button" class="ld6-link" data-action="home-toggle-pin-task" data-task-id="${escapeHtml(t.id)}">
                      ${isPinned ? '取消固定' : '固定到首页'}
                    </button>
                  </div>
                </details>
              </div>`;
            })
            .join('')}
        </div>`;

  const homeTrends = home.trends ?? [];
  const trendsSectionHtml =
    homeTrends.length > 0
      ? `<div style="display:flex;flex-direction:column;gap:14px;">
          ${homeTrends
            .slice(0, 2)
            .map((entry, idx) =>
              renderMetricTrendSection(entry.pin.metric_id, state, data, {
                compactForHome: true,
                embedInHome: true,
                compactBarsForHome: idx > 0,
                explicitTrend: entry.result
              })
            )
            .join('')}
        </div>`
      : `<div class="ld-trend-inner-card" style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">
          <span class="ld-card-meta">还没有固定趋势（最多显示 2 张）。</span>
          <button type="button" class="ld6-link" data-action="nav-route" data-route="/metrics">选择要固定的趋势</button>
        </div>`;

  const reportCtaHtml = renderReports ? renderReports() : renderReportBannerCta('查看报告');

  return `<main class="ld-main" id="ld-home-standard" data-home-mode="standard" aria-label="首页">
    <div class="ld-panel-container">
      ${state.error ? renderErrorBanner({ ...state.error, retryAction: 'refresh-bootstrap' }) : ''}
      ${warningsBanner}
      <header class="ld-panel-header">
        <div class="ld-panel-title-group">
          ${renderPanelTitle('今天', 'Today')}
        </div>
        <div class="ld-panel-meta" style="align-items:center;text-align:center;">
          <span style="font-weight:500;color:var(--ld-text-secondary);">${escapeHtml(formatIsoDateAndWeekday(profile.timezone))}</span>
          <span>${escapeHtml(profile.nickname || '本地用户')} · ${escapeHtml(profile.timezone || 'Asia/Shanghai')}</span>
        </div>
        <div class="ld-panel-actions">
          <button type="button" class="ld-btn-pill" data-action="toggle-minimal-mode" id="ld-home-minimal-toggle-btn">
            ${renderIcon('zap', 14)}<span>进入极简模式</span>
          </button>
          <button type="button" class="ld-btn-pill" data-action="home-open-profile">
            ${renderIcon('user', 14)}<span>个人信息详情</span>
          </button>
        </div>
      </header>

      <div class="ld-home-grid">
        <div class="ld-home-col">
          ${planning.render('home')}
          <section class="ld-card" id="ld-home-tasks" data-home-section="tasks">
            <div class="ld-card-top">
              <div>
                <h3 class="ld-card-title ld-slash-title">今日固定任务 (${displayedTasks.length})</h3>
                <p class="ld-panel-subtitle">${escapeHtml(todayIso)} · 含已固定的任务</p>
              </div>
              <button type="button" class="ld6-link" data-action="nav-route" data-route="/tasks"><span>查看全部</span>${renderIcon('chevron-right', 13)}</button>
            </div>
            ${periodicStatus}
            ${displayedTasks.length || !periodicStatus ? tasksHtml : ''}
          </section>
          <section class="ld-card" id="ld-home-recent" aria-labelledby="ld-recent-title">
            <div class="ld-card-top">
              <h2 class="ld-card-title ld-slash-title" id="ld-recent-title">最近记录</h2>
              <button type="button" class="ld6-link" data-action="nav-route" data-route="/records"><span>全部记录</span>${renderIcon('chevron-right', 13)}</button>
            </div>
            ${renderRecentRecords(data, profile.timezone)}
          </section>
          ${reportCtaHtml}
        </div>
        <div class="ld-home-col">
          <section class="ld-card ld-trend-card--pinned" id="ld-home-trends" data-home-section="trends">
            <div class="ld-card-top ld-trend-card-header">
              <div>
                <h3 class="ld-card-title">固定趋势 (${homeTrends.length}/2)</h3>
                <p class="ld-panel-subtitle">选择有记录的日期，查看当天的来源</p>
              </div>
              <button type="button" class="ld-trend-manage-btn" data-action="nav-route" data-route="/metrics">管理趋势固定</button>
            </div>
            ${trendsSectionHtml}
          </section>
          ${renderHomePinnedMetricsCard(state, data, home, prefs)}
        </div>
      </div>
    </div>
  </main>`;
}

export function renderProfileStatusBar(state: AppState): string {
  const pf = state.profileForm;
  const meta = SUBMISSION_STATE_META[pf.submissionStatus] ?? SUBMISSION_STATE_META.idle;
  const isIdle = pf.submissionStatus === 'idle' && !pf.dirty && !pf.validationError;
  const badgeClass =
    meta.tone === 'success'
      ? 'ld-badge-success'
      : meta.tone === 'warning'
        ? 'ld-badge-warning'
        : meta.tone === 'danger'
          ? 'ld-badge-danger'
          : meta.tone === 'info'
            ? 'ld-badge-info'
            : '';

  return `<div class="ld-draft-status-bar" id="ld-profile-status-bar" data-profile-status="${escapeHtml(pf.submissionStatus)}" data-submission-status="${escapeHtml(pf.submissionStatus)}" ${isIdle ? 'hidden' : ''}>
    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
      <span class="ld-badge ${badgeClass}">${escapeHtml(pf.validationError?.code === 'LOCAL_STORAGE_FAILED' ? '未保存本机' : meta.label)}</span>
      <span style="color:var(--ld-text-secondary);">${escapeHtml(pf.lastSavedMessage ?? (pf.validationError?.code === 'LOCAL_STORAGE_FAILED' ? pf.validationError.message : meta.description))}</span>
    </div>
    <div style="display:flex;align-items:center;gap:8px;">
      ${
        pf.dirty
          ? `<button type="button" class="ld-btn ld-btn-sm" data-action="profile-reset-draft">放弃未保存修改</button>`
          : ''
      }
    </div>
  </div>`;
}

export function renderSettingsProfileSection(state: AppState, data: BootstrapData): string {
  const pf = state.profileForm;
  const enabledModules = data.modules.filter(m => m.status === 'enabled');
  const pendingProfileOp = getPendingConfigMutation(buildConfigDraftKey('profile'));
  const srvConflict = pf.conflictServerProfile;

  const leaveGuardHtml = pf.pendingLeaveTarget
    ? `<div class="ld-unsaved-leave-guard" id="ld-profile-leave-confirm" data-unsaved-guard="profile" role="alert">
        <div>
          <strong>离开页面提醒：</strong>个人资料有尚未保存的修改，是否保留继续编辑？
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button type="button" class="ld-btn ld-btn-sm ld-btn-primary" data-action="profile-stay">继续编辑</button>
          <button type="button" class="ld-btn ld-btn-sm ld-btn-danger" data-action="profile-discard-and-leave">放弃修改并离开</button>
        </div>
      </div>`
    : '';

  const conflictPanelHtml = pf.conflictError
    ? `<div class="ld-conflict-panel" id="ld-profile-conflict-panel" role="alert" data-conflict-code="${escapeHtml(pf.conflictError.code)}">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
          <div>
            <strong>资料版本已更新：</strong>${escapeHtml(pf.conflictError.message)}
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <button type="button" class="ld-btn ld-btn-sm" data-action="profile-conflict-pull">读取最新资料</button>
            ${
              srvConflict
                ? `<button type="button" class="ld-btn ld-btn-sm ld-btn-primary" data-action="profile-conflict-adopt">基于最新资料继续保存</button>`
                : ''
            }
          </div>
        </div>
        ${
          srvConflict
            ? `<div style="color:var(--ld-text-secondary);font-size:13px;">已保存版本昵称：${escapeHtml(srvConflict.nickname)} · 时区：${escapeHtml(srvConflict.timezone)}</div>`
            : ''
        }
      </div>`
    : '';

  const valErrorHtml = pf.validationError
    ? `<div class="ld-error-banner" role="alert" data-profile-validation-error="${escapeHtml(pf.validationError.code)}">
        <span>${escapeHtml(pf.validationError.message)}</span>
      </div>`
    : '';

  const pendingBannerHtml = pendingProfileOp
    ? `<div class="ld-return-banner" style="background:var(--ld-warning-soft);border-color:rgba(245,158,11,0.5);">
        <div>
          <strong>上次个人资料提交结果待确认：</strong>请点击下方「确认上次提交」完成核对。
        </div>
      </div>`
    : '';

  const fieldRowsHtml =
    pf.fields.length === 0
      ? `<div class="ld-card-meta">暂无自定义资料项。可根据需要为各模块添加资料项、观测项或统计关联项。</div>`
      : `<div class="ld-card-list">
          ${pf.fields
            .map(f => {
              const mod = findModule(data, f.module_id);
              const modEditable = !mod || mod.status === 'enabled';
              const serverField = state.profile?.module_fields.find(sf => sf.id === f.id);
              const hydratedValue = serverField?.value ?? f.value;
              const sourceRef = serverField?.source_ref ?? f.source_ref;
              const isNull = f.value === null || f.value === undefined;
              const valStr = isNull ? '' : String(f.value);
              const optionsStr = (f.options ?? []).join(', ');
              const modTemplates = data.record_types.filter(rt => rt.module_id === f.module_id);
              const modMetrics = data.metrics.filter(m => m.module_id === f.module_id);

              if (f.kind === 'observation') {
                const boundTplId = f.binding?.record_type_id ?? modTemplates[0]?.id ?? '';
                const boundTpl = modTemplates.find(rt => rt.id === boundTplId) ?? modTemplates[0];
                const numFields = (boundTpl?.fields ?? []).filter(tf =>
                  ['integer', 'decimal'].includes(tf.type)
                );
                const boundFieldKey = f.binding?.field_key ?? numFields[0]?.key ?? '';

                return `<div class="ld-card" style="padding:12px 14px;" data-profile-field-row="${escapeHtml(f.id)}" data-field-key="${escapeHtml(f.key)}" data-field-kind="observation">
                  <input type="hidden" data-pf-prop="kind" value="observation" />
                  <div class="ld-card-top">
                    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                      ${renderModuleBadge(mod, true)}
                      <span class="ld-badge ld-badge-warning">观测项</span>
                      <span class="ld-badge">最新值：<strong>${hydratedValue !== null && hydratedValue !== undefined ? `${escapeHtml(String(hydratedValue))}${f.unit ? ` ${escapeHtml(f.unit)}` : ''}` : '暂无记录'}</strong></span>
                    </div>
                    <div style="display:flex;gap:6px;flex-wrap:wrap;">
                      <button type="button" class="ld-btn ld-btn-sm ld-btn-primary" data-action="open-write-observation" data-field-id="${escapeHtml(f.id)}" data-obs-mode="new" ${!modEditable ? 'disabled' : ''}>
                        新增观测
                      </button>
                      ${
                        sourceRef?.record_id
                          ? `<button type="button" class="ld-btn ld-btn-sm" data-action="open-write-observation" data-field-id="${escapeHtml(f.id)}" data-obs-mode="correct" ${!modEditable ? 'disabled' : ''}>
                              更正最新记录
                            </button>
                            <button type="button" class="ld-btn ld-btn-sm" data-action="profile-jump-source-record" data-record-id="${escapeHtml(sourceRef.record_id)}">
                              查看来源
                            </button>`
                          : ''
                      }
                      <button type="button" class="ld-btn ld-btn-sm ld-btn-danger" data-action="profile-remove-field" data-field-id="${escapeHtml(f.id)}" ${!modEditable ? 'disabled' : ''}>移除</button>
                    </div>
                  </div>
                  <div class="ld-form-row">
                    <label class="ld-field">
                      <span class="ld-label">所属模块</span>
                      <select class="ld-select" data-pf-prop="module_id" ${!modEditable ? 'disabled' : ''}>
                        ${data.modules
                          .filter(m => m.status === 'enabled' || m.id === f.module_id)
                          .map(
                            m =>
                              `<option value="${escapeHtml(m.id)}" ${m.id === f.module_id ? 'selected' : ''}>${escapeHtml(m.name)}</option>`
                          )
                          .join('')}
                      </select>
                    </label>
                    <label class="ld-field">
                      <span class="ld-label">字段标识</span>
                      <input class="ld-input" type="text" data-pf-prop="key" value="${escapeHtml(f.key)}" pattern="^[a-z][a-z0-9_]{0,63}$" required ${!modEditable ? 'disabled' : ''} />
                    </label>
                    <label class="ld-field">
                      <span class="ld-label">显示名称</span>
                      <input class="ld-input" type="text" data-pf-prop="label" value="${escapeHtml(f.label)}" maxlength="60" required ${!modEditable ? 'disabled' : ''} />
                    </label>
                    <label class="ld-field">
                      <span class="ld-label">数值类型</span>
                      <select class="ld-select" data-pf-prop="type" ${!modEditable ? 'disabled' : ''}>
                        <option value="decimal" ${f.type === 'decimal' ? 'selected' : ''}>小数</option>
                        <option value="integer" ${f.type === 'integer' ? 'selected' : ''}>整数</option>
                      </select>
                    </label>
                  </div>
                  <div class="ld-form-row">
                    <label class="ld-field">
                      <span class="ld-label">关联记录模板</span>
                      <select class="ld-select" data-pf-prop="binding_record_type_id" ${!modEditable ? 'disabled' : ''}>
                        ${modTemplates
                          .map(
                            rt =>
                              `<option value="${escapeHtml(rt.id)}" ${rt.id === boundTplId ? 'selected' : ''}>${escapeHtml(rt.name)}</option>`
                          )
                          .join('')}
                      </select>
                    </label>
                    <label class="ld-field">
                      <span class="ld-label">关联数值字段</span>
                      <select class="ld-select" data-pf-prop="binding_field_key" ${!modEditable ? 'disabled' : ''}>
                        ${numFields
                          .map(
                            nf =>
                              `<option value="${escapeHtml(nf.key)}" ${nf.key === boundFieldKey ? 'selected' : ''}>${escapeHtml(nf.label)}${nf.unit ? `（${escapeHtml(nf.unit)}）` : ''}</option>`
                          )
                          .join('')}
                      </select>
                    </label>
                    <label class="ld-field">
                      <span class="ld-label">单位</span>
                      <input class="ld-input" type="text" data-pf-prop="unit" value="${escapeHtml(f.unit ?? '')}" maxlength="30" ${!modEditable ? 'disabled' : ''} />
                    </label>
                  </div>
                </div>`;
              }

              if (f.kind === 'derived') {
                const boundMetricId = f.binding?.metric_id ?? modMetrics[0]?.id ?? '';
                return `<div class="ld-card" style="padding:12px 14px;" data-profile-field-row="${escapeHtml(f.id)}" data-field-key="${escapeHtml(f.key)}" data-field-kind="derived">
                  <input type="hidden" data-pf-prop="kind" value="derived" />
                  <input type="hidden" data-pf-prop="type" value="decimal" />
                  <div class="ld-card-top">
                    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                      ${renderModuleBadge(mod, true)}
                      <span class="ld-badge ld-badge-success">统计关联项</span>
                      <span class="ld-badge">当前值：<strong>${hydratedValue !== null && hydratedValue !== undefined ? `${escapeHtml(String(hydratedValue))}${f.unit ? ` ${escapeHtml(f.unit)}` : ''}` : '暂无数据'}</strong></span>
                    </div>
                    <div style="display:flex;gap:6px;flex-wrap:wrap;">
                      ${
                        boundMetricId
                          ? `<button type="button" class="ld-btn ld-btn-sm" data-action="profile-jump-source-metric" data-metric-id="${escapeHtml(boundMetricId)}">
                              查看指标趋势
                            </button>`
                          : ''
                      }
                      ${
                        sourceRef?.source_record_ids && sourceRef.source_record_ids.length > 0
                          ? `<button type="button" class="ld-btn ld-btn-sm" data-action="profile-jump-derived-records" data-field-id="${escapeHtml(f.id)}" data-source-ids="${escapeHtml(sourceRef.source_record_ids.join(','))}" data-field-label="${escapeHtml(f.label)}">
                              查看来源记录 (${sourceRef.source_record_ids.length})
                            </button>`
                          : ''
                      }
                      <button type="button" class="ld-btn ld-btn-sm ld-btn-danger" data-action="profile-remove-field" data-field-id="${escapeHtml(f.id)}" ${!modEditable ? 'disabled' : ''}>移除</button>
                    </div>
                  </div>
                  <div class="ld-form-row">
                    <label class="ld-field">
                      <span class="ld-label">所属模块</span>
                      <select class="ld-select" data-pf-prop="module_id" ${!modEditable ? 'disabled' : ''}>
                        ${data.modules
                          .filter(m => m.status === 'enabled' || m.id === f.module_id)
                          .map(
                            m =>
                              `<option value="${escapeHtml(m.id)}" ${m.id === f.module_id ? 'selected' : ''}>${escapeHtml(m.name)}</option>`
                          )
                          .join('')}
                      </select>
                    </label>
                    <label class="ld-field">
                      <span class="ld-label">字段标识</span>
                      <input class="ld-input" type="text" data-pf-prop="key" value="${escapeHtml(f.key)}" pattern="^[a-z][a-z0-9_]{0,63}$" required ${!modEditable ? 'disabled' : ''} />
                    </label>
                    <label class="ld-field">
                      <span class="ld-label">显示名称</span>
                      <input class="ld-input" type="text" data-pf-prop="label" value="${escapeHtml(f.label)}" maxlength="60" required ${!modEditable ? 'disabled' : ''} />
                    </label>
                    <label class="ld-field">
                      <span class="ld-label">关联数值指标</span>
                      <select class="ld-select" data-pf-prop="binding_metric_id" ${!modEditable ? 'disabled' : ''}>
                        ${modMetrics
                          .map(
                            mm =>
                              `<option value="${escapeHtml(mm.id)}" ${mm.id === boundMetricId ? 'selected' : ''}>${escapeHtml(mm.definition.name)}（${escapeHtml(mm.definition.unit)}）</option>`
                          )
                          .join('')}
                      </select>
                    </label>
                    <label class="ld-field">
                      <span class="ld-label">单位</span>
                      <input class="ld-input" type="text" data-pf-prop="unit" value="${escapeHtml(f.unit ?? '')}" maxlength="30" ${!modEditable ? 'disabled' : ''} />
                    </label>
                  </div>
                </div>`;
              }

              let valueInputHtml = '';
              if (f.type === 'boolean') {
                valueInputHtml = `<select class="ld-select" data-pf-prop="value" ${!modEditable ? 'disabled' : ''}>
                  <option value="true" ${f.value === true || valStr === 'true' ? 'selected' : ''}>是</option>
                  <option value="false" ${f.value === false || valStr === 'false' ? 'selected' : ''}>否</option>
                </select>`;
              } else if (f.type === 'textarea') {
                valueInputHtml = `<textarea class="ld-textarea" data-pf-prop="value" rows="2" ${!modEditable ? 'disabled' : ''}>${escapeHtml(valStr)}</textarea>`;
              } else {
                const inputType = f.type === 'date' ? 'date' : f.type === 'integer' ? 'number' : 'text';
                valueInputHtml = `<input class="ld-input" type="${inputType}" data-pf-prop="value" value="${escapeHtml(valStr)}" placeholder="填写内容" ${!modEditable ? 'disabled' : ''} />`;
              }

              return `<div class="ld-card" style="padding:12px 14px;" data-profile-field-row="${escapeHtml(f.id)}" data-field-key="${escapeHtml(f.key)}" data-field-kind="profile">
                <input type="hidden" data-pf-prop="kind" value="profile" />
                <div class="ld-card-top">
                  <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                    ${renderModuleBadge(mod, true)}
                    <span class="ld-badge ld-badge-info">资料项</span>
                    ${!modEditable ? '<span class="ld-badge ld-badge-warning">模块已停用</span>' : ''}
                  </div>
                  <button type="button" class="ld-btn ld-btn-sm ld-btn-danger" data-action="profile-remove-field" data-field-id="${escapeHtml(f.id)}" ${!modEditable ? 'disabled' : ''}>移除</button>
                </div>
                <div class="ld-form-row">
                  <label class="ld-field">
                    <span class="ld-label">所属模块</span>
                    <select class="ld-select" data-pf-prop="module_id" ${!modEditable ? 'disabled' : ''}>
                      ${data.modules
                        .filter(m => m.status === 'enabled' || m.id === f.module_id)
                        .map(
                          m =>
                            `<option value="${escapeHtml(m.id)}" ${m.id === f.module_id ? 'selected' : ''}>${escapeHtml(m.name)}</option>`
                        )
                        .join('')}
                    </select>
                  </label>
                  <label class="ld-field">
                    <span class="ld-label">字段标识</span>
                    <input class="ld-input" type="text" data-pf-prop="key" value="${escapeHtml(f.key)}" pattern="^[a-z][a-z0-9_]{0,63}$" required ${!modEditable ? 'disabled' : ''} />
                  </label>
                  <label class="ld-field">
                    <span class="ld-label">显示名称</span>
                    <input class="ld-input" type="text" data-pf-prop="label" value="${escapeHtml(f.label)}" maxlength="60" required ${!modEditable ? 'disabled' : ''} />
                  </label>
                  <label class="ld-field">
                    <span class="ld-label">类型</span>
                    <select class="ld-select" data-pf-prop="type" ${!modEditable ? 'disabled' : ''}>
                      ${Object.entries(FIELD_TYPE_META)
                        .map(
                          ([k, meta]) =>
                            `<option value="${k}" ${f.type === k ? 'selected' : ''}>${escapeHtml(meta.label)}</option>`
                        )
                        .join('')}
                    </select>
                  </label>
                </div>
                <div class="ld-form-row">
                  <div class="ld-field">
                    <span class="ld-label" style="justify-content:flex-start;gap:10px;">
                      <span>内容</span>
                      <label style="display:inline-flex;align-items:center;gap:4px;font-weight:400;color:var(--ld-text-secondary);cursor:pointer;">
                        <input type="checkbox" data-pf-prop="is_null" ${isNull ? 'checked' : ''} ${!modEditable ? 'disabled' : ''} />
                        <span>留空</span>
                      </label>
                    </span>
                    ${valueInputHtml}
                  </div>
                  <label class="ld-field">
                    <span class="ld-label">单位（选填）</span>
                    <input class="ld-input" type="text" data-pf-prop="unit" value="${escapeHtml(f.unit ?? '')}" maxlength="30" placeholder="如 小时、kg" ${!modEditable ? 'disabled' : ''} />
                  </label>
                  <label class="ld-field">
                    <span class="ld-label">单选选项（逗号分隔）</span>
                    <input class="ld-input" type="text" data-pf-prop="options" value="${escapeHtml(optionsStr)}" placeholder="如 初级, 进阶" ${!modEditable ? 'disabled' : ''} />
                  </label>
                </div>
              </div>`;
            })
            .join('')}
        </div>`;

  return `<div class="ld-card-list" id="ld-profile-settings">
    ${leaveGuardHtml}
    ${renderProfileStatusBar(state)}
    ${conflictPanelHtml}
    ${valErrorHtml}
    ${pendingBannerHtml}

    <form class="ld-form-grid" id="ld-form-profile" data-base-version="${pf.baseVersion}">
      <div class="ld-card">
        ${renderSlashTitle('个人资料', { tag: 'h3' })}
        <div class="ld-form-row">
          <label class="ld-field">
            <span class="ld-label">昵称</span>
            <input class="ld-input" type="text" name="nickname" id="ld-profile-nickname" maxlength="60" required value="${escapeHtml(pf.nickname)}" />
          </label>
          <label class="ld-field">
            <span class="ld-label">时区</span>
            <input class="ld-input" type="text" name="timezone" id="ld-profile-timezone" list="ld-timezone-datalist" required value="${escapeHtml(pf.timezone)}" />
            <datalist id="ld-timezone-datalist">
              <option value="Asia/Shanghai"></option>
              <option value="UTC"></option>
              <option value="Asia/Tokyo"></option>
              <option value="America/New_York"></option>
              <option value="Europe/London"></option>
            </datalist>
          </label>
        </div>
        <div class="ld-field">
          <span class="ld-label">
            <label for="ld-profile-bio" style="cursor:pointer;">个人简介</label>
            <label style="display:inline-flex;align-items:center;gap:6px;font-weight:400;color:var(--ld-text-secondary);cursor:pointer;">
              <input type="checkbox" name="bio_is_null" id="ld-profile-bio-null" ${pf.bioIsNull ? 'checked' : ''} />
              <span>清空简介</span>
            </label>
          </span>
          <textarea class="ld-textarea" name="bio" id="ld-profile-bio" maxlength="1000" placeholder="填写近期目标或个人简介">${escapeHtml(pf.bio)}</textarea>
        </div>
        <div class="ld-card-footer">
          <span class="ld-card-meta">${pf.dirty ? '有未保存的修改' : ''}</span>
          <div style="display:flex;gap:8px;">
            ${pf.dirty ? `<button type="button" class="ld-btn ld-btn-pill" data-action="profile-reset-draft">重置</button>` : ''}
            <button type="submit" class="ld-btn ld-btn-pill ld-btn-primary" id="ld-profile-save-btn" ${state.submittingModal ? 'disabled' : ''}>
              ${state.submittingModal ? '正在保存…' : pendingProfileOp ? '确认上次提交' : '保存资料'}
            </button>
          </div>
        </div>
      </div>

      <details class="ld-card ld-report-details" ${pf.fields.length > 0 ? 'open' : ''}>
        <summary><span class="ld-slash-title">自定义资料与观测项${pf.fields.length ? ` (${pf.fields.length})` : ''}</span></summary>
        <div class="ld-form-grid" style="margin-top:8px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
            <span class="ld-card-meta">可为各模块添加自定义资料项、记录观测项或统计关联项</span>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
              <select class="ld-select" id="ld-profile-add-module-select" style="width:auto;" aria-label="选择所属模块">
                ${enabledModules
                  .map(m => `<option value="${escapeHtml(m.id)}">${escapeHtml(m.name)}</option>`)
                  .join('')}
              </select>
              <select class="ld-select" id="ld-profile-add-kind-select" style="width:auto;" aria-label="选择字段类别">
                <option value="profile">资料项</option>
                <option value="observation">观测项</option>
                <option value="derived">统计关联项</option>
              </select>
              <button type="button" class="ld-btn ld-btn-pill ld-btn-sm" id="ld-profile-add-field-btn" data-action="profile-add-field" ${enabledModules.length === 0 ? 'disabled' : ''}>
                添加字段
              </button>
            </div>
          </div>
          ${fieldRowsHtml}
        </div>
      </details>
    </form>
  </div>`;
}
