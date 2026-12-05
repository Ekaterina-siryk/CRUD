import http from 'node:http';

let nextId = 1;
let notes = [];

const server = http.createServer((req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  if (req.url === '/notes' && req.method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(notes));
    return;
  }

  if (req.url === '/notes' && req.method === 'POST') {
    let body = '';
    req.on('data', (chunk) => {
      body += chunk.toString();
    });
    req.on('end', () => {
      const { content } = JSON.parse(body || '{}');
      notes.push({ id: nextId++, content });
      res.writeHead(204);
      res.end();
    });
    return;
  }

  if (req.url?.startsWith('/notes/') && req.method === 'DELETE') {
    const id = Number(req.url.split('/')[2]);
    notes = notes.filter((note) => note.id !== id);
    res.writeHead(204);
    res.end();
    return;
  }

  res.writeHead(404);
  res.end();
});

server.listen(7070, () => {
  console.log('Backend запущен на http://localhost:7070');
});
