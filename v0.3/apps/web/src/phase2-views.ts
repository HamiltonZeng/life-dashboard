import {
  AI_ACTION_PROPOSAL_META,
  COMPLETION_MODE_META,
  escapeHtml,
  METRIC_AGGREGATION_META,
  MODULE_COLORS,
  renderEmptyState,
  renderModuleBadge,
  REWARD_ELIGIBILITY_META,
  SUBMISSION_STATE_META,
  TASK_CATEGORY_META,
  TASK_RULE_KIND_META,
  TASK_STATUS_META,
  TREND_FALLBACK_META,
  TREND_RANGE_META,
  type ModuleColorName
} from '../../../packages/ui/src/index.js';
import type { AppState, TrendControlState } from './state.js';
import { createInitialTrendControlState } from './state.js';
import type {
  AchievementSeriesView,
  AchievementSummaryData,
  AiActionPanelScope,
  AiContextEnvelope,
  BootstrapData,
  MetricTrendData,
  ModuleRow,
  RewardSummary,
  TaskCategory,
  TaskRow,
  TaskRule,
  TaskTemplateRow,
  TrendGrain,
  TrendPin,
  TrendRange,
  WalletData,
  WalletLedgerEntry
} from './types.js';

function findModule(data: BootstrapData | null, id: string): ModuleRow | undefined {
  return data?.modules.find(m => m.id === id);
}

