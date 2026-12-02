import {mkdirSync, writeFileSync} from 'node:fs';
import {randomBytes} from 'node:crypto';
const dir='/run/dashboard-ai-vault';
mkdirSync(dir,{recursive:true,mode:0o700});
try {
  writeFileSync(dir+'/master-key',randomBytes(32),{flag:'wx',mode:0o600,flush:true});
} catch (error) {
  if(error.code!=='EEXIST')throw error;
}
await import('./entrypoint.mjs');
