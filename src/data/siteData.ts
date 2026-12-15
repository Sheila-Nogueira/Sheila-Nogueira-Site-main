import bodyGlowHeroBg from '../assets/images/body_glow_hero_bg_1795457634765.jpg';

export type PageRoute = '/' | '/laser-time' | '/body-glow' | '/contato';

export type EntranceAnimation =
  | 'fade'
  | 'slide'
  | 'slide-left'
  | 'slide-right'
  | 'rise'
  | 'scale'
  | 'blur'
  | 'none';

export type HoverEffect = 'lift' | 'grow' | 'glow' | 'shine' | 'border' | 'none';
export type LoopEffect = 'float' | 'pulse' | 'wobble' | 'none';

export interface TreatmentItem {
  id: string;
  title: string;
  descriptionParts: Array<{ text: string; bold?: boolean }>;
  image: string;
  alt: string;
  href: string;
  isInternalRoute?: boolean;
  objectPosition?: string;
  animation: EntranceAnimation;
  hover?: HoverEffect;
  hoverBorderGlow?: boolean;
  hoverBorderColor?: string;
  hideOnMobile?: boolean;
  titleShimmer?: boolean;
}

export const SITE_INFO = {
  brandName: 'Sheila Nogueira – Estética e Bem-Estar',
  shortName: 'Sheila Nogueira',
  tagline: 'Estética Corporal & Pós-Operatório',
  footerSubtitle:
    'Protocolos corporais exclusivos e acompanhamento pós-operatório humanizado.',
  phoneDisplay: '+55 27 99853-3318',
  whatsappBase: 'https://wa.me/5527998533318',
  city: 'São Mateus - ES',
  clinicName: 'Clínica Ômega, segundo piso',
  address: 'Rua Dr. Arlindo Sodré, 507 — Fátima, São Mateus – ES',
  instagramHandle: '@sheilaednogueira',
  instagramUrl: 'https://www.instagram.com/sheilaednogueira/',
  facebookHandle: '@sheilaednogueira',
  facebookUrl: 'https://www.facebook.com/sheilaednogueira/',
  logoUrl: '/images/logo-redonda-sem-fundo-sheila-nogueira3-Io1lMowT75kuUtK2.webp',
  logoAlt: 'Sheila Nogueira Pós Operatório e Depilação a Laser em São Mateus - ES',
  agencyLogoUrl: '/images/logo-agaancia-kolmme-branca-GLEwaMWzHpjSRlrY.png',
  agencyLogoAlt: 'Feito e cuidado por Agência Kolmme!',
  agencyUrl: 'https://kolmme.com.br/',
  copyrightYear: '2025-2027',
  googleMapsEmbedHome:
    'https://maps.google.com/maps?q=Sheila%20nogueira%20P%C3%B3s%20operatorio%20e%20depila%C3%A7%C3%A3o%20a%20Laser%20em%20S%C3%A3o%20Mateus%20-%20ES&t=m&z=13&ie=UTF8&output=embed',
  googleMapsEmbedContato:
    'https://maps.google.com/maps?q=Sheila%20Nogueira%20P%C3%B3-Operat%C3%B3rio%20e%20depila%C3%A7ao%20a%20Laser%20em%20S%C3%A3o%20Mateus-ES&t=m&z=13&ie=UTF8&output=embed',
};

export const STICKY_BAR = {
  text: 'Laser Time - 11 e 12 de Janeiro | AGENDAR!',
  href: 'https://wa.me/5527998533318?text=Ol%C3%A1,%20vim%20do%20Site%20e%20gostaria%20de%20saber%20mais%20sobre%20o%20Laser%20Time!',
};

export const HEADER_NAV: Array<{ label: string; route: PageRoute }> = [
  { label: 'Página Inicial', route: '/' },
  { label: 'Laser Time', route: '/laser-time' },
  { label: 'Body Glow', route: '/body-glow' },
];

export const FOOTER_NAV: Array<{
  label: string;
  route: PageRoute;
  hash?: string;
}> = [
  { label: 'Início', route: '/' },
  { label: 'Tratamentos', route: '/', hash: 'services' },
  { label: 'Laser Time', route: '/laser-time' },
  { label: 'Body Glow', route: '/body-glow' },
  { label: 'Contato', route: '/contato' },
];