export function resolveColorHex(color: string | undefined): string {
  if (!color) return MODULE_COLORS.blue.accent;
  if (/^#[0-9a-fA-F]{6}$/.test(color)) return color;
  const token = MODULE_COLORS[color as ModuleColorName];
  return token ? token.accent : MODULE_COLORS.blue.accent;
}

export function renderColorSwatchBadge(color: string | undefined): string {
  const raw = color ?? 'blue';
  const hex = resolveColorHex(raw);
  const token = MODULE_COLORS[raw as ModuleColorName];
  const label = token ? token.label : raw;
  return `<span class="ld-badge" data-task-color="${escapeHtml(raw)}" title="颜色标签">
    <span class="ld-color-swatch" style="background:${escapeHtml(hex)};"></span>
    <span>${escapeHtml(label)}</span>
  </span>`;
}

export function getValidGrainsForRange(range: TrendRange): readonly TrendGrain[] {
  return TREND_RANGE_META[range]?.grains ?? ['1d'];
}

export function getDefaultGrainForRange(range: TrendRange): TrendGrain {
  return TREND_RANGE_META[range]?.defaultGrain ?? '1d';
}

// ---------------------------------------------------------------------------
// G3: Per-Panel Restricted AI Context & Action-Proposal 1.0 Entry (Disabled in MVP)
// ---------------------------------------------------------------------------

export function buildPanelAiContextEnvelope(
  panel: AiActionPanelScope,
  state: AppState,
  data: BootstrapData | null
): AiContextEnvelope {
  const tz = state.profile?.timezone ?? state.user?.timezone ?? 'Asia/Shanghai';
  const enabledMods = (data?.modules ?? []).filter(m => m.status === 'enabled').slice(0, 10);
  const modIds =
    panel !== 'home' && panel !== 'profile' && state.panels[panel as 'tasks' | 'metrics' | 'achievements' | 'records']?.moduleId
      ? [state.panels[panel as 'tasks' | 'metrics' | 'achievements' | 'records'].moduleId!]
      : enabledMods.map(m => m.id);

  return {
    panel,
    module_ids: modIds.slice(0, 10),
    record_type_ids: (data?.record_types ?? [])
      .filter(rt => modIds.includes(rt.module_id))
      .map(rt => rt.id)
      .slice(0, 20),
    metric_ids: (data?.metrics ?? [])
      .filter(m => modIds.includes(m.module_id))
      .map(m => m.id)
      .slice(0, 20),
    task_template_ids: state.taskTemplates
      .filter(t => modIds.includes(t.module_id))
      .map(t => t.id)
      .slice(0, 20),
    task_instance_ids: (state.taskInstances.length > 0 ? state.taskInstances : data?.tasks ?? [])
      .filter(t => modIds.includes(t.module_id))
      .map(t => t.id)
      .slice(0, 20),
    series_ids: state.achievementSeries
      .filter(s => modIds.includes(s.module_id))
      .map(s => s.id)
      .slice(0, 20),
    profile_field_ids: (state.profile?.module_fields ?? [])
      .filter(f => modIds.includes(f.module_id))
      .map(f => f.id)
      .slice(0, 30),
    source_record_ids: (data?.records ?? [])
      .filter(r => r.status === 'confirmed' && !r.deleted_at && modIds.includes(r.module_id))
      .map(r => r.id)
      .slice(0, 30),
    timezone: tz
  };
}

export function renderPanelAiContextBar(
  panel: AiActionPanelScope,
  state: AppState,
  data: BootstrapData | null
): string {
  const meta = AI_ACTION_PROPOSAL_META[panel];
  const ctx = buildPanelAiContextEnvelope(panel, state, data);
  return `<div class="ld-ai-context-box" id="ld-ai-proposal-bar-${escapeHtml(panel)}" data-ai-action-proposal="${escapeHtml(panel)}" data-ai-schema="action-proposal/1.0" data-ai-enabled="false">
    <div style="display:flex;flex-direction:column;gap:4px;">
      <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
        <strong style="font-size:13px;">${escapeHtml(meta.title)}</strong>
        <span class="ld-badge ld-badge-warning" data-ai-status="FEATURE_DISABLED">FEATURE_DISABLED · v0.3 开放</span>
        <span class="ld-badge">intent: <code>${escapeHtml(meta.intent)}</code></span>
      </div>
      <div style="font-size:12px;color:var(--ld-text-secondary);">
        ${escapeHtml(meta.contextScopeNote)} · 允许候选动作：<code>${escapeHtml(meta.allowedActions.join(' / '))}</code>（绝不包含余额/奖励/直接解锁字段）
      </div>
      <div class="ld-card-meta" style="font-size:11px;">
        <span>限量授权白名单：模块(${ctx.module_ids.length}) · 模板(${ctx.record_type_ids.length}) · 指标(${ctx.metric_ids.length}) · 任务模板(${ctx.task_template_ids.length}) · 系列(${ctx.series_ids.length}) · 资料字段(${ctx.profile_field_ids.length})</span>
      </div>
    </div>
    <div style="display:flex;align-items:center;gap:6px;">
      <button type="button" class="ld-btn ld-btn-sm" data-action="ai-proposal-preview-disabled" data-ai-panel="${escapeHtml(panel)}" disabled aria-disabled="true">
        生成候选预览（未开放）
      </button>
    </div>
  </div>`;
}

// ---------------------------------------------------------------------------
// G1: Periodic Tasks, Rules, Combination Filter & Reward Status
// ---------------------------------------------------------------------------

export function describePhase2Rule(data: BootstrapData | null, rule: TaskRule | null | undefined): string {
  if (!rule) return '无需关联记录，可随时手动确认完成';
  const tpl = data?.record_types.find(rt => rt.id === rule.record_type_id);
  const tplName = tpl ? `「${tpl.name}」` : '指定记录模板';
  const filterNote =
    'filters' in rule && rule.filters && rule.filters.length > 0
      ? `（含 ${rule.filters.length} 项筛选条件）`
      : '';

  if (rule.kind === 'linked_exists') {
    return `周期内至少关联 1 条已确认的${tplName}记录`;
  }
  if (rule.kind === 'linked_field_gte') {
    const field = tpl?.fields.find(f => f.key === rule.field_key);
    const fLabel = field ? field.label : rule.field_key;
    const unit = field?.unit ? ` ${field.unit}` : '';
    return `关联的${tplName}记录中，单条「${fLabel}」≥ ${rule.threshold}${unit}`;
  }
  if (rule.kind === 'count') {
    return `周期内${tplName}记录累计 ≥ ${rule.threshold} 次${filterNote}`;
  }
  if (rule.kind === 'distinct_days') {
    return `周期内${tplName}记录累计 ≥ ${rule.threshold} 天${filterNote}`;
  }
  if (rule.kind === 'sum') {
    const field = tpl?.fields.find(f => f.key === rule.field_key);
    const fLabel = field ? field.label : rule.field_key;
    return `周期内${tplName}「${fLabel}」累计 ≥ ${rule.threshold} ${rule.unit}${filterNote}`;
  }
  return '自定义完成规则';
}

export function renderTaskRewardPill(reward: RewardSummary | undefined, category?: TaskCategory): string {
  const catMeta = TASK_CATEGORY_META[category ?? 'main'] ?? TASK_CATEGORY_META.main;
  const r: RewardSummary = reward ?? {
    policy_version: 'reward-policy-v1',
    candidate_amount: String(catMeta.rewardAmount),
    net_amount: '0',
    eligibility: 'pending',
    quota_period: null,
    reversed: false
  };
  const eligMeta = REWARD_ELIGIBILITY_META[r.eligibility] ?? REWARD_ELIGIBILITY_META.pending;
  const badgeTone =
    r.reversed
      ? 'ld-badge-danger'
      : eligMeta.tone === 'success'
        ? 'ld-badge-success'
        : eligMeta.tone === 'warning'
          ? 'ld-badge-warning'
          : '';

  const stateLabel = r.reversed
    ? `已冲正（净得 ${r.net_amount} 代币）`
    : r.eligibility === 'eligible'
      ? `已获得 +${r.net_amount} 代币`
      : eligMeta.label;

  return `<div class="ld-reward-pill" data-task-reward-eligibility="${escapeHtml(r.eligibility)}" data-task-reward-reversed="${String(r.reversed)}" style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;font-size:12px;">
    <span class="ld-badge ${badgeTone}">奖励 ${escapeHtml(r.candidate_amount)} 代币 · ${escapeHtml(stateLabel)}</span>
  </div>`;
}

export function renderTasksCombinationFilterBar(state: AppState, data: BootstrapData): string {
  const tf = state.taskFilter;
  const activeModId = state.panels.tasks.moduleId ?? 'all';
  const modules = data.modules.filter(m =>
    state.showInactiveModulesInFilter ? true : m.status === 'enabled'
  );

  const allTasks = state.taskInstances.length > 0 ? state.taskInstances : data.tasks;
  const customColors = Array.from(
    new Set(
      allTasks
        .map(t => t.color)
        .filter((c): c is string => typeof c === 'string' && /^#[0-9a-fA-F]{6}$/.test(c))
    )
  );
  const hasActiveFilter =
    tf.category !== 'all' || tf.status !== 'all' || tf.color !== 'all' || tf.pinnedOnly;

  return `<details class="ld-card" id="ld-tasks-filter-bar" data-tasks-filter="combination" ${hasActiveFilter ? 'open' : ''}>
    <summary>筛选任务${hasActiveFilter ? '（已启用筛选）' : ''}</summary>
    <div style="display:flex;flex-direction:column;gap:12px;padding-top:10px;">
      <div class="ld-form-row" style="grid-template-columns:repeat(auto-fit,minmax(155px,1fr));gap:10px;">
        <label class="ld-field">
          <span class="ld-label">任务类别</span>
          <select class="ld-select" id="ld-task-filter-category" data-action="task-filter-change" data-filter-key="category">
            <option value="all" ${tf.category === 'all' ? 'selected' : ''}>全部类别</option>
            <option value="main" ${tf.category === 'main' ? 'selected' : ''}>主线任务</option>
            <option value="daily" ${tf.category === 'daily' ? 'selected' : ''}>每日委托</option>
            <option value="weekly" ${tf.category === 'weekly' ? 'selected' : ''}>周常委托</option>
            <option value="monthly" ${tf.category === 'monthly' ? 'selected' : ''}>月常委托</option>
          </select>
        </label>
        <label class="ld-field">
          <span class="ld-label">所属模块</span>
          <select class="ld-select" id="ld-task-filter-module" data-action="task-filter-change" data-filter-key="moduleId">
            <option value="all" ${activeModId === 'all' ? 'selected' : ''}>全部模块</option>
            ${modules
              .map(
                m =>
                  `<option value="${escapeHtml(m.id)}" ${activeModId === m.id ? 'selected' : ''}>${escapeHtml(m.name)}</option>`
              )
              .join('')}
          </select>
        </label>
        <label class="ld-field">
          <span class="ld-label">任务状态</span>
          <select class="ld-select" id="ld-task-filter-status" data-action="task-filter-change" data-filter-key="status">
            <option value="all" ${tf.status === 'all' ? 'selected' : ''}>全部状态</option>
            <option value="open" ${tf.status === 'open' ? 'selected' : ''}>待办与进行中</option>
            <option value="pending" ${tf.status === 'pending' ? 'selected' : ''}>待开始</option>
            <option value="partial" ${tf.status === 'partial' ? 'selected' : ''}>部分完成</option>
            <option value="completed" ${tf.status === 'completed' ? 'selected' : ''}>已完成</option>
            <option value="ended" ${tf.status === 'ended' ? 'selected' : ''}>已结束未完成</option>
            <option value="needs_review" ${tf.status === 'needs_review' ? 'selected' : ''}>待复核</option>
            <option value="cancelled" ${tf.status === 'cancelled' ? 'selected' : ''}>已取消</option>
          </select>
        </label>
        <label class="ld-field">
          <span class="ld-label">颜色标签</span>
          <select class="ld-select" id="ld-task-filter-color" data-action="task-filter-change" data-filter-key="color">
            <option value="all" ${tf.color === 'all' ? 'selected' : ''}>全部颜色</option>
            ${Object.values(MODULE_COLORS)
              .map(
                c =>
                  `<option value="${c.key}" ${tf.color === c.key ? 'selected' : ''}>${escapeHtml(c.label)}</option>`
              )
              .join('')}
            ${customColors
              .map(
                hex =>
                  `<option value="${escapeHtml(hex)}" ${tf.color.toLowerCase() === hex.toLowerCase() ? 'selected' : ''}>自定义 (${escapeHtml(hex)})</option>`
              )
              .join('')}
          </select>
        </label>
        <label class="ld-field" style="justify-content:flex-end;">
          <span class="ld-label">首页固定</span>
          <label style="display:inline-flex;align-items:center;gap:8px;cursor:pointer;padding:8px 0;">
            <input type="checkbox" id="ld-task-filter-pinned" data-action="task-filter-change" data-filter-key="pinnedOnly" ${tf.pinnedOnly ? 'checked' : ''} />
            <span>仅看已固定到首页</span>
          </label>
        </label>
      </div>
      <div>
        <button type="button" class="ld-btn ld-btn-sm" id="ld-tasks-filter-reset-btn" data-action="tasks-filter-reset">
          重置筛选
        </button>
      </div>
    </div>
  </details>`;
}

export function isTaskOrTemplatePinned(
  state: AppState,
  task: TaskRow
): { isPinned: boolean; pinKind: 'template' | 'instance'; pinId: string } {
  const prefs = state.homePreferences ?? state.home?.preferences;
  const typedPins = prefs?.task_pins ?? [];
  const legacyPins = prefs?.pinned_task_ids ?? [];
  const isPhase2Template = state.taskTemplates.some(tpl => tpl.id === task.template_id && tpl.phase2);

  if (isPhase2Template) {
    const pinnedTpl = typedPins.some(p => p.kind === 'template' && p.id === task.template_id);
    if (pinnedTpl) {
      return { isPinned: true, pinKind: 'template', pinId: task.template_id };
    }
  }
  const pinnedInst =
    typedPins.some(p => p.kind === 'instance' && p.id === task.id) ||
    legacyPins.includes(task.id);
  return {
    isPinned: pinnedInst,
    pinKind: isPhase2Template ? 'template' : 'instance',
    pinId: isPhase2Template ? task.template_id : task.id
  };
}

export function renderTaskTemplateSection(state: AppState, data: BootstrapData): string {
  const activeModId = state.panels.tasks.moduleId;
  const templates = state.taskTemplates.filter(tpl =>
    activeModId ? tpl.module_id === activeModId : true
  );
  const typedPins = state.homePreferences?.task_pins ?? state.home?.preferences?.task_pins ?? [];

  return `<details class="ld-card" id="ld-task-templates-section" data-section="task-templates">
    <summary>周期与主线任务模板 (${templates.length})</summary>
    <div style="display:flex;flex-direction:column;gap:12px;padding-top:10px;">
      <div class="ld-card-top">
        <span class="ld-card-meta">管理重复生成的每日、每周、每月习惯模板及长期主线目标。</span>
        <button type="button" class="ld-btn ld-btn-sm ld-btn-primary" id="ld-open-create-task-template-btn" data-action="open-create-task-template">
          ＋ 新建周期/主线模板
        </button>
      </div>
      ${
        templates.length === 0
          ? `<div class="ld-card-meta">暂无周期或主线模板，点击右上角可创建。</div>`
          : `<div class="ld-card-grid">
              ${templates
                .map(tpl => {
                  const mod = findModule(data, tpl.module_id);
                  const def = tpl.definition;
                  const catMeta = TASK_CATEGORY_META[def.category] ?? TASK_CATEGORY_META.main;
                  const isPinned = typedPins.some(p => p.kind === 'template' && p.id === tpl.id);
                  return `<article class="ld-card" data-task-template-card="${escapeHtml(tpl.id)}">
                    <div class="ld-card-top">
                      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                        ${renderModuleBadge(mod, true)}
                        <span class="ld-badge ld-badge-info">${escapeHtml(catMeta.shortLabel)}</span>
                        ${renderColorSwatchBadge(def.color)}
                        <span class="ld-badge ${tpl.status === 'enabled' ? 'ld-badge-success' : ''}">${tpl.status === 'enabled' ? '启用中' : '已归档'}</span>
                      </div>
                    </div>
                    <div>
                      <h4 class="ld-card-title">${escapeHtml(def.title)}</h4>
                      <div class="ld-card-meta" style="margin-top:4px;flex-direction:column;align-items:flex-start;gap:2px;">
                        <span><strong>完成条件：</strong>${escapeHtml(describePhase2Rule(data, def.rule))}</span>
                        <span><strong>奖励：</strong>${catMeta.rewardAmount} 代币（${escapeHtml(catMeta.quotaWindow)}）</span>
                      </div>
                    </div>
                    ${
                      tpl.next_definition && tpl.effective_at
                        ? `<div class="ld-badge ld-badge-warning" style="align-self:flex-start;" data-template-pending-change="${escapeHtml(tpl.id)}">
                            下一周期将更新为「${escapeHtml(tpl.next_definition.title)}」
                          </div>`
                        : ''
                    }
                    <div class="ld-card-footer">
                      <div style="display:flex;gap:6px;flex-wrap:wrap;">
                        <button type="button" class="ld-btn ld-btn-sm" data-action="open-edit-task-template" data-template-id="${escapeHtml(tpl.id)}">
                          ${def.category === 'main' ? '归档模板' : '编辑模板'}
                        </button>
                        ${
                          tpl.current_instance_id
                            ? `<button type="button" class="ld-btn ld-btn-sm" data-action="open-task-detail" data-task-id="${escapeHtml(tpl.current_instance_id)}">查看本期</button>`
                            : ''
                        }
                      </div>
                      <button type="button" class="ld-btn ld-btn-sm" data-action="task-toggle-typed-pin" data-pin-kind="template" data-pin-id="${escapeHtml(tpl.id)}">
                        ${isPinned ? '取消固定' : '固定到首页'}
                      </button>
                    </div>
                  </article>`;
                })
                .join('')}
            </div>`
      }
    </div>
  </details>`;
}

// ---------------------------------------------------------------------------
// G1: Achievement Series & Multi-Milestones
// ---------------------------------------------------------------------------

export function computeFallbackAchievementSummary(
  state: AppState,
  data: BootstrapData
): AchievementSummaryData {
  if (state.achievementSummary) return state.achievementSummary;
  const enabledModIds = new Set(
    data.modules.filter(m => m.status === 'enabled').map(m => m.id)
  );
  const activeDefs = new Set(
    data.achievement_definitions
      .filter(d => enabledModIds.has(d.module_id))
      .map(d => d.id)
  );
  const legacyUnlocked = data.achievement_awards.filter(
    a => activeDefs.has(a.achievement_id) && a.state === 'unlocked'
  ).length;
  const legacyReview = data.achievement_awards.filter(
    a => activeDefs.has(a.achievement_id) && a.state === 'needs_review'
  ).length;

  let seriesUnlockedAwards = 0;
  let seriesReviewAwards = 0;
  let achievedSeries = 0;
  for (const s of state.achievementSeries) {
    if (!enabledModIds.has(s.module_id)) continue;
    let hasUnlockedInSeries = false;
    for (const m of s.milestones) {
      if (m.award?.state === 'unlocked') {
        seriesUnlockedAwards += 1;
        hasUnlockedInSeries = true;
      } else if (m.award?.state === 'needs_review') {
        seriesReviewAwards += 1;
      }
    }
    if (hasUnlockedInSeries) achievedSeries += 1;
  }

  return {
    effective_awards_count: legacyUnlocked + seriesUnlockedAwards,
    achieved_series_count: achievedSeries,
    needs_review_count: legacyReview + seriesReviewAwards,
    legacy_effective_awards_count: legacyUnlocked
  };
}

export function renderAchievementSummaryBar(state: AppState, data: BootstrapData): string {
  const summary = computeFallbackAchievementSummary(state, data);
  return `<section class="ld-card" id="ld-achievement-summary-bar" data-achievement-summary="true">
    <div class="ld-card-top">
      <h3 class="ld-card-title">成就概览</h3>
      <button type="button" class="ld-btn ld-btn-sm ld-btn-primary" id="ld-open-create-series-btn" data-action="open-create-achievement-series">
        ＋ 新建多门槛成就系列
      </button>
    </div>
    <div class="ld-wallet-summary-grid">
      <div class="ld-wallet-stat-box" data-summary-stat="effective_awards_count">
        <span class="ld-card-meta">已获得徽章</span>
        <span class="ld-wallet-stat-val">${summary.effective_awards_count}</span>
      </div>
      <div class="ld-wallet-stat-box" data-summary-stat="achieved_series_count">
        <span class="ld-card-meta">已达成系列</span>
        <span class="ld-wallet-stat-val">${summary.achieved_series_count}</span>
      </div>
      <div class="ld-wallet-stat-box" data-summary-stat="needs_review_count">
        <span class="ld-card-meta">待复核</span>
        <span class="ld-wallet-stat-val" style="color:${summary.needs_review_count > 0 ? 'var(--ld-warning)' : 'var(--ld-text-primary)'};">${summary.needs_review_count}</span>
      </div>
    </div>
  </section>`;
}

export function renderAchievementSeriesList(state: AppState, data: BootstrapData): string {
  const activeModId = state.panels.achievements.moduleId;
  const subTab = state.panels.achievements.subTab;
  const enabledModIds = new Set(
    data.modules.filter(m => m.status === 'enabled').map(m => m.id)
  );

  const seriesList = state.achievementSeries.filter(s => {
    if (!state.showInactiveModulesInFilter && !enabledModIds.has(s.module_id)) return false;
    if (activeModId && s.module_id !== activeModId) return false;
    if (subTab === 'unlocked') return s.milestones.some(m => m.award?.state === 'unlocked');
    if (subTab === 'needs_review') return s.milestones.some(m => m.award?.state === 'needs_review');
    if (subTab === 'locked') return s.milestones.every(m => !m.award);
    return true;
  });

  if (seriesList.length === 0) {
    return `<section class="ld-card" id="ld-achievement-series-section">
      <div class="ld-card-top">
        <h3 class="ld-card-title">多门槛成就系列 (0)</h3>
      </div>
      <div class="ld-card-meta">暂无多门槛成就系列，点击上方「＋ 新建多门槛成就系列」可创建如 1 / 3 / 10 天阶段目标。</div>
    </section>`;
  }

  return `<section class="ld-card" id="ld-achievement-series-section">
    <div class="ld-card-top">
      <h3 class="ld-card-title">多门槛成就系列 (${seriesList.length})</h3>
    </div>
    <div class="ld-card-list">
      ${seriesList
        .map(s => {
          const mod = findModule(data, s.module_id);
          const tpl = data.record_types.find(rt => rt.id === s.record_type_id);
          const field = tpl?.fields.find(f => f.key === s.definition.field_key);
          const unlockedCount = s.milestones.filter(m => m.award?.state === 'unlocked').length;
          const reviewCount = s.milestones.filter(m => m.award?.state === 'needs_review').length;
          const next=s.milestones.find(m=>m.award?.state!=='unlocked');
          const last=s.milestones.map(m=>m.award?.unlocked_at).filter((v):v is string=>Boolean(v)).sort().at(-1);
          const aggLabel =
            s.definition.aggregation === 'distinct_days'
              ? '累计天数'
              : s.definition.aggregation === 'count'
                ? '累计次数'
                : `累计${field?.label ?? '数值'}`;

          return `<article class="ld-card" data-achievement-series-card="${escapeHtml(s.id)}">
            <div class="ld-card-top">
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                ${renderModuleBadge(mod)}
                <span class="ld-badge ld-badge-info">${escapeHtml(aggLabel)}</span>
                <span class="ld-badge">里程碑 ${unlockedCount} / ${s.milestones.length}</span>
                ${reviewCount > 0 ? `<span class="ld-badge ld-badge-warning">⚠ 待复核 ${reviewCount}</span>` : ''}
              </div>
              <span class="ld-card-meta">${escapeHtml(tpl?.name ?? '记录模板')}</span>
            </div>
            <div>
              <h4 class="ld-card-title">${escapeHtml(s.definition.name)}</h4>
              <div class="ld-card-meta" style="margin-top:4px;">
                <span>当前累计：<strong>${escapeHtml(s.progress.value)} ${escapeHtml(s.definition.unit)}</strong></span>
                ${next && s.progress.value!=null ? `<span>· 距「${escapeHtml(next.label)}」还差 ${escapeHtml(String(Math.max(0,Number((Number(next.threshold)-Number(s.progress.value)).toPrecision(12)))))} ${escapeHtml(s.definition.unit)}</span>` : ''}
                ${last?`<span>· 最近解锁 ${escapeHtml(new Date(last).toLocaleDateString('zh-CN',{timeZone:s.definition.timezone}))}</span>`:''}
              </div>
            </div>
            <div class="ld-series-milestone-track">
              ${s.milestones
                .map(m => {
                  const aw = m.award;
                  const stateCls =
                    aw?.state === 'unlocked'
                      ? 'is-unlocked'
                      : aw?.state === 'needs_review'
                        ? 'is-needs-review'
                        : '';
                  const badgeHtml =
                    aw?.state === 'unlocked'
                      ? `<span class="ld-badge ld-badge-success">🏆 已解锁</span>`
                      : aw?.state === 'needs_review'
                        ? `<span class="ld-badge ld-badge-warning">⚠ 待复核</span>`
                        : `<span class="ld-badge">未解锁</span>`;
                  return `<div class="ld-milestone-node ${stateCls}" data-milestone-id="${escapeHtml(m.id)}" data-milestone-threshold="${escapeHtml(m.threshold)}" data-milestone-state="${escapeHtml(aw?.state ?? 'locked')}">
                    <div style="display:flex;align-items:center;justify-content:space-between;gap:4px;">
                      <strong>≥ ${escapeHtml(m.threshold)} ${escapeHtml(s.definition.unit)}</strong>
                      ${badgeHtml}
                    </div>
                    ${m.label ? `<div style="font-size:12px;color:var(--ld-text-secondary);">${escapeHtml(m.label)}</div>` : ''}
                    ${
                      aw?.state === 'needs_review'
                        ? `<div style="font-size:11px;color:var(--ld-warning);">原解锁值 ${escapeHtml(String(aw.original_evidence.value ?? '0'))} → 当前 ${escapeHtml(String(aw.evidence.value ?? '0'))}</div>`
                        : !aw
                          ? `<div style="font-size:11px;color:var(--ld-text-muted);">进度 ${escapeHtml(s.progress.value)} / ${escapeHtml(m.threshold)}</div>`
                          : ''
                    }
                  </div>`;
                })
                .join('')}
            </div>
            <div class="ld-card-footer">
              <div style="display:flex;gap:8px;flex-wrap:wrap;">
                <button type="button" class="ld-btn ld-btn-sm" data-action="series-view-sources" data-series-id="${escapeHtml(s.id)}">
                  查看依据记录 (${s.progress.source_record_ids.length})
                </button>
                <button type="button" class="ld-btn ld-btn-sm" data-action="open-series-detail" data-series-id="${escapeHtml(s.id)}">
                  详情
                </button>
              </div>
            </div>
          </article>`;
        })
        .join('')}
    </div>
  </section>`;
}

// ---------------------------------------------------------------------------
// G2: Metric Trend SVG Line Chart, Interactive Points & View Filters
// ---------------------------------------------------------------------------

export function buildLocalFallbackTrend(
  metricId: string,
  state: AppState,
  data: BootstrapData | null,
  ctrl: TrendControlState
): MetricTrendData | null {
  const metric = data?.metrics.find(m => m.id === metricId);
  if (!metric) return null;
  const cached = state.metricTrends[metricId];
  if (cached && cached.range===ctrl.range && cached.grain===ctrl.grain && cached.precision===ctrl.precision) {
    return cached;
  }
  return null;
}

export function renderTrendSvgChart(
  trend: MetricTrendData,
  selectedPointKey: string | null = null,
  compact = false
): string {
  const buckets = trend.buckets;
  const width = compact ? 300 : 640;
  const height = compact ? 132 : 180;
  const padLeft = compact ? 30 : 44;
  const padRight = 20;
  const padTop = 20;
  const padBottom = 32;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const numericValues = buckets
    .map(b => (b.value !== null && b.value !== undefined ? Number(b.value) : null))
    .filter((v): v is number => v !== null && Number.isFinite(v));

  const minVal = numericValues.length > 0 ? Math.min(0, ...numericValues) : 0;
  const maxVal = numericValues.length > 0 ? Math.max(1, ...numericValues) : 10;
  const span = maxVal - minVal === 0 ? 1 : maxVal - minVal;

  const xOf = (idx: number) =>
    buckets.length <= 1
      ? padLeft + plotW / 2
      : padLeft + (idx / (buckets.length - 1)) * plotW;
  const yOf = (val: number) => padTop + plotH - ((val - minVal) / span) * plotH;

  // Build disconnected polyline segments: null breaks the segment, 0 stays connected!
  const segments: string[][] = [];
  let currentSeg: string[] = [];
  buckets.forEach((b, idx) => {
    if (b.value === null || b.value === undefined) {
      if (currentSeg.length > 0) {
        segments.push(currentSeg);
        currentSeg = [];
      }
    } else {
      const n = Number(b.value);
      if (Number.isFinite(n)) {
        currentSeg.push(`${xOf(idx).toFixed(1)},${yOf(n).toFixed(1)}`);
      }
    }
  });
  if (currentSeg.length > 0) segments.push(currentSeg);

  const polylinesSvg = segments
    .filter(seg => seg.length >= 2)
    .map(
      seg =>
        `<polyline fill="none" stroke="var(--ld-accent)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" points="${seg.join(' ')}" data-trend-segment="true" />`
    )
    .join('');

  const pointsSvg = buckets
    .map((b, idx) => {
      const cx = xOf(idx).toFixed(1);
      const key = `${b.start_date}..${b.end_date}`;
      const isSelected = selectedPointKey === key || (!selectedPointKey && idx === buckets.length - 1);
      if (b.value === null || b.value === undefined) {
        const cy = (padTop + plotH / 2).toFixed(1);
        return `<g class="ld-trend-point is-null" tabindex="0" role="button" aria-label="${escapeHtml(b.start_date)} 至 ${escapeHtml(b.end_date)}: 暂无数据" data-action="trend-select-point" data-metric-id="${escapeHtml(trend.metric_id)}" data-point-key="${escapeHtml(key)}" data-point-null="true">
          <circle cx="${cx}" cy="${cy}" r="12" fill="transparent" pointer-events="all" />
          <circle cx="${cx}" cy="${cy}" r="${isSelected ? '5.5' : '4'}" fill="var(--ld-bg-card)" stroke="var(--ld-text-muted)" stroke-dasharray="2,2" stroke-width="1.5" />
        </g>`;
      }
      const n = Number(b.value);
      const cy = yOf(Number.isFinite(n) ? n : 0).toFixed(1);
      return `<g class="ld-trend-point" tabindex="0" role="button" aria-label="${escapeHtml(b.start_date)} 至 ${escapeHtml(b.end_date)}: ${escapeHtml(String(b.display_value))} ${escapeHtml(trend.unit)}" data-action="trend-select-point" data-metric-id="${escapeHtml(trend.metric_id)}" data-point-key="${escapeHtml(key)}" data-point-value="${escapeHtml(String(b.value))}" data-point-display="${escapeHtml(String(b.display_value))}">
        <circle cx="${cx}" cy="${cy}" r="12" fill="transparent" pointer-events="all" />
          <circle cx="${cx}" cy="${cy}" r="${isSelected ? '6.5' : '4.5'}" fill="${b.incomplete ? 'var(--ld-warning)' : 'var(--ld-accent)'}" stroke="var(--ld-bg-card)" stroke-width="2" />
      </g>`;
    })
    .join('');

  const selectedBucket =
    buckets.find(b => `${b.start_date}..${b.end_date}` === selectedPointKey) ??
    buckets[buckets.length - 1];

  const detailTooltip = selectedBucket
    ? `<div class="ld-trend-tooltip" data-trend-point-detail="${escapeHtml(`${selectedBucket.start_date}..${selectedBucket.end_date}`)}">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
          <div>
            <strong>${escapeHtml(selectedBucket.start_date === selectedBucket.end_date ? selectedBucket.start_date : `${selectedBucket.start_date} ~ ${selectedBucket.end_date}`)}</strong>
            ${selectedBucket.incomplete ? '<span class="ld-badge ld-badge-warning" style="margin-left:6px;">本期进行中</span>' : ''}
          </div>
          <span class="ld-badge">有效天数 ${selectedBucket.valid_days} / ${selectedBucket.expected_days}</span>
        </div>
        <div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap;">
          <span>数值：<strong data-bucket-display-value="${escapeHtml(String(selectedBucket.display_value ?? 'null'))}" data-bucket-raw-value="${escapeHtml(String(selectedBucket.value ?? 'null'))}">${selectedBucket.display_value !== null ? `${escapeHtml(selectedBucket.display_value)} ${escapeHtml(trend.unit)}` : '暂无数据'}</strong></span>
          ${
            selectedBucket.excluded_dates.length > 0
              ? `<span class="ld-card-meta">已排除 ${selectedBucket.excluded_dates.length} 天</span>`
              : ''
          }
        </div>
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
          <span style="color:var(--ld-text-muted);">来源记录 ${selectedBucket.source_record_ids.length} 条</span>
          <button type="button" class="ld-btn ld-btn-sm" data-point-key="${escapeHtml(`${selectedBucket.start_date}..${selectedBucket.end_date}`)}" data-action="trend-bucket-sources" data-metric-id="${escapeHtml(trend.metric_id)}" data-source-ids="${escapeHtml(selectedBucket.source_record_ids.join(','))}">
            查看来源记录 (${selectedBucket.source_record_ids.length})
          </button>
        </div>
      </div>`
    : '';

  let tooltipHtml = detailTooltip;
  if (compact && selectedBucket) {
    const b = selectedBucket;
    const day = b.start_date === b.end_date ? b.start_date : b.start_date + ' 至 ' + b.end_date;
    const value = b.display_value === null ? '暂无数据' : b.display_value + ' ' + trend.unit;
    tooltipHtml = `<div class="ld-trend-tooltip" data-trend-point-detail="${escapeHtml(b.start_date + '..' + b.end_date)}">
      <strong>${escapeHtml(day)} · ${escapeHtml(value)}</strong>
      <span>${b.incomplete ? '本期进行中 · ' : ''}${b.source_record_ids.length} 条来源记录</span>
      ${b.source_record_ids.length ? `<button type="button" class="ld-btn ld-btn-sm" data-action="trend-bucket-sources" data-metric-id="${escapeHtml(trend.metric_id)}" data-point-key="${escapeHtml(b.start_date + '..' + b.end_date)}">查看来源记录</button>` : ''}
    </div>`;
  }
  return `<div class="ld-trend-chart-wrap" data-trend-chart="${escapeHtml(trend.metric_id)}" data-trend-range="${escapeHtml(trend.range)}" data-trend-grain="${escapeHtml(trend.grain)}">
    <svg class="ld-trend-svg" viewBox="0 0 ${width} ${height}" role="group" aria-label="数值趋势折线图 (${escapeHtml(trend.start_date)} 至 ${escapeHtml(trend.end_date)})">
      <line x1="${padLeft}" y1="${padTop}" x2="${padLeft}" y2="${padTop + plotH}" stroke="var(--ld-border-strong)" stroke-width="1" />
      <line x1="${padLeft}" y1="${padTop + plotH}" x2="${padLeft + plotW}" y2="${padTop + plotH}" stroke="var(--ld-border-strong)" stroke-width="1" />
      <text x="${padLeft - 6}" y="${padTop + 10}" text-anchor="end" fill="var(--ld-text-muted)" font-size="${compact ? 13 : 10}">${escapeHtml(String(maxVal))}</text>
      <text x="${padLeft - 6}" y="${padTop + plotH}" text-anchor="end" fill="var(--ld-text-muted)" font-size="${compact ? 13 : 10}">${escapeHtml(String(minVal))}</text>
      <text x="${padLeft}" y="${height - 8}" text-anchor="start" fill="var(--ld-text-muted)" font-size="${compact ? 13 : 10}">${escapeHtml(trend.start_date)}</text>
      <text x="${padLeft + plotW}" y="${height - 8}" text-anchor="end" fill="var(--ld-text-muted)" font-size="${compact ? 13 : 10}">${escapeHtml(trend.end_date)}</text>
      ${polylinesSvg}
      ${pointsSvg}
    </svg>
    ${tooltipHtml}
  </div>`;
}

export function renderMetricTrendSection(
  metricId: string,
  state: AppState,
  data: BootstrapData | null,
  options: { compactForHome?: boolean; explicitTrend?: MetricTrendData } = {}
): string {
  const metric = data?.metrics.find(m => m.id === metricId);
  const defaultPrec = metric?.definition.display_precision ?? 0;
  const ctrl = state.metricTrendControls[metricId] ?? createInitialTrendControlState(defaultPrec);
  const trend = options.explicitTrend ?? buildLocalFallbackTrend(metricId, state, data, ctrl);
  if(!trend)return `<div class="ld-card-meta" role="status" data-trend-unavailable="${escapeHtml(metricId)}">${escapeHtml(state.metricTrendErrors?.[metricId]??'趋势数据尚未加载')} <button class="ld-btn" data-action="trend-retry" data-metric-id="${escapeHtml(metricId)}">重新读取趋势</button></div>`;

  const validGrains = getValidGrainsForRange(trend.range);
  const pinnedTrends = state.homePreferences?.pinned_trends ?? state.home?.preferences?.pinned_trends ?? [];
  const isPinned = pinnedTrends.some((p: TrendPin) => p.metric_id === metricId);
  const fbReason = trend.exclusions.fallback_reason;
  const fbMeta = fbReason ? TREND_FALLBACK_META[fbReason] : null;

  if (options.compactForHome) {
    return `<article class="ld-card" data-home-trend-card="${escapeHtml(metricId)}">
      <div class="ld-card-top">
        <div>
          <h4 class="ld-card-title">${escapeHtml(metric?.definition.name ?? '固定趋势图')} · ${escapeHtml(TREND_RANGE_META[trend.range]?.shortLabel ?? trend.range)}</h4>
          <p class="ld-panel-subtitle">${trend.coverage.expected_days} 天中有 ${trend.coverage.valid_days} 天有数据 · 单位为${escapeHtml(trend.unit)}</p>
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          <button type="button" class="ld-btn ld-btn-sm" data-action="home-metric-detail" data-metric-id="${escapeHtml(metricId)}">查看趋势详情</button>
          <button type="button" class="ld-btn ld-btn-sm" data-action="trend-toggle-pin" data-metric-id="${escapeHtml(metricId)}">取消固定趋势</button>
        </div>
      </div>
      ${renderTrendSvgChart(trend, ctrl.selectedPointKey, true)}
    </article>`;
  }

  const grainLabels: Record<string, string> = { '1d': '按日', '1w': '按周', '1m': '按月' };

  return `<div class="ld-form-grid" id="ld-metric-trend-panel-${escapeHtml(metricId)}" data-metric-trend-panel="${escapeHtml(metricId)}" style="margin-top:10px;padding-top:10px;border-top:1px solid var(--ld-border);">
    <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
        ${(['last_7_days', 'month', 'quarter', 'year'] as const)
          .map(
            r =>
              `<button type="button" class="ld-btn ld-btn-sm ${trend.range === r ? 'ld-btn-primary' : ''}" data-action="trend-set-range" data-metric-id="${escapeHtml(metricId)}" data-range="${r}">${escapeHtml(TREND_RANGE_META[r].shortLabel)}</button>`
          )
          .join('')}
      </div>
      <button type="button" class="ld-btn ld-btn-sm" data-action="trend-toggle-pin" data-metric-id="${escapeHtml(metricId)}">
        ${isPinned ? '取消固定趋势' : '固定趋势到首页'}
      </button>
    </div>

    <div class="ld-card-meta">
      <span>${escapeHtml(trend.start_date)} ~ ${escapeHtml(trend.end_date)} · 有数据 ${trend.coverage.valid_days}/${trend.coverage.expected_days} 天</span>
    </div>

    ${
      fbMeta
        ? `<div class="ld-badge ld-badge-warning" data-trend-fallback="${escapeHtml(fbReason!)}" style="padding:8px 12px;align-self:flex-start;">
            <strong>⚠ ${escapeHtml(fbMeta.label)}：</strong>${escapeHtml(fbMeta.description)}
          </div>`
        : ''
    }

    ${renderTrendSvgChart(trend, ctrl.selectedPointKey)}

    <details style="font-size:12px;">
      <summary style="cursor:pointer;color:var(--ld-text-secondary);">
        趋势高级选项${trend.exclusions.applied_dates.length > 0 ? `（已排除 ${trend.exclusions.applied_dates.length} 天）` : ''}
      </summary>
      <div style="display:flex;flex-direction:column;gap:10px;margin-top:8px;">
        <div class="ld-trend-controls">
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
            <span style="font-size:12px;font-weight:600;">统计粒度：</span>
            ${validGrains
              .map(
                g =>
                  `<button type="button" class="ld-btn ld-btn-sm ${trend.grain === g ? 'ld-btn-primary' : ''}" data-action="trend-set-grain" data-metric-id="${escapeHtml(metricId)}" data-grain="${g}">${escapeHtml(grainLabels[g] ?? g)}</button>`
              )
              .join('')}
          </div>
          <label class="ld-field">小数位数<select class="ld-select" data-action="trend-set-precision" data-metric-id="${escapeHtml(metricId)}">${[0,1,2,3,4,5,6].map(n=>`<option value="${n}" ${ctrl.precision===n?'selected':''}>${n} 位</option>`).join('')}</select></label>
          <label class="ld-field">异常波动阈值<select class="ld-select" data-action="trend-set-variance-pct" data-metric-id="${escapeHtml(metricId)}">${[0.1,0.25,0.5,0.75,1].map(n=>`<option value="${n}" ${ctrl.varianceThreshold===n?'selected':''}>${n*100}%</option>`).join('')}</select></label>
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
            <button type="button" class="ld-btn ld-btn-sm ${trend.view_filter.variance_enabled ? 'ld-btn-primary' : ''}" data-action="trend-toggle-variance" data-metric-id="${escapeHtml(metricId)}">
              ${trend.view_filter.variance_enabled ? '✓ 已开启异常值过滤' : '开启异常值过滤'}
            </button>
            <button type="button" class="ld-btn ld-btn-sm ${trend.view_filter.include_all ? 'ld-btn-primary' : ''}" data-action="trend-toggle-include-all" data-metric-id="${escapeHtml(metricId)}">
              ${trend.view_filter.include_all ? '✓ 显示全部日期' : '恢复显示全部日期'}
            </button>
          </div>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:6px;">
          ${trend.daily_values
            .map(d => {
              const isManual = trend.exclusions.manual_dates.includes(d.date);
              const isAuto = trend.exclusions.automatic_dates.includes(d.date);
              const valLabel = d.value === null ? '无记录' : String(d.display_value);
              return `<button type="button" class="ld-btn ld-btn-sm ${d.excluded ? 'ld-btn-danger' : ''}" data-action="trend-toggle-exclude-date" data-metric-id="${escapeHtml(metricId)}" data-date="${escapeHtml(d.date)}" title="点击排除或恢复该日期">
                <span>${escapeHtml(d.date)}: ${escapeHtml(valLabel)}</span>
                ${isManual ? '<span class="ld-badge">已排除</span>' : ''}
                ${isAuto ? '<span class="ld-badge">波动较大</span>' : ''}
              </button>`;
            })
            .join('')}
        </div>
      </div>
    </details>
  </div>`;
}

// ---------------------------------------------------------------------------
// G3: Read-Only Token Wallet & Append-Only Ledger
// ---------------------------------------------------------------------------

export function renderWalletSummaryCard(state: AppState, compact = false): string {
  const wallet=state.wallet??state.home?.wallet;
  if(!wallet)return '<section class="ld-card" role="status">钱包数据尚未读取，不能确认余额。<button class="ld-btn" data-action="retry-phase2">重新读取</button></section>';

  return `<section class="ld-card" id="${compact ? 'ld-home-wallet-card' : 'ld-settings-wallet-card'}" data-wallet-card="readonly" data-wallet-balance="${escapeHtml(wallet.balance)}" data-wallet-effective-earned="${escapeHtml(wallet.effective_earned)}">
    <div class="ld-card-top">
      <div>
        <h3 class="ld-card-title">代币钱包</h3>
        <p class="ld-panel-subtitle">完成主线目标与周期习惯后按规则自动入账</p>
      </div>
    </div>
    <div class="ld-wallet-summary-grid">
      <div class="ld-wallet-stat-box">
        <span class="ld-card-meta">当前余额</span>
        <span class="ld-wallet-stat-val" data-wallet-field="balance">${escapeHtml(wallet.balance)} <small style="font-size:12px;">代币</small></span>
      </div>
      <div class="ld-wallet-stat-box">
        <span class="ld-card-meta">累计获得</span>
        <span class="ld-wallet-stat-val" data-wallet-field="effective_earned">${escapeHtml(wallet.effective_earned)} <small style="font-size:12px;">代币</small></span>
      </div>
    </div>
    <div class="ld-card-meta" style="margin-top:4px;">
      <span>奖励标准：主线 100 代币（每月最多 1 次）· 每日 10 代币（每日最多 3 次）· 周常 50 代币（每周最多 3 次）· 月常 200 代币（每月最多 2 次）</span>
    </div>
    <div class="ld-card-footer">
      <span></span>
      <button type="button" class="ld-btn ld-btn-sm" data-action="open-wallet-ledger">
        查看流水明细 (${state.walletLedgerTotal || state.walletLedger.length})
      </button>
    </div>
  </section>`;
}

export function renderWalletLedgerSection(state: AppState, data: BootstrapData | null): string {
  const entries = state.walletLedger;
  const tasks = state.taskInstances.length > 0 ? state.taskInstances : data?.tasks ?? [];

  const kindLabel: Record<WalletLedgerEntry['kind'], { label: string; cls: string }> = {
    grant: { label: '奖励发放', cls: 'ld-badge-success' },
    reversal: { label: '撤回冲正', cls: 'ld-badge-danger' },
    reinstatement: { label: '恢复发放', cls: 'ld-badge-info' }
  };

  return `<section class="ld-card" id="ld-wallet-ledger-section" data-wallet-ledger="readonly">
    <div class="ld-card-top">
      <div>
        <h3 class="ld-card-title">代币流水明细 (${state.walletLedgerTotal || entries.length})</h3>
      </div>
      ${
        state.walletLedgerTaskFilter
          ? `<button type="button" class="ld-btn ld-btn-sm" data-action="wallet-clear-task-filter">清除任务筛选</button>`
          : ''
      }
    </div>
    <div class="ld-card-meta">第 ${Math.floor((state.walletLedgerOffset??0)/50)+1} 页 · 共 ${state.walletLedgerTotal} 笔 <button class="ld-btn ld-btn-sm" data-action="wallet-page" data-delta="-50" ${(state.walletLedgerOffset??0)===0?'disabled':''}>上一页</button><button class="ld-btn ld-btn-sm" data-action="wallet-page" data-delta="50" ${(state.walletLedgerOffset??0)+entries.length>=state.walletLedgerTotal?'disabled':''}>下一页</button></div>
    ${
      entries.length === 0
        ? `<div class="ld-card-meta">暂无代币流水记录。</div>`
        : `<div class="ld-card-list">
            ${entries
              .map(entry => {
                const task = tasks.find(t => t.id === entry.task_id);
                const kMeta = kindLabel[entry.kind] ?? { label: entry.kind, cls: '' };
                const timeStr = new Date(entry.created_at).toLocaleString('zh-CN', { year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' });
                return `<article class="ld-card" data-ledger-entry="${escapeHtml(entry.id)}" data-ledger-kind="${escapeHtml(entry.kind)}" style="padding:10px 14px;">
                  <div class="ld-card-top">
                    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                      <span class="ld-badge ${kMeta.cls}">${escapeHtml(kMeta.label)}</span>
                      <strong style="font-size:15px;">${Number(entry.amount) > 0 ? `+${escapeHtml(entry.amount)}` : escapeHtml(entry.amount)} 代币</strong>
                    </div>
                    <span class="ld-card-meta">${escapeHtml(timeStr)}</span>
                  </div>
                  <div class="ld-card-meta" style="justify-content:space-between;flex-wrap:wrap;">
                    <span>来源任务：<strong>${escapeHtml(task?.definition.title ?? '关联任务')}</strong></span>
                    <button type="button" class="ld-btn ld-btn-sm" data-action="wallet-go-task" data-task-id="${escapeHtml(entry.task_id)}">
                      查看任务 →
                    </button>
                  </div>
                </article>`;
              })
              .join('')}
          </div>`
    }
  </section>`;
}
