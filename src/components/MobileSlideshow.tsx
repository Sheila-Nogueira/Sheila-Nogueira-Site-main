import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { HOME_DATA, type PageRoute } from '../data/siteData';

interface MobileSlideshowProps {
  onNavigate: (route: PageRoute) => void;
}

export function MobileSlideshow({ onNavigate }: MobileSlideshowProps) {
  const slides = HOME_DATA.mobileSlideshow;
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const goPrev = () => setIndex((prev) => (prev - 1 + slides.length) % slides.length);
  const goNext = () => setIndex((prev) => (prev + 1) % slides.length);

  return (
    <section
      aria-label="Destaques em cartaz"
      className="lg:hidden relative w-full h-[412px] overflow-hidden bg-[var(--sn-bg-section-accent)]"
    >
      {slides.map((slide, idx) => (
        <a
          key={slide.image}
          href={slide.route}
          onClick={(e) => {
            e.preventDefault();
            onNavigate(slide.route);
          }}
          className={`absolute inset-0 transition-opacity duration-500 ${
            idx === index ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
          }`}
        >
          <img
            src={slide.image}
            alt={slide.alt}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </a>
      ))}

      {/* Arrows */}
      <button
        type="button"
        onClick={goPrev}
        aria-label="Slide anterior"
        className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/35 text-white flex items-center justify-center hover:bg-black/55 transition-colors"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        type="button"
        onClick={goNext}
        aria-label="Próximo slide"
        className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/35 text-white flex items-center justify-center hover:bg-black/55 transition-colors"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
        {slides.map((slide, idx) => (
          <button
            key={slide.image}
            type="button"
            onClick={() => setIndex(idx)}
            aria-label={`Ir para slide ${idx + 1}`}
            className={`h-2.5 rounded-full transition-all ${
              idx === index ? 'w-6 bg-white' : 'w-2.5 bg-white/55'
            }`}
          />
        ))}
      </div>
    </section>
  );
}
