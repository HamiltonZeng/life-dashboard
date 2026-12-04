import {captureFocus} from './focus.js';
import {escapeHtml, renderIcon, renderSlashTitle} from '../../../packages/ui/src/index.js';
import {planning} from './planning-ui.js';
const esc=(v:any)=>escapeHtml(String(v??''));
async function read(path:string){const r=await fetch('/api/v1/'+path,{credentials:'same-origin'}),body=await r.json();if(!r.ok)throw new Error(body.error?.message??'读取失败。');return body.data;}
const names:Record<string,string>={daily:'日报',weekly:'周报',monthly:'月报',queued:'已排队',generating:'正在生成',ready:'已发布',failed:'生成失败',outdated:'来源已变化'};
export class ReportController {
 drafts:Record<string,any>={};pending:any=null;account='';reports:any[]=[];schedules:any[]=[];detail:any=null;preview:any=null;error='';busy=false;timer:any;changed=()=>{};
 private filterKind='';
 private loadSeq=0;
 private revision:number|undefined;
 async load(account:string){
  if(!account)return;
  const sequence=++this.loadSeq;
  if(this.account!==account){
    clearTimeout(this.timer);this.filterKind='';this.reports=[];this.detail=null;this.schedules=[];this.revision=undefined;this.preview=null;this.error='';
    try{const saved=JSON.parse(localStorage.getItem('ld:v03:report-drafts:'+account)??'{}');this.drafts=saved.drafts??{};this.pending=saved.pending??null;}
    catch{this.drafts={};this.pending=null;}
  }
  this.account=account;
  try{
    const [rows,schedules]=await Promise.all([read('reports'+(this.filterKind?'?kind='+this.filterKind:'')),read('report-schedules')]);
    if(sequence!==this.loadSeq)return;
    const id=localStorage.getItem('ld:v03:report:'+account);
    const first=rows.find((row:any)=>row.id===id)?.id??rows[0]?.id;
    const detail=first?await read('reports/'+first+(this.revision&&this.detail?.id===first?'?revision='+this.revision:'')):null;
    if(sequence!==this.loadSeq)return;
    this.reports=rows;this.schedules=schedules;this.detail=detail;this.watch();
  }catch(e){if(sequence!==this.loadSeq)return;this.detail=null;this.error=(e as Error).message;}
  this.changed();
 }
 watch(){clearTimeout(this.timer);if(this.reports.some(r=>['queued','generating'].includes(r.status))||['queued','generating'].includes(this.detail?.status))this.timer=setTimeout(()=>{void this.load(this.account);},1500);}
 render(settings=false){return `<section data-report-root="${settings?'settings':'reports'}">
  ${settings?`<div class="ld-card">
    <div class="ld-card-top">
      ${renderSlashTitle('报告与日程',{tag:'h2'})}
      <div class="ld-tab-group" aria-label="报告类型">${['','daily','weekly','monthly'].map(kind=>`<button type="button" class="ld-tab-btn ${this.filterKind===kind?'is-active':''}" aria-pressed="${this.filterKind===kind}" data-report="filter" data-kind="${kind}">${kind?names[kind]:'全部'}</button>`).join('')}</div>
    </div>
    ${this.pending?'<p class="ld-return-banner" role="status" style="margin:0;">上次报告请求结果未知；再次生成将沿用原请求。</p>':''}
    ${this.error?`<p class="ld-error-banner" role="alert" style="margin:0;">${esc(this.error)}</p>`:''}
    ${!this.detail?`<div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;padding-top:4px;"><p class="ld-card-meta" style="margin:0;">当前还没有可阅读的报告。记入日常事项后，可展开下方「生成报告」生成复盘。</p><button type="button" class="ld-btn-pill ld-btn-sm" data-action="open-create-record">${renderIcon('edit',13)}<span>去记第一条</span></button></div>`:''}
  </div>`:`<div class="ld-subfilter-bar" style="margin-top:0;">
    <div class="ld-tab-group" aria-label="报告类型">${['','daily','weekly','monthly'].map(kind=>`<button type="button" class="ld-tab-btn ${this.filterKind===kind?'is-active':''}" aria-pressed="${this.filterKind===kind}" data-report="filter" data-kind="${kind}">${kind?names[kind]:'全部'}</button>`).join('')}</div>
    ${!this.detail?`<button type="button" class="ld-btn-pill ld-btn-sm" data-action="open-create-record">${renderIcon('edit',13)}<span>去记第一条</span></button>`:''}
  </div>
  ${this.pending?'<p class="ld-return-banner" role="status" style="margin:0;">上次报告请求结果未知；再次生成将沿用原请求。</p>':''}
  ${this.error?`<p class="ld-error-banner" role="alert" style="margin:0;">${esc(this.error)}</p>`:''}
  ${!this.detail?'<div class="ld-card"><p class="ld-card-meta" style="margin:0;">当前还没有可阅读的报告。记入日常事项后，可展开下方「生成报告」生成复盘。</p></div>':''}`}
  ${this.detail?this.reader(this.detail):''}
  <details class="ld-card ld-report-details" data-report-section="archive">
    <summary><span class="ld-slash-title">历史修订与报告归档</span><span class="ld-card-meta ld-num">${this.reports.length} 份</span></summary>
    <div style="display:flex;flex-direction:column;padding-top:6px;">
      ${this.reports.map((r,idx)=>`<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;padding:9px 0;${idx>0?'border-top:1px solid var(--ld-border);':''}"><button type="button" class="ld-btn-soft" data-report="read" data-id="${esc(r.id)}">${names[r.kind]} · ${esc(r.created_at?.slice(5,10))}</button><span class="ld-card-meta ld-num">${names[r.outdated?'outdated':r.status]} · 第 ${esc(r.revision)} 版</span></div>`).join('')||'<p class="ld-card-meta" style="margin:6px 0 0;">暂无历史报告。</p>'}
    </div>
  </details>
  <details class="ld-card ld-report-details" data-report-section="generate">
    <summary><span class="ld-slash-title">生成报告</span></summary>
    <form data-report-generate style="display:flex;flex-direction:column;gap:12px;padding-top:10px;">
      <div class="ld-form-row" style="align-items:end;flex-wrap:wrap;">
        <label class="ld-field" style="min-width:130px;"><span class="ld-label">类型</span><select class="ld-select" name="kind">${['daily','weekly','monthly'].map(k=>`<option value="${k}">${names[k]}</option>`).join('')}</select></label>
        <label class="ld-field" style="min-width:150px;"><span class="ld-label">周期</span><select class="ld-select" name="period"><option value="current">本周期至今</option><option value="previous">完整上周期</option></select></label>
        <label class="ld-field" style="min-width:150px;"><span class="ld-label">时区</span><input class="ld-input" name="timezone" value="Asia/Shanghai" maxlength="80"></label>
        <button class="ld-btn ld-btn-pill ld-btn-primary" ${this.busy?'disabled':''}>生成报告</button>
      </div>
      <p class="ld-card-meta" style="margin:0;">范围为设置中已授权的模块；无记录周期不会空跑总结，也不会自动改写计划。</p>
    </form>
  </details>
  <details class="ld-card ld-report-details" data-report-section="schedules">
    <summary><span class="ld-slash-title">自动报告日程</span></summary>
    <div style="display:flex;flex-direction:column;gap:10px;padding-top:10px;">
      ${this.schedules.map(s=>this.schedule(s)).join('')}
    </div>
  </details>
  ${this.preview?`<article class="ld-card">
    ${renderSlashTitle(`确认${names[this.preview.kind]}日程`,{tag:'h3'})}
    <p style="margin:0;font-size:13px;">${esc(this.preview.summary)}</p>
    <p class="ld-card-meta ld-num" style="margin:0;">下次运行：${esc(this.preview.next_run_at?String(this.preview.next_run_at).slice(0,16).replace('T',' '):'已关闭')} · ${esc(this.preview.config.timezone)} · ${esc(this.preview.config.local_time)} · ${esc(this.preview.config.coverage)}</p>
    <div style="display:flex;justify-content:flex-start;"><button type="button" class="ld-btn ld-btn-pill ld-btn-primary" data-report="schedule-confirm">确认保存日程</button></div>
  </article>`:''}
</section>`;}
 reader(r:any){const f=r.facts,fill=(s:string)=>s.replace(/\{\{([^}]+)\}\}/g,(_,id)=>{const fact=f.facts.find((v:any)=>v.fact_id===id.replace(/^fact:/,''));return fact?`${fact.label}：${fact.value??'缺失'}${fact.unit}`:'缺失引用';});const secTitles:Record<string,string>={highlights:'进展',concerns:'关注点',suggestions:'下一步'};const periodRange=`${String(f.start_at??'').slice(5,10)} 至 ${String(f.cutoff_at??'').slice(5,10)}`;const cleanNote=(txt:string)=>String(txt||'').replace(/valid_days/g,'有效记录天数').replace(/expected_days/g,'周期天数');return `<article style="overflow-wrap:anywhere;display:flex;flex-direction:column;gap:18px;">
  <div class="ld-card">
    <div class="ld-card-top">
      <div>
        ${renderSlashTitle(`${names[r.kind]} · 第 ${r.revision} 版 · ${names[r.status]??r.status}`,{tag:'h3'})}
        <p class="ld-card-meta ld-num" style="margin:4px 0 0;">${esc(periodRange)}（${f.partial?'本期进行中':'完整周期'}）</p>
      </div>
      <span class="ld-chip-pill ld-num">有记录 ${esc(f.coverage.valid_days)}/${esc(f.coverage.expected_days)} 天 · ${esc(f.coverage.source_count)} 条来源</span>
    </div>
    ${r.outdated?`<div class="ld-return-banner" role="status" style="margin:0;"><span>来源记录已有更新，以下保留当时第 ${esc(r.revision)} 版内容。</span><button type="button" class="ld-btn ld-btn-pill ld-btn-sm ld-btn-primary" data-report="regenerate">更新报告</button></div>`:''}
    ${r.error?`<p class="ld-error-banner" role="alert" style="margin:0;">${esc(r.error.message)}</p>`:''}
    <div class="ld-card-foot" style="margin-top:4px;">
      <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
        <span class="ld-card-meta">版本</span>
        ${r.revisions.map((v:any)=>`<button type="button" class="${v.revision===r.revision?'ld-btn-pill ld-btn-primary ld-btn-sm is-active':'ld-btn-soft'}" data-report="revision" data-id="${esc(r.id)}" data-revision="${v.revision}">第 ${v.revision} 版</button>`).join('')}
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        ${['queued','generating'].includes(r.status)?`<button type="button" class="ld-btn-soft" data-report="cancel">取消生成</button>`:''}
        <button type="button" class="ld-btn-pill ld-btn-sm" data-report="regenerate">重新生成</button>
      </div>
    </div>
  </div>
  ${r.narrative?`<div class="ld-card"><div class="ld-report-narrative"><p style="margin:0;">${esc(fill(r.narrative.summary))}</p>${['highlights','concerns','suggestions'].map(key=>r.narrative[key]?.length?`<h4 style="font-family:var(--ld-font-serif);">${secTitles[key]}</h4>${r.narrative[key].map((v:any)=>`<p style="margin:0;">${esc(fill(v.text))}</p>`).join('')}`:'').join('')}${r.narrative.limitations.map((s:string)=>`<p class="ld-card-meta" style="margin:4px 0 0;">${esc(cleanNote(s))}</p>`).join('')}</div></div>`:f.coverage.source_count===0?`<div class="ld-card"><div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;"><p class="ld-card-meta" style="margin:0;">这一周期还没有已记录的数据，记入日常事项后即可生成总结。</p><button type="button" class="ld-btn-pill ld-btn-sm" data-action="open-create-record">${renderIcon('edit',13)}<span>去记第一条</span></button></div></div>`:''}
  <section class="ld-card">
    <details class="ld-report-details" data-report-section="facts" open>
      <summary><span class="ld-slash-title">数据与来源</span><span class="ld-card-meta ld-num">${f.facts.length} 项统计</span></summary>
      <div style="display:flex;flex-direction:column;padding-top:8px;">
        ${f.facts.map((v:any,idx:number)=>`<div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;padding:9px 0;${idx>0?'border-top:1px solid var(--ld-border);':''}">
          <span style="font-size:13px;color:var(--ld-text-secondary);">${esc(v.label)}</span>
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
            <strong class="ld-num" style="font-size:13px;color:var(--ld-text-primary);">${v.value===null?'暂无数据':esc(v.value)}${v.unit?` ${esc(v.unit)}`:''}</strong>
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              ${v.source_refs.map((s:any)=>s.entity_type==='record' ? `<button type="button" class="ld-btn-soft" data-action="open-record-detail" data-record-id="${esc(s.id)}" data-source-version="${esc(s.version)}">记录第 ${esc(s.version)} 版</button>` : s.entity_type==='task_instance' ? `<button type="button" class="ld-btn-soft" data-action="open-task-detail" data-task-id="${esc(s.id)}">关联任务</button>` : `<button type="button" class="ld-btn-soft" data-action="report-wallet-source" data-ledger-id="${esc(s.id)}">代币流水</button>`).join('')}
            </div>
          </div>
        </div>`).join('')}
        ${f.warnings.map((s:string)=>`<p class="ld-card-meta" style="margin:6px 0 0;">${esc(cleanNote(s))}</p>`).join('')}
      </div>
    </details>
  </section>
</article>`;}
 schedule(s:any){const d=s.config;return `<details class="ld-report-details" style="padding:10px 0;border-top:1px solid var(--ld-border);" data-report-section="schedule-${esc(s.kind)}"><summary style="font-size:13px;font-weight:500;"><span>${names[s.kind]}日程 · ${d.enabled?'已启用':'关闭'} · ${s.pause_reason?esc(s.pause_reason):'独立设置'}</span></summary><form class="ld-form-grid" style="padding-top:10px;" data-report-schedule="${s.kind}" data-version="${s.version}"><label style="display:inline-flex;align-items:center;gap:8px;font-size:13px;"><input type="checkbox" name="enabled" ${d.enabled?'checked':''}>自动生成${names[s.kind]}</label><div class="ld-form-row" style="flex-wrap:wrap;"><label class="ld-field" style="min-width:120px;"><span class="ld-label">本地时间</span><input class="ld-input" type="time" name="local_time" value="${esc(d.local_time)}" required></label><label class="ld-field" style="min-width:150px;"><span class="ld-label">时区</span><input class="ld-input" name="timezone" value="${esc(d.timezone)}" required maxlength="80"></label>${s.kind==='weekly'?`<label class="ld-field" style="min-width:100px;"><span class="ld-label">周几</span><select class="ld-select" name="weekday">${[1,2,3,4,5,6,7].map(n=>`<option value="${n}" ${n===d.weekday?'selected':''}>${n}</option>`).join('')}</select></label>`:''}${s.kind==='monthly'?`<label class="ld-field" style="min-width:110px;"><span class="ld-label">月几号</span><input class="ld-input" name="month_day" type="number" min="1" max="31" value="${d.month_day}"></label>`:''}<label class="ld-field" style="min-width:150px;"><span class="ld-label">覆盖</span><select class="ld-select" name="coverage"><option value="previous_complete" ${d.coverage==='previous_complete'?'selected':''}>完整上周期</option><option value="current_to_run" ${d.coverage==='current_to_run'?'selected':''}>本周期截至运行时</option></select></label><label class="ld-field" style="min-width:150px;"><span class="ld-label">停机恢复</span><select class="ld-select" name="catch_up"><option value="latest_only" ${d.catch_up==='latest_only'?'selected':''}>最多补最新一期</option><option value="skip" ${d.catch_up==='skip'?'selected':''}>跳过错过的时刻</option></select></label></div>${s.kind==='monthly'?'<p class="ld-card-meta" style="margin:0;">短月自动落在月底。</p>':''}<div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;"><p class="ld-card-meta ld-num" style="margin:0;">下次运行：${esc(s.next_run_at?String(s.next_run_at).slice(0,16).replace('T',' '):'未安排')}；范围：${d.module_ids.length?`${d.module_ids.length} 个已选模块`:'当前授权模块'}</p><button type="submit" class="ld-btn ld-btn-pill ld-btn-sm">${d.enabled?'预览修改或关闭':'预览并确认启用'}</button></div></form></details>`;}
 async action(action:string,b:HTMLElement){this.error='';try{if(action==='filter'){this.filterKind=b.dataset.kind??'';this.revision=undefined;await this.load(this.account);return;}
 if(action==='read'||action==='revision'){this.loadSeq++;this.revision=b.dataset.revision?Number(b.dataset.revision):undefined;this.detail=await read('reports/'+b.dataset.id+(b.dataset.revision?'?revision='+b.dataset.revision:''));localStorage.setItem('ld:v03:report:'+this.account,this.detail.id);this.watch();}
 if(action==='schedule-confirm'){const p=this.preview;await planning.command('report-schedules/'+p.kind,{base_version:p.base_version,...p.config,preview_token:p.preview_token},'PATCH');delete this.drafts[p.kind];this.persist();this.preview=null;await this.load(this.account);}
 if(action==='cancel'){await planning.command('reports/'+this.detail.id+'/cancel',{base_version:this.detail.version,revision:this.detail.revision});await this.load(this.account);}
 if(action==='regenerate'){await this.generate({...this.detail.request,force_new_revision:true});}
 }catch(e){this.error=(e as Error).message;}this.changed();}
 persist(){localStorage.setItem('ld:v03:report-drafts:'+this.account,JSON.stringify({drafts:this.drafts,pending:this.pending}));}
 async open(id:string){this.loadSeq++;this.revision=undefined;this.filterKind='';this.detail=await read('reports/'+id);localStorage.setItem('ld:v03:report:'+this.account,id);this.watch();this.changed();}
 async generate(body:any){this.loadSeq++;this.revision=undefined;this.filterKind='';this.busy=true;this.error='';try{this.pending??=body;this.persist();const job=await planning.command('reports/generate',this.pending);this.pending=null;this.persist();this.detail=await read('reports/'+job.report_id);localStorage.setItem('ld:v03:report:'+this.account,job.report_id);await this.load(this.account);}catch(e){this.error=(e as Error).message;if((e as any).status<500){this.pending=null;this.persist();}}finally{this.busy=false;this.changed();}}
 mount(){for(const root of document.querySelectorAll<HTMLElement>('[data-report-root]')){const restore=captureFocus(root);const expanded=new Map(Array.from(root.querySelectorAll<HTMLDetailsElement>('details[data-report-section]'),el=>[el.dataset.reportSection,el.open]));const wrapper=document.createElement('div');wrapper.innerHTML=this.render(root.dataset.reportRoot==='settings');for(const el of wrapper.querySelectorAll<HTMLDetailsElement>('details[data-report-section]')){const open=expanded.get(el.dataset.reportSection);if(open!==undefined)el.open=open;}root.replaceWith(wrapper.firstElementChild!);restore();}for(const form of document.querySelectorAll<HTMLFormElement>('[data-report-generate],[data-report-schedule]')){const key=form.dataset.reportSchedule??'generate',draft=this.drafts[key];if(draft)for(const [name,value] of Object.entries(draft)){const input=form.elements.namedItem(name) as HTMLInputElement|null;if(input){if(input.type==='checkbox')input.checked=Boolean(value);else input.value=String(value);}}}}
 install(){document.addEventListener('input',e=>{const target=e.target as HTMLInputElement,form=target.closest<HTMLFormElement>('[data-report-generate],[data-report-schedule]');if(form){const key=form.dataset.reportSchedule??'generate';(this.drafts[key]??={})[target.name]=target.type==='checkbox'?target.checked:target.value;try{this.persist();}catch{this.error='无法保存草稿，请恢复浏览器本地存储。';}}});document.addEventListener('submit',e=>{const f=e.target as HTMLFormElement;if(f.hasAttribute('data-report-generate')){e.preventDefault();e.stopImmediatePropagation();const d=new FormData(f);void this.generate({kind:d.get('kind'),period:d.get('period'),start_date:null,end_date:null,timezone:d.get('timezone'),module_ids:[],force_new_revision:false});}if(f.hasAttribute('data-report-schedule')){e.preventDefault();e.stopImmediatePropagation();const d=new FormData(f),kind=f.dataset.reportSchedule!,old=this.schedules.find(s=>s.kind===kind),body={base_version:Number(f.dataset.version),enabled:d.has('enabled'),local_time:d.get('local_time'),timezone:d.get('timezone'),weekday:kind==='weekly'?Number(d.get('weekday')):null,month_day:kind==='monthly'?Number(d.get('month_day')):null,coverage:d.get('coverage'),catch_up:d.get('catch_up'),short_month_policy:'last_day',module_ids:old.config.module_ids};void (body.enabled?planning.command('report-schedules/'+kind+'/preview',body).then(p=>{this.preview=p;}):planning.command('report-schedules/'+kind,{...body,preview_token:null},'PATCH').then(()=>this.load(this.account))).catch(e=>{this.error=e.message;}).finally(()=>this.changed());}},true);
 document.addEventListener('click',e=>{const b=(e.target as HTMLElement).closest<HTMLElement>('[data-report]');if(b){e.preventDefault();e.stopImmediatePropagation();void this.action(b.dataset.report!,b);}},true);}
}
export const reports=new ReportController();