export const HOME_DATA = {
  hero: {
    kickerDesktop: 'Sheila Nogueira • Estética e Bem-Estar | São Mateus - ES',
    kickerMobile: 'Sheila Nogueira • Estética e Bem-Estar',
    headline: 'Seu cuidado merece experiência, atenção e segurança.',
    subtitle:
      'Fisioterapia especializada, estética e cuidado individualizado em cada fase da sua jornada.',
    primaryCta: {
      label: 'Agendar pelo WhatsApp',
      href: 'https://api.whatsapp.com/send/?phone=5527998533318&text=Ol%C3%A1%2C+vim+do+Site+e+gostaria+de+saber+mais%21',
    },
    secondaryCta: {
      label: 'Conhecer Tratamentos',
      hash: 'services',
    },
    image: '/images/sheilnogueira-xtLW9jPdK9neZ8C4.jpg',
    imageAlt: 'Sheila Nogueira Pós-Operatório e Depilação a Laser em São Mateus - ES',
    imageHref:
      'https://wa.me/5527998533318?text=Ol%C3%A1,%20vim%20do%20Site%20e%20gostaria%20de%20saber%20mais%20sobre%20o%20Laser%20Time!',
  },
  about: {
    kicker: 'Sobre Sheila Nogueira',
    headline:
      '16 anos de experiência dedicados ao cuidado, à saúde e ao bem-estar.',
    paragraphs: [
      [
        { text: 'Em São Mateus – ES', bold: true },
        { text: ', Sheila Nogueira reúne ' },
        { text: '16 anos de experiência profissional', bold: true },
        { text: ', dedicados ao cuidado, à saúde e ao bem-estar.' },
      ],
      [
        { text: 'Cada atendimento começa entendendo suas necessidades. Com formação em ' },
        { text: 'Fisioterapia', bold: true },
        { text: ', Sheila Nogueira trabalha com ' },
        {
          text: 'estética facial e corporal, depilação, massagens e cuidados pós-operatórios',
          bold: true,
        },
        { text: ', oferecendo uma experiência individualizada, acolhedora e responsável.' },
      ],
      [
        {
          text: 'Cada protocolo é pensado de forma personalizada, respeitando as características e os objetivos de cada pessoa.',
        },
      ],
    ],
  },
  servicesSection: {
    kicker: 'Nossos Tratamentos',
    headline: 'Tratamentos para sua pele, corpo e bem-estar',
    subtitle:
      'Descubra os principais pilares da Sheila Nogueira, desenhados para o seu refinamento corporal e recuperação.',
  },
  treatments: [
    {
      id: 'pos-operatorio',
      title: 'Pós-Operatório',
      descriptionParts: [
        { text: 'Acompanhamento pós-operatório personalizado para auxiliar em uma ' },
        { text: 'recuperação mais confortável e segura', bold: true },
        { text: '.' },
      ],
      image: '/images/pos-operatorio-5s8j2RIUrgRp4iV6.webp',
      alt: 'Pós-Operatório em São Mateus-ES com Sheila Nogueira',
      href: 'https://wa.me/5527998533318?text=Ol%C3%A1,+vim+do+Site+e+gostaria+de+saber+mais+sobre+o+P%C3%B3s-Operat%C3%B3rio.',
      objectPosition: '50% 50%',
      animation: 'slide-left',
      hover: 'grow',
      hoverBorderGlow: true,
      hoverBorderColor: 'var(--sn-hover-border-card)',
    },
    {
      id: 'laser-time',
      title: 'Epilação a Laser | Laser Time',
      descriptionParts: [
        { text: 'Tecnologia ' },
        { text: 'LightSheer', bold: true },
        {
          text: ' para uma epilação a laser precisa e eficiente, promovendo a ',
        },
        { text: 'redução progressiva dos pelos', bold: true },
        { text: ' em edições mensais' },
      ],
      image: '/images/lesaar-time-lightsheer-1pjjkJ6PoAkEpdVi.webp',
      alt: 'Epilação a Laser LightSheer em São Mateus - ES com Sheila Nogueira',
      href: 'https://wa.me/5527998533318?text=Ol%C3%A1,%20vim%20do%20Site%20e%20gostaria%20de%20saber%20mais%20sobre%20o%20Laser%20Time!',
      animation: 'rise',
      hover: 'grow',
      titleShimmer: true,
    },
    {
      id: 'limpeza-de-pele',
      title: 'Limpeza de Pele',
      descriptionParts: [
        {
          text: 'Cuidado facial para limpeza profunda, renovação e manutenção da saúde e aparência da pele.',
        },
      ],
      image: '/images/limpeza-de-pele-Ymgkw6nGo2X4FqeP.webp',
      alt: 'Limpeza de Pele em São Mateus - ES com Sheila Nogueira',
      href: 'https://wa.me/5527998533318?text=Ol%C3%A1,+vim+do+Site+e+gostaria+de+saber+mais+sobre+a+Limpeza+de+Pele.',
      objectPosition: '50% 70%',
      animation: 'slide-right',
      hover: 'grow',
    },
    {
      id: 'cuidados-gestantes',
      title: 'Cuidados para Gestantes',
      descriptionParts: [
        { text: 'Cuidados especializados durante e após a gestação, com aplicação de ' },
        { text: 'Taping', bold: true },
        { text: ', laserterapia e técnicas de ' },
        { text: 'reestruturação abdominal', bold: true },
        { text: ', respeitando as necessidades de cada fase.' },
      ],
      image: '/images/cuidados-com-gestantes-sheila-nogueira-jX96eHpS73hA4Ple.webp',
      alt: 'Cuidados para Gestantes e Pós Parto em São Mateus - ES com Sheila Nogueira',
      href: 'https://wa.me/5527998533318?text=Ol%C3%A1,+vim+do+Site+e+gostaria+de+saber+mais+sobre+os+atendimentos+para+gestantes.',
      objectPosition: '50% 85%',
      animation: 'slide-left',
      hover: 'grow',
    },
    {
      id: 'depilacao-cera',
      title: 'Depilação a Cera',
      descriptionParts: [
        { text: 'Técnica de remoção dos pelos ' },
        { text: 'pela raiz', bold: true },
        { text: ', proporcionando uma pele mais lisa e macia, com resultados duradouros' },
      ],
      image: '/images/depilacao-a-cera-bFAzU343yi7GDrbe.webp',
      alt: 'Depilação a Cera em São Mateus-ES com Sheila Nogueira',
      href: 'https://wa.me/5527998533318?text=Ol%C3%A1,+vim+do+Site+e+gostaria+de+saber+mais+sobre+a+Depila%C3%A7%C3%A3o+com+Cera.',
      animation: 'rise',
      hover: 'grow',
    },
    {
      id: 'massagem-relaxante',
      title: 'Massagem Relaxante',
      descriptionParts: [
        {
          text: 'Técnicas de massagem voltadas ao relaxamento, alívio das tensões musculares e ',
        },
        { text: 'redução do estresse físico e mental', bold: true },
        { text: '.' },
      ],
      image: '/images/massagem-relaxante-com-sheila-nogueira-em-sao-mateus-9t4b0B80yizUK2TJ.webp',
      alt: 'Massagem Relaxante em São Mateus-ES com Sheila Nogueira',
      href: 'https://wa.me/5527998533318?text=Ol%C3%A1,+vim+do+Site+e+gostaria+de+saber+mais+sobre+a+Massagem+Relaxante.',
      animation: 'slide-right',
      hover: 'grow',
    },
    {
      id: 'massagem-modeladora',
      title: 'Massagem Modeladora',
      descriptionParts: [
        { text: 'Técnicas manuais direcionadas ao ' },
        { text: 'contorno corporal', bold: true },
        { text: ' e à ' },
        { text: 'redução de celulite', bold: true },
        { text: '.' },
      ],
      image: '/images/massagem-modeladora-com-sheila-nogueira-em-sao-mateus-es-ZZwACXUsJgjmMT5s.webp',
      alt: 'Massagem Modeladora em São Mateus - ES com Sheila Nogueira',
      href: 'https://wa.me/5527998533318?text=Ol%C3%A1,+vim+do+Site+e+gostaria+de+saber+mais+sobre+a+Massagem+Modeladora.',
      animation: 'slide-left',
      hover: 'grow',
    },
    {
      id: 'liberacao-miofascial',
      title: 'Liberação Miofascial',
      descriptionParts: [
        { text: 'Técnicas direcionadas para ' },
        { text: 'aliviar tensões musculares', bold: true },
        { text: ', reduzir dores e ' },
        { text: 'melhorar a mobilidade corporal', bold: true },
        { text: '.' },
      ],
      image: '/images/liberacao-miofacial-Rbyd4CJIjMSyHhlF.webp',
      alt: 'Liberação Miofascial em São Mateus - ES com Sheila Nogueira',
      href: 'https://wa.me/5527998533318?text=Ol%C3%A1,+vim+do+Site+e+gostaria+de+saber+mais+sobre+a+Libera%C3%A7%C3%A3o+Miofascial.',
      animation: 'rise',
      hover: 'grow',
    },
    {
      id: 'drenagem-linfatica',
      title: 'Drenagem linfática',
      descriptionParts: [
        { text: 'Técnica manual que auxilia na ' },
        { text: 'redução do inchaço', bold: true },
        {
          text: ', na eliminação do excesso de líquidos e na melhora da circulação linfática.',
        },
      ],
      image: '/images/drenagem-linfatica-2-pXmDo31VEVHmUi8T.webp',
      alt: 'Drenagem Linfática em São Mateus - ES com Sheila Nogueira',
      href: 'https://wa.me/5527998533318?text=Ol%C3%A1,+vim+do+Site+e+gostaria+de+saber+mais+sobre+a+Drenagem+Linf%C3%A1tica.',
      animation: 'slide-right',
      hover: 'grow',
    },
    {
      id: 'desintoxicacao-invel',
      title: 'Desintoxicação Com Invel',
      descriptionParts: [
        { text: 'Protocolo de desintoxicação associado à tecnologia Invel, com foco na ' },
        { text: 'redução do inchaço', bold: true },
        { text: ', da retenção de líquidos e na ' },
        { text: 'melhora do contorno corporal', bold: true },
        { text: '.' },
      ],
      image: '/images/desintoxicacao-com-invel-GzMQAK4QZJ6TWJYS.webp',
      alt: 'Desintoxicação com Invel em São Mateus - ES com Sheila Nogueira',
      href: 'https://wa.me/5527998533318?text=Ol%C3%A1,+vim+do+Site+e+gostaria+de+saber+mais+sobre+a+Massagem+Com+Invel.',
      objectPosition: '50% 100%',
      animation: 'slide-left',
      hover: 'grow',
    },
    {
      id: 'massagem-bioeletroquantica',
      title: 'Massagem Bioeletroquântica',
      descriptionParts: [
        {
          text: 'Protocolo avançado de eletroestimulação manual. Combina o poder das microcorrentes com massagem localizada para ',
        },
        { text: 'esculpir o contorno do corpo', bold: true },
        { text: ', firmar os tecidos e ' },
        { text: 'reduzir a celulite', bold: true },
        { text: '.' },
      ],
      image: '/images/massagem-bioeletricoquantico-VczMctKDvKrjYXzl.webp',
      alt: 'Massagem Bioeletroquântica em São Mateus - ES com Sheila Nogueira',
      href: 'https://wa.me/5527998533318?text=Ol%C3%A1,+vim+do+Site+e+gostaria+de+saber+mais+sobre+a+Massagem+Bioeletroqu%C3%A2ntica.',
      objectPosition: '50% 100%',
      animation: 'rise',
      hover: 'grow',
    },
    {
      id: 'protocolo-body-glow',
      title: 'Protocolo Body Glow',
      descriptionParts: [
        { text: 'Protocolo corporal de 5 sessões para ' },
        { text: 'redução da aparência da celulite', bold: true },
        {
          text: ', definição muscular, diminuição do inchaço e refinamento do contorno corporal.',
        },
      ],
      image: '/images/body-glow2-xH3iFa7Qx2s0KlfX.webp',
      alt: 'Protocolo Body Glow em São Mateus - ES com Sheila Nogueira',
      href: '/body-glow',
      isInternalRoute: true,
      animation: 'slide-right',
      hover: 'grow',
      hideOnMobile: true,
    },
  ] as TreatmentItem[],
  instagram: {
    kicker: 'Nosso Instagram',
    headline: 'Nossas ultimas postagens',
    posts: [
      {
        id: '18100830656109860',
        image: '/images/ig-post-1.jpg',
        caption:
          '💎 DIAMOND NOVEMBER | O seu momento de brilhar. Em meio à correria dos dias, existe algo que merece sua atenção: você.',
        url: 'https://www.instagram.com/p/Df2nE33Cae3/',
        isVideo: false,
      },
      {
        id: '18139772041642611',
        image: '/images/ig-post-2.jpg',
        caption:
          '🚨✨ ÚLTIMA CHAMADA DO LASER TIME EM 2026! 📅 04, 05 e 07 de dezembro. Garanta seu horário e encerre o ano investindo em você!',
        url: 'https://www.instagram.com/p/DfsKjB2CDdH/',
        isVideo: false,
      },
      {
        id: '17893341738618895',
        image: '/images/ig-post-3.jpg',
        caption:
          '“Quando você melhora a vida de alguém através do seu trabalho, é impossível a sua vida não melhora também!” ✨',
        url: 'https://www.instagram.com/reel/DfmeQ2ECaQA/',
        isVideo: true,
      },
      {
        id: '18058638644808300',
        image: '/images/ig-post-4.jpg',
        caption:
          '💎 GRUPO VIP | PASSAPORTE PARA LIBERDADE ✈️ Tenha acesso a novidades, condições especiais e surpresas em depilação a laser.',
        url: 'https://www.instagram.com/p/Dfafr5qC-YP/',
        isVideo: false,
      },
    ],
  },
  bodyGlowFeature: {
    kicker: 'Protocolo Corporal',
    headline: 'Body Glow: cuidado que vai além da estética',
    image: '/images/sheila-body-glow-1350-1080-webp-dj7wX20JgxMT0lS1.webp',
    imageAlt: 'Protocolo de redução de celulite em São Mateus - ES com Sheila Nogueira',
    imageHref:
      'https://wa.me/5527998533318?text=Ol%C3%A1,%20vim%20do%20Site%20e%20gostaria%20de%20saber%20mais%20sobre%20o%20Protocolo%20Body%20Glow!',
    card1Text:
      'Um protocolo de 5 sessões pensado para reduzir a aparência da celulite, diminuir o inchaço e refinar o contorno corporal, combinando cuidados específicos para cada etapa.',
    card1Cta: 'Saiba Mais!',
    card1Href:
      'https://wa.me/5527998533318?text=Ol%C3%A1,%20vim%20do%20Site%20e%20gostaria%20de%20saber%20mais%20sobre%20o%20protocolo%20Body%20Glow!',
    card2Text:
      'Converse com nossa equipe e entenda como o protocolo pode ser personalizado para você.',
    card2Cta: 'Converse pelo WhatsApp',
    card2Href:
      'https://wa.me/5527998533318?text=Ol%C3%A1,%20vim%20do%20Site%20e%20gostaria%20de%20saber%20mais%20sobre%20o%20Protocolo%20Body%20Glow!',
  },
  location: {
    kicker: 'Nossa Localização',
    headline: 'Onde Atendemos',
    ctaLabel: 'Agendar pelo WhatsApp',
    ctaHref:
      'https://wa.me/5527998533318?text=Ol%C3%A1,%20vim%20do%20Site%20e%20gostaria%20de%20saber%20mais!',
  },
  mobileSlideshow: [
    {
      image: '/images/body-glow-webp-0JmR7NwoQ0oGRwEY.webp',
      alt: 'Protocolo Body Glow — Sheila Nogueira',
      route: '/body-glow' as PageRoute,
    },
    {
      image: '/images/laser-time-jan.png',
      alt: 'Laser Time — Epilação a Laser com tecnologia LightSheer',
      route: '/laser-time' as PageRoute,
    },
  ],
};

