import http from 'node:http';
import { fetchJobicyPages } from './jobicy-feed.mjs';

// Jobicy requires synchronization passes to be at least one hour apart.
let cache = null;
let lastAttempt = 0;
let pending = null;
const interval = 60 * 60 * 1000;

async function getFeed() {
  if (cache && Date.now() - lastAttempt < interval) return cache;
  if (pending) return pending;
  if (lastAttempt && Date.now() - lastAttempt < interval) throw new Error('The source is temporarily unavailable. Please try again later.');
  lastAttempt = Date.now();
  pending = (async () => {
    cache = await fetchJobicyPages();
    return cache;
  })();
  try { return await pending; } finally { pending = null; }
}

const server = http.createServer(async (request, response) => {
  if (request.method !== 'GET' || request.url !== '/api/jobicy') {
    response.writeHead(404).end();
    return;
  }
  try {
    const result = await getFeed();
    response.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
    response.end(JSON.stringify(result));
  } catch {
    response.writeHead(503, { 'Content-Type': 'application/json' });
    response.end(JSON.stringify({ error: 'Live listings are temporarily unavailable. Please try again later.' }));
  }
});
server.listen(8787, '127.0.0.1', () => console.log('Jobicy feed proxy listening on http://127.0.0.1:8787'));
