import { createServer } from 'node:http';

const port = Number(process.env.PORT ?? 3000);
const server = createServer((request, response) => {
  const url = new URL(request.url, 'http://localhost');
  const isHealthCheck = request.method === 'GET' && url.pathname === '/api/health';
  const body = isHealthCheck ? { status: 'ok' } : { error: 'Not found' };

  response.writeHead(isHealthCheck ? 200 : 404, {
    'Content-Type': 'application/json; charset=utf-8',
  });
  response.end(JSON.stringify(body));
});

server.listen(port, '127.0.0.1', () => console.log(`http://localhost:${port}`));
