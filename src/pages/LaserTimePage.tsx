import React from 'react';
import { LASER_TIME_DATA } from '../data/siteData';
import { Reveal } from '../components/Reveal';

export function LaserTimePage() {
  const { hero, editionBanner, protocol, areas, faq } = LASER_TIME_DATA;

  const scrollToAreas = () => {
    const el = document.getElementById('areas');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <main>
      {/* ====================================================================
          BLOCK 1: HERO (Zzrrgq)
         ==================================================================== */}
      <section className="w-full bg-[#faf8f5]">
        <div className="max-w-[1224px] mx-auto px-4 lg:px-0 py-6 lg:py-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            {/* Desktop Left Image / Mobile Middle Image */}
            <div className="order-2 lg:order-1 lg:col-span-5 flex justify-center lg:justify-start lg:pl-[58px]">
              <Reveal
                animation="slide-left"
                delay={0.1}
                immediate
                className="w-[285px] h-[325px] sm:w-[340px] sm:h-[390px] lg:w-[445px] lg:h-[520px] rounded-[20px] overflow-hidden shadow-md"
              >
                <a
                  href={hero.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full h-full"
                >
                  <img
                    src={hero.image}
                    alt={hero.imageAlt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </a>
              </Reveal>
            </div>

            {/* Desktop Right Copy / Mobile Top Copy */}
            <div className="order-1 lg:order-2 lg:col-span-7 text-center lg:text-left flex flex-col items-center lg:items-start">
              <Reveal animation="fade" delay={0.1} immediate>
                <p className="text-[14px] leading-[1.3] text-[#241f1c] sn-text-shimmer sn-text-shimmer--loop">
                  {hero.kicker}
                </p>
              </Reveal>

              <Reveal animation="rise" delay={0.1} immediate className="mt-4 max-w-[560px]">
                <h1 className="font-serif text-[32px] lg:text-[56px] leading-[1.3] lg:leading-[1.25] text-[#241f1c] sn-text-shimmer sn-text-shimmer--loop">
                  {hero.headlineBefore}
                  <strong className="font-bold">{hero.headlineBold}</strong>
                </h1>
              </Reveal>

              <Reveal animation="slide" delay={0.1} immediate className="mt-4 max-w-[565px]">
                <p className="text-[14px] lg:text-[16px] leading-[1.35] lg:leading-[1.75] text-[#241f1c]">
                  {hero.subtitle}
                </p>
              </Reveal>

              {/* Buttons */}
              <div className="mt-6 lg:mt-8 flex flex-col items-center lg:pl-[114px] gap-4">
                <Reveal
                  animation="rise"
                  delay={0.1}
                  hover="border"
                  hoverBorderGlow
                  hoverBorderColor="rgb(37, 211, 102)"
                  hoverBorderWidth={2}
                  loop="pulse"
                  immediate
                  className="rounded-[8px]"
                >
                  <a
                    href={hero.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center w-[210px] lg:w-[279px] h-[48px] lg:h-[53px] rounded-[8px] border border-[#25d366] bg-[#25d366] hover:bg-[#faf8f5] text-white hover:text-[#25d366] text-[16px] lg:text-[20px] font-normal transition-colors shadow-[0_4px_16px_rgba(0,0,0,0.12)] whitespace-nowrap"
                  >
                    {hero.primaryCta}
                  </a>
                </Reveal>

                <Reveal
                  animation="rise"
                  delay={0.15}
                  hover="lift"
                  loop="pulse"
                  immediate
                  className="hidden lg:block"
                >
                  <button
                    type="button"
                    onClick={scrollToAreas}
                    className="inline-flex items-center justify-center w-[228px] h-[53px] rounded-[8px] bg-[#b2977a] hover:bg-[#4f4b49] text-white text-[14px] transition-colors shadow-[0_4px_16px_rgba(0,0,0,0.12)] cursor-pointer whitespace-nowrap"
                  >
                    {hero.secondaryCta}
                  </button>
                </Reveal>
              </div>
            </div>

            {/* Mobile Secondary Button below Image */}
            <div className="order-3 lg:hidden flex justify-center">
              <Reveal animation="rise" hover="lift" loop="pulse">
                <button
                  type="button"
                  onClick={scrollToAreas}
                  className="inline-flex items-center justify-center w-[210px] h-[48px] rounded-[8px] bg-[#b2977a] hover:bg-[#4f4b49] text-white text-[14px] transition-colors shadow-[0_4px_16px_rgba(0,0,0,0.12)] cursor-pointer whitespace-nowrap"
                >
                  {hero.secondaryCta}
                </button>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          BLOCK 2: PRÓXIMA EDIÇÃO CONFIRMADA (3eo5iP)
         ==================================================================== */}
      <section className="w-full bg-[#b2977a] text-[#faf8f5]">
        <div className="max-w-[1224px] mx-auto px-4 py-6 lg:py-8 text-center">
          <Reveal animation="scale">
            <p className="text-[14px] tracking-wide text-[#faf8f5]/90">
              {editionBanner.kicker}
            </p>
          </Reveal>
          <Reveal animation="slide-right" delay={0.1}>
            <h2 className="font-serif text-[32px] lg:text-[48px] leading-[1.25] text-[#faf8f5] mt-2">
              {editionBanner.dates}
            </h2>
          </Reveal>
          <p className="text-[14px] lg:text-[16px] text-[#faf8f5]/95 mt-2">
            {editionBanner.note}
          </p>
        </div>
      </section>

      {/* ====================================================================
          BLOCK 3: PREPARAÇÃO E PROTOCOLO (6d6xtH)
         ==================================================================== */}
      <section className="w-full bg-[#faf8f5]">
        <div className="max-w-[1224px] mx-auto px-4 lg:px-[44px] py-[40px] lg:py-[48px]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-6 text-center lg:text-left">
              <Reveal animation="slide">
                <p className="text-[14px] text-[#241f1c] sn-text-shimmer sn-text-shimmer--loop">
                  {protocol.kicker}
                </p>
              </Reveal>
              <h2 className="font-serif text-[32px] lg:text-[40px] leading-[1.3] text-[#241f1c] mt-4">
                {protocol.headline}
              </h2>
              <div className="mt-6 space-y-6 text-[16px] leading-[1.75] text-[#241f1c]">
                {protocol.paragraphs.map((parts, idx) => (
                  <p key={idx}>
                    {parts.map((part, pIdx) =>
                      part.bold ? (
                        <strong key={pIdx} className="font-bold">
                          {part.text}
                        </strong>
                      ) : (
                        <React.Fragment key={pIdx}>{part.text}</React.Fragment>
                      ),
                    )}
                  </p>
                ))}
              </div>
            </div>

            {/* Right Image */}
            <div className="lg:col-span-6 flex justify-center lg:justify-end">
              <a
                href={hero.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full max-w-[469px] aspect-[328/384] lg:aspect-[469/549] rounded-[16px] overflow-hidden shadow-md"
              >
                <img
                  src={protocol.image}
                  alt={protocol.imageAlt}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-500"
                />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          BLOCK 4: ÁREAS DE APLICAÇÃO (zWMZlj / #areas)
         ==================================================================== */}
      <section id="areas" className="w-full bg-white scroll-mt-16">
        <div className="max-w-[1224px] mx-auto px-4 lg:px-[103px] py-[40px] lg:py-[48px]">
          <div className="text-center max-w-[606px] mx-auto mb-10">
            <Reveal animation="slide">
              <p className="text-[14px] text-[#241f1c]">{areas.kicker}</p>
            </Reveal>
            <Reveal animation="slide" delay={0.08}>
              <h2 className="font-serif text-[32px] lg:text-[48px] leading-[1.3] text-[#241f1c] mt-2 sn-text-shimmer">
                {areas.headline}
              </h2>
            </Reveal>
            <Reveal animation="slide" delay={0.12}>
              <p className="text-[14px] lg:text-[16px] leading-[1.6] text-[#241f1c]/85 mt-3">
                {areas.subtitle}
              </p>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-16 gap-y-6 text-center lg:text-left">
            {/* Left Column */}
            <div className="space-y-6">
              {areas.leftColumn.map((group) => (
                <Reveal key={group.title} animation="slide">
                  <h3 className="font-serif text-[20px] leading-[1.35] text-[#241f1c]">
                    {group.title}
                  </h3>
                  <p className="text-[15px] leading-[1.6] text-[#241f1c]/80 mt-1">
                    {group.items}
                  </p>
                </Reveal>
              ))}
            </div>

            {/* Right Column */}
            <div className="space-y-6">
              {areas.rightColumn.map((group) => (
                <Reveal key={group.title} animation="slide">
                  <h3 className="font-serif text-[20px] leading-[1.35] text-[#241f1c]">
                    {group.title}
                  </h3>
                  <p className="text-[15px] leading-[1.6] text-[#241f1c]/80 mt-1">
                    {group.items}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          BLOCK 5: PERGUNTAS FREQUENTES (D-v0hD)
         ==================================================================== */}
      <section className="w-full bg-[#faf8f5]">
        <div className="max-w-[1224px] mx-auto px-4 lg:px-[84px] py-[40px] lg:py-[48px]">
          <div className="text-center lg:text-left mb-8 lg:mb-10">
            <p className="text-[14px] text-[#241f1c] sn-text-shimmer sn-text-shimmer--loop">
              {faq.kicker}
            </p>
            <Reveal animation="slide-left" delay={0.1}>
              <h2 className="font-serif text-[32px] lg:text-[40px] leading-[1.3] text-[#241f1c] mt-2">
                {faq.headline}
              </h2>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-center lg:text-left">
            {faq.items.map((item) => (
              <div key={item.number} className="space-y-2">
                <span className="text-[13px] font-medium text-[#b2977a] tabular-nums block">
                  {item.number}
                </span>
                <h4 className="font-serif text-[18px] leading-[1.4] text-[#241f1c] sn-text-shimmer">
                  {item.question}
                </h4>
                <Reveal animation="blur">
                  <p className="text-[13px] lg:text-[14px] leading-[1.55] text-[#241f1c]/85">
                    {item.answer}
                  </p>
                </Reveal>
              </div>
            ))}
          </div>

          <div className="mt-10 flex justify-center">
            <Reveal
              animation="slide"
              hover="border"
              hoverBorderGlow
              hoverBorderColor="rgb(37, 211, 102)"
              hoverBorderWidth={2}
              loop="pulse"
              className="rounded-[8px]"
            >
              <a
                href={hero.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center w-[210px] lg:w-[279px] h-[48px] lg:h-[53px] rounded-[8px] border border-[#25d366] bg-[#25d366] hover:bg-white text-white hover:text-[#25d366] text-[16px] lg:text-[20px] transition-colors shadow-[0_4px_16px_rgba(0,0,0,0.12)] whitespace-nowrap"
              >
                {faq.ctaLabel}
              </a>
            </Reveal>
          </div>
        </div>
      </section>
    </main>
  );
}
