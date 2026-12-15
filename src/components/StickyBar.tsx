import React from 'react';
import { STICKY_BAR } from '../data/siteData';
import { Reveal } from './Reveal';

export function StickyBar() {
  return (
    <div className="w-full bg-[var(--sn-bg-sticky)] border-b border-[var(--sn-border-subtle)]">
      <div className="max-w-[1240px] mx-auto min-h-[40px] px-4 flex items-center justify-center">
        <Reveal animation="blur" immediate>
          <a
            href={STICKY_BAR.href}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-[12px] tracking-[0.02em] leading-[1.3] text-[var(--sn-text-primary)] hover:text-[var(--sn-hover-link)] transition-colors text-center block py-2"
          >
            {STICKY_BAR.text}
          </a>
        </Reveal>
      </div>
    </div>
  );
}
