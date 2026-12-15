// @ts-check
import { defineConfig } from 'astro/config';
import { loadEnv } from 'vite';

// En desarrollo sirve POST /api/chat con el mismo código que usa la función de Vercel (api/chat.ts).
/** @type {import('vite').Plugin} */
const chatDevApi = {
  name: 'chat-dev-api',
  configureServer(server) {
    server.middlewares.use('/api/chat', async (req, res) => {
      res.setHeader('content-type', 'application/json');
      if (req.method !== 'POST') {
        res.statusCode = 405;
        return res.end(JSON.stringify({ error: 'Método no permitido.' }));
      }
      let raw = '';
      for await (const chunk of req) raw += chunk;
      let body = null;
      try {
        body = JSON.parse(raw);
      } catch {}
      const env = { ...loadEnv(server.config.mode, process.cwd(), ''), ...process.env };
      const { handleChat } = await server.ssrLoadModule('/src/server/chat-handler.ts');
      const out = await handleChat(body, env, req.socket?.remoteAddress ?? 'local');
      res.statusCode = out.status;
      res.end(JSON.stringify(out.json));
    });
  },
};

// https://astro.build/config
export default defineConfig({
  vite: { plugins: [chatDevApi] },
});
