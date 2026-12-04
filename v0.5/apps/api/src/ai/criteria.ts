import { MissingInput } from '../../../../packages/ai/src/v03/harness.js';
import type { CompiledAction } from '../../../../packages/ai/src/v03/compiler.js';

export function checkTemplateChoice(action: CompiledAction, context: any) {
  const data = action.data;
  const typeId = data.record_type_ref ?? data.rule?.record_type_ref ?? data.changes?.rule?.record_type_ref;
  if(action.entity_type==='task_template' && !action.before && data.rule?.threshold && Number(data.rule.threshold)>0
    && /每天|每日|每次|按记录|按时长|按次数/.test([context.original_text,...context.answers].join(' '))){
    const question=missingCriterion(context,'missing_rule');
    if(question)throw question;
  }
  if (!typeId) return;
  const type = context.record_types.find((item: any) => item.id === typeId);
  if (!type || context.selected_refs?.some((ref: any) => ref.id === typeId)) return;
  const duplicates = context.record_types.filter((item: any) => item.name === type.name);
  if (duplicates.length < 2) return;
  const source = [context.original_text, ...context.answers].join(' ');
  const module = context.modules.find((m: any) => m.id === type.module_id);
  const matching = duplicates.filter((item: any) =>
    context.modules.some((m: any) => m.id === item.module_id && source.includes(m.name)));
  if (module && matching.length === 1 && matching[0].id === typeId) return;
  throw new MissingInput('record_type_ref', '有同名记录模板。请说明要用哪个模块的模板，或在记录页选择模板。');
}

export function missingCriterion(context: any, reason: string) {
  if (reason === 'manual_has_rule') return null;
  const evidence = [context.original_text, ...context.answers].join(' ').replace(/(?:一|1)个(?:新)?(?:任务|计划|目标|模板|模块)/g,'');
  // A duration of the plan does not supply a daily measurement target.
  const hasCriterion = /(?:[0-9０-９]+(?:[.．][0-9０-９]+)?|[一二两三四五六七八九十百半]+)\s*(?:分钟|小时|秒|次|组|页|公里|千米|米|公斤|千克|个|杯|步|毫升|千卡|kg|km|min)/i.test(evidence);
  if (hasCriterion || /手动|勾选|打卡/.test(evidence)) return null;
  return new MissingInput('rule.threshold', '这项任务要手动勾选，还是按记录验收？如果按记录，请说明每次要达到的数量和单位。');
}
