import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createPool} from '../../packages/db/src/client.js';
import {migrate} from '../../packages/db/src/migrate.js';
import {exportUserData,restoreUserData} from '../../packages/db/src/backup.js';
assert.equal(process.env.NODE_ENV,'test');
assert.match(process.env.DATABASE_NAME??'',/^ld_restore_v05_[a-z0-9_]+$/);
const original=JSON.parse(readFileSync(process.argv[2]!,'utf8'));
const pool=createPool();
try{
  await migrate(pool);
  assert.equal((await pool.query('SELECT count(*)::int n FROM users')).rows[0].n,0);
  const result=await restoreUserData(pool,original);
  const restored=await exportUserData(pool,result.user_id);
  // JSON round-trip normalises pg Date objects to their portable export representation.
  assert.deepEqual(JSON.parse(JSON.stringify(restored.data)),original.data);
  assert.equal(String(restored.cursor),String(original.cursor));
  console.log(JSON.stringify({identical_tables:Object.keys(restored.data).length,cursor:restored.cursor,
    records:result.counts.records,revisions:result.counts.record_revisions,reports:result.counts.reports}));
}finally{await pool.end();}