export const LASER_TIME_DATA = {
  hero: {
    kicker: 'Edição Especial',
    headlineBefore: 'Laser Time: Pele Suave e ',
    headlineBold: 'Cuidado Humanizado',
    subtitle:
      'Garanta sua vaga para sessões de epilação a laser com tecnologia de ponta e resultados duradouros. Agende seu horário exclusivo via WhatsApp.',
    image: '/images/laser-time-jan.png',
    imageAlt: 'Laser Time - Epilação a Laser LightSheer em São Mateus - ES',
    whatsappHref:
      'https://wa.me/5527998533318?text=Ol%C3%A1,%20vim%20do%20Site%20e%20gostaria%20de%20saber%20mais%20sobre%20o%20Laser%20Time!',
    primaryCta: 'Agendar no WhatsApp',
    secondaryCta: 'Áreas de aplicação',
  },
  editionBanner: {
    kicker: 'Próxima Edição Confirmada',
    dates: '11 e 12 de Janeiro',
    note: 'No nosso consultório, com agenda limitada!',
  },
  protocol: {
    kicker: 'Preparação e Protocolo',
    headline: 'Tecnologia e Conforto em Cada Sessão',
    image: '/images/lesaar-time-lightsheer-1pjjkJ6PoAkEpdVi.webp',
    imageAlt: 'Tecnologia LightSheer para Epilação a Laser - Sheila Nogueira',
    paragraphs: [
      [
        { text: 'O Laser Time utiliza a tecnologia ' },
        { text: 'LightSheer', bold: true },
        {
          text: ', desenvolvida para proporcionar uma epilação a laser precisa e eficiente, promovendo a ',
        },
        {
          text: 'redução progressiva dos pelos e auxiliando na diminuição da foliculite associada aos pelos encravados',
          bold: true,
        },
        {
          text: '. Cada sessão é personalizada conforme as características da sua pele e suas necessidades, priorizando segurança e eficácia.',
        },
      ],
      [
        {
          text: 'Oferecemos orientações detalhadas para os cuidados antes e depois de cada sessão, garantindo um ',
        },
        { text: 'acompanhamento individualizado', bold: true },
        { text: ' e contribuindo para melhores resultados ao longo do tratamento.' },
      ],
    ],
  },
  areas: {
    kicker: 'Áreas de aplicação',
    headline: 'Áreas de Aplicação',
    subtitle:
      'O Laser Time oferece depilação a laser para diferentes regiões do rosto e do corpo, com atendimento personalizado de acordo com cada área e necessidade.',
    leftColumn: [
      {
        title: 'Rosto e Barba',
        items: 'Rosto • Buço • Barba • Contorno de Barba',
      },
      {
        title: 'Braços e Ombros',
        items: 'Braços • Ombros • Axilas',
      },
      {
        title: 'Região Íntima',
        items: 'Virilha',
      },
    ],
    rightColumn: [
      {
        title: 'Tronco',
        items: 'Peito • Costas • Abdômen • Linha Alba',
      },
      {
        title: 'Pernas',
        items: 'Coxas • Meia Perna (Canela)',
      },
      {
        title: 'Combos Promocionais',
        items: 'Axilas + Barba • Axilas + Contorno de Barba • Axilas + Virilha',
      },
    ],
  },
  faq: {
    kicker: 'Perguntas Frequentes',
    headline: 'Suas Dúvidas, Nossas Respostas',
    items: [
      {
        number: '01',
        question: 'Como me preparar?',
        answer:
          'Evite exposição solar intensa e não use métodos que arranquem o pelo pela raiz (cera, pinça) seguindo o período de preparo orientado pela Sheila.',
      },
      {
        number: '02',
        question: 'Qual o intervalo entre sessões?',
        answer:
          'O intervalo varia conforme a região tratada e o ciclo de crescimento dos pelos.',
      },
      {
        number: '03',
        question: 'É seguro para todos os tipos de pele?',
        answer:
          'Sim, a tecnologia LightSheer permite atender diferentes fototipos, com avaliação prévia e parâmetros ajustados às características de cada pele.',
      },
      {
        number: '04',
        question: 'O Laser Time também atende homens?',
        answer:
          'Sim! Oferecemos depilação a laser masculina em regiões como barba, peito, costas, axilas, abdômen, braços e pernas.',
      },
    ],
    ctaLabel: 'Agendar no WhatsApp',
  },
};

