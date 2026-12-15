import React from 'react';
import { HOME_DATA, SITE_INFO, type PageRoute } from '../data/siteData';
import { InstagramFeed } from '../components/InstagramFeed';
import { MobileSlideshow } from '../components/MobileSlideshow';
import { Reveal } from '../components/Reveal';

interface HomePageProps {
  onNavigate: (route: PageRoute, hash?: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const { hero, about, servicesSection, treatments, instagram, bodyGlowFeature, location } =
    HOME_DATA;

  return (
    <main>
      {/* ====================================================================
          BLOCK 1: HERO (BL3J7S)
         ==================================================================== */}
      <section className="w-full bg-[var(--sn-bg-base)]">
        <div className="max-w-[1224px] mx-auto px-4 lg:px-0 py-4 lg:py-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
            {/* Left Copy Column */}
            <div className="lg:col-span-7 lg:pl-[49px] text-center lg:text-left flex flex-col items-center lg:items-start">
              {/* Desktop Kicker */}
              <Reveal animation="slide" delay={0.1} immediate className="hidden lg:block mb-3 lg:pl-[100px]">
                <p className="text-[16px] leading-[1.75] text-[var(--sn-text-secondary)] sn-text-shimmer sn-text-shimmer--loop">
                  {hero.kickerDesktop}
                </p>
              </Reveal>

              {/* Mobile Kicker */}
              <Reveal animation="scale" delay={0.1} immediate className="lg:hidden mb-3">
                <p className="text-[16px] leading-[1.5] text-[var(--sn-text-secondary)] sn-text-shimmer">
                  {hero.kickerMobile}
                </p>
              </Reveal>

              {/* Hero H1 */}
              <Reveal animation="slide-left" delay={0.1} immediate className="max-w-[606px]">
                <h1 className="font-semibold text-[32px] lg:text-[52px] leading-[1.25] lg:leading-[1.2] text-[var(--sn-text-primary)] sn-text-shimmer sn-text-shimmer--loop">
                  {hero.headline}
                </h1>
              </Reveal>

              {/* Subtitle */}
              <Reveal animation="slide" delay={0.1} immediate className="mt-3 lg:mt-4 max-w-[604px]">
                <p className="text-[14px] leading-[1.3] text-[var(--sn-text-secondary)]">
                  {hero.subtitle}
                </p>
              </Reveal>

              {/* Buttons */}
              <div className="mt-6 lg:mt-9 flex flex-col items-center lg:items-center lg:pl-[154px] gap-4 w-full lg:w-auto">
                <Reveal animation="fade" delay={0.1} hover="lift" loop="pulse" immediate>
                  <a
                    href={hero.primaryCta.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center w-[226px] lg:w-[297px] h-[48px] lg:h-[53px] rounded-[8px] bg-[var(--sn-btn-primary-bg)] hover:bg-[var(--sn-btn-primary-hover-bg)] text-[var(--sn-btn-primary-text)] font-medium text-[15px] lg:text-[18px] transition-colors shadow-[var(--sn-shadow-btn)] whitespace-nowrap"
                  >
                    {hero.primaryCta.label}
                  </a>
                </Reveal>

                {/* Secondary CTA: Desktop only (matching mobile.isHidden: true) */}
                <Reveal
                  animation="slide"
                  delay={0.15}
                  hover="lift"
                  loop="pulse"
                  immediate
                  className="hidden lg:block"
                >
                  <button
                    type="button"
                    onClick={() => onNavigate('/', hero.secondaryCta.hash)}
                    className="inline-flex items-center justify-center w-[249px] h-[53px] rounded-[8px] bg-[var(--sn-btn-secondary-bg)] hover:bg-[var(--sn-btn-secondary-hover-bg)] text-[var(--sn-btn-secondary-text)] font-medium text-[15px] transition-colors shadow-[var(--sn-shadow-btn)] cursor-pointer whitespace-nowrap"
                  >
                    {hero.secondaryCta.label}
                  </button>
                </Reveal>
              </div>
            </div>

            {/* Right Portrait Photo */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end lg:pr-[48px]">
              <Reveal
                animation="blur"
                delay={0.1}
                hover="shine"
                immediate
                className="w-[287px] h-[269px] sm:w-[360px] sm:h-[340px] lg:w-[503px] lg:h-[520px] rounded-[10px] overflow-hidden"
              >
                <a
                  href={hero.imageHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full h-full"
                >
                  <img
                    src={hero.image}
                    alt={hero.imageAlt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center"
                  />
                </a>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          BLOCK 2: SOBRE SHEILA NOGUEIRA (zUNLFX)
         ==================================================================== */}
      <section className="w-full bg-[var(--sn-bg-section-warm)]">
        <div className="max-w-[1224px] mx-auto px-4 lg:px-0 py-[40px] lg:py-[32px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            {/* Left Column: Kicker + Headline */}
            <div className="lg:col-span-6 lg:pl-[85px] text-center lg:text-left">
              <Reveal animation="slide" className="lg:pl-[18px]">
                <p className="text-[14px] lg:text-[16px] leading-[1.3] lg:leading-[1.75] text-[var(--sn-text-secondary)]">
                  {about.kicker}
                </p>
              </Reveal>
              <Reveal animation="slide" delay={0.12} className="mt-4 lg:mt-5 max-w-[521px] mx-auto lg:mx-0">
                <h2 className="font-semibold text-[24px] lg:text-[38px] leading-[1.3] text-[var(--sn-text-primary)]">
                  {about.headline}
                </h2>
              </Reveal>
            </div>

            {/* Right Column: Bio Paragraphs */}
            <div className="lg:col-span-6 text-center lg:text-left">
              <Reveal animation="slide" delay={0.15} className="max-w-[566px] mx-auto lg:mx-0 space-y-4">
                {about.paragraphs.map((parts, pIdx) => (
                  <p key={pIdx} className="text-[16px] leading-[1.75] text-[var(--sn-text-primary)]">
                    {parts.map((part, idx) =>
                      part.bold ? (
                        <strong key={idx} className="font-bold">
                          {part.text}
                        </strong>
                      ) : (
                        <React.Fragment key={idx}>{part.text}</React.Fragment>
                      ),
                    )}
                  </p>
                ))}
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          BLOCK 3: NOSSOS TRATAMENTOS (ybkyN5 / #services)
         ==================================================================== */}
      <section id="services" className="w-full bg-[var(--sn-bg-base)] scroll-mt-16">
        <div className="max-w-[1224px] mx-auto px-4 lg:px-0 py-[36px] lg:py-[40px]">
          {/* Section Heading */}
          <div className="lg:px-[84px] text-center lg:text-left mb-8 lg:mb-10">
            <Reveal animation="slide-left" className="lg:pl-[19px]">
              <p className="text-[14px] lg:text-[16px] leading-[1.3] lg:leading-[1.75] text-[var(--sn-text-secondary)] sn-text-shimmer sn-text-shimmer--loop">
                {servicesSection.kicker}
              </p>
            </Reveal>
            <h2 className="font-semibold text-[24px] lg:text-[38px] leading-[1.3] text-[var(--sn-text-primary)] mt-3 lg:mt-2">
              {servicesSection.headline}
            </h2>
            <p className="text-[14px] leading-[1.3] text-[var(--sn-text-secondary)] mt-2">
              {servicesSection.subtitle}
            </p>
          </div>

          {/* 3-Column Desktop / 1-Column Mobile Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-x-[16px] gap-y-10 lg:gap-y-11">
            {treatments.map((item) => {
              const handleCardClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
                if (item.isInternalRoute) {
                  e.preventDefault();
                  onNavigate(item.href as PageRoute);
                }
              };

              const linkProps = item.isInternalRoute
                ? { href: item.href, onClick: handleCardClick }
                : { href: item.href, target: '_blank', rel: 'noopener noreferrer' };

              return (
                <article
                  key={item.id}
                  className={
                    item.hideOnMobile
                      ? 'hidden lg:flex lg:flex-col sn-treatment-card'
                      : 'flex flex-col sn-treatment-card'
                  }
                >
                  {/* Treatment Image */}
                  <Reveal
                    animation={item.animation}
                    hover={item.hover || 'grow'}
                    hoverBorderGlow={item.hoverBorderGlow}
                    hoverBorderColor={item.hoverBorderColor}
                    hoverBorderWidth={item.hoverBorderGlow ? 2 : undefined}
                    className="rounded-[12px] overflow-hidden w-full aspect-[328/246] lg:aspect-[400/258] bg-[var(--sn-bg-placeholder)]"
                  >
                    <a {...linkProps} className="block w-full h-full">
                      <img
                        src={item.image}
                        alt={item.alt}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        style={
                          item.objectPosition
                            ? { objectPosition: item.objectPosition }
                            : undefined
                        }
                        className="w-full h-full object-cover object-center"
                      />
                    </a>
                  </Reveal>

                  {/* Treatment Title */}
                  <Reveal
                    animation={item.animation}
                    className="mt-3 text-center lg:text-left"
                  >
                    <h3
                      className={`font-semibold text-[18px] lg:text-[24px] leading-[1.3] lg:leading-[1.35] text-[var(--sn-text-primary)] ${
                        item.titleShimmer ? 'sn-text-shimmer' : ''
                      }`}
                    >
                      <a
                        {...linkProps}
                        className="hover:text-[var(--sn-hover-link)] transition-colors"
                      >
                        {item.title}
                      </a>
                    </h3>
                  </Reveal>

                  {/* Treatment Description */}
                  <Reveal
                    animation={item.animation}
                    className="mt-1.5 text-center lg:text-left"
                  >
                    <p className="text-[14px] lg:text-[16px] leading-[1.35] lg:leading-[1.75] text-[var(--sn-text-secondary)]">
                      <a {...linkProps} className="hover:opacity-80 transition-opacity">
                        {item.descriptionParts.map((part, idx) =>
                          part.bold ? (
                            <strong key={idx} className="font-bold text-[var(--sn-text-primary)]">
                              {part.text}
                            </strong>
                          ) : (
                            <React.Fragment key={idx}>{part.text}</React.Fragment>
                          ),
                        )}
                      </a>
                    </p>
                  </Reveal>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ====================================================================
          BLOCK 4: NOSSO INSTAGRAM (zDM41h)
         ==================================================================== */}
      <section className="w-full bg-[var(--sn-bg-section-soft)]">
        <div className="max-w-[1224px] mx-auto px-4 lg:px-0 py-[40px] lg:py-[40px]">
          <div className="text-center mb-6 lg:mb-8">
            <Reveal animation="fade">
              <p className="text-[14px] lg:text-[16px] leading-[1.3] lg:leading-[1.75] text-[var(--sn-text-secondary)] sn-text-shimmer sn-text-shimmer--loop">
                {instagram.kicker}
              </p>
            </Reveal>
            <Reveal animation="slide" delay={0.1}>
              <h3 className="font-semibold text-[24px] lg:text-[42px] leading-[1.3] text-[var(--sn-text-strong)] mt-1">
                {instagram.headline}
              </h3>
            </Reveal>
          </div>

          <InstagramFeed />
        </div>
      </section>

      {/* ====================================================================
          BLOCK 5: PROTOCOLO CORPORAL — BODY GLOW (mlggQg / #bodyglow)
         ==================================================================== */}
      <section id="bodyglow" className="w-full bg-[var(--sn-bg-alt)] scroll-mt-16">
        <div className="max-w-[1224px] mx-auto px-4 lg:px-0 py-[40px] lg:py-[32px]">
          {/* Section Header */}
          <div className="lg:px-[84px] text-center lg:text-left mb-6 lg:mb-8">
            <Reveal animation="slide-left">
              <p className="text-[14px] lg:text-[16px] leading-[1.3] lg:leading-[1.75] text-[var(--sn-text-secondary)] sn-text-shimmer sn-text-shimmer--loop">
                {bodyGlowFeature.kicker}
              </p>
            </Reveal>
            <Reveal animation="slide-left" delay={0.1}>
              <h2 className="font-semibold text-[24px] lg:text-[38px] leading-[1.3] text-[var(--sn-text-primary)] mt-2">
                {bodyGlowFeature.headline}
              </h2>
            </Reveal>
          </div>

          {/* 2-Column Content */}
          <div className="lg:px-[80px] grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start">
            {/* Left Feature Image */}
            <div className="lg:col-span-7">
              <Reveal
                animation="slide-left"
                hover="grow"
                className="rounded-[20px] overflow-hidden w-full aspect-[328/264] lg:aspect-[606/505] bg-[var(--sn-bg-placeholder)]"
              >
                <a
                  href={bodyGlowFeature.imageHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full h-full"
                >
                  <img
                    src={bodyGlowFeature.image}
                    alt={bodyGlowFeature.imageAlt}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </a>
              </Reveal>
            </div>

            {/* Right Cards + CTAs */}
            <div className="lg:col-span-5 flex flex-col gap-5 lg:pt-8">
              {/* Card 1 + Saiba Mais! */}
              <Reveal
                animation="slide-right"
                hover="glow"
                hoverBorderColor="var(--sn-hover-border-dark)"
                hoverBorderWidth={2}
                className="bg-[var(--sn-bg-card)] border border-[var(--sn-border-card)] rounded-[16px] shadow-[var(--sn-shadow-card)] p-5 lg:p-7 text-center lg:text-left"
              >
                <a
                  href={bodyGlowFeature.card1Href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-[14px] lg:text-[16px] leading-[1.35] lg:leading-[1.75] text-[var(--sn-text-primary)] sn-text-shimmer"
                >
                  {bodyGlowFeature.card1Text}
                </a>
              </Reveal>

              <div className="flex justify-center lg:justify-start">
                <Reveal animation="slide" hover="grow" loop="pulse">
                  <a
                    href={bodyGlowFeature.card1Href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center w-[226px] h-[48px] rounded-[8px] bg-[var(--sn-btn-muted-bg)] hover:bg-[var(--sn-btn-muted-hover-bg)] text-white font-medium text-[15px] transition-colors shadow-[var(--sn-shadow-btn)] whitespace-nowrap"
                  >
                    {bodyGlowFeature.card1Cta}
                  </a>
                </Reveal>
              </div>

              {/* Card 2 + Converse pelo WhatsApp (Desktop only, matching m.isHidden: true) */}
              <div className="hidden lg:flex flex-col gap-4 mt-4">
                <Reveal
                  animation="slide-right"
                  className="bg-[var(--sn-bg-card)] border border-[var(--sn-border-card)] rounded-[16px] shadow-[var(--sn-shadow-card)] px-5 py-5"
                >
                  <a
                    href={bodyGlowFeature.card2Href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-[14px] leading-[1.35] text-[var(--sn-text-primary)] sn-text-shimmer"
                  >
                    {bodyGlowFeature.card2Text}
                  </a>
                </Reveal>

                <div>
                  <Reveal animation="slide" hover="grow" loop="pulse">
                    <a
                      href={bodyGlowFeature.card2Href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center w-[226px] h-[48px] rounded-[8px] bg-[var(--sn-btn-secondary-bg)] hover:bg-[var(--sn-btn-primary-hover-bg)] text-white font-medium text-[15px] transition-colors shadow-[var(--sn-shadow-btn)] whitespace-nowrap"
                    >
                      {bodyGlowFeature.card2Cta}
                    </a>
                  </Reveal>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          BLOCK 6: ONDE ATENDEMOS / MAPA (z91IgL)
         ==================================================================== */}
      <section className="w-full bg-[var(--sn-bg-surface)]">
        <div className="max-w-[1224px] mx-auto px-4 lg:px-0 py-[40px] lg:py-[32px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            {/* Left Copy Column */}
            <div className="lg:col-span-5 text-center flex flex-col items-center">
              <Reveal animation="slide-left">
                <p className="text-[14px] lg:text-[16px] leading-[1.3] lg:leading-[1.75] text-[var(--sn-text-secondary)] sn-text-shimmer sn-text-shimmer--loop">
                  {location.kicker}
                </p>
              </Reveal>
              <Reveal animation="slide-left" delay={0.1}>
                <h3 className="font-semibold text-[24px] lg:text-[42px] leading-[1.3] text-[var(--sn-text-strong)] mt-2">
                  {location.headline}
                </h3>
              </Reveal>
              <Reveal animation="slide-left" delay={0.15} className="mt-3 max-w-[540px] space-y-2.5">
                <p className="text-[14px] lg:text-[16px] leading-[1.4] lg:leading-[1.75] text-[var(--sn-text-primary)]">
                  Para garantir qualidade e segurança em cada detalhe, Sheila Nogueira realiza
                  seus atendimentos na <em className="italic">{SITE_INFO.clinicName}</em>.
                </p>
                <p className="text-[14px] lg:text-[16px] leading-[1.4] lg:leading-[1.75] text-[var(--sn-text-primary)]">
                  Localizada na <strong className="font-bold">{SITE_INFO.address}</strong>, a
                  clínica complementa a experiência com um ambiente moderno e acolhedor.
                </p>
              </Reveal>

              {/* Desktop CTA stays under text; mobile CTA renders after map */}
              <div className="hidden lg:block mt-8">
                <Reveal
                  animation="slide"
                  hover="border"
                  hoverBorderGlow
                  hoverBorderColor="var(--sn-hover-border-primary)"
                  hoverBorderWidth={1}
                  loop="float"
                  className="rounded-[8px]"
                >
                  <a
                    href={location.ctaHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center w-[297px] h-[53px] rounded-[8px] border-2 border-[var(--sn-btn-primary-border)] bg-[var(--sn-btn-primary-bg)] hover:bg-[var(--sn-btn-primary-hover-bg)] text-[var(--sn-btn-primary-text)] font-medium text-[18px] transition-colors shadow-[var(--sn-shadow-btn)] whitespace-nowrap"
                  >
                    {location.ctaLabel}
                  </a>
                </Reveal>
              </div>
            </div>

            {/* Right Google Maps Column */}
            <div className="lg:col-span-7">
              <Reveal
                animation="slide-right"
                hover="grow"
                loop="float"
                className="w-full h-[240px] lg:h-[376px] rounded-[12px] overflow-hidden shadow-[var(--sn-shadow-media)] border border-[var(--sn-border-subtle)]"
              >
                <iframe
                  title="Localização Sheila Nogueira - Clínica Ômega, São Mateus ES"
                  src={SITE_INFO.googleMapsEmbedHome}
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </Reveal>
            </div>

            {/* Mobile CTA below map */}
            <div className="lg:hidden flex justify-center pt-2">
              <Reveal
                animation="slide"
                hover="border"
                hoverBorderGlow
                hoverBorderColor="var(--sn-hover-border-primary)"
                hoverBorderWidth={1}
                loop="float"
                className="rounded-[8px]"
              >
                <a
                  href={location.ctaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center w-[226px] h-[48px] rounded-[8px] border-2 border-[var(--sn-btn-primary-border)] bg-[var(--sn-btn-primary-bg)] hover:bg-[var(--sn-btn-primary-hover-bg)] text-[var(--sn-btn-primary-text)] font-medium text-[15px] transition-colors shadow-[var(--sn-shadow-btn)] whitespace-nowrap"
                >
                  {location.ctaLabel}
                </a>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          BLOCK 7: MOBILE-ONLY PROMO SLIDESHOW (zY2jCi)
         ==================================================================== */}
      <MobileSlideshow onNavigate={(route) => onNavigate(route)} />
    </main>
  );
}
