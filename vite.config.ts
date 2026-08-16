import { defineConfig, Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';

// Custom lightweight backend API plugin for saving & loading shared birthday records
function birthdayStorageApiPlugin(): Plugin {
  const dataDir = path.resolve(__dirname, 'data/birthdays');
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }

  return {
    name: 'birthday-storage-api',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        // POST /api/birthday -> Save record
        if (req.method === 'POST' && req.url === '/api/birthday') {
          let body = '';
          req.on('data', chunk => { body += chunk; });
          req.on('end', () => {
            try {
              const record = JSON.parse(body);
              if (!record.id) {
                res.statusCode = 400;
                res.setHeader('Content-Type', 'application/json');
                res.end(JSON.stringify({ error: 'Missing birthday id' }));
                return;
              }
              const filePath = path.join(dataDir, `${record.id}.json`);
              fs.writeFileSync(filePath, JSON.stringify(record, null, 2), 'utf-8');
              res.statusCode = 200;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ success: true, id: record.id }));
            } catch (err: any) {
              res.statusCode = 500;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ error: err.message }));
            }
          });
          return;
        }

        // GET /api/birthday/:id -> Load record
        if (req.method === 'GET' && req.url?.startsWith('/api/birthday/')) {
          const id = req.url.replace('/api/birthday/', '').split('?')[0];
          const filePath = path.join(dataDir, `${id}.json`);
          if (fs.existsSync(filePath)) {
            const data = fs.readFileSync(filePath, 'utf-8');
            res.statusCode = 200;
            res.setHeader('Content-Type', 'application/json');
            res.end(data);
          } else {
            res.statusCode = 404;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ error: 'Birthday surprise not found' }));
          }
          return;
        }

        next();
      });
    }
  };
}

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), birthdayStorageApiPlugin()],
  server: {
    port: 5173,
    host: true
  }
});
