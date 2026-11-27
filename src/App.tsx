import React, { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { StickyBar } from './components/StickyBar';
import { type PageRoute } from './data/siteData';
import { BodyGlowPage } from './pages/BodyGlowPage';
import { ContatoPage } from './pages/ContatoPage';
import { HomePage } from './pages/HomePage';
import { LaserTimePage } from './pages/LaserTimePage';

function resolveRoute(pathname: string): PageRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/laser-time' || clean === '/lasertime') return '/laser-time';
  if (clean === '/body-glow' || clean === '/bodyglow') return '/body-glow';
  if (clean === '/contato') return '/contato';
  return '/';
}

const PAGE_TITLES: Record<PageRoute, string> = {
  '/': 'Sheila Nogueira - Pós-Operatório e Depilação a Laser | Sheila Nogueira',
  '/laser-time': 'Laser Time | Depilação a Laser LightSheer | Sheila Nogueira',
  '/body-glow': 'Body Glow | Protocolo Corporal em 5 Sessões | Sheila Nogueira',
  '/contato': 'Contato | Agende seu Atendimento | Sheila Nogueira',
};

export default function App() {
  const [route, setRoute] = useState<PageRoute>(() =>
    resolveRoute(window.location.pathname),
  );

  useEffect(() => {
    document.title = PAGE_TITLES[route];
  }, [route]);

  useEffect(() => {
    const onPopState = () => {
      setRoute(resolveRoute(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const handleNavigate = useCallback(
    (nextRoute: PageRoute, hash?: string) => {
      const targetUrl = hash ? `${nextRoute}#${hash}` : nextRoute;
      if (window.location.pathname + window.location.hash !== targetUrl) {
        window.history.pushState({}, '', targetUrl);
      }

      const routeChanged = route !== nextRoute;
      setRoute(nextRoute);

      if (hash) {
        setTimeout(() => {
          const el = document.getElementById(hash);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
          }
        }, routeChanged ? 80 : 0);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [route],
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#faf8f5] text-[#241f1c]">
      <StickyBar />
      <Header currentRoute={route} onNavigate={handleNavigate} />

      <div className="flex-1">
        {route === '/' && <HomePage onNavigate={handleNavigate} />}
        {route === '/laser-time' && <LaserTimePage />}
        {route === '/body-glow' && <BodyGlowPage />}
        {route === '/contato' && <ContatoPage />}
      </div>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
