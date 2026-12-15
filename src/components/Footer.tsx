import React from 'react';
import { FOOTER_NAV, SITE_INFO, type PageRoute } from '../data/siteData';
import { Reveal } from './Reveal';
import { FacebookIcon, InstagramIcon } from './SocialIcons';

interface FooterProps {
  onNavigate: (route: PageRoute, hash?: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const whatsappFooterHref =
    'https://wa.me/5527998533318?text=Ol%C3%A1%2C%20vim%20do%20Site%20e%20gostaria%20de%20saber%20mais!';

  return (
    <footer className="w-full bg-[var(--sn-bg-footer)] text-[var(--sn-text-primary)]">
      <div className="max-w-[1224px] mx-auto px-4 lg:px-[80px] py-[40px] lg:py-[24px]">
        {/* Top hairline bar */}
        <Reveal animation="fade">
          <div className="w-full lg:w-[199px] h-[3px] bg-[var(--sn-accent-bar)] mb-4" />
        </Reveal>

        {/* Top row: Brand + Nav Links + Agendamentos */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-4 items-start">
          {/* Brand Column */}
          <div className="lg:col-span-5 text-center lg:text-left">
            <Reveal animation="fade">
              <h3 className="font-semibold text-[22px] lg:text-[26px] leading-[1.3] text-[var(--sn-text-primary)]">
                {SITE_INFO.brandName}
              </h3>
            </Reveal>
            <Reveal animation="slide" delay={0.12}>
              <p className="text-[14px] lg:text-[13px] leading-[1.4] text-[var(--sn-text-secondary)] mt-2">
                {SITE_INFO.footerSubtitle}
              </p>
            </Reveal>
          </div>

          {/* Navigation + Agendamentos Column */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            {/* Nav links row */}
            <nav
              aria-label="Navegação do rodapé"
              className="grid grid-cols-2 lg:flex lg:flex-wrap lg:justify-between gap-y-3 gap-x-4 text-center"
            >
              {FOOTER_NAV.map((item, idx) => (
                <Reveal
                  key={item.label}
                  animation="slide-left"
                  delay={0.05 * (idx + 1)}
                  className={idx === 0 ? 'col-span-2 lg:col-span-1' : ''}
                >
                  <a
                    href={item.hash ? `${item.route}#${item.hash}` : item.route}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.route, item.hash);
                    }}
                    className="text-[14px] font-medium text-[var(--sn-text-primary)] hover:text-[var(--sn-hover-link)] transition-colors inline-block sn-text-shimmer whitespace-nowrap"
                  >
                    {item.label}
                  </a>
                </Reveal>
              ))}
            </nav>

            {/* Agendamentos info right-aligned on desktop, centered on mobile */}
            <Reveal animation="fade" className="text-center lg:text-right">
              <p className="text-[14px] font-semibold text-[var(--sn-text-primary)] mb-1">
                Agendamentos
              </p>
              <div className="space-y-1 text-[14px] leading-[1.3] text-[var(--sn-text-primary)]">
                <p>
                  <a
                    href={whatsappFooterHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[var(--sn-hover-link)] transition-colors"
                  >
                    WhatsApp: {SITE_INFO.phoneDisplay}
                  </a>
                </p>
                <p>
                  <a
                    href={whatsappFooterHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[var(--sn-hover-link)] transition-colors"
                  >
                    Atendimento com hora marcada!
                  </a>
                </p>
                <p>
                  <a
                    href={whatsappFooterHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[var(--sn-hover-link)] transition-colors"
                  >
                    {SITE_INFO.city}
                  </a>
                </p>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Social Media Icons Row */}
        <div className="mt-8 lg:mt-4 mb-6 grid grid-cols-2 max-w-[640px] mx-auto gap-6 items-center text-center">
          <div className="flex flex-col items-center gap-2">
            <Reveal animation="slide" hover="shine" loop="float">
              <a
                href={SITE_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram Sheila Nogueira"
                className="inline-flex items-center justify-center text-[var(--sn-social-ig)] hover:text-[var(--sn-social-ig-hover)] transition-colors p-1"
              >
                <InstagramIcon className="w-7 h-7" />
              </a>
            </Reveal>
            <Reveal animation="slide">
              <a
                href={SITE_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[14px] leading-[1.3] text-[var(--sn-text-primary)] hover:text-[var(--sn-hover-link)] transition-colors"
              >
                {SITE_INFO.instagramHandle}
              </a>
            </Reveal>
          </div>

          <div className="flex flex-col items-center gap-2">
            <Reveal animation="slide" hover="shine" loop="float">
              <a
                href={SITE_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook Sheila Nogueira"
                className="inline-flex items-center justify-center text-[var(--sn-social-fb)] hover:text-[var(--sn-social-fb-hover)] transition-colors p-1"
              >
                <FacebookIcon className="w-7 h-7" />
              </a>
            </Reveal>
            <Reveal animation="slide">
              <a
                href={SITE_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[14px] leading-[1.3] text-[var(--sn-text-primary)] hover:text-[var(--sn-hover-link)] transition-colors"
              >
                {SITE_INFO.facebookHandle}
              </a>
            </Reveal>
          </div>
        </div>

        {/* Divider line */}
        <Reveal animation="fade">
          <div className="w-full h-[1px] bg-[var(--sn-border-divider)]" />
        </Reveal>

        {/* Bottom Copyright + Agency Logo + Tagline */}
        <div className="pt-4 grid grid-cols-1 lg:grid-cols-3 gap-4 items-center text-center">
          <Reveal animation="fade" className="lg:text-left">
            <p className="text-[13px] font-light leading-[1.5] text-[var(--sn-text-primary)]">
              <a
                href={SITE_INFO.agencyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--sn-hover-link)] transition-colors"
              >
                © {SITE_INFO.copyrightYear} {SITE_INFO.brandName}{' '}
                <span className="text-[var(--sn-text-accent)]">-</span> Todos os direitos reservados.
              </a>
            </p>
          </Reveal>

          <div className="flex justify-center">
            <Reveal animation="slide" hover="grow" loop="wobble">
              <a
                href={SITE_INFO.agencyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block"
              >
                <img
                  src={SITE_INFO.agencyLogoUrl}
                  alt={SITE_INFO.agencyLogoAlt}
                  referrerPolicy="no-referrer"
                  className="h-[75px] w-auto object-contain"
                />
              </a>
            </Reveal>
          </div>

          <Reveal animation="fade" className="lg:text-right">
            <p className="text-[13px] leading-[1.5] text-[var(--sn-text-accent)] tracking-[0.16em]">
              {SITE_INFO.tagline}
            </p>
          </Reveal>
        </div>
      </div>
    </footer>
  );
}
