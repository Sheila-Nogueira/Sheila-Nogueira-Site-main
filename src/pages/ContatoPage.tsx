import React from 'react';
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
      <section className="w-full bg-[#faf8f5]">
        <div className="max-w-[1224px] mx-auto px-4 lg:px-[103px] py-[40px] lg:py-[48px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 text-center lg:text-left">
              <Reveal animation="fade" delay={0.1} immediate>
                <p className="text-[14px] text-[#241f1c] sn-text-shimmer sn-text-shimmer--loop">
                  {hero.kicker}
                </p>
              </Reveal>
              <Reveal animation="rise" delay={0.1} immediate className="mt-3">
                <h1 className="font-serif text-[40px] lg:text-[56px] leading-[1.25] text-[#241f1c]">
                  {hero.headline}
                </h1>
              </Reveal>
              <Reveal animation="slide" delay={0.1} immediate className="mt-5 max-w-[522px] mx-auto lg:mx-0">
                <p className="text-[16px] leading-[1.75] text-[#241f1c]">
                  {hero.description}
                </p>
              </Reveal>
            </div>

            <div className="lg:col-span-5 flex justify-center lg:justify-center">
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
                  className="inline-flex items-center justify-center w-[210px] lg:w-[297px] h-[48px] lg:h-[53px] rounded-[12px] bg-[#25d366] hover:bg-[#b2977a] text-white text-[16px] lg:text-[18px] transition-colors shadow-[0_4px_16px_rgba(0,0,0,0.12)] whitespace-nowrap"
                >
                  {hero.ctaLabel}
                </a>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          BLOCK 2: SIGA-NOS (zfkZCm)
         ==================================================================== */}
      <section className="w-full bg-white">
        <div className="max-w-[1224px] mx-auto px-4 lg:px-[103px] py-[40px] lg:py-[44px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 text-center lg:text-left">
              <Reveal animation="slide">
                <p className="text-[14px] text-[#241f1c] sn-text-shimmer sn-text-shimmer--loop">
                  {social.kicker}
                </p>
              </Reveal>
              <Reveal animation="slide" delay={0.08}>
                <h2 className="font-serif text-[32px] lg:text-[40px] leading-[1.3] text-[#241f1c] mt-2">
                  {social.headline}
                </h2>
              </Reveal>
            </div>

            <div className="lg:col-span-5 flex items-center justify-center gap-16">
              <Reveal animation="slide">
                <a
                  href={SITE_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram Sheila Nogueira"
                  className="inline-flex items-center justify-center text-[#db64c9] hover:text-[#b2977a] transition-colors p-2 hover:scale-110 duration-200"
                >
                  <InstagramIcon className="w-[45px] h-[45px]" />
                </a>
              </Reveal>

              <Reveal animation="slide" delay={0.12}>
                <a
                  href={SITE_INFO.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook Sheila Nogueira"
                  className="inline-flex items-center justify-center text-[#3b5998] hover:text-[#1a2bde] transition-colors p-2 hover:scale-110 duration-200"
                >
                  <FacebookIcon className="w-[45px] h-[45px]" />
                </a>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          BLOCK 3: LOCAL DE ATENDIMENTO (zYQ62O)
         ==================================================================== */}
      <section className="w-full bg-[rgba(179,152,123,0.62)]">
        <div className="max-w-[1224px] mx-auto px-4 lg:px-0 py-[36px] lg:py-[40px]">
          <div className="lg:pl-[103px] text-center lg:text-left mb-5">
            <Reveal animation="slide">
              <p className="text-[14px] text-[#241f1c] sn-text-shimmer sn-text-shimmer--loop">
                {location.kicker}
              </p>
            </Reveal>
          </div>

          <Reveal
            animation="slide"
            className="w-full h-[200px] lg:h-[384px] rounded-[12px] overflow-hidden shadow-md bg-white"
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
