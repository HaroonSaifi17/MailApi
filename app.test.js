const { test } = require('node:test')
const assert = require('node:assert/strict')
const app = require('./index')

test('rejects multiple recipients before delivery', async t => {
  const server = app.listen(0, '127.0.0.1')
  t.after(() => server.close())
  await require('node:events').once(server, 'listening')
  const url = `http://127.0.0.1:${server.address().port}`
  const response = await fetch(url, {
    method: 'POST',
    body: new URLSearchParams({ mail: 'one@example.org,two@example.org' }),
  })
  assert.equal(response.status, 400)
})
