import {planning} from './planning-ui.js';
import {
  escapeHtml,
  FIELD_TYPE_META,
  METRIC_AGGREGATION_META,
  METRIC_WINDOW_META,
  MODULE_COLORS,
  MODULE_ICON_LABELS,
  renderModuleBadge,
  SUBMISSION_STATE_META,
  TASK_CATEGORY_META,
  TASK_STATUS_META,
  type ModuleIconName
} from '../../../packages/ui/src/index.js';
import { generateUuid } from './api.js';
import { renderAiGenerateModal, renderAiResultModal } from './ai-views.js';
import {
  describeTaskAcceptance,
  diagnosePartialTask,
  formatDateTime,
  getLocalIsoWithOffset
} from './panels.js';
import { renderPhase2Modal } from './phase2-modals.js';
import {
  describePhase2Rule,
  renderColorSwatchBadge,
  renderTaskRewardPill
} from './phase2-views.js';
import type { AppState } from './state.js';
import {
  buildConfigDraftKey,
  buildRecordDraftKey,
  getPendingConfigMutation,
  getPendingMutation,
  loadConfigDraft,
  loadRecordDraft
} from './storage.js';
import type {
  AchievementAwardRow,
  BootstrapData,
  ConfigMutationKind,
  MetricRow,
  ModuleRow,
  RecordTypeRow
} from './types.js';

function findModule(data: BootstrapData, id: string): ModuleRow | undefined {
  return data.modules.find(m => m.id === id);
}

function findTemplate(data: BootstrapData, id: string | null | undefined): RecordTypeRow | undefined {
  if (!id) return undefined;
  return data.record_types.find(rt => rt.id === id);
}

function findMetric(data: BootstrapData, id: string): MetricRow | undefined {
  return data.metrics.find(m => m.id === id);
}

function findAward(data: BootstrapData, achievementId: string): AchievementAwardRow | undefined {
  return data.achievement_awards.find(a => a.achievement_id === achievementId);
}

function formatRecordValuesClean(tpl: RecordTypeRow | undefined, values: Record<string, unknown>): string {
  const entries = tpl?.fields
    ? tpl.fields.map(f => {
        const v = values[f.key];
        if (v === null || v === undefined || v === '') return null;
        const text = typeof v === 'boolean' ? (v ? '是' : '否') : `${String(v)}${f.unit ? ` ${f.unit}` : ''}`;
        return `${f.label}：${text}`;
      }).filter((x): x is string => Boolean(x))
    : Object.entries(values)
        .filter(([, v]) => v !== null && v !== undefined && v !== '')
        .map(([, v]) => String(v));
  return entries.length > 0 ? entries.join(' · ') : '暂无填写内容';
}

export function renderSubmissionStatusPill(state: AppState): string {
  const rf = state.recordForm;
  const meta = SUBMISSION_STATE_META[rf.submissionStatus] ?? SUBMISSION_STATE_META.idle;
  const isIdleClean = rf.submissionStatus === 'idle' && !rf.restoredFromStorage && !rf.validationError;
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

  return `<div class="ld-draft-status-bar" data-submission-status="${escapeHtml(rf.submissionStatus)}" ${isIdleClean ? 'hidden' : ''}>
    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
      <span class="ld-badge ${badgeClass}">${escapeHtml(rf.validationError?.code === 'LOCAL_STORAGE_FAILED' ? '未保存本机' : meta.label)}</span>
      <span style="color:var(--ld-text-secondary);">${escapeHtml(rf.validationError?.code === 'LOCAL_STORAGE_FAILED' ? rf.validationError.message : meta.description)}</span>
    </div>
    <div style="display:flex;align-items:center;gap:8px;">
      ${
        rf.restoredFromStorage || rf.submissionStatus === 'saved_local' || rf.submissionStatus === 'unknown_network'
          ? `<button type="button" class="ld-btn ld-btn-sm" data-action="discard-record-draft">丢弃本地草稿</button>`
          : ''
      }
    </div>
  </div>`;
}

export function renderConfigSubmissionStatusPill(state: AppState): string {
  const cf = state.configForm;
  const meta = SUBMISSION_STATE_META[cf.submissionStatus] ?? SUBMISSION_STATE_META.idle;
  const isIdleClean = cf.submissionStatus === 'idle' && !cf.restoredFromStorage && !cf.validationError;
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

  return `<div class="ld-draft-status-bar" data-config-submission-status="${escapeHtml(cf.submissionStatus)}" data-submission-status="${escapeHtml(cf.submissionStatus)}" ${isIdleClean ? 'hidden' : ''}>
    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
      <span class="ld-badge ${badgeClass}">${escapeHtml(cf.validationError?.code === 'LOCAL_STORAGE_FAILED' ? '未保存本机' : meta.label)}</span>
      <span style="color:var(--ld-text-secondary);">${escapeHtml(cf.validationError?.code === 'LOCAL_STORAGE_FAILED' ? cf.validationError.message : meta.description)}</span>
    </div>
    <div style="display:flex;align-items:center;gap:8px;">
      ${
        cf.restoredFromStorage || cf.submissionStatus === 'saved_local' || cf.submissionStatus === 'unknown_network'
          ? `<button type="button" class="ld-btn ld-btn-sm" data-action="discard-config-draft">丢弃本地草稿</button>`
          : ''
      }
    </div>
  </div>`;
}

function renderModalConflictPanel(state: AppState, data?: BootstrapData): string {
  const rfConflict = state.recordForm.conflictError;
  const cfConflict = state.configForm.conflictError;
  const modalErr = state.modalError;
  const conflict = rfConflict ?? cfConflict ?? modalErr;
  if (!conflict) return '';

  const serverRec = state.recordForm.conflictServerRecord;
  const tpl = serverRec && data ? findTemplate(data, serverRec.record_type_id) : undefined;
  return `<div class="ld-conflict-panel" role="alert" data-conflict-code="${escapeHtml(conflict.code)}">
    <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">
      <div>
        <strong>⚠ 版本冲突待处理：</strong>${escapeHtml(conflict.message)}
      </div>
      <div style="display:flex;gap:6px;">
        <button type="button" class="ld-btn ld-btn-sm" data-action="conflict-pull-latest">拉取服务器最新版本</button>
        ${serverRec ? '<button type="button" class="ld-btn ld-btn-sm" data-action="conflict-adopt-version">采用此版本作为编辑基线</button>' : ''}
      </div>
    </div>
    <div style="color:var(--ld-text-secondary);font-size:12px;">
      你当前填写的内容已完整保留。${
        serverRec
          ? `服务器最新内容（第 ${serverRec.version} 版）：${escapeHtml(formatRecordValuesClean(tpl, serverRec.values))}`
          : ''
      }
    </div>
  </div>`;
}

function resolveConfigModalContext(state: AppState, kind: ConfigMutationKind) {
  const draftKey = buildConfigDraftKey(kind);
  const savedDraft = loadConfigDraft(draftKey);
  const pendingOp = getPendingConfigMutation(draftKey);
  const entityId =
    pendingOp?.entityId ??
    (state.configForm.kind === kind && state.configForm.entityId ? state.configForm.entityId : null) ??
    savedDraft?.entityId ??
    generateUuid();

  if (state.configForm.kind !== kind || state.configForm.draftKey !== draftKey) {
    state.configForm = {
      draftKey,
      kind,
      submissionStatus: pendingOp ? 'unknown_network' : savedDraft?.confirmedEntityId ? 'confirmed_server' : savedDraft ? 'saved_local' : 'idle',
      operationId: pendingOp ? pendingOp.operationId : null,
      entityId,
      restoredFromStorage: Boolean(savedDraft || pendingOp),
      lastSavedLocalAt: savedDraft?.updatedAt ?? null,
      conflictError: null,
      validationError: null
    };
  } else {
    state.configForm.entityId = entityId;
    if (pendingOp) {
      state.configForm.submissionStatus = 'unknown_network';
      state.configForm.operationId = pendingOp.operationId;
    }
  }

  if(savedDraft?.confirmedEntityId && !pendingOp) state.configForm.submissionStatus='confirmed_server';
  const confirmedBanner = savedDraft?.confirmedEntityId ? `<div class="ld-return-banner" data-config-confirmed-draft><strong>上次配置已保存。当前修改仍保留为本机草稿，没有另建配置。</strong><p>可复制当前输入后返回原配置核对；丢弃草稿后才能开始另一份新配置。</p><button type="button" class="ld-btn" data-action="copy-config-draft">复制当前输入</button></div>` : '';
  const pendingBanner = pendingOp
    ? `<div class="ld-return-banner" style="background:var(--ld-warning-soft);border-color:rgba(217,115,54,0.45);" data-config-pending-banner="${escapeHtml(kind)}">
        <div>
          <strong>上次提交结果待确认：</strong>直接点击下方确认按钮即可继续完成上次创建，不会产生重复项。
        </div>
      </div>`
    : '';

  const valError = state.configForm.validationError;
  const valBanner = valError
    ? `<div class="ld-error-banner" role="alert"><span>${escapeHtml(valError.message)}（已保留你当前填写的输入）</span></div>`
    : '';

  return {
    draftKey,
    savedDraft,
    pendingOp,
    entityId,
    pendingBanner: confirmedBanner + pendingBanner,
    valBanner
  };
}

