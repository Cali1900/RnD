const test = require('node:test');
const assert = require('node:assert/strict');
const { server } = require('../../src/api/server');

test('GET /claims/C-1001/benefit returns the weekly rate', async (t) => {
  await new Promise((r) => server.listen(0, r));
  t.after(() => server.close());
  const res = await fetch(`http://localhost:${server.address().port}/claims/C-1001/benefit`);
  assert.equal(res.status, 200);
  const body = await res.json();
  assert.equal(body.weeklyRate, 800);
});
