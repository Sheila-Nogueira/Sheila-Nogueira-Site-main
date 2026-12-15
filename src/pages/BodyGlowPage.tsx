import React from 'react';
import { BODY_GLOW_DATA } from '../data/siteData';
import { Reveal } from '../components/Reveal';
import { BodyGlowIcon } from '../components/SocialIcons';

export function BodyGlowPage() {
  const { whatsappHref, hero, howItWorks, results, conditions, maintenance } =
    BODY_GLOW_DATA;

  return (
    <main>
      {/* ====================================================================
          BLOCK 1: HERO WITH PHOTO BACKDROP (uHW7OS)
         ==================================================================== */}
      <section className="relative w-full min-h-[377px] lg:min-h-[394px] flex items-center justify-center overflow-hidden bg-[var(--sn-text-primary)]">
        <img
          src={hero.backgroundImage}
          alt="Protocolo Body Glow — Sheila Nogueira"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/50" />

        <div className="relative z-10 max-w-[878px] mx-auto px-4 py-12 lg:py-14 text-center flex flex-col items-center">
          <Reveal animation="fade" delay={0.1} immediate>
            <span className="text-[13px] leading-[1.5] text-[var(--sn-text-hero-kicker)]">
              {hero.kicker}
            </span>
          </Reveal>

          <Reveal animation="rise" delay={0.1} immediate className="mt-3">
            <h1 className="font-semibold text-[36px] lg:text-[52px] leading-[1.25] lg:leading-[1.2] text-white">
              {hero.headlineBefore}
              <span className="text-[var(--sn-text-hero-accent)]">
                <strong className="font-bold">{hero.headlineAccent}</strong>
              </span>
            </h1>
          </Reveal>

          <Reveal animation="slide" delay={0.1} immediate className="mt-4 max-w-[780px]">
            <p className="text-[16px] leading-[1.65] text-white/95">
              {hero.subtitle}
            </p>
          </Reveal>

          <div className="mt-7">
            <Reveal animation="rise" delay={0.1} hover="lift" loop="pulse" immediate>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center w-[278px] lg:w-[304px] h-[48px] lg:h-[53px] rounded-[8px] bg-[var(--sn-btn-primary-bg)] hover:bg-[var(--sn-btn-bodyglow-hover-bg)] text-[var(--sn-btn-bodyglow-text)] hover:text-white text-[16px] lg:text-[20px] font-medium transition-colors shadow-[var(--sn-shadow-btn)] whitespace-nowrap"
              >
                {hero.ctaLabel}
              </a>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ====================================================================
          BLOCK 2: COMO FUNCIONA — 5 SESSÕES (vbKKyd)
         ==================================================================== */}
      <section className="w-full bg-[var(--sn-bg-alt)]">
        <div className="max-w-[1224px] mx-auto px-4 lg:px-[84px] py-[40px] lg:py-[44px]">
          <div className="text-center lg:text-left mb-8">
            <p className="text-[14px] lg:text-[16px] text-[var(--sn-text-secondary)] sn-text-shimmer sn-text-shimmer--loop">
              {howItWorks.kicker}
            </p>
            <Reveal animation="slide-right" delay={0.1}>
              <h2 className="font-semibold text-[30px] lg:text-[38px] leading-[1.3] text-[var(--sn-text-primary)] mt-2">
                {howItWorks.headline}
              </h2>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7 text-center lg:text-left">
            {howItWorks.steps.map((step) => (
              <div key={step.number} className="space-y-2">
                <span className="text-[14px] text-[var(--sn-text-accent)] tabular-nums block">
                  {step.number}
                </span>
                <h4
                  className={`font-semibold text-[17px] leading-[1.4] text-[var(--sn-text-primary)] ${
                    step.shimmer ? 'sn-text-shimmer' : ''
                  }`}
                >
                  {step.title}
                </h4>
                <p className="text-[13px] leading-[1.55] text-[var(--sn-text-secondary)]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================================
          BLOCK 3: RESULTADOS VISÍVEIS (ilGttm)
         ==================================================================== */}
      <section className="w-full bg-[var(--sn-bg-base)]">
        <div className="max-w-[1224px] mx-auto px-4 lg:px-[84px] py-[40px] lg:py-[48px]">
          <div className="text-center lg:text-left mb-8 lg:mb-10">
            <p className="text-[14px] lg:text-[16px] text-[var(--sn-text-secondary)] sn-text-shimmer sn-text-shimmer--loop">
              {results.kicker}
            </p>
            <h2 className="font-semibold text-[30px] lg:text-[38px] leading-[1.3] text-[var(--sn-text-primary)] mt-2">
              {results.headline}
            </h2>
            <p className="text-[15px] lg:text-[16px] leading-[1.6] text-[var(--sn-text-secondary)] mt-3">
              {results.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {results.cards.map((card) => (
              <Reveal
                key={card.id}
                animation="none"
                hover="lift"
                className="bg-[var(--sn-bg-card-alt)] border border-[var(--sn-border-card)] rounded-[16px] shadow-[var(--sn-shadow-card)] p-6 flex flex-col items-center lg:items-start text-center lg:text-left"
              >
                <BodyGlowIcon name={card.icon} className="w-10 h-10 lg:w-12 lg:h-12 mb-4" />
                <h3 className="font-semibold text-[20px] lg:text-[24px] leading-[1.35] text-[var(--sn-text-primary)]">
                  {card.title}
                </h3>
                <p className="text-[14px] lg:text-[15px] leading-[1.6] text-[var(--sn-text-secondary)] mt-2">
                  {card.description}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================================
          BLOCK 4: CONDIÇÕES ESPECIAIS (gsUGD6)
         ==================================================================== */}
      <section className="w-full bg-[var(--sn-bg-section-highlight)]">
        <div className="max-w-[700px] mx-auto px-4 py-8 lg:py-9 text-center">
          <p className="text-[14px] lg:text-[16px] text-[var(--sn-text-secondary)] sn-text-shimmer sn-text-shimmer--loop">
            {conditions.kicker}
          </p>
          <p className="font-medium text-[20px] lg:text-[24px] leading-[1.4] text-[var(--sn-text-primary)] mt-2">
            {conditions.textBefore}
            <strong className="font-bold">{conditions.textBold}</strong>
            {conditions.textAfter}
          </p>
        </div>
      </section>

      {/* ====================================================================
          BLOCK 5: INDICAÇÕES E MANUTENÇÃO (9mSvCD)
         ==================================================================== */}
      <section className="w-full bg-[var(--sn-bg-surface)]">
        <div className="max-w-[1224px] mx-auto px-4 lg:px-[80px] py-[40px] lg:py-[52px]">
          <div className="text-center lg:text-left mb-8 lg:mb-10">
            <p className="text-[14px] lg:text-[16px] text-[var(--sn-text-secondary)] sn-text-shimmer sn-text-shimmer--loop">
              {maintenance.kicker}
            </p>
            <Reveal animation="slide-left" delay={0.1}>
              <h2 className="font-semibold text-[30px] lg:text-[38px] leading-[1.3] text-[var(--sn-text-primary)] mt-2">
                {maintenance.headline}
              </h2>
            </Reveal>
          </div>

          <div className="space-y-12 lg:space-y-14">
            {/* Row 1: Image Left, Text Right */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
              <div className="lg:col-span-6">
                <Reveal
                  animation="slide-left"
                  loop="float"
                  className="rounded-[20px] overflow-hidden w-full aspect-[328/247] lg:aspect-[526/390] shadow-[var(--sn-shadow-media)]"
                >
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full h-full"
                  >
                    <img
                      src={maintenance.block1.image}
                      alt={maintenance.block1.alt}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </a>
                </Reveal>
              </div>
              <div className="lg:col-span-6 text-center lg:text-left">
                <Reveal animation="slide-right">
                  <h3 className="font-semibold text-[22px] lg:text-[26px] leading-[1.35] text-[var(--sn-text-primary)]">
                    {maintenance.block1.title}
                  </h3>
                  <p className="text-[16px] leading-[1.75] text-[var(--sn-text-secondary)] mt-4 max-w-[433px] mx-auto lg:mx-0">
                    {maintenance.block1.description}
                  </p>
                </Reveal>
              </div>
            </div>

            {/* Row 2: Text Left, Image Right */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
              <div className="lg:col-span-6 text-center lg:text-left flex flex-col items-center lg:items-start">
                <Reveal animation="slide-left">
                  <h3 className="font-semibold text-[22px] lg:text-[26px] leading-[1.35] text-[var(--sn-text-primary)]">
                    {maintenance.block2.title}
                  </h3>
                  <p className="text-[16px] leading-[1.75] text-[var(--sn-text-secondary)] mt-4 max-w-[433px] mx-auto lg:mx-0">
                    {maintenance.block2.description}
                  </p>
                </Reveal>

                {/* Desktop CTA */}
                <Reveal animation="slide" className="hidden lg:block mt-8">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center w-[304px] h-[53px] rounded-[8px] bg-[var(--sn-btn-primary-bg)] hover:bg-[var(--sn-btn-bodyglow-hover-bg)] text-[var(--sn-btn-bodyglow-text)] hover:text-white text-[20px] font-medium transition-colors shadow-[var(--sn-shadow-btn)] whitespace-nowrap"
                  >
                    {maintenance.block2.ctaLabel}
                  </a>
                </Reveal>
              </div>

              <div className="lg:col-span-6 flex justify-center">
                <Reveal
                  animation="slide-right"
                  loop="float"
                  className="rounded-[20px] overflow-hidden w-[291px] sm:w-[360px] lg:w-full aspect-[291/218] lg:aspect-[523/390] shadow-[var(--sn-shadow-media)]"
                >
                  <a
                    href="https://wa.me/5527998533318?text=Ol%C3%A1,%20vim%20do%20Site%20e%20gostaria%20de%20saber%20mais!"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full h-full"
                  >
                    <img
                      src={maintenance.block2.image}
                      alt={maintenance.block2.alt}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </a>
                </Reveal>
              </div>

              {/* Mobile CTA below second photo */}
              <div className="lg:hidden flex justify-center">
                <Reveal animation="slide">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center w-[278px] h-[48px] rounded-[8px] bg-[var(--sn-btn-primary-bg)] hover:bg-[var(--sn-btn-bodyglow-hover-bg)] text-[var(--sn-btn-bodyglow-text)] hover:text-white text-[16px] font-medium transition-colors shadow-[var(--sn-shadow-btn)] whitespace-nowrap"
                  >
                    {maintenance.block2.ctaLabel}
                  </a>
                </Reveal>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