export function renderActiveModal(state: AppState, data: BootstrapData): string {
  const modal = state.activeModal;
  if (!modal) return '';

  const phase2Html = renderPhase2Modal(state, data);
  if (phase2Html !== null) return phase2Html;

  const enabledModules = data.modules.filter(m => m.status === 'enabled');
  const userTz = state.user?.timezone ?? 'Asia/Shanghai';

  if (modal.kind === 'create-task' && !planning.advanced && !getPendingConfigMutation(buildConfigDraftKey('create-task'))) {
    return `<div class="ld-modal-backdrop" data-action="close-modal-backdrop">
      <div class="ld-modal" id="ld-modal-create-task-planning">
        <div class="ld-modal-header">
          <h2 class="ld-modal-title ld-slash-title">新建任务</h2>
          <button type="button" class="ld-btn ld-btn-sm" data-action="close-modal">关闭</button>
        </div>
        <div class="ld-modal-body">
          ${planning.render('task_create')}
        </div>
        <div class="ld-modal-footer">
          <button type="button" class="ld-btn" data-action="planning-advanced">高级手动设置</button>
          <button type="button" class="ld-btn" data-action="close-modal">关闭</button>
        </div>
      </div>
    </div>`;
  }
  if (modal.kind === 'create-task') {
    const ctx = resolveConfigModalContext(state, 'create-task');
    const raw = ctx.savedDraft?.rawInputs ?? {};
    const selectedModId = raw.module_id ?? modal.defaultModuleId ?? enabledModules[0]?.id ?? '';
    const selectedMode = raw.completion_mode ?? 'record_required';
    const templates = data.record_types.filter(rt => rt.module_id === selectedModId);
    const selectedTplId = raw.record_type_id ?? templates[0]?.id ?? '';
    const activeTpl = templates.find(rt => rt.id === selectedTplId) ?? templates[0];
    const numericFields = (activeTpl?.fields ?? []).filter(f =>
      ['integer', 'decimal'].includes(f.type)
    );
    const selectedAccKind = raw.acceptance_kind ?? 'exists';
    const selectedFieldKey = raw.field_key ?? numericFields[0]?.key ?? '';

    return `<div class="ld-modal-backdrop" data-action="close-modal-backdrop">
      <form class="ld-modal" id="ld-form-create-task" data-config-kind="create-task" data-draft-key="${escapeHtml(ctx.draftKey)}" data-entity-id="${escapeHtml(ctx.entityId)}">
        <div class="ld-modal-header">
          <h2 class="ld-modal-title ld-slash-title">新建单次任务</h2>
          <button type="button" class="ld-btn ld-btn-sm" data-action="close-modal">关闭</button>
        </div>
        <div class="ld-modal-body">
          ${renderConfigSubmissionStatusPill(state)}
          ${renderModalConflictPanel(state, data)}
          ${ctx.valBanner}
          ${ctx.pendingBanner}
          <div class="ld-form-row">
            <label class="ld-field">
              <span class="ld-label">所属模块 *</span>
              <select class="ld-select" name="module_id" id="ld-task-module-select" required>
                ${enabledModules
                  .map(
                    m =>
                      `<option value="${escapeHtml(m.id)}" ${m.id === selectedModId ? 'selected' : ''}>${escapeHtml(m.name)}</option>`
                  )
                  .join('')}
              </select>
            </label>
            <label class="ld-field">
              <span class="ld-label">完成方式 *</span>
              <select class="ld-select" name="completion_mode" id="ld-task-mode-select" required>
                <option value="record_required" ${selectedMode === 'record_required' ? 'selected' : ''}>必须关联记录</option>
                <option value="record_optional" ${selectedMode === 'record_optional' ? 'selected' : ''}>记录可选</option>
                <option value="manual" ${selectedMode === 'manual' ? 'selected' : ''}>手动完成</option>
              </select>
            </label>
          </div>
          <label class="ld-field">
            <span class="ld-label">任务标题 * <span class="ld-label-hint">如「完成一次 Python 练习」</span></span>
            <input class="ld-input" type="text" name="title" maxlength="100" value="${escapeHtml(raw.title ?? '')}" required placeholder="输入任务标题" />
          </label>
          <div id="ld-task-binding-group" class="ld-form-grid" style="display:${selectedMode === 'manual' ? 'none' : 'flex'};padding:12px;border-radius:var(--ld-radius-md);background:var(--ld-bg-elevated);border:1px solid var(--ld-border);">
            <div class="ld-form-row">
              <label class="ld-field">
                <span class="ld-label">关联记录模板 *</span>
                <select class="ld-select" name="record_type_id" id="ld-task-template-select">
                  ${templates
                    .map(
                      rt =>
                        `<option value="${escapeHtml(rt.id)}" ${rt.id === selectedTplId ? 'selected' : ''}>${escapeHtml(rt.name)}</option>`
                    )
                    .join('')}
                </select>
              </label>
              <label class="ld-field">
                <span class="ld-label">完成条件 *</span>
                <select class="ld-select" name="acceptance_kind" id="ld-task-acceptance-kind">
                  <option value="exists" ${selectedAccKind === 'exists' ? 'selected' : ''}>有任意关联记录即可</option>
                  <option value="field_gte" ${numericFields.length === 0 ? 'disabled' : ''} ${selectedAccKind === 'field_gte' ? 'selected' : ''}>指定数值达到目标</option>
                </select>
              </label>
            </div>
            <div id="ld-task-threshold-group" class="ld-form-row" style="display:${selectedMode !== 'manual' && selectedAccKind === 'field_gte' ? 'grid' : 'none'};">
              <label class="ld-field">
                <span class="ld-label">目标数值字段 *</span>
                <select class="ld-select" name="field_key" id="ld-task-field-select">
                  ${numericFields
                    .map(
                      f =>
                        `<option value="${escapeHtml(f.key)}" ${f.key === selectedFieldKey ? 'selected' : ''}>${escapeHtml(f.label)}${f.unit ? ` (${escapeHtml(f.unit)})` : ''}</option>`
                    )
                    .join('')}
                </select>
              </label>
              <label class="ld-field">
                <span class="ld-label">达标门槛 *</span>
                <input class="ld-input" type="text" name="threshold" value="${escapeHtml(raw.threshold ?? '10')}" placeholder="例如 10" />
              </label>
            </div>
          </div>
          <div class="ld-form-row">
            <label class="ld-field">
              <span class="ld-label">计划日期 <span class="ld-label-hint">留空表示不限日期</span></span>
              <input class="ld-input" type="date" name="business_date" value="${escapeHtml(raw.business_date ?? '')}" />
            </label>
            <label class="ld-field">
              <span class="ld-label">时区 *</span>
              <input class="ld-input" type="text" name="timezone" value="${escapeHtml(raw.timezone ?? userTz)}" required />
            </label>
          </div>
        </div>
        <div class="ld-modal-footer">
          <button type="button" class="ld-btn" data-action="close-modal">取消</button>
          <button type="submit" class="ld-btn ld-btn-primary" id="ld-config-submit-btn" ${state.submittingModal || ctx.savedDraft?.confirmedEntityId ? 'disabled' : ''}>
            ${state.submittingModal ? '保存中…' : ctx.pendingOp ? '确认上次提交' : '创建任务'}
          </button>
        </div>
      </form>
    </div>`;
  }

  if (modal.kind === 'task-detail') {
    const task =
      state.taskInstances.find(t => t.id === modal.taskId) ??
      data.tasks.find(t => t.id === modal.taskId);
    if (!task) return '';
    const mod = findModule(data, task.module_id);
    const sourceIds = new Set([
      ...(task.progress?.source_record_ids ?? []),
      ...data.records.filter(r => r.task_ids.includes(task.id)).map(r => r.id)
    ]);
    const linked = data.records.filter(r => sourceIds.has(r.id));
    const partialDiag = diagnosePartialTask(data, task);
    const isClosedTask = task.status === 'cancelled' || task.status === 'skipped';
    const catMeta = task.category ? TASK_CATEGORY_META[task.category] : undefined;
    const canRevokeManual =
      task.status === 'completed' && task.completion_origin === 'manual';

    return `<div class="ld-modal-backdrop" data-action="close-modal-backdrop">
      <div class="ld-modal" id="ld-modal-task-detail" data-task-detail="${escapeHtml(task.id)}">
        <div class="ld-modal-header">
          <h2 class="ld-modal-title ld-slash-title">任务详情</h2>
          <button type="button" class="ld-btn ld-btn-sm" data-action="close-modal">关闭</button>
        </div>
        <div class="ld-modal-body">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            ${renderModuleBadge(mod)}
            ${catMeta ? `<span class="ld-chip-pill">${escapeHtml(catMeta.label)}</span>` : ''}
            ${task.color ? renderColorSwatchBadge(task.color) : ''}
            <span class="ld-chip-pill">${escapeHtml(TASK_STATUS_META[task.status]?.label ?? task.status)}</span>
            ${task.needs_review ? `<span class="ld-badge ld-badge-warning">完成依据变化，待复核</span>` : ''}
            ${isClosedTask ? `<span class="ld-badge ld-badge-danger">已关闭状态（不可再完成）</span>` : ''}
          </div>
          <h3 style="margin:0;font-size:18px;">${escapeHtml(task.definition.title)}</h3>
          ${task.reward_summary ? renderTaskRewardPill(task.reward_summary, task.category) : ''}
          <div class="ld-card-meta" style="flex-direction:column;align-items:flex-start;gap:4px;">
            <div><strong>完成条件：</strong>${escapeHtml(task.locked_rule ? describePhase2Rule(data, task.locked_rule) : describeTaskAcceptance(data, task))}</div>
            ${
              task.period
                ? `<div><strong>任务周期：</strong>${escapeHtml(task.period.start.slice(0, 10))}${task.period.end ? ` ~ ${escapeHtml(task.period.end.slice(0, 10))}` : ' 起'}</div>`
                : `<div><strong>计划日期：</strong>${escapeHtml(task.definition.business_date ?? '不限日期')}</div>`
            }
            ${
              task.progress
                ? `<div><strong>当前进度：</strong>${escapeHtml(String(task.progress.value ?? '0'))} / ${escapeHtml(String(task.progress.target ?? '1'))}${task.progress.distinct_dates.length > 0 ? `（覆盖 ${task.progress.distinct_dates.length} 天）` : ''}</div>`
                : ''
            }
          </div>
          ${partialDiag ? `<div class="ld-badge ld-badge-warning" style="padding:8px 12px;">${escapeHtml(partialDiag)}</div>` : ''}
          <div>
            <h4 style="margin:6px 0 8px;">关联记录 (${linked.length})</h4>
            ${
              linked.length === 0
                ? `<div class="ld-card-meta">暂无关联记录。</div>`
                : `<div class="ld-card-list">
                    ${linked
                      .map(r => {
                        const tpl = findTemplate(data, r.record_type_id);
                        return `<div class="ld-card" style="padding:10px 12px;">
                          <div class="ld-card-top">
                            <strong>${escapeHtml(tpl?.name ?? '记录')} (${r.status === 'confirmed' ? '已确认' : '草稿'})</strong>
                            <button type="button" class="ld-btn ld-btn-sm" data-action="task-jump-record-detail" data-task-id="${escapeHtml(task.id)}" data-record-id="${escapeHtml(r.id)}">查看记录 →</button>
                          </div>
                          <div class="ld-card-meta">${escapeHtml(formatDateTime(r.occurred_at))} · ${escapeHtml(formatRecordValuesClean(tpl, r.values))}</div>
                        </div>`;
                      })
                      .join('')}
                  </div>`
            }
          </div>
        </div>
        <div class="ld-modal-footer">
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            ${
              canRevokeManual
                ? `<button type="button" class="ld-btn ld-btn-warning" data-action="open-revoke-task" data-task-id="${escapeHtml(task.id)}">撤回手动完成</button>`
                : ''
            }
            ${
              !isClosedTask && task.period !== undefined && task.period !== null
                ? `<button type="button" class="ld-btn ld-btn-danger" data-action="open-cancel-task" data-task-id="${escapeHtml(task.id)}">取消任务</button>`
                : ''
            }
            ${
              !isClosedTask && task.definition.completion_mode !== 'manual'
                ? `<button type="button" class="ld-btn ld-btn-primary" data-action="task-go-record" data-task-id="${escapeHtml(task.id)}">去记录</button>`
                : ''
            }
          </div>
          <button type="button" class="ld-btn" data-action="close-modal">关闭</button>
        </div>
      </div>
    </div>`;
  }

  if (modal.kind === 'record-form') {
    const editingRecord =
      modal.mode === 'edit' && modal.recordId
        ? data.records.find(r => r.id === modal.recordId)
        : undefined;
    const modId = editingRecord ? editingRecord.module_id : modal.defaultModuleId;
    const tplId = editingRecord ? editingRecord.record_type_id : modal.defaultRecordTypeId;
    const tpl = findTemplate(data, tplId) ?? data.record_types.find(rt => rt.module_id === modId);
    const actualModId = tpl?.module_id ?? modId;
    const actualTplId = tpl?.id ?? tplId;

    const draftKey = buildRecordDraftKey({
      mode: modal.mode,
      recordId: editingRecord?.id ?? modal.recordId,
      moduleId: actualModId,
      recordTypeId: actualTplId,
      fromTaskId: modal.fromTaskId
    });
    const savedDraft = loadRecordDraft(draftKey);
    const pendingOp = getPendingMutation(draftKey);

    const compatibleTasks = data.tasks.filter(
      t =>
        t.module_id === actualModId &&
        t.definition.record_type_id === actualTplId &&
        t.definition.completion_mode !== 'manual' &&
        t.status !== 'cancelled' &&
        t.status !== 'skipped'
    );
    const selectedTaskIds = new Set(
      savedDraft
        ? savedDraft.taskIds
        : editingRecord
          ? editingRecord.task_ids
          : modal.defaultTaskIds
    );
    const fromTask = modal.fromTaskId ? data.tasks.find(t => t.id === modal.fromTaskId) : undefined;
    const effectiveOccurredAt = savedDraft
      ? savedDraft.occurredAt
      : editingRecord
        ? editingRecord.occurred_at
        : getLocalIsoWithOffset();
    const effectiveTz = savedDraft
      ? savedDraft.timezone
      : editingRecord
        ? editingRecord.timezone
        : userTz;
    const effectiveStatus = savedDraft
      ? savedDraft.status
      : editingRecord
        ? editingRecord.status
        : 'confirmed';

    const valError = state.recordForm.validationError;
    const showCopyBtn = Boolean(valError || state.recordForm.conflictError || pendingOp);

    return `<div class="ld-modal-backdrop" data-action="close-modal-backdrop">
      <form class="ld-modal" id="ld-form-record" data-mode="${modal.mode}" data-record-id="${escapeHtml(editingRecord?.id ?? modal.recordId ?? '')}" data-draft-key="${escapeHtml(draftKey)}" data-base-version="${escapeHtml(String(state.recordForm.baseVersion ?? savedDraft?.baseVersion ?? editingRecord?.version ?? 1))}">
        <div class="ld-modal-header">
          <h2 class="ld-modal-title ld-slash-title">${modal.mode === 'edit' ? '编辑记录' : tpl?.name ? `记录 · ${escapeHtml(tpl.name)}` : '新建记录'}</h2>
          <button type="button" class="ld-btn ld-btn-sm" data-action="close-modal">关闭</button>
        </div>
        <div class="ld-modal-body">
          ${renderSubmissionStatusPill(state)}
          ${renderModalConflictPanel(state, data)}
          ${
            valError
              ? `<div class="ld-error-banner" role="alert"><span>${escapeHtml(valError.message)}（已保留你当前填写的输入）</span></div>`
              : ''
          }
          ${
            pendingOp
              ? `<div class="ld-return-banner" style="background:var(--ld-warning-soft);border-color:rgba(217,115,54,0.45);">
                  <div>
                    <strong>上次提交结果待确认：</strong>请先确认上次提交；当前修改会保留，确认后可保存到同一条记录。
                  </div>
                </div>`
              : ''
          }
          ${
            fromTask
              ? `<div class="ld-return-banner">
                  <div>
                    <strong>来自任务：</strong>「${escapeHtml(fromTask.definition.title)}」
                    <span style="font-size:12px;color:var(--ld-text-secondary);margin-left:6px;">请如实填写本次实际数据</span>
                  </div>
                </div>`
              : ''
          }
          <div class="ld-form-row">
            <label class="ld-field">
              <span class="ld-label">所属模块 *</span>
              <select class="ld-select" name="module_id" id="ld-record-module-select" ${modal.mode === 'edit' || pendingOp ? 'disabled' : ''} required>
                ${enabledModules
                  .map(
                    m =>
                      `<option value="${escapeHtml(m.id)}" ${m.id === actualModId ? 'selected' : ''}>${escapeHtml(m.name)}</option>`
                  )
                  .join('')}
              </select>
            </label>
            <label class="ld-field">
              <span class="ld-label">记录模板 *</span>
              <select class="ld-select" name="record_type_id" id="ld-record-template-select" ${modal.mode === 'edit' || pendingOp ? 'disabled' : ''} required>
                ${data.record_types
                  .filter(rt => rt.module_id === actualModId)
                  .map(
                    rt =>
                      `<option value="${escapeHtml(rt.id)}" ${rt.id === actualTplId ? 'selected' : ''}>${escapeHtml(rt.name)}</option>`
                  )
                  .join('')}
              </select>
            </label>
          </div>
          <div class="ld-form-grid" style="padding:12px;border-radius:var(--ld-radius-md);background:var(--ld-bg-elevated);border:1px solid var(--ld-border);">
            ${(tpl?.fields ?? [])
              .map(f => {
                const draftRaw = savedDraft?.rawInputs?.[f.key];
                const existingVal =
                  draftRaw !== undefined
                    ? draftRaw
                    : editingRecord
                      ? editingRecord.values[f.key]
                      : undefined;
                const valStr =
                  existingVal === null || existingVal === undefined ? '' : String(existingVal);
                const hintParts: string[] = [];
                if (f.unit) hintParts.push(f.unit);
                if (!f.required) hintParts.push('选填');

                let controlHtml = '';
                if (f.type === 'textarea') {
                  controlHtml = `<textarea class="ld-textarea" data-field-key="${escapeHtml(f.key)}" data-field-type="${f.type}" placeholder="${f.required ? '请输入内容' : '选填'}">${escapeHtml(valStr)}</textarea>`;
                } else if (f.type === 'boolean') {
                  controlHtml = `<select class="ld-select" data-field-key="${escapeHtml(f.key)}" data-field-type="${f.type}">
                    <option value="" ${valStr === '' ? 'selected' : ''}>未选择</option>
                    <option value="true" ${valStr === 'true' ? 'selected' : ''}>是</option>
                    <option value="false" ${valStr === 'false' ? 'selected' : ''}>否</option>
                  </select>`;
                } else if (f.type === 'single_select') {
                  controlHtml = `<select class="ld-select" data-field-key="${escapeHtml(f.key)}" data-field-type="${f.type}">
                    <option value="">请选择</option>
                    ${f.options
                      .map(
                        opt =>
                          `<option value="${escapeHtml(opt)}" ${valStr === opt ? 'selected' : ''}>${escapeHtml(opt)}</option>`
                      )
                      .join('')}
                  </select>`;
                } else {
                  const inputType =
                    f.type === 'integer' || f.type === 'decimal'
                      ? 'number'
                      : f.type === 'date'
                        ? 'date'
                        : 'text';
                  const stepAttr = f.type === 'decimal' ? 'step="any"' : f.type === 'integer' ? 'step="1"' : '';
                  const minAttr = f.minimum !== null ? `min="${f.minimum}"` : '';
                  const maxAttr = f.maximum !== null ? `max="${f.maximum}"` : '';
                  controlHtml = `<input class="ld-input" type="${inputType}" ${stepAttr} ${minAttr} ${maxAttr} data-field-key="${escapeHtml(f.key)}" data-field-type="${f.type}" value="${escapeHtml(valStr)}" placeholder="${f.required ? '请输入' : '选填'}" />`;
                }

                return `<label class="ld-field">
                  <span class="ld-label">
                    <span>${escapeHtml(f.label)} ${f.required ? '<span style="color:var(--ld-danger);">*</span>' : ''}</span>
                    ${hintParts.length > 0 ? `<span class="ld-label-hint">${escapeHtml(hintParts.join(' · '))}</span>` : ''}
                  </span>
                  ${controlHtml}
                </label>`;
              })
              .join('')}
          </div>
          ${
            compatibleTasks.length > 0
              ? `<div class="ld-field">
                  <span class="ld-label"><span>关联任务</span></span>
                  <div style="display:flex;flex-direction:column;gap:6px;padding:10px;border-radius:var(--ld-radius-sm);background:var(--ld-bg-input);border:1px solid var(--ld-border);">
                    ${compatibleTasks
                      .map(t => {
                        const checked = selectedTaskIds.has(t.id);
                        return `<label style="display:flex;align-items:center;gap:8px;cursor:pointer;font-size:13px;">
                          <input type="checkbox" name="task_id" value="${escapeHtml(t.id)}" ${checked ? 'checked' : ''} />
                          <span><strong>${escapeHtml(t.definition.title)}</strong></span>
                        </label>`;
                      })
                      .join('')}
                  </div>
                </div>`
              : ''
          }
          <details style="font-size:13px;" ${effectiveStatus === 'draft' ? 'open' : ''}>
            <summary style="cursor:pointer;color:var(--ld-text-secondary);">调整时间或存为草稿</summary>
            <div style="display:flex;flex-direction:column;gap:10px;padding-top:10px;">
              <div class="ld-form-row">
                <label class="ld-field">
                  <span class="ld-label">发生时间</span>
                  <input class="ld-input" type="text" name="occurred_at" value="${escapeHtml(effectiveOccurredAt)}" required />
                </label>
                <label class="ld-field">
                  <span class="ld-label">时区</span>
                  <input class="ld-input" type="text" name="timezone" value="${escapeHtml(effectiveTz)}" required />
                </label>
              </div>
              <label class="ld-field">
                <span class="ld-label">保存状态</span>
                <select class="ld-select" name="status" required>
                  <option value="confirmed" ${effectiveStatus === 'confirmed' ? 'selected' : ''}>已确认（计入进度与统计）</option>
                  <option value="draft" ${effectiveStatus === 'draft' ? 'selected' : ''}>草稿（暂不计入统计）</option>
                </select>
              </label>
            </div>
          </details>
        </div>
        <div class="ld-modal-footer">
          <button type="button" class="ld-btn" data-action="close-modal">取消</button>
          ${showCopyBtn ? '<button type="button" class="ld-btn" data-action="copy-record-draft">复制输入</button>' : ''}
          <button type="submit" class="ld-btn ld-btn-primary" id="ld-record-submit-btn" ${state.submittingModal ? 'disabled' : ''}>
            ${
              state.submittingModal
                ? '保存中…'
                : pendingOp
                  ? '确认上次提交'
                  : modal.mode === 'edit'
                    ? '保存修改'
                    : '保存记录'
            }
          </button>
        </div>
      </form>
    </div>`;
  }

  if (modal.kind === 'record-detail') {
    const r = data.records.find(x => x.id === modal.recordId);
    const history = `<section data-record-history="${escapeHtml(modal.recordId)}" data-source-version="${modal.sourceVersion??0}" aria-live="polite">正在读取修订…</section>`;
    if (!r) {
      return `<div class="ld-modal-backdrop" data-action="close-modal-backdrop">
        <div class="ld-modal" id="ld-modal-record-detail">
          <div class="ld-modal-header">
            <h2 class="ld-modal-title ld-slash-title">来源记录</h2>
            <button type="button" class="ld-btn ld-btn-sm" data-action="close-modal">关闭</button>
          </div>
          <div class="ld-modal-body">
            ${history}
          </div>
          <div class="ld-modal-footer">
            <button type="button" class="ld-btn" data-action="close-modal">关闭</button>
          </div>
        </div>
      </div>`;
    }
    const mod = findModule(data, r.module_id);
    const tpl = findTemplate(data, r.record_type_id);
    const linkedTasks = data.tasks.filter(t => r.task_ids.includes(t.id));
    const awards = data.achievement_awards.filter(a=>a.evidence.source_record_ids.includes(r.id)||a.original_evidence.source_record_ids.includes(r.id)).map(a=>
      `<button type="button" class="ld-btn ld-btn-sm" data-action="home-achievement-detail" data-achievement-id="${escapeHtml(a.achievement_id)}">${escapeHtml(data.achievement_definitions.find(d=>d.id===a.achievement_id)?.definition.name??'成就')} · ${a.state==='unlocked'?'已达成':'待复核'}</button>`);
    for(const series of state.achievementSeries??[])for(const milestone of series.milestones){
      const award=milestone.award;
      if(award && [award.evidence,award.original_evidence].some(e=>e.source_record_ids.includes(r.id)))
        awards.push(`<button type="button" class="ld-btn ld-btn-sm" data-action="home-achievement-detail" data-series-id="${escapeHtml(series.id)}">${escapeHtml(milestone.label)} · ${award.state==='unlocked'?'已达成':'待复核'}</button>`);
    }

    return `<div class="ld-modal-backdrop" data-action="close-modal-backdrop">
      <div class="ld-modal" id="ld-modal-record-detail">
        <div class="ld-modal-header">
          <h2 class="ld-modal-title ld-slash-title">记录详情</h2>
          <button type="button" class="ld-btn ld-btn-sm" data-action="close-modal">关闭</button>
        </div>
        <div class="ld-modal-body">
          ${renderModalConflictPanel(state, data)}
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            ${renderModuleBadge(mod)}
            <span class="ld-chip-pill">${escapeHtml(tpl?.name ?? '记录')}</span>
            <span class="ld-badge ${r.status === 'confirmed' ? 'ld-badge-success' : 'ld-badge-warning'}">${r.status === 'confirmed' ? '已确认' : '草稿'}</span>
            <span class="ld-chip-pill">第 ${r.version} 版</span>
          </div>
          <div class="ld-card-meta">
            <span>发生时间：${escapeHtml(formatDateTime(r.occurred_at))}</span>
          </div>
          <div style="padding:12px;border-radius:var(--ld-radius-md);background:var(--ld-bg-elevated);border:1px solid var(--ld-border);">
            ${(tpl?.fields ?? [])
              .map(f => {
                const v = r.values[f.key];
                return `<div style="display:flex;justify-content:space-between;padding:4px 0;border-bottom:1px solid var(--ld-border);">
                  <span>${escapeHtml(f.label)}</span>
                  <strong>${v === null || v === undefined || v === '' ? '未填写' : `${escapeHtml(v)}${f.unit ? ` ${escapeHtml(f.unit)}` : ''}`}</strong>
                </div>`;
              })
              .join('')}
          </div>
          <div>
            <strong>关联任务 (${linkedTasks.length})：</strong>
            ${
              linkedTasks.length === 0
                ? '<span class="ld-card-meta">无</span>'
                : linkedTasks.map(t => `<button class="ld-btn ld-btn-sm" data-action="open-task-detail" data-task-id="${escapeHtml(t.id)}">${escapeHtml(t.definition.title)}</button>`).join(' ')
            }
          </div>
          ${history}
          ${
            data.metrics.some(m=>m.computed?.source_record_ids.includes(r.id)) || awards.length > 0
              ? `<section style="display:flex;flex-direction:column;gap:6px;"><h3 style="margin:0;font-size:15px;">关联指标与成就</h3>
                  <div style="display:flex;gap:6px;flex-wrap:wrap;">
                    ${data.metrics.filter(m=>m.computed?.source_record_ids.includes(r.id)).map(m=>`<button class="ld-btn ld-btn-sm" data-action="open-metric-detail" data-metric-id="${escapeHtml(m.id)}">${escapeHtml(m.definition.name)}</button>`).join('')}
                    ${awards.join('')}
                  </div>
                </section>`
              : ''
          }
        </div>
        <div class="ld-modal-footer">
          <button type="button" class="ld-btn ld-btn-danger" data-action="delete-record" data-record-id="${escapeHtml(r.id)}" ${state.submittingModal ? 'disabled' : ''}>删除记录</button>
          <button type="button" class="ld-btn ld-btn-primary" data-action="open-edit-record" data-record-id="${escapeHtml(r.id)}">编辑记录</button>
          <button type="button" class="ld-btn" data-action="close-modal">关闭</button>
        </div>
      </div>
    </div>`;
  }

  if (modal.kind === 'create-metric') {
    const ctx = resolveConfigModalContext(state, 'create-metric');
    const raw = ctx.savedDraft?.rawInputs ?? {};
    const selectedModId = raw.module_id ?? modal.defaultModuleId ?? enabledModules[0]?.id ?? '';
    const templates = data.record_types.filter(rt => rt.module_id === selectedModId);
    const selectedTplId = raw.record_type_id ?? templates[0]?.id ?? '';
    const activeTpl = templates.find(rt => rt.id === selectedTplId) ?? templates[0];
    const numericFields = (activeTpl?.fields ?? []).filter(f =>
      ['integer', 'decimal'].includes(f.type)
    );
    const selectedAgg = raw.aggregation ?? 'count';
    const selectedWin = raw.window ?? 'week';
    const selectedFieldKey = raw.field_key ?? numericFields[0]?.key ?? '';

    return `<div class="ld-modal-backdrop" data-action="close-modal-backdrop">
      <form class="ld-modal" id="ld-form-create-metric" data-config-kind="create-metric" data-draft-key="${escapeHtml(ctx.draftKey)}" data-entity-id="${escapeHtml(ctx.entityId)}">
        <div class="ld-modal-header">
          <h2 class="ld-modal-title ld-slash-title">新建数值定义</h2>
          <button type="button" class="ld-btn ld-btn-sm" data-action="close-modal">关闭</button>
        </div>
        <div class="ld-modal-body">
          ${renderConfigSubmissionStatusPill(state)}
          ${renderModalConflictPanel(state, data)}
          ${ctx.valBanner}
          ${ctx.pendingBanner}
          <div class="ld-form-row">
            <label class="ld-field">
              <span class="ld-label">所属模块 *</span>
              <select class="ld-select" name="module_id" id="ld-metric-module-select" required>
                ${enabledModules
                  .map(
                    m =>
                      `<option value="${escapeHtml(m.id)}" ${m.id === selectedModId ? 'selected' : ''}>${escapeHtml(m.name)}</option>`
                  )
                  .join('')}
              </select>
            </label>
            <label class="ld-field">
              <span class="ld-label">来源记录模板 *</span>
              <select class="ld-select" name="record_type_id" id="ld-metric-template-select" required>
                ${templates
                  .map(
                    rt =>
                      `<option value="${escapeHtml(rt.id)}" ${rt.id === selectedTplId ? 'selected' : ''}>${escapeHtml(rt.name)}</option>`
                  )
                  .join('')}
              </select>
            </label>
          </div>
          <label class="ld-field">
            <span class="ld-label">数值名称 * <span class="ld-label-hint">如「本周学习时长」或「累计学习次数」</span></span>
            <input class="ld-input" type="text" name="name" maxlength="80" value="${escapeHtml(raw.name ?? '')}" required placeholder="输入数值指标名称" />
          </label>
          <div class="ld-form-row">
            <label class="ld-field">
              <span class="ld-label">统计方式 *</span>
              <select class="ld-select" name="aggregation" id="ld-metric-agg-select" required>
                <option value="count" ${selectedAgg === 'count' ? 'selected' : ''}>记录条数计数</option>
                <option value="sum" ${numericFields.length === 0 ? 'disabled' : ''} ${selectedAgg === 'sum' ? 'selected' : ''}>数值求和</option>
                <option value="avg" ${numericFields.length === 0 ? 'disabled' : ''} ${selectedAgg === 'avg' ? 'selected' : ''}>数值平均值</option>
                <option value="latest" ${numericFields.length === 0 ? 'disabled' : ''} ${selectedAgg === 'latest' ? 'selected' : ''}>最新一条数值</option>
              </select>
            </label>
            <label class="ld-field">
              <span class="ld-label">时间范围 *</span>
              <select class="ld-select" name="window" required>
                <option value="week" ${selectedWin === 'week' ? 'selected' : ''}>本周</option>
                <option value="day" ${selectedWin === 'day' ? 'selected' : ''}>今日</option>
                <option value="month" ${selectedWin === 'month' ? 'selected' : ''}>本月</option>
                <option value="all_time" ${selectedWin === 'all_time' ? 'selected' : ''}>累计</option>
              </select>
            </label>
          </div>
          <div class="ld-form-row">
            <label class="ld-field" id="ld-metric-field-group" style="display:${selectedAgg === 'count' ? 'none' : 'flex'};">
              <span class="ld-label">统计字段 *</span>
              <select class="ld-select" name="field_key" id="ld-metric-field-select">
                ${numericFields
                  .map(
                    f =>
                      `<option value="${escapeHtml(f.key)}" data-unit="${escapeHtml(f.unit ?? '')}" ${f.key === selectedFieldKey ? 'selected' : ''}>${escapeHtml(f.label)}${f.unit ? ` (${escapeHtml(f.unit)})` : ''}</option>`
                  )
                  .join('')}
              </select>
            </label>
            <label class="ld-field">
              <span class="ld-label">显示单位 *</span>
              <input class="ld-input" type="text" name="unit" id="ld-metric-unit-input" value="${escapeHtml(raw.unit ?? '次')}" maxlength="30" required />
            </label>
          </div>
          <label class="ld-field">
            <span class="ld-label">时区 *</span>
            <input class="ld-input" type="text" name="timezone" value="${escapeHtml(raw.timezone ?? userTz)}" required />
          </label>
        </div>
        <div class="ld-modal-footer">
          <button type="button" class="ld-btn" data-action="close-modal">取消</button>
          <button type="submit" class="ld-btn ld-btn-primary" id="ld-config-submit-btn" ${state.submittingModal || ctx.savedDraft?.confirmedEntityId ? 'disabled' : ''}>
            ${state.submittingModal ? '保存中…' : ctx.pendingOp ? '确认上次提交' : '创建数值定义'}
          </button>
        </div>
      </form>
    </div>`;
  }

  if (modal.kind === 'metric-detail') {
    const m = findMetric(data, modal.metricId);
    if (!m) return '';
    const mod = findModule(data, m.module_id);
    const tpl = findTemplate(data, m.record_type_id);
    const field = tpl?.fields.find(f => f.key === m.definition.field_key);
    const sourceRecords = data.records.filter(r => m.computed.source_record_ids.includes(r.id));

    return `<div class="ld-modal-backdrop" data-action="close-modal-backdrop">
      <div class="ld-modal">
        <div class="ld-modal-header">
          <h2 class="ld-modal-title ld-slash-title">数值详情</h2>
          <button type="button" class="ld-btn ld-btn-sm" data-action="close-modal">关闭</button>
        </div>
        <div class="ld-modal-body">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            ${renderModuleBadge(mod)}
            <span class="ld-chip-pill">${escapeHtml(METRIC_WINDOW_META[m.definition.window]?.label ?? m.definition.window)}</span>
            <span class="ld-chip-pill">${escapeHtml(METRIC_AGGREGATION_META[m.definition.aggregation]?.label ?? m.definition.aggregation)}</span>
          </div>
          <h3 style="margin:0;font-size:18px;font-family:var(--ld-font-serif);">${escapeHtml(m.definition.name)}</h3>
          <div class="ld-metric-value-box">
            ${
              m.computed.value !== null
                ? `<span class="ld-metric-number ld-metric-number--display">${escapeHtml(m.computed.value)}</span><span class="ld-metric-unit">${escapeHtml(m.definition.unit)}</span>`
                : `<span class="ld-metric-number ld-metric-number--display is-null" style="font-size:24px;">暂无数据</span>`
            }
          </div>
          <div class="ld-card-meta" style="flex-direction:column;align-items:flex-start;gap:4px;">
            <div><strong>有效记录：</strong>${m.computed.sample_count} 条</div>
            <div><strong>来源模板：</strong>${escapeHtml(tpl?.name ?? '')} ${field ? `· 字段「${escapeHtml(field.label)}」` : '· 记录次数统计'}</div>
            <div><strong>最近计算：</strong>${escapeHtml(formatDateTime(m.computed.evaluated_at))}</div>
          </div>
          <div>
            <h4 style="margin:6px 0 8px;">来源记录 (${sourceRecords.length})</h4>
            ${
              sourceRecords.length === 0
                ? `<div class="ld-card-meta">当前时间范围内暂无有效记录。</div>`
                : `<div class="ld-card-list">
                    ${sourceRecords
                      .map(
                        r => `<div class="ld-card" style="padding:10px 12px;">
                          <div class="ld-card-top">
                            <span>${escapeHtml(formatDateTime(r.occurred_at))}</span>
                            <button type="button" class="ld-btn ld-btn-sm" data-action="metric-jump-record-detail" data-metric-id="${escapeHtml(m.id)}" data-record-id="${escapeHtml(r.id)}">查看记录 →</button>
                          </div>
                          <div class="ld-card-meta">${escapeHtml(formatRecordValuesClean(tpl, r.values))}</div>
                        </div>`
                      )
                      .join('')}
                  </div>`
            }
          </div>
        </div>
        <div class="ld-modal-footer">
          <button type="button" class="ld-btn" data-action="metric-view-sources" data-metric-id="${escapeHtml(m.id)}">在记录页查看</button>
          <button type="button" class="ld-btn ld-btn-primary" data-action="metric-add-record" data-metric-id="${escapeHtml(m.id)}">记一条</button>
          <button type="button" class="ld-btn" data-action="close-modal">关闭</button>
        </div>
      </div>
    </div>`;
  }

  if (modal.kind === 'create-achievement') {
    const ctx = resolveConfigModalContext(state, 'create-achievement');
    const raw = ctx.savedDraft?.rawInputs ?? {};
    const selectedModId = raw.module_id ?? modal.defaultModuleId ?? enabledModules[0]?.id ?? '';
    const modMetrics = data.metrics.filter(m => m.module_id === selectedModId);
    const selectedMetricId = raw.metric_id ?? modMetrics[0]?.id ?? '';
    const selectedOp = raw.operator ?? 'gte';
    const selectedPolicy = raw.history_policy ?? 'include_existing';

    return `<div class="ld-modal-backdrop" data-action="close-modal-backdrop">
      <form class="ld-modal" id="ld-form-create-achievement" data-config-kind="create-achievement" data-draft-key="${escapeHtml(ctx.draftKey)}" data-entity-id="${escapeHtml(ctx.entityId)}">
        <div class="ld-modal-header">
          <h2 class="ld-modal-title ld-slash-title">新建成就定义</h2>
          <button type="button" class="ld-btn ld-btn-sm" data-action="close-modal">关闭</button>
        </div>
        <div class="ld-modal-body">
          ${renderConfigSubmissionStatusPill(state)}
          ${renderModalConflictPanel(state, data)}
          ${ctx.valBanner}
          ${ctx.pendingBanner}
          <div class="ld-form-row">
            <label class="ld-field">
              <span class="ld-label">所属模块 *</span>
              <select class="ld-select" name="module_id" id="ld-ach-module-select" required>
                ${enabledModules
                  .map(
                    m =>
                      `<option value="${escapeHtml(m.id)}" ${m.id === selectedModId ? 'selected' : ''}>${escapeHtml(m.name)}</option>`
                  )
                  .join('')}
              </select>
            </label>
            <label class="ld-field">
              <span class="ld-label">关联统计数值 *</span>
              <select class="ld-select" name="metric_id" id="ld-ach-metric-select" required>
                ${
                  modMetrics.length === 0
                    ? `<option value="">当前模块暂无数值指标，请先创建数值</option>`
                    : modMetrics
                        .map(
                          m =>
                            `<option value="${escapeHtml(m.id)}" ${m.id === selectedMetricId ? 'selected' : ''}>${escapeHtml(m.definition.name)} (${escapeHtml(m.definition.unit)})</option>`
                        )
                        .join('')
                }
              </select>
            </label>
          </div>
          <label class="ld-field">
            <span class="ld-label">成就名称 * <span class="ld-label-hint">如「迈出第一步」</span></span>
            <input class="ld-input" type="text" name="name" maxlength="80" value="${escapeHtml(raw.name ?? '')}" required placeholder="输入成就名称" />
          </label>
          <div class="ld-form-row">
            <label class="ld-field">
              <span class="ld-label">达标条件 *</span>
              <select class="ld-select" name="operator" required>
                <option value="gte" ${selectedOp === 'gte' ? 'selected' : ''}>大于或等于 (≥)</option>
                <option value="lte" ${selectedOp === 'lte' ? 'selected' : ''}>小于或等于 (≤)</option>
              </select>
            </label>
            <label class="ld-field">
              <span class="ld-label">目标数值 *</span>
              <input class="ld-input" type="text" name="threshold" value="${escapeHtml(raw.threshold ?? '1')}" required placeholder="例如 1" />
            </label>
          </div>
          <label class="ld-field">
            <span class="ld-label">统计范围 *</span>
            <select class="ld-select" name="history_policy" required>
              <option value="include_existing" ${selectedPolicy === 'include_existing' ? 'selected' : ''}>包含已有历史记录</option>
              <option value="from_activation" ${selectedPolicy === 'from_activation' ? 'selected' : ''}>仅统计创建后的新记录</option>
            </select>
          </label>
        </div>
        <div class="ld-modal-footer">
          <button type="button" class="ld-btn" data-action="close-modal">取消</button>
          <button type="submit" class="ld-btn ld-btn-primary" id="ld-config-submit-btn" ${(modMetrics.length === 0 && !ctx.pendingOp) || state.submittingModal || ctx.savedDraft?.confirmedEntityId ? 'disabled' : ''}>
            ${state.submittingModal ? '保存中…' : ctx.pendingOp ? '确认上次提交' : '创建成就定义'}
          </button>
        </div>
      </form>
    </div>`;
  }

  if (modal.kind === 'achievement-detail') {
    const a = data.achievement_definitions.find(x => x.id === modal.achievementId);
    if (!a) return '';
    const mod = findModule(data, a.module_id);
    const metric = findMetric(data, a.metric_id);
    const award = findAward(data, a.id);

    return `<div class="ld-modal-backdrop" data-action="close-modal-backdrop">
      <div class="ld-modal">
        <div class="ld-modal-header">
          <h2 class="ld-modal-title ld-slash-title">成就详情</h2>
          <button type="button" class="ld-btn ld-btn-sm" data-action="close-modal">关闭</button>
        </div>
        <div class="ld-modal-body">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            ${renderModuleBadge(mod)}
            <span class="ld-chip-pill">${a.definition.history_policy === 'include_existing' ? '包含历史记录' : '仅新记录'}</span>
          </div>
          <h3 style="margin:0;font-size:18px;font-family:var(--ld-font-serif);">${escapeHtml(a.definition.name)}</h3>
          <div class="ld-card-meta">
            解锁条件：<strong>「${escapeHtml(metric?.definition.name ?? '')}」</strong> ${a.definition.operator === 'gte' ? '≥' : '≤'} <strong>${escapeHtml(a.definition.threshold)} ${escapeHtml(metric?.definition.unit ?? '')}</strong>
          </div>
          ${
            !award
              ? `<div class="ld-card-meta">当前尚未达成解锁条件。</div>`
              : `<div style="display:flex;flex-direction:column;gap:8px;padding:12px;border-radius:var(--ld-radius-md);background:var(--ld-bg-elevated);border:1px solid var(--ld-border);">
                  <div><strong>当前状态：</strong>${award.state === 'unlocked' ? '已解锁' : '完成依据变化，待复核'}</div>
                  <div><strong>首次达成：</strong>${escapeHtml(formatDateTime(award.unlocked_at))}</div>
                  <div><strong>达成时数值：</strong>${escapeHtml(award.original_evidence.value ?? '未记录')}（${award.original_evidence.sample_count} 条记录）</div>
                  <div><strong>当前最新数值：</strong>${escapeHtml(award.evidence.value ?? '暂无数据')}（${award.evidence.sample_count} 条记录）</div>
                </div>`
          }
        </div>
        <div class="ld-modal-footer">
          <button type="button" class="ld-btn" data-action="achievement-jump-metric" data-metric-id="${escapeHtml(a.metric_id)}">查看关联数值</button>
          ${
            award
              ? `<button type="button" class="ld-btn ld-btn-primary" data-action="achievement-view-evidence" data-achievement-id="${escapeHtml(a.id)}">查看依据记录</button>`
              : ''
          }
          <button type="button" class="ld-btn" data-action="close-modal">关闭</button>
        </div>
      </div>
    </div>`;
  }

  if (modal.kind === 'create-module') {
    const ctx = resolveConfigModalContext(state, 'create-module');
    const raw = ctx.savedDraft?.rawInputs ?? {};
    const iconOptions = Object.entries(MODULE_ICON_LABELS) as Array<[ModuleIconName, string]>;
    const colorOptions = Object.values(MODULE_COLORS);
    const selectedIcon = raw.icon ?? 'book';
    const selectedColor = raw.color ?? 'blue';

    return `<div class="ld-modal-backdrop" data-action="close-modal-backdrop">
      <form class="ld-modal" id="ld-form-create-module" data-config-kind="create-module" data-draft-key="${escapeHtml(ctx.draftKey)}" data-entity-id="${escapeHtml(ctx.entityId)}">
        <div class="ld-modal-header">
          <h2 class="ld-modal-title ld-slash-title">新建自定义模块</h2>
          <button type="button" class="ld-btn ld-btn-sm" data-action="close-modal">关闭</button>
        </div>
        <div class="ld-modal-body">
          ${renderConfigSubmissionStatusPill(state)}
          ${renderModalConflictPanel(state, data)}
          ${ctx.valBanner}
          ${ctx.pendingBanner}
          <label class="ld-field">
            <span class="ld-label">模块名称 * <span class="ld-label-hint">如「语言学习」</span></span>
            <input class="ld-input" type="text" name="name" maxlength="60" value="${escapeHtml(raw.name ?? '')}" required placeholder="输入新模块名称" />
          </label>
          <label class="ld-field">
            <span class="ld-label">模块说明</span>
            <textarea class="ld-textarea" name="description" maxlength="1000" placeholder="描述该模块关注的日常记录与目标">${escapeHtml(raw.description ?? '')}</textarea>
          </label>
          <div class="ld-form-row">
            <label class="ld-field">
              <span class="ld-label">图标 *</span>
              <select class="ld-select" name="icon" required>
                ${iconOptions
                  .map(
                    ([k, label]) =>
                      `<option value="${k}" ${k === selectedIcon ? 'selected' : ''}>${escapeHtml(label)}</option>`
                  )
                  .join('')}
              </select>
            </label>
            <label class="ld-field">
              <span class="ld-label">主题色 *</span>
              <select class="ld-select" name="color" required>
                ${colorOptions
                  .map(
                    c =>
                      `<option value="${c.key}" ${c.key === selectedColor ? 'selected' : ''}>${escapeHtml(c.label)}</option>`
                  )
                  .join('')}
              </select>
            </label>
          </div>
        </div>
        <div class="ld-modal-footer">
          <button type="button" class="ld-btn" data-action="close-modal">取消</button>
          <button type="submit" class="ld-btn ld-btn-primary" id="ld-config-submit-btn" ${state.submittingModal || ctx.savedDraft?.confirmedEntityId ? 'disabled' : ''}>
            ${state.submittingModal ? '保存中…' : ctx.pendingOp ? '确认上次提交' : '创建模块'}
          </button>
        </div>
      </form>
    </div>`;
  }

  if (modal.kind === 'edit-module') {
    const m = findModule(data, modal.moduleId);
    if (!m) return '';
    return `<div class="ld-modal-backdrop" data-action="close-modal-backdrop">
      <form class="ld-modal" id="ld-form-edit-module" data-module-id="${escapeHtml(m.id)}" data-base-version="${m.version}">
        <div class="ld-modal-header">
          <h2 class="ld-modal-title ld-slash-title">管理模块：${escapeHtml(m.name)}</h2>
          <button type="button" class="ld-btn ld-btn-sm" data-action="close-modal">关闭</button>
        </div>
        <div class="ld-modal-body">
          ${renderModalConflictPanel(state, data)}
          <label class="ld-field">
            <span class="ld-label">模块名称 *</span>
            <input class="ld-input" type="text" name="name" value="${escapeHtml(m.name)}" maxlength="60" required />
          </label>
          <label class="ld-field">
            <span class="ld-label">模块状态 *</span>
            <select class="ld-select" name="status" required>
              <option value="enabled" ${m.status === 'enabled' ? 'selected' : ''}>启用中 — 正常展示并可新增记录</option>
              <option value="disabled" ${m.status === 'disabled' ? 'selected' : ''}>已停用 — 隐藏筛选入口但保留历史数据</option>
              <option value="archived" ${m.status === 'archived' ? 'selected' : ''}>已归档 — 停止新增写入并归档历史</option>
            </select>
          </label>
        </div>
        <div class="ld-modal-footer">
          <button type="button" class="ld-btn" data-action="close-modal">取消</button>
          <button type="submit" class="ld-btn ld-btn-primary" ${state.submittingModal ? 'disabled' : ''}>保存修改</button>
        </div>
      </form>
    </div>`;
  }

  if (modal.kind === 'create-template') {
    const ctx = resolveConfigModalContext(state, 'create-template');
    const raw = ctx.savedDraft?.rawInputs ?? {};
    const selectedModId = raw.module_id ?? modal.defaultModuleId ?? enabledModules[0]?.id ?? '';
    const f1Type = raw.f1_type ?? 'text';
    const includeF2 = raw.include_f2 !== 'false';
    const f2Type = raw.f2_type ?? 'integer';

    return `<div class="ld-modal-backdrop" data-action="close-modal-backdrop">
      <form class="ld-modal" id="ld-form-create-template" data-config-kind="create-template" data-draft-key="${escapeHtml(ctx.draftKey)}" data-entity-id="${escapeHtml(ctx.entityId)}">
        <div class="ld-modal-header">
          <h2 class="ld-modal-title ld-slash-title">新建记录模板</h2>
          <button type="button" class="ld-btn ld-btn-sm" data-action="close-modal">关闭</button>
        </div>
        <div class="ld-modal-body">
          ${renderConfigSubmissionStatusPill(state)}
          ${renderModalConflictPanel(state, data)}
          ${ctx.valBanner}
          ${ctx.pendingBanner}
          <div class="ld-form-row">
            <label class="ld-field">
              <span class="ld-label">所属模块 *</span>
              <select class="ld-select" name="module_id" required>
                ${enabledModules
                  .map(
                    m =>
                      `<option value="${escapeHtml(m.id)}" ${m.id === selectedModId ? 'selected' : ''}>${escapeHtml(m.name)}</option>`
                  )
                  .join('')}
              </select>
            </label>
            <label class="ld-field">
              <span class="ld-label">模板名称 * <span class="ld-label-hint">如「阅读笔记」或「语言练习」</span></span>
              <input class="ld-input" type="text" name="name" maxlength="60" value="${escapeHtml(raw.name ?? '')}" required placeholder="输入记录模板名称" />
            </label>
          </div>
          <div style="padding:12px;border-radius:var(--ld-radius-md);background:var(--ld-bg-elevated);border:1px solid var(--ld-border);" class="ld-form-grid">
            <div style="font-weight:600;">主内容字段（必填）</div>
            <div class="ld-form-row">
              <label class="ld-field">
                <span class="ld-label">显示名称 *</span>
                <input class="ld-input" type="text" name="f1_label" value="${escapeHtml(raw.f1_label ?? '实际内容')}" required />
              </label>
              <label class="ld-field">
                <span class="ld-label">输入类型 *</span>
                <select class="ld-select" name="f1_type">
                  <option value="text" ${f1Type === 'text' ? 'selected' : ''}>单行文本</option>
                  <option value="textarea" ${f1Type === 'textarea' ? 'selected' : ''}>多行笔记</option>
                </select>
              </label>
              <label class="ld-field">
                <span class="ld-label">字段代号 <span class="ld-label-hint">英文小写</span></span>
                <input class="ld-input" type="text" name="f1_key" value="${escapeHtml(raw.f1_key ?? 'topic')}" required pattern="^[a-z][a-z0-9_]{0,63}$" />
              </label>
            </div>
          </div>
          <div style="padding:12px;border-radius:var(--ld-radius-md);background:var(--ld-bg-elevated);border:1px solid var(--ld-border);" class="ld-form-grid">
            <label style="display:flex;align-items:center;gap:8px;font-weight:600;cursor:pointer;">
              <input type="checkbox" name="include_f2" ${includeF2 ? 'checked' : ''} />
              <span>同时添加数值字段（如时长、距离、页数，用于统计趋势）</span>
            </label>
            <div class="ld-form-row">
              <label class="ld-field">
                <span class="ld-label">显示名称</span>
                <input class="ld-input" type="text" name="f2_label" value="${escapeHtml(raw.f2_label ?? '实际分钟数')}" />
              </label>
              <label class="ld-field">
                <span class="ld-label">单位</span>
                <input class="ld-input" type="text" name="f2_unit" value="${escapeHtml(raw.f2_unit ?? '分钟')}" />
              </label>
            </div>
            <div class="ld-form-row">
              <label class="ld-field">
                <span class="ld-label">数值类型</span>
                <select class="ld-select" name="f2_type">
                  <option value="integer" ${f2Type === 'integer' ? 'selected' : ''}>整数</option>
                  <option value="decimal" ${f2Type === 'decimal' ? 'selected' : ''}>小数</option>
                </select>
              </label>
              <label class="ld-field">
                <span class="ld-label">字段代号 <span class="ld-label-hint">英文小写</span></span>
                <input class="ld-input" type="text" name="f2_key" value="${escapeHtml(raw.f2_key ?? 'duration_minutes')}" pattern="^[a-z][a-z0-9_]{0,63}$" />
              </label>
            </div>
          </div>
        </div>
        <div class="ld-modal-footer">
          <button type="button" class="ld-btn" data-action="close-modal">取消</button>
          <button type="submit" class="ld-btn ld-btn-primary" id="ld-config-submit-btn" ${state.submittingModal || ctx.savedDraft?.confirmedEntityId ? 'disabled' : ''}>
            ${state.submittingModal ? '保存中…' : ctx.pendingOp ? '确认上次提交' : '创建记录模板'}
          </button>
        </div>
      </form>
    </div>`;
  }

  if (modal.kind === 'ai-generate') {
    return renderAiGenerateModal(state, data);
  }

  if (modal.kind === 'ai-result') {
    return renderAiResultModal(state, data);
  }

  return '';
}
