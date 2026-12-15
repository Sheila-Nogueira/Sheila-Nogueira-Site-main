import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { HEADER_NAV, SITE_INFO, type PageRoute } from '../data/siteData';
import { FacebookIcon, InstagramIcon } from './SocialIcons';

interface HeaderProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute, hash?: string) => void;
}

export function Header({ currentRoute, onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (route: PageRoute) => {
    setMobileMenuOpen(false);
    onNavigate(route);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[var(--sn-bg-header)] backdrop-blur-sm border-b border-[var(--sn-border-subtle)]">
      <div className="max-w-[1240px] mx-auto px-4 h-[66px] lg:h-[56px] flex items-center justify-between gap-8">
        {/* Zone 1: Brand Logo */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('/');
          }}
          className="shrink-0 flex items-center focus-visible:outline-2 focus-visible:outline-[var(--sn-hover-link)] rounded-full"
          aria-label="Sheila Nogueira - Página Inicial"
        >
          <img
            src={SITE_INFO.logoUrl}
            alt={SITE_INFO.logoAlt}
            referrerPolicy="no-referrer"
            className="w-[60px] h-[60px] lg:w-[50px] lg:h-[50px] object-contain"
          />
        </a>

        {/* Zone 2: Desktop Navigation Links */}
        <nav
          aria-label="Navegação principal"
          className="hidden lg:flex items-center gap-[40px] ml-auto"
        >
          {HEADER_NAV.map((item) => {
            const isActive = currentRoute === item.route;
            return (
              <a
                key={item.route}
                href={item.route}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.route);
                }}
                className={`text-[14px] leading-[1.5] font-normal whitespace-nowrap shrink-0 transition-colors relative py-1 ${
                  isActive
                    ? 'text-[var(--sn-text-strong)] after:content-[""] after:absolute after:left-0 after:right-0 after:bottom-0 after:h-[1.5px] after:bg-[var(--sn-text-primary)]'
                    : 'text-[var(--sn-text-strong)] hover:text-[var(--sn-hover-link)]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Desktop Social Icons */}
        <div className="hidden lg:flex items-center gap-4 shrink-0 pl-4">
          <a
            href={SITE_INFO.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook Sheila Nogueira"
            className="text-[var(--sn-text-strong)] hover:text-[var(--sn-hover-link)] transition-colors p-1"
          >
            <FacebookIcon className="w-5 h-5" />
          </a>
          <a
            href={SITE_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram Sheila Nogueira"
            className="text-[var(--sn-text-strong)] hover:text-[var(--sn-hover-link)] transition-colors p-1"
          >
            <InstagramIcon className="w-5 h-5" />
          </a>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
          className="lg:hidden p-2 text-[var(--sn-text-primary)] hover:text-[var(--sn-hover-link)] transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Dropdown Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[var(--sn-bg-surface)] border-b border-[var(--sn-border-subtle)] px-6 py-6 shadow-sm">
          <nav className="flex flex-col items-end gap-5" aria-label="Menu mobile">
            {HEADER_NAV.map((item) => {
              const isActive = currentRoute === item.route;
              return (
                <a
                  key={item.route}
                  href={item.route}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.route);
                  }}
                  className={`text-[16px] font-normal py-1 transition-colors ${
                    isActive
                      ? 'text-[var(--sn-text-primary)] underline underline-offset-4'
                      : 'text-[var(--sn-text-secondary)] hover:text-[var(--sn-hover-link)]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <div className="flex items-center gap-5 pt-3 border-t border-[var(--sn-border-subtle)] w-full justify-end">
              <a
                href={SITE_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="text-[var(--sn-text-strong)] hover:text-[var(--sn-hover-link)] p-2"
              >
                <FacebookIcon className="w-5 h-5" />
              </a>
              <a
                href={SITE_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="text-[var(--sn-text-strong)] hover:text-[var(--sn-hover-link)] p-2"
              >
                <InstagramIcon className="w-5 h-5" />
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
