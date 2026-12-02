import assert from 'node:assert/strict';
import {test} from 'node:test';
import {readFile} from 'node:fs/promises';
import {restoreCalendarDay} from '../../packages/db/src/backup.js';
import {migrationChecksums,sameMigration} from '../../packages/db/src/migrate.js';
test('calendar dates survive portable and legacy JSON across midnight and DST',()=>{
  assert.equal(restoreCalendarDay('2026-12-02'),'2026-12-02');
  assert.equal(restoreCalendarDay('2026-12-02T00:00:00.000Z'),'2026-12-02');
  assert.equal(restoreCalendarDay('2026-12-01T16:00:00.000Z','Asia/Shanghai'),'2026-12-02');
  assert.equal(restoreCalendarDay('2026-07-01T04:00:00.000Z','America/New_York'),'2026-07-01');
  assert.throws(()=>restoreCalendarDay('2026-12-01T16:00:00.000Z','UTC'),/时区/);
});
test('migration checksums accept both known newline encodings and reject SQL edits',async()=>{
  const name='0001_core.sql';
  const sql=await readFile(new URL('../../packages/db/migrations/'+name,import.meta.url),'utf8');
  const [lf,crlf]=migrationChecksums(sql);
  assert.ok(await sameMigration({name,checksum:lf!},{name,checksum:crlf!}));
  assert.equal(await sameMigration({name,checksum:lf!},{name,checksum:migrationChecksums(sql+' SELECT 1;')[0]!}),false);
});
