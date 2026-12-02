import {probeGateway} from '../tests/v04/adapter-probe.js';
import assert from 'node:assert/strict';
import {randomUUID} from 'node:crypto';
import {mkdirSync,writeFileSync} from 'node:fs';
import {performance} from 'node:perf_hooks';
import {cases} from '../tests/v04/cases.js';
import {fixture,field,module,user,requestReport,WorkflowGateway} from '../tests/v03-phase2/fixtures.js';
import {DEFAULT_MODULE_IDS} from '../packages/db/src/seed.js';
import {DeepSeekGateway,gatewayConfig,type Gateway} from '../packages/ai/src/v03/gateway.js';
import {guardSynthetic} from '../tests/v02-phase3/guard.js';

guardSynthetic();
const live=process.argv.includes('--live'), config=gatewayConfig();
if(live)assert.ok(process.env.BENCHMARK_CONFIRM==='synthetic-only'&&config.enabled&&config.configured,'Live mode requires explicit synthetic-only credentials.');
const probe=process.argv.includes('--sdk-wire')?'sdk-wire':process.argv.includes('--native-wire')?'native-wire':null;
assert.ok(!(probe&&live),'Transport probes only run offline.');
const model=live?config.model:'synthetic-offline';
const report:{id:string;prompt:string;expected:string;pass:boolean;diagnosis:string;reason:string;attempts:number;elapsed_ms:number;usage:any[];clarified:boolean}[]=[];
let quotaStop=false,issued=0;
for(const [id,variant,prompt,expected] of cases){
  const start=performance.now(),usage:any[]=[];
  const stub=new WorkflowGateway(),adapter:Gateway=live?new DeepSeekGateway(config):probe?probeGateway(probe,stub):stub;
  let selectedTypeId='',attempts=0,clarified=false,pass=false,diagnosis='',reason='';
  const gateway:Gateway={async generate(ctx,signal){
    if(ctx.purpose!=='reward_quote')attempts++;
    try {
      if(live)issued++;
      const result=await adapter.generate(ctx,signal);
      if(live)usage.push({purpose:ctx.purpose,model:result.model,...result.usage});
      return result;
    } catch(e){if(['AI_QUOTA','AI_AUTH'].includes((e as any)?.code))quotaStop=true;throw e;}
  }};
  stub.change=(value,c)=>{
    if(c.purpose==='report'&&((variant==='report-repair'&&attempts===1)||variant==='report-invalid'))value.summary='合计999次。';
    const action=value.actions?.[0];if(!action)return value;
    const data=action.data,rule=data.rule;
    if(variant==='selected'||variant==='duplicate')data.record_type_ref.id=selectedTypeId;
    if(variant==='zero'){data.values.distance='0';Object.assign(data.provenance[0],{original_value:'0',quote:'0公里'});}
    if(variant==='manual'||variant==='manual-repair'){
      data.completion_mode='manual';if(variant==='manual'||attempts>1)data.rule=null;
    }
    if(variant==='count'){data.category='weekly';data.rule={kind:'count',record_type_ref:rule.record_type_ref,threshold:'3',filters:[]};}
    if(variant==='duration')Object.assign(rule,{field_key:'minutes',unit:'分钟',threshold:'20'});
    if(variant==='repair'&&attempts===1)data.rule=null;
    if(variant==='bad-reference')rule.record_type_ref.id='00000000-0000-4000-8000-000000000099';
    return value;
  };
  const f=await fixture({gateway,config:live?{...config,rewardPricing:false}:{rewardPricing:false}});
  selectedTypeId=f.type.id;
  try{
    const seedRecord=()=>f.ok('POST','records',{id:randomUUID(),module_id:module,record_type_id:f.type.id,schema_version:1,
      occurred_at:'2026-10-21T01:00:00Z',timezone:'Asia/Shanghai',status:'confirmed',values:{distance:'3',minutes:20},task_ids:[]});
    if(variant==='midnight')f.setNow('2026-10-21T16:01:00Z');
    if(variant==='correction'||(id.startsWith('P')&&variant!=='empty'))await seedRecord();
    if(['duplicate','selected'].includes(variant)){
      const pref=await f.ok('GET','ai/preferences');
      await f.ok('PATCH','ai/preferences',{base_version:pref.version,automatic_mode:'clear_commands',readable_module_ids:[module,DEFAULT_MODULE_IDS[0]],auto_config_objects_limit:12,auto_record_count_limit:5});
      await f.ok('POST','record-types',{id:randomUUID(),module_id:DEFAULT_MODULE_IDS[0],name:'跑步',fields:[field('distance','距离'),field('minutes','时长','integer','分钟')]});
    }
    const snapshot=async()=> (await f.pool.query(`SELECT
      (SELECT count(*)::int FROM records) records,(SELECT count(*)::int FROM task_templates) templates,
      (SELECT count(*)::int FROM wallet_ledger) ledger,(SELECT count(*)::int FROM ai_applications) applications`)).rows[0];
    const before=await snapshot();
    if(id.startsWith('P')){
      const kind=['weekly','monthly'].includes(variant)?variant:'daily';
      const body=requestReport(kind,variant==='empty'?{period:'previous'}:{}), key=randomUUID();
      const job=await f.ok('POST','reports/generate',body,key);
      assert.deepEqual(await f.ok('POST','reports/generate',body,key),job);
      await f.service.reports.tick();const result=await f.ok('GET','reports/'+job.report_id);
      reason=result.error?.code??'';
      assert.equal(result.status,expected==='failed'?'failed':'ready',result.error?.code);
      if(expected==='failed')assert.equal(result.narrative,null);
      else {
        assert.equal(result.facts.facts.find((v:any)=>v.fact_id==='record_count').value,variant==='empty'?'0':'1');
        if(variant==='empty')assert.equal(attempts,0);else assert.ok(result.facts.facts.some((v:any)=>v.source_refs.some((s:any)=>s.entity_type==='record')));
      }
      assert.deepEqual(await snapshot(),before);
    }else{
      const extra=variant==='selected'?{selected_refs:[{entity_type:'record_type',id:f.type.id}]}:{};
      let turn:any=await f.send(prompt,extra);
      clarified=turn.status==='needs_clarification';reason=turn.error?.code??turn.clarification?.blocking_fields.join(',')??'';
      if(expected==='failed'||expected==='clarify'){
        assert.equal(turn.status,expected==='clarify'?'needs_clarification':'failed',turn.error?.code??turn.clarification?.question);
        if(expected==='clarify')assert.ok(turn.clarification.question&&turn.clarification.blocking_fields.length);
        assert.deepEqual(await snapshot(),before);
      }else{
        if(['correction','record-preview','repair','manual-repair'].includes(variant))assert.equal(turn.status,'awaiting_confirmation',turn.error?.code??turn.clarification?.question);
        if(turn.status==='awaiting_confirmation'){assert.deepEqual(await snapshot(),before);await f.apply(turn);turn=await f.service.turn(user,turn.id);}
        assert.equal(turn.status,'completed',turn.error?.code??turn.clarification?.question);assert.ok(turn.application?.id_map?.length,'missing write receipt');
        const after=await snapshot();assert.equal(after.applications,before.applications+1);
        if(id.startsWith('R')){
          const rec=(await f.ok('GET','records'))[0];assert.equal(rec.record_type_id,f.type.id);
          assert.equal(Number(rec.values.distance),variant==='zero'?0:variant==='correction'?2:3);
          assert.equal(rec.values.minutes,20);
          assert.equal(after.records,before.records+(variant==='correction'?0:1));
          if(variant==='correction')assert.equal(rec.version,2);
          if(variant==='midnight')assert.equal(new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Shanghai'}).format(new Date(rec.occurred_at)),'2026-10-22');
        }else{
          assert.equal(after.templates,before.templates+1);
          const task=(await f.pool.query('SELECT definition FROM task_templates WHERE id=$1',[turn.application.id_map.find((x:any)=>x.entity_type==='task_template').id])).rows[0].definition;
          if(variant.startsWith('manual')){assert.equal(task.completion_mode,'manual');assert.equal(task.rule,null);}
          else {assert.equal(task.rule.threshold,variant==='duration'?'20':'3');assert.equal(task.rule.kind,variant==='count'?'count':'sum');}
        }
      }
    }
    assert.ok(attempts<=2,'per-purpose attempt limit exceeded');pass=true;
  }catch(e){diagnosis=(e as Error).message.slice(0,250);}
  finally{await f.close();}
  report.push({id,prompt,expected,pass,diagnosis,reason,attempts,elapsed_ms:Math.round(performance.now()-start),usage,clarified});
  if(quotaStop)break;
}
const valid=report.filter(r=>r.pass),generated=report.filter(r=>r.attempts>0),times=report.map(r=>r.elapsed_ms).sort((a,b)=>a-b);
const positive=generated.filter(r=>r.expected==='saved'||r.expected==='report'),allUsage=report.flatMap(r=>r.usage);
const tokenTotal=(key:string)=>allUsage.length&&allUsage.every(u=>Number.isInteger(u[key]))?allUsage.reduce((sum,u)=>sum+u[key],0):null;
const summary={mode:live?'live':probe??'offline',model,total:report.length,passed:valid.length,issued_model_requests:issued,
  positive_generated:positive.length,positive_first_pass:positive.filter(r=>r.pass&&r.attempts===1).length,positive_within_two_pass:positive.filter(r=>r.pass&&r.attempts<=2).length,
  input_tokens:tokenTotal('input'),output_tokens:tokenTotal('output'),cache_hit_tokens:tokenTotal('cacheHit'),cache_miss_tokens:tokenTotal('cacheMiss'),
  first_attempt_pass:generated.filter(r=>r.pass&&r.attempts===1).length,within_two_pass:generated.filter(r=>r.pass&&r.attempts<=2).length,model_cases:generated.length,
  correct_clarifications:report.filter(r=>r.expected==='clarify'&&r.clarified).length,expected_clarifications:report.filter(r=>r.expected==='clarify').length,
  p50_ms:times[Math.ceil(times.length*.5)-1],p95_ms:times[Math.ceil(times.length*.95)-1],stopped_by_provider:quotaStop};
const dir='.runtime/test-artifacts/v04';mkdirSync(dir,{recursive:true});
writeFileSync(dir+'/benchmark-'+summary.mode+'.json',JSON.stringify({summary,cases:report},null,2)+'\n');
console.log(JSON.stringify(summary));for(const r of report.filter(r=>!r.pass))console.error(r.id,r.diagnosis);
if(report.length!==cases.length||valid.length!==report.length)process.exitCode=1;