export const BODY_GLOW_DATA = {
  whatsappHref:
    'https://wa.me/5527998533318?text=Ol%C3%A1,%20vim%20do%20Site%20e%20gostaria%20de%20saber%20mais%20sobre%20o%20Protocolo%20Body%20Glow!',
  hero: {
    kicker: 'Protocolo Exclusivo',
    headlineBefore: 'Body Glow: Seu Corpo, Sua ',
    headlineAccent: 'Melhor Versão',
    subtitle:
      'Um programa integrado de 5 sessões para suavizar a celulite, reduzir o inchaço e refinar o contorno corporal, revelando uma silhueta mais leve e definida.',
    ctaLabel: 'Iniciar Protocolo Body Glow',
    backgroundImage: bodyGlowHeroBg,
  },
  howItWorks: {
    kicker: 'Como Funciona',
    headline: 'O Protocolo Body Glow em 5 Sessões',
    steps: [
      {
        number: '01',
        title: 'Sessões 1-4: Foco Localizado',
        description:
          'Quatro sessões dedicadas à celulite e contorno, utilizando técnicas precisas para estimular a circulação e melhorar a textura da pele.',
        shimmer: true,
      },
      {
        number: '02',
        title: 'Sessão 5: Detox Restaurador',
        description:
          'Uma sessão de drenagem corporal completa, ideal para desintoxicar e aliviar o corpo após excessos ou para manutenção do bem-estar.',
        shimmer: true,
      },
      {
        number: '03',
        title: 'Análise e Personalização',
        description:
          'Avaliação inicial para entender suas necessidades e adaptar o protocolo para resultados otimizados.',
        shimmer: false,
      },
      {
        number: '04',
        title: 'Acompanhamento Contínuo',
        description:
          'Suporte e orientações pós-sessões para maximizar e prolongar os benefícios do tratamento.',
        shimmer: false,
      },
    ],
  },
  results: {
    kicker: 'Resultados Visíveis',
    headline: 'Transformação e Bem-Estar Real',
    subtitle:
      'O protocolo Body Glow vai além da estética, promovendo uma sensação de leveza e confiança que se reflete no seu dia a dia.',
    cards: [
      {
        id: 'celulite',
        icon: 'activity' as const,
        title: 'Suavização da Celulite',
        description:
          'Ação direcionada para melhorar o aspecto da pele, reduzindo a aparência da celulite e promovendo uma textura mais uniforme.',
      },
      {
        id: 'pernas',
        icon: 'droplet' as const,
        title: 'Pernas Mais Leves',
        description:
          'Estímulo circulatório e drenagem que aliviam o inchaço e a sensação de peso nas pernas, proporcionando conforto imediato.',
      },
      {
        id: 'silhueta',
        icon: 'aperture' as const,
        title: 'Silhueta Definida',
        description:
          'Contorno corporal refinado e modelado, realçando suas curvas naturais com delicadeza e precisão.',
      },
    ],
  },
  conditions: {
    kicker: 'Condições Especiais',
    textBefore: 'Invista no seu bem-estar com flexibilidade: o protocolo Body Glow pode ser parcelado em ',
    textBold: 'até 3x sem juros',
    textAfter: '.',
  },
  maintenance: {
    kicker: 'Indicações e Manutenção',
    headline: 'Mantenha o Brilho do seu Body Glow',
    block1: {
      image: '/images/body-glow2-xH3iFa7Qx2s0KlfX.webp',
      alt: 'Protocolo Body Glow em São Mateus - ES',
      title: 'Quem Pode Fazer?',
      description:
        'Ideal para mulheres que buscam refinar o contorno corporal, suavizar celulite e aliviar a retenção de líquidos. Consulte-nos para uma avaliação personalizada.',
    },
    block2: {
      image: '/images/sheilnogueira-xtLW9jPdK9neZ8C4.jpg',
      alt: 'Sheila Nogueira - Cuidados Pós-Protocolo Body Glow',
      title: 'Cuidados Pós-Protocolo',
      description:
        'Para prolongar os resultados, recomendamos hidratação diária, alimentação equilibrada e, se possível, a prática regular de atividades físicas leves.',
      ctaLabel: 'Iniciar Protocolo Body Glow',
    },
  },
};

export const CONTATO_DATA = {
  hero: {
    kicker: 'Conecte-se',
    headline: 'Estamos aqui para você',
    description:
      'Agende seu horário com a Sheila Nogueira em nosso consultório privativo em São Mateus - ES. Utilize o nosso canal direto via WhatsApp para um atendimento personalizado.',
    ctaLabel: 'Falar pelo WhatsApp',
    whatsappHref:
      'https://wa.me/5527998533318?text=Ol%C3%A1,%20vim%20do%20Site%20e%20gostaria%20de%20agendar%20um%20hor%C3%A1rio!',
  },
  social: {
    kicker: 'Siga-nos',
    headline: 'Nossas redes sociais',
  },
  location: {
    kicker: 'Local de Atendimento',
  },
};
