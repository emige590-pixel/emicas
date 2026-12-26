const http = require('http');
const fs = require('fs');
const path = require('path');

// Carrega variáveis do arquivo .env local caso exista
const envFile = path.join(__dirname, '.env');
if (fs.existsSync(envFile)) {
  const lines = fs.readFileSync(envFile, 'utf8').split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eqIdx = trimmed.indexOf('=');
    if (eqIdx === -1) continue;
    const key = trimmed.slice(0, eqIdx).trim();
    const val = trimmed.slice(eqIdx + 1).trim().replace(/^['"]|['"]$/g, '');
    if (!process.env[key]) process.env[key] = val;
  }
}

const apiHandler = require('./api/index');

const PORT = process.env.PORT || 3000;
const PUBLIC_DIR = path.join(__dirname, 'public');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.ico': 'image/x-icon',
  '.sql': 'text/plain; charset=utf-8'
};

const server = http.createServer(async (req, res) => {
  const rawPath = decodeURIComponent((req.url || '/').split('?')[0]);

  // 1) Rotas Serverless (/api/*) idênticas à Vercel
  if (rawPath === '/api' || rawPath.startsWith('/api/')) {
    return apiHandler(req, res);
  }

  // 2) Bloqueio total de rotas óbvias (/admin, /admin.html, /adm, /painel) redirecionando para a home
  if (
    rawPath === '/admin' ||
    rawPath.startsWith('/admin/') ||
    rawPath === '/admin.html' ||
    rawPath === '/adm' ||
    rawPath === '/painel'
  ) {
    res.writeHead(302, { Location: '/' });
    return res.end();
  }

  // 3) Rota Secreta Exclusiva do Painel Administrativo
  const SECRET_ADMIN_PATH = process.env.ADMIN_SECRET_PATH || '/painel-np-9x4k82m7q3v5z9w2';
  if (rawPath === SECRET_ADMIN_PATH || rawPath.startsWith(`${SECRET_ADMIN_PATH}/`)) {
    const adminHtmlPath = path.join(__dirname, 'views', 'admin-panel.html');
    fs.readFile(adminHtmlPath, (err, content) => {
      if (err) {
        res.writeHead(500);
        return res.end('Erro ao carregar Painel');
      }
      res.writeHead(200, {
        'Content-Type': 'text/html; charset=utf-8',
        'Cache-Control': 'no-store',
        'X-Robots-Tag': 'noindex, nofollow, noarchive'
      });
      res.end(content);
    });
    return;
  }

  // 3) Arquivos estáticos da plataforma de jogos (/public)
  let filePath = path.join(PUBLIC_DIR, rawPath === '/' ? 'index.html' : rawPath);
  if (!filePath.startsWith(PUBLIC_DIR)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      filePath = path.join(PUBLIC_DIR, 'index.html');
    }
    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';

    fs.readFile(filePath, (readErr, content) => {
      if (readErr) {
        res.writeHead(500);
        res.end('Erro interno no servidor');
        return;
      }
      res.writeHead(200, {
        'Content-Type': contentType,
        'Cache-Control': 'no-cache'
      });
      res.end(content);
    });
  });
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`Servidor Naipe + API + Admin rodando em http://localhost:${PORT}`);
});
