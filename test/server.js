import { before, after } from 'node:test';
import { createServer } from '../server.js';

// Starts the real server for a test file and returns its address, e.g. base() + '/api/sites'.
export function startServer() {
  let server, url;
  before(async () => {
    server = createServer();
    await new Promise(r => server.listen(0, r));
    url = `http://localhost:${server.address().port}`;
  });
  after(() => server.close());
  return () => url;
}
