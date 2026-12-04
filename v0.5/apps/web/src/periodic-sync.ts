import {api,ApiClientError,generateUuid} from './api.js';
import {submitPhase2Command} from './phase2-submit.js';
import {getPendingConfigMutation} from './storage.js';
export interface MaterializationReceipt {server_time?:string;next_check_at?:string|null;instances:unknown[];reused:boolean[];total_templates?:number;}
type MaterializationInput = {template_ids?: string[]};
export class PeriodicSync {
 private flight:Promise<void>|null=null;
 private next=0;
 constructor(private options:{refresh:()=>Promise<void>;state:(status:'syncing'|'ready'|'error',message?:string)=>void;send?:(payload:MaterializationInput,operation:string)=>Promise<MaterializationReceipt>;key?:string;now?:()=>number}){}
 private key(){
  if(this.options.key)return this.options.key;
  if(typeof window==='undefined')return 'periodic:test';
  try{let id=window.sessionStorage.getItem('life_dashboard_materialization_tab');if(!id){id=generateUuid();window.sessionStorage.setItem('life_dashboard_materialization_tab',id);}return 'periodic:'+id;}
  catch{throw new ApiClientError(400,{code:'LOCAL_STORAGE_FAILED',message:'无法保存周期刷新操作；恢复本机存储后重试。'});}
 }
 async ensure(force=false):Promise<void>{
  if(this.flight)return this.flight;
  const now=this.options.now??Date.now;if(!force&&now()<this.next)return;
  this.flight=(async()=>{
   this.options.state('syncing');
   try{
    const send = this.options.send ?? ((p: MaterializationInput, op: string) => api.materializeTaskInstances(p.template_ids, op));
    const key = this.key();
    // A frozen operation acknowledges its original period. The fresh request below checks today's period.
    for (const pendingKey of ['phase2:materialize', key]) {
      if (!getPendingConfigMutation(pendingKey)) continue;
      await submitPhase2Command('create-task-template', pendingKey, 'materialize', {}, async (payload, operation) => {
        try {
          await send(payload, operation);
        } catch (error) {
          if (!(error instanceof ApiClientError && error.status === 409 && error.code === 'MATERIALIZATION_REFRESH_REQUIRED')) throw error;
          if ((error.details as {operation_id?: string} | undefined)?.operation_id !== operation) {
            throw new ApiClientError(0, {code: 'BAD_RECEIPT', message: '旧回执的操作编号未匹配，请重试确认。'});
          }
        }
      });
    }
    const {result: r} = await submitPhase2Command('create-task-template', key, 'materialize', {}, send);
    this.next=r.next_check_at&&r.server_time?now()+Math.max(0,Date.parse(r.next_check_at)-Date.parse(r.server_time)):Number.POSITIVE_INFINITY;
    await this.options.refresh();this.options.state('ready');
   }catch(error){this.next=0;this.options.state('error',error instanceof Error?error.message:'周期刷新失败；尚不能确认当期任务，请重试。');throw error;}
  })();
  try{await this.flight;}finally{this.flight=null;}
 }
}
