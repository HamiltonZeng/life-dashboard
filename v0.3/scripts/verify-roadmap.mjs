import {spawnSync} from 'node:child_process';
import {mkdirSync,readFileSync,writeFileSync,existsSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';
import {randomUUID} from 'node:crypto';

process.chdir(fileURLToPath(new URL('../',import.meta.url)));
const dir=resolve('.runtime/test-artifacts/roadmap');
mkdirSync(dir,{recursive:true});
function run(command,args,{input,log,allowFailure=false,env=process.env}={}){
  const r=spawnSync(command,args,{input,env,maxBuffer:64*1024*1024,windowsHide:true});
  if(r.error)throw r.error;
  if(log)writeFileSync(resolve(dir,log),Buffer.concat([r.stdout,r.stderr]));
  if(r.status!==0&&!allowFailure)throw Error(command+' '+args.join(' ')+'\n'+String(r.stderr).slice(-1500)+'\n'+String(r.stdout).slice(-1600));
  return r.stdout;
}
const dc=['compose','-f','compose.acceptance.yaml','--profile','browser'];
const compose=(...args)=>run('docker',[...dc,...args]);
const inside=(service,args,opts)=>run('docker',[...dc,'exec','-T',service,...args],opts);
const copyOut=(service,path,file)=>writeFileSync(resolve(dir,file),inside(service,['cat',path]));
const runner='node_modules/.bin/tsx',baseline='6e747dcfa798d8b3edaced49d582208763b73d17';
const sdk=process.argv.includes('--sdk'),browser=process.argv.includes('--browser');
const targets=browser?['checks','browser']:['checks'];
const suite='tests/*.test.ts tests/ai/*.test.ts tests/integration/*.test.ts tests/v02-phase1/api.test.ts tests/v02-phase2/*.test.ts tests/v02-phase3/defects.test.ts tests/v02-phase3/edges.test.ts tests/v03-phase1/*.test.ts tests/v03-phase2/*.test.ts tests/v04/*.test.ts apps/web/tests/*.test.ts';
function stage(ref,paths,dest,version){
  inside('checks',['mkdir','-p',dest]);
  const archive=run('git',['-C','..','-c','core.autocrlf=false','archive',ref,...paths]);
  inside('checks',['tar','-x','-C',dest],{input:archive});
  inside('checks',['ln','-sfn','/workspace/node_modules',dest+'/'+version+'/node_modules']);
}
const baselineDir='/tmp/ld-v03/v0.3';
try{
  compose('up','-d','--wait',...targets);
  for(const [ref,name] of [['e6ff267','phase1-upgrade'],['d9ab408','phase2-compat']])
    stage(ref,['v0.2/packages','v0.2/apps/api/src','v0.2/package.json'],'/workspace/.runtime/'+name,'v0.2');
  console.log('Running offline domain, integration and browser-rendering tests');
  inside('checks',['sh','-c',runner+' --test --test-concurrency=1 '+suite],{log:'regression.log'});
  inside('checks',[runner,'apps/web/scripts/verify-web.ts'],{log:'render.log'});
  stage(baseline,['v0.3'],'/tmp/ld-v03','v0.3');
  inside('checks',['mkdir','-p',baselineDir+'/tests/v04']);
  for(const path of ['scripts/benchmark-v04.ts','tests/v04/cases.ts','tests/v04/adapter-probe.ts'])
    inside('checks',['cp','/workspace/'+path,baselineDir+'/'+path]);
  inside('checks',['sh','-c','cd '+baselineDir+' && '+runner+' scripts/benchmark-v04.ts'],{log:'baseline.log',allowFailure:true});
  copyOut('checks',baselineDir+'/.runtime/test-artifacts/v04/benchmark-offline.json','baseline.json');
  const variants=[['offline',[]],['native-wire',['--native-wire']]];
  if(sdk){
    const packageDir='.runtime/sdk-probe/node_modules';
    if(!existsSync(packageDir+'/@ai-sdk/deepseek'))throw Error('Install @ai-sdk/deepseek@3.0.93 under .runtime/sdk-probe before --sdk.');
    inside('checks',['mkdir','-p','/workspace/.runtime/sdk-probe']);
    const archive=run('tar',['-czf','-','-C','.runtime/sdk-probe','node_modules']);
    inside('checks',['tar','-xzf','-','-C','/workspace/.runtime/sdk-probe'],{input:archive});
    variants.push(['sdk-wire',['--sdk-wire']]);
  }
  for(const [name,flags] of variants){
    inside('checks',[runner,'scripts/benchmark-v04.ts',...flags],{log:name+'.log'});
    copyOut('checks','/workspace/.runtime/test-artifacts/v04/benchmark-'+name+'.json',name+'.json');
  }
  if(browser){
    compose('exec','-d','browser',runner,'tests/v04/browser-server.ts');
    compose('exec','-d','browser','node','apps/web/dev-server.mjs');
    const edge='C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
    const env={...process.env,...(!process.env.BROWSER_EXECUTABLE&&existsSync(edge)?{BROWSER_EXECUTABLE:edge}:{})};
    for(let i=0;i<50;i++){try{if((await fetch('http://127.0.0.1:18386/health/ready')).ok)break;}catch{}await new Promise(done=>setTimeout(done,250));}
    run(process.execPath,['node_modules/tsx/dist/cli.mjs','tests/v04/browser.ts'],{env,log:'browser.log'});
    const db='ld_restore_v05_'+randomUUID().replaceAll('-','');
    inside('checks',['sh','-c','cat > /tmp/v05-download.json'],{input:readFileSync('.runtime/test-artifacts/v05/browser-backup.json')});
    inside('checks',['createdb','-U','life_dashboard',db]);
    const restore=run('docker',[...dc,'exec','-T','-e','DATABASE_NAME='+db,'checks',runner,'tests/v04/verify-restore.ts','/tmp/v05-download.json']);
    writeFileSync(resolve(dir,'restore.json'),restore);
  }
  console.log('Passed. Evidence: '+dir);
}finally{compose('down');}
