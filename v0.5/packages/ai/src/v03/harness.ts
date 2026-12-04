import {diagnosticPath} from '../../../contracts/src/v03/diagnostics.js';
import { ZodError } from 'zod';
import { DomainError } from '../../../domain/src/index.js';

export const PROMPT_VERSION = 'v04.1';
export type Stage = 'provider' | 'compile' | 'preflight' | 'report' | 'reward_quote';
const actions = new Set(['goal.create', 'record_type.create', 'metric.create', 'task_template.create',
  'achievement_series.create', 'record.create', 'record.correct', 'profile.patch', 'task_template.change',
  'report.generate', 'report_schedule.change', 'module.create']);
const positions = new WeakMap<Error, { index: number; action: string }>();

export function locateAction(error: unknown, index: number, action?: string) {
  if (error instanceof Error && action && actions.has(action)) positions.set(error, { index, action });
}

export class MissingInput extends DomainError {
  constructor(readonly field: string, question: string) { super('CLARIFICATION_REQUIRED', question, 409); }
}

const candidateFields: Record<string, string> = {
  INVALID_REFERENCE: 'references', INVALID_BINDING: 'record_type_ref', INVALID_PERIOD: 'schedule',
  INVALID_PROVENANCE: 'provenance', INVALID_OCCURRENCE: 'occurred_at', INVALID_UNIT: 'provenance',
  INVALID_MILESTONES: 'milestones', INVALID_METRIC: 'field_key', INVALID_RULE: 'rule',
  AI_INVALID_OUTPUT: 'output', AI_OUTPUT_TRUNCATED: 'output', INVALID_REPORT: 'fact_refs',
};
const taskFields: Record<string, string> = { manual_has_rule: 'rule', missing_rule: 'rule', nonpositive_threshold: 'rule.threshold' };
const authority = new Set(['CANCELLED','AI_NOT_AUTHORIZED','VERSION_CONFLICT','BINDING_CONFLICT',
  'PROPOSAL_EXPIRED','AI_BUDGET_EXCEEDED','FEATURE_DISABLED','CONFIRMATION_REQUIRED']);
const provider = new Set(['AI_AUTH','AI_QUOTA','AI_BAD_REQUEST','AI_NOT_CONFIGURED','AI_UNAVAILABLE','AI_TIMEOUT','AI_RATE_LIMIT']);

export function failureInfo(error: unknown, stage: Stage, attempt: number, model: string) {
  const code = error instanceof DomainError ? error.code : error instanceof ZodError ? 'AI_INVALID_OUTPUT' : 'INTERNAL_ERROR';
  const taskReason = error instanceof DomainError && 'reason' in error && Object.hasOwn(taskFields, String(error.reason))
    ? String(error.reason) : undefined;
  const position = error instanceof Error ? positions.get(error) : undefined;
  const kind = code === 'CLARIFICATION_REQUIRED' ? 'clarification' : authority.has(code) ? 'authority'
    : provider.has(code) ? 'provider' : Object.hasOwn(candidateFields, code) ? 'candidate' : 'system';
  const field = taskReason ? taskFields[taskReason] : error instanceof MissingInput ? error.field : candidateFields[code];
  const schemaPath=error instanceof ZodError ? diagnosticPath(error.issues[0]?.path??[]) : [];
  const path = schemaPath?.length ? schemaPath.map((part,i)=>typeof part==='number'?'['+part+']':(i?'.':'')+String(part)).join('') : position ? 'actions[' + position.index + '].data' + (field ? '.' + field : '') : (field ?? '');
  return { stage, kind, reason: taskReason ?? (kind === 'system' ? 'INTERNAL_ERROR' : code),
    action: position?.action ?? null, path, attempt, model: /^[a-zA-Z0-9._:-]{1,80}$/.test(model) ? model : 'configured',
    prompt_version: PROMPT_VERSION };
}

export function canRetry(info: ReturnType<typeof failureInfo>) {
  return info.kind === 'candidate' || ['AI_RATE_LIMIT','AI_UNAVAILABLE','AI_TIMEOUT'].includes(info.reason);
}

export function repairHint(info: ReturnType<typeof failureInfo>): string {
  const hints: Record<string,string> = {
    manual_has_rule: 'The proposed manual task has a record rule. Preserve manual completion with rule:null.',
    missing_rule: 'The proposed record-based task is missing its rule. Use a stated criterion or ask the user.',
    nonpositive_threshold: 'The task has a nonpositive threshold. Use a stated positive target or ask the user.',
    INVALID_REFERENCE: 'Use only authorized object references and explicit dependencies.',
    INVALID_PROVENANCE: 'Verify each field against its own user statement. Ask for a missing fact.',
    INVALID_OCCURRENCE: 'Anchor the occurrence to the received date and the precision in the user statement.',
    INVALID_UNIT: 'Check the original unit and the authorized field. Ask if the unit is unclear.',
    INVALID_REPORT: 'Reference only supplied facts. Use fact placeholders for every quantity.',
  };
  return hints[info.reason] ?? 'Return a complete valid JSON response consistent with the user request and the permitted schema.';
}

export function planningPurpose(text: string): 'extract'|'plan' {
  if (/纠正|改正|记一下|录入|记下|跑了|学了|吃了|体重|喝了/.test(text)) return 'extract';
  return /记录/.test(text) && !/任务|安排|规划|创建|计划/.test(text) ? 'extract' : 'plan';
}

export const purposeExamples = {
  plan: '手动打卡：manual，rule:null。按时长验收：用户说“学20分钟”，使用同模块分钟字段和阈值20。按次数：用户说“练3次”，按3条合格记录计数。只说“每天练习”而没有记录目标时，追问要手动完成还是按记录验收。同名模板跨模块时须明确选择。不要把天数当作时长。',
  extract: '“昨天跑了3公里”只支持日期精度。跨午夜的补充说明沿用首次接收时区。对“打算跑3公里”不要创建事实。需要更正时定位唯一记录并预览，只改用户指出的字段。',
  report: '日报、周报和月报从 SQL 快照取得数字，用事实引用填充正文。空范围明确没有记录。'
};
