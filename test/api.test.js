/* Handler tests that need no database and no Google credentials.

   These cover the paths that run before any signed-in state exists — which
   includes the security-critical one: what an anonymous request can pull out of
   /api/problems. If an answer key ever leaks into that payload, this fails. */

const assert = require('assert');
const { BANK } = require('../api/_lib/grade');

function mockRes(){
  const res = {
    statusCode: 0, body: null, headers: {},
    setHeader(k, v){ this.headers[k] = v; },
    status(c){ this.statusCode = c; return this; },
    json(b){ this.body = b; return this; }
  };
  return res;
}
const run = (handler, req) => {
  const res = mockRes();
  return Promise.resolve(handler(req, res)).then(() => res);
};

let failed = 0;
function check(name, fn){
  return Promise.resolve()
    .then(fn)
    .then(() => console.log('  ok   ' + name))
    .catch(e => { console.error('  FAIL ' + name + ': ' + e.message); failed++; });
}

(async () => {
  console.log('API handler checks (no DB, no credentials)...');

  await check('/api/config reports ranked disabled without env vars', async () => {
    delete process.env.GOOGLE_CLIENT_ID;
    delete process.env.MONGODB_URI;
    const res = await run(require('../api/config.js'), { method:'GET', query:{} });
    assert.strictEqual(res.statusCode, 200);
    assert.strictEqual(res.body.ranked, false, 'ranked should be off with no env vars');
    assert.strictEqual(res.body.googleClientId, null);
  });

  await check('/api/problems serves an anonymous browser', async () => {
    const res = await run(require('../api/problems.js'), { method:'GET', query:{ count:'5' } });
    assert.strictEqual(res.statusCode, 200);
    assert.strictEqual(res.body.problems.length, 5);
    assert.strictEqual(res.body.bankSize, BANK.length);
  });

  await check('/api/problems never ships an answer key or explanation', async () => {
    const res = await run(require('../api/problems.js'), { method:'GET', query:{ count:'25' } });
    const blob = JSON.stringify(res.body);
    assert.ok(!/"a"\s*:/.test(blob), 'payload contains an "a" field');
    assert.ok(!/"why"\s*:/.test(blob), 'payload contains a "why" field');
    /* and no accepted typed answer appears verbatim anywhere in the payload */
    res.body.problems.forEach(p => {
      const src = BANK.find(b => b.id === p.id);
      if (src.t === 'input')
        src.a.forEach(acc => {
          if (String(acc).length > 2)
            assert.ok(blob.indexOf('"' + acc + '"') < 0, 'leaked accepted answer for ' + p.id);
        });
      if (src.t === 'match')
        assert.ok(!p.pairs, 'match problem shipped its pairing for ' + p.id);
    });
  });

  await check('/api/problems honours a unit filter', async () => {
    const res = await run(require('../api/problems.js'), { method:'GET', query:{ unit:'auto', count:'25' } });
    assert.ok(res.body.problems.length > 0);
    assert.ok(res.body.problems.every(p => p.unit === 'auto'), 'filter leaked other units');
  });

  await check('/api/problems clamps a silly count', async () => {
    const res = await run(require('../api/problems.js'), { method:'GET', query:{ count:'9999' } });
    assert.ok(res.body.problems.length <= 25, 'count not clamped');
  });

  await check('/api/attempt rejects an unsigned request', async () => {
    const res = await run(require('../api/attempt.js'),
      { method:'POST', body:{ problemId:BANK[0].id, answer:BANK[0].a }, headers:{} });
    assert.strictEqual(res.statusCode, 401, 'scored without signing in');
  });

  await check('/api/attempt refuses non-POST', async () => {
    const res = await run(require('../api/attempt.js'), { method:'GET', query:{}, headers:{} });
    assert.strictEqual(res.statusCode, 405);
  });

  await check('/api/me refuses non-POST', async () => {
    const res = await run(require('../api/me.js'), { method:'GET', query:{}, headers:{} });
    assert.strictEqual(res.statusCode, 405);
  });

  if (failed){ console.error('\n' + failed + ' check(s) failed.'); process.exit(1); }
  console.log('\nAll API checks passed.');
})();
