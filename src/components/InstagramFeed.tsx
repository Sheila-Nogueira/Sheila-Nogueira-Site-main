import React, { useEffect, useState } from 'react';
import { Play } from 'lucide-react';
import { HOME_DATA, SITE_INFO } from '../data/siteData';
import { Reveal } from './Reveal';
import { InstagramIcon } from './SocialIcons';

export interface InstagramPostItem {
  id: string;
  image: string;
  caption: string;
  url: string;
  isVideo?: boolean;
}

export function InstagramFeed() {
  const [posts, setPosts] = useState<InstagramPostItem[]>(HOME_DATA.instagram.posts);

  useEffect(() => {
    let cancelled = false;

    async function loadLivePosts() {
      try {
        const res = await fetch('/api/instagram');
        if (!res.ok) return;
        const data = (await res.json()) as { posts?: InstagramPostItem[] };
        if (!cancelled && Array.isArray(data.posts) && data.posts.length > 0) {
          setPosts(data.posts.slice(0, 4));
        }
      } catch {
        // Keep the latest synced fallback posts if the API is temporarily unreachable
      }
    }

    loadLivePosts();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <Reveal
      animation="slide"
      hover="glow"
      loop="float"
      hoverBorderColor="var(--sn-hover-border-dark)"
      hoverBorderWidth={2}
      className="max-w-[973px] mx-auto w-full rounded-md"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-[8px]">
        {posts.map((post, idx) => {
          const fallbackImg =
            HOME_DATA.instagram.posts[idx]?.image || HOME_DATA.instagram.posts[0].image;

          return (
            <a
              key={post.id}
              href={post.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Ver postagem de ${SITE_INFO.instagramHandle} no Instagram`}
              className="group relative block aspect-square overflow-hidden bg-[var(--sn-bg-ig-placeholder)] rounded-[4px]"
            >
              <img
                src={post.image}
                alt={post.caption || `Postagem de ${SITE_INFO.instagramHandle}`}
                referrerPolicy="no-referrer"
                loading="lazy"
                onError={(e) => {
                  const target = e.currentTarget;
                  if (target.dataset.fallbackApplied) return;
                  target.dataset.fallbackApplied = 'true';
                  target.src = fallbackImg;
                }}
                className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />

              {post.isVideo && (
                <div
                  aria-hidden="true"
                  className="absolute top-3 right-3 w-9 h-9 rounded-full bg-black/55 backdrop-blur-xs text-white flex items-center justify-center shadow-sm"
                >
                  <Play className="w-4 h-4 fill-white ml-0.5" />
                </div>
              )}

              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-5 text-white">
                <div className="flex items-center gap-2 text-xs font-medium">
                  <InstagramIcon className="w-4 h-4" />
                  <span>{SITE_INFO.instagramHandle}</span>
                </div>
                <p className="text-sm leading-relaxed line-clamp-3">{post.caption}</p>
              </div>
            </a>
          );
        })}
      </div>
    </Reveal>
  );
}
