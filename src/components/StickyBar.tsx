import React from 'react';
import { STICKY_BAR } from '../data/siteData';
import { Reveal } from './Reveal';

export function StickyBar() {
  return (
    <div className="w-full bg-[#faf8f5] border-b border-[#241f1c]/8">
      <div className="max-w-[1240px] mx-auto min-h-[40px] px-4 flex items-center justify-center">
        <Reveal animation="blur" immediate>
          <a
            href={STICKY_BAR.href}
            target="_blank"
            rel="noopener noreferrer"
            className="font-serif text-[12px] leading-[1.3] text-[#1a1a1a] hover:text-[#b2977a] transition-colors text-center block py-2"
          >
            {STICKY_BAR.text}
          </a>
        </Reveal>
      </div>
    </div>
  );
}
