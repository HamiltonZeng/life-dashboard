import assert from 'node:assert/strict';
import {randomUUID} from 'node:crypto';
import {test} from 'node:test';
import {fixture, LOCAL_USER_ID} from '../v02-phase2/support.js';
import {validateMutationReceipt} from '../../apps/web/src/api.js';

const path = 'task-instances/materialize';
const schedule = (active_from: string) => ({active_from, active_until: null, weekdays: null, preferred_local_time: null});
type Fixture = Awaited<ReturnType<typeof fixture>>;

async function storeOldFlags(f: Fixture, operation: string, flags: boolean[]) {
  const result = await f.pool.query(
    "UPDATE mutation_receipts SET response=jsonb_set(response,'{data,reused}',$3::jsonb) WHERE user_id=$1 AND operation_id=$2",
    [LOCAL_USER_ID, operation, JSON.stringify(flags)]
  );
  assert.equal(result.rowCount, 1);
}

async function businessState(f: Fixture) {
  return (await f.pool.query(`SELECT (SELECT count(*) FROM tasks) tasks,
    (SELECT count(*) FROM task_instance_details) instances, (SELECT count(*) FROM task_history) history,
    (SELECT count(*) FROM wallet_ledger) entries, (SELECT sum(amount) FROM wallet_ledger) balance,
    (SELECT seq FROM user_sync_clock WHERE user_id=$1) cursor`, [LOCAL_USER_ID])).rows[0];
}

test('a scheduled template and a skipped period both have valid receipts, including a pre-upgrade replay', async () => {
  const f = await fixture('2026-10-20T04:00:00Z');
  try {
    const template = await f.template({schedule: schedule('2026-10-21')});
    assert.equal(template.instance, null);
    const createKey = randomUUID();
    const request = {...template.template.definition, id: randomUUID()};
    const create = await f.req('POST', 'task-templates', request, createKey);
    assert.equal(create.statusCode, 200, create.body);
    validateMutationReceipt('POST', '/task-templates', request, create.json(), createKey);

    const key = randomUUID();
    const original = (await f.req('POST', path, {}, key)).json();
    assert.deepEqual(original.data.instances, []);
    assert.deepEqual(original.data.reused, []);
    assert.equal(original.data.total_templates, 2);
    assert.equal(original.data.next_check_at, '2026-10-20T16:00:00.000Z');
    validateMutationReceipt('POST', '/' + path, {}, original, key);
    await storeOldFlags(f, key, [false, false]);

    f.setNow(original.data.next_check_at);
    const before = await businessState(f);
    assert.deepEqual((await f.req('POST', path, {}, key)).json(), original);
    assert.deepEqual(await businessState(f), before);
    const fresh = await f.ok('POST', path, {});
    assert.equal(fresh.instances.length, 2);
    assert.deepEqual(fresh.reused, [false, false]);
    const again = await f.ok('POST', path, {});
    assert.deepEqual(again.instances.map((t: {id: string}) => t.id), fresh.instances.map((t: {id: string}) => t.id));
    assert.deepEqual(again.reused, [true, true]);
    assert.equal((await businessState(f)).entries, '0');
  } finally { await f.close(); }
});

test('skipped, reused and new instances stay aligned; legacy replay never guesses or grants a second reward', async () => {
  const f = await fixture('2026-10-20T01:00:00Z');
  try {
    const skipped = await f.template({schedule: schedule('2026-10-24')});
    f.setNow('2026-10-20T02:00:00Z');
    const reused = await f.template({category: 'weekly'});
    await f.ok('POST', 'tasks/' + reused.instance.id + '/complete', {base_version: reused.instance.version});
    f.setNow('2026-10-20T03:00:00Z');
    const due = await f.template({schedule: schedule('2026-10-21')});
    f.setNow('2026-10-21T04:00:00Z');

    const key = randomUUID();
    const original = (await f.req('POST', path, {}, key)).json();
    assert.deepEqual(original.data.instances.map((t: {template_id: string}) => t.template_id), [reused.template.id, due.template.id]);
    assert.deepEqual(original.data.reused, [true, false]);
    assert.equal(original.data.total_templates, 3);
    validateMutationReceipt('POST', '/' + path, {}, original, key);
    await storeOldFlags(f, key, [false, true, false]);
    const before = await businessState(f);
    assert.ok(Number(before.balance) > 0);
    const legacy = await f.req('POST', path, {}, key);
    assert.equal(legacy.statusCode, 409);
    assert.equal(legacy.json().error.code, 'MATERIALIZATION_REFRESH_REQUIRED');
    assert.equal(legacy.json().error.details.operation_id, key);
    assert.equal((await f.req('POST', path, {template_ids: []}, key)).json().error.code, 'IDEMPOTENCY_MISMATCH');
    assert.deepEqual(await businessState(f), before);

    const current = await Promise.all([f.ok('POST', path, {}), f.ok('POST', path, {})]);
    for (const result of current) {
      assert.deepEqual(result.instances.map((t: {id: string}) => t.id), original.data.instances.map((t: {id: string}) => t.id));
      assert.deepEqual(result.reused, [true, true]);
    }
    assert.deepEqual(await businessState(f), before);
    f.setNow('2026-10-22T04:00:00Z');
    const explicit = {template_ids: [skipped.template.id, reused.template.id, due.template.id]};
    const explicitKey = randomUUID();
    const saved = (await f.req('POST', path, explicit, explicitKey)).json();
    assert.deepEqual(saved.data.reused, [true, false]);
    const atNextPeriod = await businessState(f);
    await storeOldFlags(f, explicitKey, [false, true, false]);
    assert.deepEqual((await f.req('POST', path, explicit, explicitKey)).json(), saved);
    assert.deepEqual(await businessState(f), atNextPeriod);
  } finally { await f.close(); }
});
