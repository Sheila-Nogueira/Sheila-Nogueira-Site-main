import React from 'react';
import { MapPin, Phone } from 'lucide-react';
import { CONTATO_DATA, SITE_INFO } from '../data/siteData';
import { Reveal } from '../components/Reveal';
import { FacebookIcon, InstagramIcon } from '../components/SocialIcons';

export function ContatoPage() {
  const { hero, social, location } = CONTATO_DATA;

  return (
    <main id="contact-main">
      {/* ====================================================================
          BLOCK 1: CONECTE-SE (-TeoIw)
         ==================================================================== */}
      <section className="w-full bg-[var(--sn-bg-base)]">
        <div className="max-w-[1224px] mx-auto px-4 lg:px-[103px] py-[40px] lg:py-[48px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 text-center lg:text-left">
              <Reveal animation="fade" delay={0.1} immediate>
                <p className="text-[14px] text-[var(--sn-text-secondary)] sn-text-shimmer sn-text-shimmer--loop">
                  {hero.kicker}
                </p>
              </Reveal>
              <Reveal animation="rise" delay={0.1} immediate className="mt-3">
                <h1 className="font-semibold text-[36px] lg:text-[52px] leading-[1.25] text-[var(--sn-text-primary)]">
                  {hero.headline}
                </h1>
              </Reveal>
              <Reveal animation="slide" delay={0.1} immediate className="mt-5 max-w-[522px] mx-auto lg:mx-0">
                <p className="text-[16px] leading-[1.75] text-[var(--sn-text-secondary)]">
                  {hero.description}
                </p>
              </Reveal>
            </div>

            <div className="lg:col-span-5 flex flex-col items-center justify-center gap-4">
              <Reveal
                animation="slide-right"
                delay={0.1}
                hover="grow"
                loop="wobble"
                immediate
              >
                <a
                  href={hero.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center w-[210px] lg:w-[297px] h-[48px] lg:h-[53px] rounded-[12px] bg-[var(--sn-btn-primary-bg)] hover:bg-[var(--sn-btn-primary-hover-bg)] text-[var(--sn-btn-primary-text)] font-medium text-[15px] lg:text-[18px] transition-colors shadow-[var(--sn-shadow-btn)] whitespace-nowrap"
                >
                  {hero.ctaLabel}
                </a>
              </Reveal>

              <Reveal animation="fade" delay={0.15} immediate>
                <div className="flex flex-col items-center gap-1 text-center">
                  <span className="text-[12px] font-light uppercase tracking-[0.08em] text-[var(--sn-text-secondary)]">
                    Telefone e WhatsApp
                  </span>
                  <a
                    href={hero.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[15px] lg:text-[16px] font-medium text-[var(--sn-text-primary)] hover:text-[var(--sn-hover-link)] transition-colors"
                  >
                    <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{SITE_INFO.phoneDisplay}</span>
                  </a>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          BLOCK 2: SIGA-NOS (zfkZCm)
         ==================================================================== */}
      <section className="w-full bg-[var(--sn-bg-surface)]">
        <div className="max-w-[1224px] mx-auto px-4 lg:px-[103px] py-[40px] lg:py-[44px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 text-center lg:text-left">
              <Reveal animation="slide">
                <p className="text-[14px] text-[var(--sn-text-secondary)] sn-text-shimmer sn-text-shimmer--loop">
                  {social.kicker}
                </p>
              </Reveal>
              <Reveal animation="slide" delay={0.08}>
                <h2 className="font-semibold text-[30px] lg:text-[38px] leading-[1.3] text-[var(--sn-text-primary)] mt-2">
                  {social.headline}
                </h2>
              </Reveal>
            </div>

            <div className="lg:col-span-5 flex flex-wrap items-center justify-center gap-10 lg:gap-14">
              <Reveal animation="slide">
                <a
                  href={SITE_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram Sheila Nogueira"
                  className="group inline-flex flex-col items-center gap-2.5 text-[var(--sn-social-ig)] hover:text-[var(--sn-social-ig-hover)] transition-colors p-2"
                >
                  <InstagramIcon className="w-[45px] h-[45px] transition-transform duration-200 group-hover:scale-110" />
                  <span className="text-[14px] font-medium text-[var(--sn-text-primary)] group-hover:text-[var(--sn-hover-link)] transition-colors">
                    {SITE_INFO.instagramHandle}
                  </span>
                </a>
              </Reveal>

              <Reveal animation="slide" delay={0.12}>
                <a
                  href={SITE_INFO.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook Sheila Nogueira"
                  className="group inline-flex flex-col items-center gap-2.5 text-[var(--sn-social-fb)] hover:text-[var(--sn-social-fb-hover)] transition-colors p-2"
                >
                  <FacebookIcon className="w-[45px] h-[45px] transition-transform duration-200 group-hover:scale-110" />
                  <span className="text-[14px] font-medium text-[var(--sn-text-primary)] group-hover:text-[var(--sn-hover-link)] transition-colors">
                    {SITE_INFO.facebookHandle}
                  </span>
                </a>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          BLOCK 3: LOCAL DE ATENDIMENTO (zYQ62O)
         ==================================================================== */}
      <section className="w-full bg-[var(--sn-bg-section-accent-soft)]">
        <div className="max-w-[1224px] mx-auto px-4 lg:px-0 py-[36px] lg:py-[40px]">
          <div className="lg:px-[103px] text-center lg:text-left mb-5">
            <Reveal animation="slide">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-2">
                <p className="text-[14px] text-[var(--sn-text-secondary)] sn-text-shimmer sn-text-shimmer--loop">
                  {location.kicker}
                </p>
                <p className="inline-flex items-center justify-center lg:justify-end gap-1.5 text-[14px] font-medium text-[var(--sn-text-primary)]">
                  <MapPin className="w-4 h-4 shrink-0 text-[var(--sn-text-secondary)]" aria-hidden="true" />
                  <span>R. Dr. Arlíndo Sodré, 507 - Fátima, São Mateus - ES, 29933-540, Brazil</span>
                </p>
              </div>
            </Reveal>
          </div>

          <Reveal
            animation="slide"
            className="w-full h-[200px] lg:h-[384px] rounded-[12px] overflow-hidden shadow-[var(--sn-shadow-media)] border border-[var(--sn-border-subtle)] bg-[var(--sn-bg-surface)]"
          >
            <iframe
              title="Local de Atendimento Sheila Nogueira - São Mateus ES"
              src={SITE_INFO.googleMapsEmbedContato}
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </Reveal>
        </div>
      </section>
    </main>
  );
}
