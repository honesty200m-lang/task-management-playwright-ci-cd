const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = Number(process.env.PORT || 3000);
const USERNAME = process.env.PRACTICE_USERNAME || 'practice@example.com';
const PASSWORD = process.env.PRACTICE_PASSWORD || 'Practice123!';
const publicDir = path.join(__dirname, 'public');

let tasks = [];
let nextId = 1;
let activeToken = 'practice-session-token';

function resetTasks() {
  tasks = [
    { id: nextId++, title: 'Review test cases', description: 'Review the login test cases', status: 'Pending' },
    { id: nextId++, title: 'Update documentation', description: 'Update the module notes', status: 'Completed' },
  ];
}
resetTasks();

function send(res, status, data, contentType = 'application/json') {
  res.writeHead(status, { 'Content-Type': contentType });
  res.end(contentType === 'application/json' ? JSON.stringify(data) : data);
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', () => {
      try { resolve(body ? JSON.parse(body) : {}); }
      catch (error) { reject(error); }
    });
  });
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);

  if (req.method === 'GET' && url.pathname === '/health') {
    return send(res, 200, { status: 'ok' });
  }

  if (req.method === 'GET' && url.pathname === '/') {
    const html = fs.readFileSync(path.join(publicDir, 'index.html'));
    return send(res, 200, html, 'text/html; charset=utf-8');
  }

  if (req.method === 'POST' && url.pathname === '/api/login') {
    const body = await readBody(req);
    if (body.username !== USERNAME || body.password !== PASSWORD) {
      return send(res, 401, { message: 'Invalid username or password' });
    }
    return send(res, 200, { token: activeToken });
  }

  if (req.method === 'POST' && url.pathname === '/api/reset') {
    resetTasks();
    return send(res, 200, { message: 'Practice data reset' });
  }

  if (url.pathname.startsWith('/api/')) {
    if (req.headers.authorization !== `Bearer ${activeToken}`) {
      return send(res, 401, { message: 'Please sign in' });
    }

    if (req.method === 'GET' && url.pathname === '/api/tasks') {
      return send(res, 200, tasks);
    }

    if (req.method === 'POST' && url.pathname === '/api/tasks') {
      const body = await readBody(req);
      if (!body.title || !body.title.trim()) {
        return send(res, 400, { message: 'Task title is required' });
      }
      const task = {
        id: nextId++,
        title: body.title.trim(),
        description: (body.description || '').trim(),
        status: 'Pending',
      };
      tasks.push(task);
      return send(res, 201, task);
    }

    const match = url.pathname.match(/^\/api\/tasks\/(\d+)$/);
    if (match) {
      const id = Number(match[1]);
      const index = tasks.findIndex(task => task.id === id);
      if (index === -1) return send(res, 404, { message: 'Task not found' });

      if (req.method === 'PATCH') {
        const body = await readBody(req);
        tasks[index] = { ...tasks[index], ...body };
        return send(res, 200, tasks[index]);
      }
      if (req.method === 'DELETE') {
        tasks.splice(index, 1);
        return send(res, 200, { message: 'Task deleted' });
      }
    }
    return send(res, 404, { message: 'API route not found' });
  }

  return send(res, 404, { message: 'Not found' });
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`Practice website running at http://127.0.0.1:${PORT}`);
});