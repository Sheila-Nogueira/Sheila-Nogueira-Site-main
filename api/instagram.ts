import type { IncomingMessage, ServerResponse } from 'http';
import { fetchLiveInstagramPosts } from './_instagram';

interface ApiRequest extends IncomingMessage {
  query?: Record<string, string | string[] | undefined>;
}

interface ApiResponse extends ServerResponse {
  status(code: number): ApiResponse;
  json(body: unknown): void;
}

export default async function handler(req: ApiRequest, res: ApiResponse) {
  if (req.method && req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  try {
    const posts = await fetchLiveInstagramPosts();
    res.setHeader('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=600');
    res.status(200).json({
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
}
