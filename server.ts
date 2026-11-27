import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import {
  fetchLiveInstagramPosts,
  findInstagramPostById,
  isTrustedInstagramCdnUrl,
} from './api/_instagram';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;

async function startServer() {
  const app = express();
  const isProd = process.env.NODE_ENV === 'production';

  app.get('/api/instagram', async (_req, res) => {
    try {
      const posts = await fetchLiveInstagramPosts();
      res.setHeader('Cache-Control', 'public, max-age=300');
      res.json({
        username: 'sheilaednogueira',
        posts: posts.map((post) => ({
          id: post.id,
          url: post.permalink,
          caption: post.caption,
          mediaType: post.mediaType,
          isVideo: post.isVideo,
          image: `/api/instagram/image?id=${encodeURIComponent(post.id)}`,
        })),
      });
    } catch {
      res.status(502).json({ error: 'Unable to load Instagram feed right now.' });
    }
  });

  app.get('/api/instagram/image', async (req, res) => {
    const rawId = typeof req.query.id === 'string' ? req.query.id : '';
    if (!/^[0-9]{1,32}$/.test(rawId)) {
      res.status(400).send('Invalid post id');
      return;
    }

    try {
      const post = await findInstagramPostById(rawId);
      if (!post || !isTrustedInstagramCdnUrl(post.sourceImageUrl)) {
        res.status(404).send('Image not found');
        return;
      }

      const upstream = await fetch(post.sourceImageUrl, {
        signal: AbortSignal.timeout(8000),
      });
      if (!upstream.ok) {
        res.status(502).send('Failed to fetch upstream image');
        return;
      }

      const contentType = upstream.headers.get('content-type') || 'image/jpeg';
      if (!contentType.toLowerCase().startsWith('image/')) {
        res.status(415).send('Unexpected media type');
        return;
      }

      const arrayBuffer = await upstream.arrayBuffer();
      if (arrayBuffer.byteLength > 10 * 1024 * 1024) {
        res.status(413).send('Image too large');
        return;
      }

      res.setHeader('Content-Type', contentType);
      res.setHeader('Cache-Control', 'public, max-age=3600');
      res.send(Buffer.from(arrayBuffer));
    } catch {
      res.status(502).send('Image proxy error');
    }
  });

  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://localhost:${PORT}`);
  });
}

startServer();
