import type { IncomingMessage, ServerResponse } from 'http';
import { findInstagramPostById, isTrustedInstagramCdnUrl } from '../_instagram';

interface ApiRequest extends IncomingMessage {
  query?: Record<string, string | string[] | undefined>;
}

interface ApiResponse extends ServerResponse {
  status(code: number): ApiResponse;
  send(body: string | Buffer): void;
}

function getPostId(req: ApiRequest): string {
  const queryId = req.query?.id;
  if (typeof queryId === 'string') return queryId;
  if (Array.isArray(queryId) && typeof queryId[0] === 'string') return queryId[0];

  if (req.url) {
    try {
      const parsed = new URL(req.url, 'http://localhost');
      return parsed.searchParams.get('id') || '';
    } catch {
      return '';
    }
  }
  return '';
}

export default async function handler(req: ApiRequest, res: ApiResponse) {
  if (req.method && req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    res.status(405).send('Method not allowed');
    return;
  }

  const rawId = getPostId(req);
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
    res.setHeader('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400');
    res.status(200).send(Buffer.from(arrayBuffer));
  } catch {
    res.status(502).send('Image proxy error');
  }
}
