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

interface PageSeo {
  title: string;
  description: string;
  keywords: string;
  canonical: string;
}

const SITE_ORIGIN = 'https://sheilanogueira.com.br';

const PAGE_SEO: Record<PageRoute, PageSeo> = {
  '/': {
    title: 'Sheila Nogueira – Pós-Operatório e Depilação a Laser | Sheila Nogueira',
    description:
      'Cuidados especializados em pós-operatório, drenagem linfática, depilação a laser e suporte para gestantes com a fisioterapeuta Sheila Nogueira. Cuidado seguro para resultados reais.',
    keywords: 'Depilação a Laser, Pós Operatório, Drenagem Linfática',
    canonical: `${SITE_ORIGIN}/`,
  },
  '/laser-time': {
    title: 'Depilação a Laser | Sheila Nogueira | Laser Time',
    description:
      'Garanta sua vaga para sessões de depilação a laser com tecnologia de ponta e resultados duradouros com a Sheila Nogueira. Agende seu horário do Laser Time via WhatsApp.',
    keywords: 'Depilação a Laser, Laser Day em São Mateus - ES, Laser Time',
    canonical: `${SITE_ORIGIN}/laser-time`,
  },
  '/body-glow': {
    title: 'Protocolo Body Glow | Sheila Nogueira',
    description:
      'Protocolo corporal exclusivo com 5 sessões para cuidar da celulite, definição muscular, detox e drenagem. Agende seu Body Glow pelo WhatsApp.',
    keywords: 'Body-Glow, Body Glow',
    canonical: `${SITE_ORIGIN}/body-glow`,
  },
  '/contato': {
    title: 'Contato | Agende seu Atendimento | Sheila Nogueira',
    description:
      'Fale com Sheila Nogueira, tire suas dúvidas sobre os tratamentos e agende seu atendimento de forma rápida e personalizada pelo WhatsApp.',
    keywords: 'Agende seu atendimento, Contato da Sheila Nogueira São Mateus - ES, Contato',
    canonical: `${SITE_ORIGIN}/contato`,
  },
};

function setMetaTag(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export default function App() {
  const [route, setRoute] = useState<PageRoute>(() =>
    resolveRoute(window.location.pathname),
  );

  useEffect(() => {
    const seo = PAGE_SEO[route];
    document.title = seo.title;
    setMetaTag('name', 'description', seo.description);
    setMetaTag('name', 'keywords', seo.keywords);
    setMetaTag('property', 'og:title', seo.title);
    setMetaTag('property', 'og:description', seo.description);
    setMetaTag('property', 'og:url', seo.canonical);

    let canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', seo.canonical);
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
    <div className="min-h-screen flex flex-col bg-[var(--sn-bg-base)] text-[var(--sn-text-primary)]">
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
