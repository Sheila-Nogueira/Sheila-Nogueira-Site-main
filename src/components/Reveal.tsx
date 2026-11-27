import React, { useEffect, useRef, useState } from 'react';
import type { EntranceAnimation, HoverEffect, LoopEffect } from '../data/siteData';

interface RevealProps {
  children: React.ReactNode;
  animation?: EntranceAnimation;
  delay?: number;
  hover?: HoverEffect;
  hoverBorderGlow?: boolean;
  hoverBorderColor?: string;
  hoverBorderWidth?: number;
  loop?: LoopEffect;
  className?: string;
  as?: 'div' | 'section' | 'article' | 'span' | 'header' | 'footer';
  immediate?: boolean;
}

export function Reveal({
  children,
  animation = 'slide',
  delay = 0.1,
  hover = 'none',
  hoverBorderGlow = false,
  hoverBorderColor,
  hoverBorderWidth,
  loop = 'none',
  className = '',
  as: Tag = 'div',
  immediate = false,
}: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [active, setActive] = useState(animation === 'none');

  useEffect(() => {
    if (animation === 'none') {
      setActive(true);
      return;
    }

    if (immediate) {
      const raf = requestAnimationFrame(() => setActive(true));
      return () => cancelAnimationFrame(raf);
    }

    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(true);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [animation, immediate]);

  const revealClasses =
    animation === 'none'
      ? ''
      : `sn-reveal sn-reveal--${animation}${active ? ' sn-reveal--active' : ''}`;

  const hoverClass = hover !== 'none' ? `sn-hover--${hover}` : '';
  const borderGlowClass = hoverBorderGlow ? 'sn-hover--border-glow' : '';
  const loopClass = loop !== 'none' ? `sn-loop--${loop}` : '';

  const style: React.CSSProperties & Record<string, string | number> = {
    '--sn-delay': `${delay}s`,
  };
  if (hoverBorderColor) {
    style['--sn-hover-border-color'] = hoverBorderColor;
  }
  if (hoverBorderWidth !== undefined) {
    style['--sn-hover-border-width'] = `${hoverBorderWidth}px`;
  }

  return (
    <Tag
      ref={ref as React.RefObject<never>}
      style={style}
      className={[revealClasses, hoverClass, borderGlowClass, loopClass, className]
        .filter(Boolean)
        .join(' ')}
    >
      {children}
    </Tag>
  );
}
