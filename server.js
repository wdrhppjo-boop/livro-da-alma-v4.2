const express = require('express');
const path = require('path');

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';
const ROOT = __dirname;

app.use((req, res, next) => {
  const reqPath = req.path.toLowerCase();
  if (
    reqPath === '/server.js' ||
    reqPath === '/package.json' ||
    reqPath === '/package-lock.json' ||
    reqPath === '/metadata.json' ||
    reqPath.startsWith('/node_modules') ||
    reqPath.split('/').some((seg) => seg.startsWith('.'))
  ) {
    return res.status(404).end();
  }
  next();
});

app.use(
  express.static(ROOT, {
    dotfiles: 'ignore',
    index: 'index.html',
  })
);

app.use((req, res) => {
  if (req.method === 'GET' && req.accepts('html') && !path.extname(req.path)) {
    return res.sendFile(path.join(ROOT, 'index.html'));
  }
  res.status(404).end();
});

app.listen(PORT, HOST, () => {
  console.log(`Livro da Alma server listening on http://${HOST}:${PORT}`);
});
