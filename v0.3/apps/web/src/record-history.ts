import {escapeHtml} from '../../../packages/ui/src/index.js';
import {api} from './api.js';
import type {RecordRow, RecordTypeRow} from './types.js';

interface Source {
  version:number; time_precision:string; time_basis:string;
  provenance:Array<{field_key:string;quote:string}>;
  estimated_values:Array<{field_key:string;value:string|number;unit:string;method:string}>;
}
export interface RecordHistory {
  version:number; deleted_at:string|null; name:string; fields:RecordTypeRow['fields']; current_snapshot:RecordRow;
  revisions:Array<{version:number;saved_at:string;snapshot:RecordRow}>; sources:Source[];
}
const esc=(value: unknown) => escapeHtml(String(value ?? '未知'));
function fields(history:RecordHistory, row:RecordRow) {
  return Object.entries(row.values).map(([key,value])=>{
    const f=history.fields.find(def=>def.key===key);
    return `<li>${esc(f?.label??key)}　${esc(value===true?'是':value===false?'否':value)} ${esc(value==null?'':f?.unit??'')}</li>`;
  }).join('');
}
function revision(history:RecordHistory,row:RecordRow,version:number,asOf:number) {
  const source=history.sources.find(s=>s.version===version);
  return `<details data-history-version="${version}" ${version===asOf?'open':''}>
    <summary>第 ${version} 版 · ${row.deleted_at?'已删除':row.status==='confirmed'?'已确认':'服务器草稿'}</summary>
    <p>发生时间 ${esc(new Date(row.occurred_at).toLocaleString('zh-CN',{timeZone:row.timezone}))} · ${esc(row.timezone)}</p>
    <ul>${fields(history,row)}</ul>
    ${source?`<p>时间精度 ${esc(({instant:'时刻',day:'日期',approximate:'约数'} as Record<string,string>)[source.time_precision]??source.time_precision)}</p>
      ${source.provenance.map(p=>`<p>${esc(p.field_key)} · 原文「${esc(p.quote)}」</p>`).join('')}
      ${source.estimated_values.map(e=>`<p>估算 · ${esc(e.field_key)} ${esc(e.value)} ${esc(e.unit)} · ${esc(e.method)}（不计入奖励）</p>`).join('')}`:''}</details>`;
}
export function mountRecordHistory():void {
  const el=document.querySelector<HTMLElement>('[data-record-history]');
  if(!el||el.dataset.loading)return;
  el.dataset.loading='true';
  void api.getRecordHistory(el.dataset.recordHistory!).then(h=>{
    if(!el.isConnected)return;
    const version=Number(el.dataset.sourceVersion??0);
    el.innerHTML=`<h3>原始记录与修订</h3><p>${esc(h.name)} · 共 ${h.revisions.length+1} 版${h.deleted_at?' · 已删除':''}</p>
      ${[revision(h,h.current_snapshot,h.version,version),...h.revisions.map(r=>revision(h,r.snapshot,r.version,version))].join('')}`;
  }).catch(()=>{if(el.isConnected){delete el.dataset.loading;el.innerHTML='<p role="alert">暂时无法读取记录历史。</p><button class="ld-btn" data-action="retry-record-history">重新读取</button>';}});
}
