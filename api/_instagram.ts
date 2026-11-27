export interface RawInstagramItem {
  id?: string;
  permalink?: string;
  caption?: string;
  media_type?: string;
  media_url?: string;
  thumbnail_url?: string;
}

export interface CachedPost {
  id: string;
  permalink: string;
  caption: string;
  mediaType: string;
  isVideo: boolean;
  sourceImageUrl: string;
}

const FEED_CACHE_TTL_MS = 10 * 60 * 1000; // 10 minutes
const SHEILA_LIVE_FEED_ENDPOINT =
  'https://builder-backend.hostinger.com/u1/instagram/feed/QQi3DsnptYqkDx2L/zaJ-DD';

let cachedPosts: CachedPost[] = [];
let cacheTimestamp = 0;

export function isTrustedInstagramCdnUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:') return false;
    const host = parsed.hostname.toLowerCase();
    return (
      host.endsWith('.cdninstagram.com') ||
      host === 'cdninstagram.com' ||
      host.endsWith('.fbcdn.net')
    );
  } catch {
    return false;
  }
}

export function sanitizeInstagramPermalink(rawUrl?: string): string {
  const fallback = 'https://www.instagram.com/sheilaednogueira/';
  if (!rawUrl) return fallback;
  try {
    const parsed = new URL(rawUrl);
    if (
      parsed.protocol === 'https:' &&
      (parsed.hostname === 'www.instagram.com' || parsed.hostname === 'instagram.com')
    ) {
      return parsed.toString();
    }
    return fallback;
  } catch {
    return fallback;
  }
}

export async function fetchLiveInstagramPosts(): Promise<CachedPost[]> {
  const now = Date.now();
  if (cachedPosts.length > 0 && now - cacheTimestamp < FEED_CACHE_TTL_MS) {
    return cachedPosts;
  }

  let rawItems: RawInstagramItem[] = [];
  const accessToken = process.env.INSTAGRAM_ACCESS_TOKEN?.trim();

  if (accessToken) {
    const graphUrl = new URL('https://graph.instagram.com/me/media');
    graphUrl.searchParams.set(
      'fields',
      'id,permalink,caption,media_type,media_url,thumbnail_url',
    );
    graphUrl.searchParams.set('limit', '4');
    graphUrl.searchParams.set('access_token', accessToken);

    const res = await fetch(graphUrl.toString(), {
      signal: AbortSignal.timeout(8000),
    });
    if (res.ok) {
      const json = (await res.json()) as { data?: RawInstagramItem[] };
      if (Array.isArray(json.data)) {
        rawItems = json.data;
      }
    }
  }

  if (rawItems.length === 0) {
    const res = await fetch(SHEILA_LIVE_FEED_ENDPOINT, {
      headers: {
        Origin: 'https://sheilanogueira.com.br',
        Referer: 'https://sheilanogueira.com.br/',
      },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) {
      throw new Error(`Instagram feed request failed with status ${res.status}`);
    }
    const json = (await res.json()) as RawInstagramItem[];
    if (Array.isArray(json)) {
      rawItems = json;
    }
  }

  const normalized: CachedPost[] = [];
  for (const item of rawItems.slice(0, 4)) {
    const id = typeof item.id === 'string' && /^[0-9]{1,32}$/.test(item.id) ? item.id : '';
    const isVideo = item.media_type === 'VIDEO';
    const sourceImageUrl = isVideo
      ? item.thumbnail_url || item.media_url || ''
      : item.media_url || item.thumbnail_url || '';

    if (!id || !isTrustedInstagramCdnUrl(sourceImageUrl)) {
      continue;
    }

    normalized.push({
      id,
      permalink: sanitizeInstagramPermalink(item.permalink),
      caption: typeof item.caption === 'string' ? item.caption : '',
      mediaType: typeof item.media_type === 'string' ? item.media_type : 'IMAGE',
      isVideo,
      sourceImageUrl,
    });
  }

  if (normalized.length > 0) {
    cachedPosts = normalized;
    cacheTimestamp = now;
  }

  return cachedPosts;
}

export async function findInstagramPostById(rawId: string): Promise<CachedPost | undefined> {
  let post = cachedPosts.find((p) => p.id === rawId);
  if (!post) {
    const refreshed = await fetchLiveInstagramPosts();
    post = refreshed.find((p) => p.id === rawId);
  }
  return post;
}
