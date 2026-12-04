import {captureFocus} from './focus.js';
import {
  escapeHtml,
  renderComposerAtmosphere,
  renderIcon,
  renderSlashTitle
} from '../../../packages/ui/src/index.js';
import {generateUuid} from './api.js';
const esc=(v:any)=>escapeHtml(String(v??''));
const credentialInputs='[data-deepseek-credential] input[type=password]';
interface CredentialEdit {
 inputs:HTMLInputElement[];
 focused:Element|null;
}
const labels:Record<string,string>={queued:'已受理',running:'正在准备方案',needs_clarification:'需要补充信息',awaiting_confirmation:'等待整组确认',applying:'正在保存',completed:'处理完成',failed:'未保存',cancelled:'已取消'};
async function request(path:string,body?:any,key?:string,method='POST'){
 const r=await fetch('/api/v1/'+path,{method:body===undefined?'GET':method,credentials:'same-origin',headers:{'Content-Type':'application/json',...(body===undefined?{}:{'Idempotency-Key':key??generateUuid()})},body:body===undefined?undefined:JSON.stringify(body)});
 const data=await r.json();if(!r.ok)throw Object.assign(new Error(data.error?.message??'暂时无法连接服务器，请重试。'),{status:r.status,code:data.error?.code});return data.data;
}
function renderChange(object:any):string {
  const patch=object.data.values_patch??object.data.changes;
  if(!patch)return '';
  const before=object.before?.values??object.before?.definition??object.before??{};
  return `<dl class="ld-change-set">${Object.entries(patch).map(([key,after])=>{
    const format=(value:unknown)=>value==null?'未填写':typeof value==='object'?JSON.stringify(value):String(value);
    const name=({title:'名称',occurred_at:'发生时间',timezone:'时区',rule:'验收规则'} as Record<string,string>)[key]??key;
    return `<dt>${esc(name)}</dt><dd>${esc(format(before[key]))} → ${esc(format(after))}</dd>`;
  }).join('')}</dl>`;
}
export class ConversationController {
 credentialBusy=false;credentialStatus='';credentialError=false;
 account='';modules:any[]=[];loaded=false;loading=false;busy=false;storageError=false;error='';draft='';submittedText='';conversationId='';runId='';turn:any=null;history:any[]=[];offset=0;config:any=null;preferences:any=null;usage:any[]=[];preview:any=null;undo:any=null;goals:any[]=[];detail:any=null;advanced=false;entrypoint='home';
 pending:any=null;operations:Record<string,string>={};changed=()=>{};refresh=async()=>{};pollTimer:any;
 setAccount(id:string,modules:any[]){this.modules=modules;if(id===this.account)return;clearTimeout(this.pollTimer);this.account=id;this.loaded=false;this.turn=null;this.preview=null;this.undo=null;this.detail=null;this.error='';this.credentialStatus='';this.credentialError=false;this.conversationId='';this.runId='';this.draft='';this.submittedText='';this.history=[];this.config=null;this.preferences=null;this.pending=null;this.operations={};try{Object.assign(this,JSON.parse(localStorage.getItem('ld:v03:planning:'+id)??'{}'));}catch{this.storageError=true;}}
 persist(){try{localStorage.setItem('ld:v03:planning:'+this.account,JSON.stringify({draft:this.draft,submittedText:this.submittedText,conversationId:this.conversationId,runId:this.runId,pending:this.pending,operations:this.operations}));this.storageError=false;}catch{this.storageError=true;}}
 async command(path:string,body:any,method='POST'){
  const marker=path+JSON.stringify(body);const op=this.operations[marker]??generateUuid();this.operations[marker]=op;this.persist();if(this.storageError)throw new Error('无法保存操作标识，请恢复浏览器本地存储后重试。');
  const result=await request(path,body,op,method);delete this.operations[marker];this.persist();return result;
 }
 async load(){if(this.loading||this.loaded||!this.account)return;this.loading=true;try{
  [this.config,this.preferences,this.usage,this.goals]=await Promise.all([request('ai/config'),request('ai/preferences'),request('ai/usage'),request('goals')]);
  if(this.conversationId)await this.loadHistory();if(this.runId)await this.poll();this.loaded=true;
 }catch(e){this.error=(e as Error).message;}finally{this.loading=false;this.changed();}}
 async loadHistory(more=false){if(!this.conversationId)return;if(more)this.offset+=30;else this.offset=0;
  const rows=await request(`ai/conversations/${this.conversationId}/messages?limit=30&offset=${this.offset}`);this.history=more?[...this.history,...rows]:rows;
 }
 async poll(){if(!this.runId)return;const rid=this.runId;const turn=await request('ai/runs/'+rid);if(this.runId!==rid)return;const had=this.turn?.application?.application_id;this.turn=turn;
  if(turn.application&&turn.application.application_id!==had){await this.refresh();this.goals=await request('goals');}
  this.changed();clearTimeout(this.pollTimer);if(['queued','running','applying'].includes(turn.status))this.pollTimer=setTimeout(()=>{void this.poll().catch(e=>{this.error=e.message;this.changed();});},1500);
 }
 async send(entrypoint:string){
  entrypoint=({tasks:'task_create',records:'record_create',settings:'profile'} as Record<string,string>)[entrypoint]??entrypoint;
  if((!this.draft.trim()&&!this.pending)||this.busy)return;this.busy=true;this.error='';this.preview=null;this.undo=null;this.entrypoint=entrypoint;this.changed();
  let submittedText=this.draft;
  try{if(!this.conversationId){const conv=await this.command('ai/conversations',{entrypoint,title:null});this.conversationId=conv.id;this.persist();}
   if(this.pending?.kind==='clarification'||this.turn?.status==='needs_clarification'){
    this.pending??={kind:'clarification',run_id:this.runId,body:{run_version:this.turn.version,question_id:this.turn.clarification.question_id,answer_text:this.draft}};this.persist();submittedText=this.pending.body.answer_text;
    await this.command(`ai/runs/${this.pending.run_id}/clarifications`,this.pending.body);this.pending=null;
   }else{
    this.pending??={schema_version:'client-command/1.0',client_message_id:generateUuid(),text:this.draft,entrypoint,execution:'auto',selected_refs:[]};this.persist();
    submittedText=this.pending.text;const accepted=await this.command(`ai/conversations/${this.conversationId}/messages`,this.pending);this.runId=accepted.run_id;this.pending=null;
   }
   this.submittedText=submittedText;if(this.draft===submittedText)this.draft='';this.persist();await this.loadHistory();await this.poll();
  }catch(e){this.error=(e as Error).message;if((e as any).status>=400&&(e as any).status<500){this.pending=null;this.persist();}}finally{this.busy=false;this.changed();}
 }
 render(entrypoint='home'){
  const t=this.turn,active=t&&['queued','running','applying'].includes(t.status),disabled=!this.config?.enabled;
  const heading=entrypoint==='home'?'一句话记录、规划或分析':entrypoint==='task_create'?'一句话创建任务':'记录或规划';
  const draftHint=this.draft.trim()&&!active&&!this.storageError?'草稿仅保存在本机':'';
  const hasHistory=Boolean(this.history.length||this.conversationId);
  const card=t?`<article class="ld-card" style="padding:12px 14px;background:var(--ld-bg-elevated);" aria-live="polite" data-planning-run="${esc(t.id)}" data-planning-status="${esc(t.status)}"><strong>${esc(t.application?(t.answer.startsWith('已保存计划')?'已保存计划':'已提交操作'):labels[t.status]??t.status)}</strong><p style="white-space:pre-wrap;margin:4px 0;">${esc(t.answer)}</p>${t.error?`<p role="alert" style="color:var(--ld-danger);margin:4px 0;">${esc(t.error.message)}</p>`:''}${t.clarification?`<p style="margin:4px 0;">${esc(t.clarification.question)}</p><div style="display:flex;gap:6px;flex-wrap:wrap;">${t.clarification.choices.map((choice:string)=>`<button type="button" class="ld-btn ld-btn-sm" data-planning="answer-choice" data-value="${esc(choice)}">${esc(choice)}</button>`).join('')}</div>`:''}${t.proposal&&!t.application?`<p style="margin:4px 0;">${esc(t.proposal.summary)}</p><button type="button" class="ld-btn ld-btn-sm" data-planning="preview">查看完整方案</button>`:''}${t.application?`<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:4px;">${t.application.id_map.map((x:any)=>`<button type="button" class="ld-btn ld-btn-sm" data-planning="entity" data-kind="${esc(x.entity_type)}" data-id="${esc(x.id)}">查看${esc(({goal:'目标',record_type:'记录模板',metric:'数值',task_template:'任务',achievement_series:'成就',module:'模块',record:'记录',profile_field:'个人资料',report:'报告',report_schedule:'报告日程'} as Record<string,string>)[x.entity_type]??x.entity_type)}</button>`).join('')}${t.application.id_map.filter((x:any)=>x.entity_type==='record').map((x:any)=>`<button class="ld-btn ld-btn-sm" data-action="open-record-detail" data-record-id="${esc(x.id)}">查看记录</button>`).join('')}</div>${t.application.undo_available?'<button type="button" class="ld-btn ld-btn-sm" style="margin-top:4px;" data-planning="undo-preview">查看撤销差异</button>':''}`:''}<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:4px;">${active?'<button type="button" class="ld-btn ld-btn-sm" data-planning="cancel">取消</button>':''}<button type="button" class="ld-btn ld-btn-sm" data-planning="refresh">刷新结果</button></div></article>`:'';
  return `<section class="ld-planning" data-planning-root="${esc(String(entrypoint))}" aria-label="快速记录">${renderComposerAtmosphere()}<div class="ld-card-top">${renderSlashTitle(heading,{tag:'h2'})}<span class="ld-card-meta" role="status" data-local-draft-hint>${esc(draftHint)}</span></div>${this.storageError?'<p role="alert" style="margin:0;color:var(--ld-danger);font-size:14px;">浏览器无法保存草稿，恢复本地存储后才能发送。</p>':''}${this.error?`<p role="alert" style="margin:0;color:var(--ld-danger);font-size:14px;">${esc(this.error)}</p>`:''}${this.submittedText && (active || t?.id === this.runId) ? `<p class="ld-submitted-text" style="margin:0;font-size:14px;">提交原文：${esc(this.submittedText)}</p>` : ''}<form data-planning-form="${esc(String(entrypoint))}">${t?.clarification?`<label class="ld-label" for="v03-composer-${esc(String(entrypoint))}" style="margin-bottom:4px;">补充信息</label>`:''}<div style="display:flex;flex-direction:column;gap:12px;"><textarea id="v03-composer-${esc(String(entrypoint))}" aria-label="记录内容" name="planning_text" class="ld-textarea" rows="1" maxlength="8000" style="resize:none;min-height:46px;max-height:180px;width:100%;box-sizing:border-box" placeholder="今天练了 20 分钟日语">${esc(this.draft)}</textarea><div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;"><button class="ld-btn-pill" data-action="open-create-record" type="button">${renderIcon('edit',14)}<span>手动记一条</span></button><button class="ld-btn ld-btn-pill ld-btn-primary" type="submit" ${disabled||this.busy||active?'disabled':''}>${renderIcon('send',14)}<span>${this.pending?'重试原请求':'发送'}</span></button></div></div></form>${this.pending?'<p style="margin:0;font-size:14px;">结果还没确认。<button type="button" class="ld-btn ld-btn-sm" style="margin-left:8px;" data-planning="recover">查询这次结果</button></p>':''}${card}${this.preview?`<article class="ld-card" style="padding:12px 14px;">${renderSlashTitle('确认方案',{tag:'h3'})}${this.preview.assumptions?.map((a:any)=>`<p>${esc(a.text)}</p>`).join('')}<p>共 ${esc(this.preview.counts.objects)} 项变更。</p>${(this.preview.quotes??[]).map((q:any)=>`<p>${esc(q.name)}：${esc(q.amount)} 代币 · ${esc(q.rationale)}</p>`).join('')}${this.detail?.objects?.map((a:any)=>`<div>${esc(a.data.title??a.data.name??a.entity_type)}${a.reused?'（复用已有项）':''}${renderChange(a)}${a.data.schedule?` · ${esc(a.data.schedule.active_from)} 至 ${esc(a.data.schedule.active_until??'长期')}`:''}</div>`).join('')??''}<button class="ld-btn ld-btn-pill ld-btn-primary" data-planning="apply" type="button">确认保存</button></article>`:''}${this.undo?`<article class="ld-card" style="padding:12px 14px;">${renderSlashTitle('撤销确认',{tag:'h3'})}${(this.undo.compensations??[]).map((s:any)=>`<p>${esc(s.label)}</p>`).join('')}${this.undo.dependencies.map((d:any)=>`<p>${esc(d.reason)}</p>`).join('')}${(this.undo.modifications??[]).map((m:any)=>`<p>「${esc(m.label)}」当前第 ${esc(m.version)} 版：${esc(m.reason)}</p>`).join('')}<button class="ld-btn ld-btn-pill" data-planning="undo" type="button">确认撤销</button></article>`:''}${this.detail?.sources?`<article class="ld-card" style="padding:12px 14px;">${renderSlashTitle('记录来源与估算',{tag:'h3'})}${this.detail.sources.map((s:any)=>`<p>第 ${esc(s.version)} 版 · ${esc(({instant:'精确时刻',day:'日期',approximate:'约数'} as Record<string,string>)[s.time_precision]??s.time_precision)}</p>${s.provenance.map((p:any)=>`<p>${esc(p.field_key)}：${esc(p.quote)}</p>`).join('')}${s.estimated_values.map((v:any)=>`<p>估算：${esc(v.field_key)} ${esc(v.value)} ${esc(v.unit)} · ${esc(v.method)}（不参与任务与奖励）</p>`).join('')}`).join('')}</article>`:''}${this.detail?.goal?`<article class="ld-card" style="padding:12px 14px;"><h3>${esc(this.detail.goal.definition.title)}</h3><p>${esc(this.detail.goal.definition.description)}</p><p>${esc(this.detail.goal.definition.success_criteria)}</p><p>${esc(this.detail.goal.definition.start_date)} 至 ${esc(this.detail.goal.definition.target_date??'长期')}</p></article>`:''}${hasHistory?`<details><summary>本会话历史</summary><div style="display:flex;flex-direction:column;gap:6px;padding-top:6px;"><button type="button" class="ld-btn ld-btn-sm" style="align-self:flex-start;" data-planning="new-conversation">新会话</button>${this.history.map(m=>`<p style="margin:0;">${esc(m.body.text)} ${m.run_id?`<button type="button" class="ld-btn ld-btn-sm" data-planning="history-run" data-id="${esc(m.run_id)}">查看结果</button>`:''}</p>`).join('')}<button type="button" class="ld-btn ld-btn-sm" style="align-self:flex-start;" data-planning="more">更早消息</button></div></details>`:''}</section>`;
 }
 renderCredentialSettings(){
  if(this.config.credential_management!=='local'){
   return this.config.credential_management==='environment'?'<p class="ld-card-meta">当前密钥由本机环境配置管理。</p>':'';
  }
  const canRemove=this.config.configured||this.config.configuration_error==='CREDENTIAL_STORAGE_ERROR';
  return `<section data-credential-settings style="display:flex;flex-direction:column;gap:10px;padding:14px 16px;border:1px solid var(--ld-border);border-radius:var(--ld-radius-md);background:var(--ld-bg-elevated);">
   <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;"><strong>API 密钥设置</strong><span class="ld-badge ${this.config.configured?'ld-badge-success':''}">${this.config.configured?'已保存密钥':'未保存密钥'}</span></div>
   <form data-deepseek-credential method="post" autocomplete="off" class="ld-form-grid">
    <div class="ld-form-row">
     <label class="ld-field"><span class="ld-label">DeepSeek API 密钥</span><input id="ld-deepseek-key" type="password" class="ld-input" maxlength="256" autocomplete="off" spellcheck="false" placeholder="输入新的 API 密钥"></label>
     <label class="ld-field"><span class="ld-label">本机登录口令</span><input id="ld-deepseek-reauth" type="password" class="ld-input" maxlength="256" autocomplete="off" spellcheck="false" required placeholder="验证本机登录口令"></label>
    </div>
    <div style="display:flex;gap:8px;flex-wrap:wrap;">
     <button type="submit" class="ld-btn ld-btn-pill ld-btn-primary" data-credential-action="save" ${this.credentialBusy?'disabled':''}>保存密钥</button>
     ${canRemove?`<button type="submit" class="ld-btn ld-btn-pill ld-btn-danger" data-credential-action="remove" ${this.credentialBusy?'disabled':''}>删除本机密钥</button>`:''}
    </div>
   </form>
   ${this.credentialStatus?`<p role="${this.credentialError?'alert':'status'}" style="margin:0;font-size:14px;">${esc(this.credentialStatus)}</p>`:''}
  </section>`;
 }
 async changeCredential(form:HTMLFormElement, action:'save'|'remove'){
  if(this.credentialBusy)return;
  const key=form.querySelector<HTMLInputElement>('#ld-deepseek-key')!;
  const secret=form.querySelector<HTMLInputElement>('#ld-deepseek-reauth')!;
  const apiKey=key.value.trim();
  const loginSecret=secret.value;
  key.value='';secret.value='';
  if(action==='remove'&&!window.confirm('删除本机密钥后，应用将停止发起新的 DeepSeek 请求。确认删除？'))return;
  this.credentialError=false;
  if(action==='save'&&!apiKey){
   this.credentialError=true;
   this.credentialStatus='请输入 DeepSeek API 密钥。';
   this.changed();
   return;
  }
  this.credentialBusy=true;this.credentialStatus='';this.changed();
  try {
   // Never use command(): it persists request payloads for retry.
   const response=await fetch('/api/v1/ai/credential',{
    method:'POST',credentials:'same-origin',cache:'no-store',redirect:'error',
    headers:{'Content-Type':'application/json'},
    body:JSON.stringify(action==='save'?{action,api_key:apiKey,login_secret:loginSecret}:{action,login_secret:loginSecret})
   });
   if(!response.ok){
    const code=(await response.json()).error?.code;
    throw new Error(code==='INVALID_CREDENTIALS'?'本地登录口令不正确。':code==='RATE_LIMITED'?'操作次数过多，请稍后再试。':code==='INVALID_CREDENTIAL_INPUT'?'请检查密钥格式。':'暂时无法更新密钥，请检查连接或服务配置。');
   }
   this.credentialStatus=action==='save'?'密钥已保存。请确认模块授权。':'已删除本机密钥。';
   try { this.config=await request('ai/config'); await this.refresh(); }
   catch { this.credentialStatus+='请刷新网页查看最新状态。'; }
  } catch(error){
   this.credentialError=true;
   this.credentialStatus=error instanceof Error?error.message:'无法更新密钥。';
  } finally {this.credentialBusy=false;this.changed();}
 }
 renderSettings(){const c=this.config,p=this.preferences;if(!c||!p)return '<section class="ld-card" data-planning-settings>正在读取 AI 状态…</section>';
  const errBanner=c.configuration_error==='CREDENTIAL_STORAGE_ERROR'?'<p class="ld-error-banner" role="alert">本机密钥库不可读取，请重新保存密钥。</p>':c.configuration_error?`<p class="ld-error-banner" role="alert">AI 服务配置不可用（${esc(c.configuration_error)}），请检查服务配置。</p>`:'';
  const authBanner=!c.configuration_error&&c.configured&&c.enabled_by_server&&p.readable_module_ids.length===0?'<p class="ld-return-banner" role="status">服务端 DeepSeek 已就绪，请勾选下方至少一个模块并点击保存以启用 AI。</p>':'';
  const modelLine=`<p style="margin:4px 0;">当前模型：${esc(c.model||'未设置')}${c.thinking?` · 思考模式：${esc(c.thinking)}`:''}${c.reasoning_effort?` · 推理强度：${esc(c.reasoning_effort)}`:''}。</p>`;
  return `<section class="ld-card" data-planning-settings><div class="ld-card-top">${renderSlashTitle('AI 连接与授权',{tag:'h2'})}<span class="ld-badge ${c.configured&&c.enabled_by_server&&p.readable_module_ids.length?'ld-badge-success':'ld-badge-warning'}" role="status">${!c.configured||!c.enabled_by_server?'还没连接':p.readable_module_ids.length?'可以使用':'请选择允许读取的模块'}</span></div>${errBanner}${authBanner}${this.renderCredentialSettings()}<p class="ld-card-meta" style="margin:0;">连接状态：${c.configured?'已配置密钥':'尚未配置密钥'} · ${c.enabled_by_server?'服务端已启用':'服务端未启用'}。仅勾选授权的模块数据会参与 AI 分析与记录整理。</p><form data-planning-preferences class="ld-form-grid" style="padding:14px 16px;border:1px solid var(--ld-border);border-radius:var(--ld-radius-md);background:var(--ld-bg-elevated);"><div style="display:flex;flex-direction:column;gap:6px;"><span class="ld-label">允许读取的模块</span>${this.modules.filter(m=>m.status==='enabled').map(m=>`<label style="display:inline-flex;align-items:center;gap:8px;cursor:pointer;"><input type="checkbox" name="module_ids" value="${esc(m.id)}" ${p.readable_module_ids.includes(m.id)?'checked':''}><span>允许读取 ${esc(m.name)}</span></label>`).join('')}</div><label class="ld-field" style="max-width:320px;"><span class="ld-label">执行方式</span><select class="ld-select" name="automatic_mode"><option value="clear_commands" ${p.automatic_mode==='clear_commands'?'selected':''}>明确的小规模新建自动保存</option><option value="preview_all" ${p.automatic_mode==='preview_all'?'selected':''}>每次先预览再确认</option></select></label><div><button type="submit" class="ld-btn ld-btn-pill ld-btn-primary">保存授权与偏好</button></div></form><details><summary>模型与今日用量</summary><div class="ld-card-meta" style="display:flex;flex-direction:column;gap:4px;padding-top:6px;">${modelLine}<p style="margin:0;">今日剩余额度：${esc(String(c.remaining?.jobs??c.limits.daily_jobs))} 次请求 · 输入 ${esc(String(c.remaining?.input_tokens??c.limits.daily_input_tokens))} / 输出 ${esc(String(c.remaining?.output_tokens??c.limits.daily_output_tokens))} tokens（每日上限 ${esc(String(c.limits.daily_jobs))} 次）。</p>${this.usage.map(u=>`<p style="margin:0;">${esc(String(u.day??''))}：${esc(String(u.jobs??''))} 次作业（${esc(String(u.attempts??''))} 次调用 · 输入 ${esc(String(u.input_tokens_charged??''))} / 输出 ${esc(String(u.output_tokens_charged??''))} · 未知 ${esc(String(u.unknown_attempts??''))}）</p>`).join('')||'<p style="margin:0;">暂无调用记录。</p>'}</div></details></section>`;
 }
 async act(action:string,button:HTMLElement){try{this.error='';
  if(action==='recover' && this.pending) await this.send(this.entrypoint);
  if(action==='answer-choice'){this.draft=button.dataset.value??'';this.persist();await this.send(this.entrypoint);}
  if(action==='preview'){const p=this.turn.proposal;this.detail=await request('ai/proposals/'+p.candidate_id);this.preview=await this.command(`ai/proposals/${p.candidate_id}/preview`,{candidate_version:p.version});}
  if(action==='apply'){await this.command(`ai/proposals/${this.turn.proposal.candidate_id}/apply`,{candidate_version:this.preview.version,content_hash:this.preview.content_hash,confirmation_token:this.preview.confirmation_token});this.preview=null;await this.poll();}
  if(action==='cancel'){await this.command(`ai/runs/${this.runId}/cancel`,{base_version:this.turn.version});await this.poll();}
  if(action==='refresh')await this.poll();
  if(action==='history-run'){this.runId=button.dataset.id!;this.submittedText=this.history.find(m=>m.run_id===this.runId)?.body?.text??'';this.preview=null;this.undo=null;this.persist();await this.poll();}
  if(action==='more')await this.loadHistory(true);
  if(action==='new-conversation'){clearTimeout(this.pollTimer);this.conversationId='';this.runId='';this.submittedText='';this.history=[];this.turn=null;this.preview=null;this.undo=null;this.persist();}
  if(action==='undo-preview')this.undo=await this.command(`ai/applications/${this.turn.application.application_id}/undo-preview`,{base_version:1});
  if(action==='undo'){await this.command(`ai/applications/${this.turn.application.application_id}/undo`,{preview_version:this.undo.preview_version,confirmation_token:this.undo.confirmation_token});this.undo=null;this.error='已按确认差异完成补偿，历史修订与账本保留。';await this.refresh();}
  if(action==='entity'){if(button.dataset.kind==='record')this.detail={sources:await request('records/'+button.dataset.id+'/sources')};else if(button.dataset.kind==='goal')this.detail={goal:await request('goals/'+button.dataset.id)};else document.dispatchEvent(new CustomEvent('planning-entity',{detail:{kind:button.dataset.kind,id:button.dataset.id}}));}
 }catch(e){this.error=(e as Error).message;}finally{this.changed();}}
 captureCredentialEdit(root:ParentNode):CredentialEdit|null{
  if(this.credentialBusy)return null;
  const inputs=Array.from(root.querySelectorAll<HTMLInputElement>(credentialInputs));
  const focused=document.activeElement;
  // Reuse the input elements themselves. Never copy secret values into a draft.
  return inputs.some(input=>input===focused||input.value.length>0)?{inputs,focused}:null;
 }
 restoreCredentialEdit(root:ParentNode,edit:CredentialEdit|null){
  if(!edit)return;
  const targets=Array.from(root.querySelectorAll<HTMLInputElement>(credentialInputs));
  for(const target of targets){
   const input=edit.inputs.find(candidate=>candidate.id===target.id);
   if(!input)continue;
   target.replaceWith(input);
   if(input===edit.focused)input.focus({preventScroll:true});
  }
 }
 mount(){
  for(const el of document.querySelectorAll<HTMLElement>('[data-planning-root]')){const restore=captureFocus(el);el.innerHTML=this.render(el.dataset.planningRoot!).replace(/^<section[^>]*>/,'').replace(/<\/section>$/,'');restore();}
  for(const el of document.querySelectorAll<HTMLElement>('[data-planning-settings]')){
   const edit=this.captureCredentialEdit(el);
   const wrapper=document.createElement('div');
   wrapper.innerHTML=this.renderSettings();
   const updated=wrapper.firstElementChild!;
   el.replaceWith(updated);
   this.restoreCredentialEdit(updated,edit);
  }
 }
 install(){document.addEventListener('input',e=>{const input=e.target as HTMLTextAreaElement;if(input.name==='planning_text'){this.draft=input.value;this.persist();input.style.height='auto';input.style.height=Math.min(180,input.scrollHeight)+'px';const hint=input.closest('[data-planning-root]')?.querySelector<HTMLElement>('[data-local-draft-hint]');if(hint&&!this.storageError)hint.textContent=this.draft.trim()?'草稿仅保存在本机':'';}});
  document.addEventListener('submit',e=>{const f=e.target as HTMLFormElement;if(f.hasAttribute('data-deepseek-credential')){e.preventDefault();e.stopImmediatePropagation();const b=(e as SubmitEvent).submitter as HTMLButtonElement|null;void this.changeCredential(f,b?.dataset.credentialAction==='remove'?'remove':'save');return;}if(f.hasAttribute('data-planning-form')){e.preventDefault();e.stopImmediatePropagation();void this.send(f.dataset.planningForm!);}if(f.hasAttribute('data-planning-preferences')){e.preventDefault();e.stopImmediatePropagation();const fd=new FormData(f);void this.command('ai/preferences',{base_version:this.preferences.version,automatic_mode:fd.get('automatic_mode'),readable_module_ids:fd.getAll('module_ids'),auto_config_objects_limit:12,auto_record_count_limit:5},'PATCH').then(async p=>{this.preferences=p;this.config=await request('ai/config');this.changed();}).catch(e=>{this.error=e.message;this.changed();});}},true);
  document.addEventListener('click',e=>{const b=(e.target as HTMLElement).closest<HTMLElement>('[data-planning]');if(b){e.preventDefault();e.stopImmediatePropagation();void this.act(b.dataset.planning!,b);}},true);
  document.addEventListener('keydown',e=>{const target=e.target as HTMLElement;if(target.getAttribute('name')==='planning_text'&&e.key==='Enter'&&(e.ctrlKey||e.metaKey)){e.preventDefault();target.closest<HTMLFormElement>('form')?.requestSubmit();}});
  window.addEventListener('online',()=>{void this.poll().catch(()=>{});});
 }
}
export const planning=new ConversationController();
