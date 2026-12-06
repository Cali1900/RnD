// Tiny HTTP API: GET /claims/<id>/benefit, plus the claim screen at /.
const http = require('http');
const fs = require('fs');
const path = require('path');
const { getBenefit } = require('./claims');

function handler(req, res) {
  const m = req.url.match(/^\/claims\/([\w-]+)\/benefit$/);
  if (req.method === 'GET' && m) {
    const body = getBenefit(m[1]);
    res.writeHead(body ? 200 : 404, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify(body || { error: 'claim not found' }));
  }
  if (req.method === 'GET' && (req.url === '/' || req.url.startsWith('/?'))) {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    return res.end(fs.readFileSync(path.join(__dirname, '../../public/claim.html')));
  }
  res.writeHead(404, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ error: 'not found' }));
}

const server = http.createServer(handler);
if (require.main === module) {
  const port = process.env.PORT || 3000;
  server.listen(port, () => console.log(`TD demo on http://localhost:${port}/?claim=C-1001`));
}
module.exports = { server };
