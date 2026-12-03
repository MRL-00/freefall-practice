import { readings } from './data.js';

const json = (res, status, body) => {
  res.writeHead(status, { 'content-type': 'application/json' });
  res.end(JSON.stringify(body));
};

// Returns true when it handled the request.
export function handleApi(req, res, url) {
  if (req.method === 'GET' && url.pathname === '/api/sites') {
    json(res, 200, readings);
    return true;
  }
  return false;
}
