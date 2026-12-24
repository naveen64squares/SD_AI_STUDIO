export const ES_PT_RU_LOCALES = {
  es: {
    nav: {
      links: [
        { label: 'Servicios', href: '#services' },
        { label: 'Portafolio', href: '#portfolio' },
        { label: 'Proceso', href: '#process' },
        { label: 'Acerca de', href: '#about' },
        { label: 'Contacto', href: '#contact' },
      ],
      cta: 'Llamada gratis',
      switchLanguageLabel: 'Seleccionar idioma',
    },
    hero: {
      badge: 'Estudio Web AI-First • Coimbatore, India',
      headline: 'Sitios web, Portales & Automatización IA para crecer.',
      subheadline:
        'Convertimos necesidades reales de negocio en sitios web activos, portales a medida, agentes de IA y flujos automatizados — rápido.',
      primaryCta: 'Iniciar proyecto',
      secondaryCta: 'Ver proyectos reales',
      interactiveHint: 'Arrastra o mueve el cursor para interactuar con el núcleo 3D',
      trustItems: [
        '10+ años con clientes',
        '2 plataformas en producción',
        '3× certificaciones IA',
        'India y todo el mundo',
      ],
      floatingStats: [
        { value: '2', label: 'Plataformas activas' },
        { value: '1,000+', label: 'Alumnos formados' },
        { value: '3×', label: 'Certificado IA' },
      ],
    },
    services: {
      eyebrow: 'Servicios',
      title: 'Sistemas digitales creados para ahorrar tiempo y ganar clientes',
      subtitle:
        'Desde sitios enfocados en conversión hasta automatizaciones autónomas con IA, cada proyecto se construye con velocidad, claridad y ROI real.',
      coreBadge: 'Clave',
      cta: 'Consultar por WhatsApp',
      items: [
        {
          id: 'websites',
          icon: 'Globe',
          isCore: true,
          title: 'Sitios web y Landing Pages',
          description:
            'Páginas rápidas, mobile-first y listas para SEO diseñadas para convertir visitas en mensajes de WhatsApp, llamadas y clientes.',
          tags: ['Diseño responsivo', 'Listo para SEO', 'Hosting rápido'],
          accent: 'from-indigo-500/25 via-violet-500/10 to-transparent',
          borderHover: 'group-hover:border-indigo-400/50',
          iconColor: 'text-indigo-300 bg-indigo-500/15 border-indigo-400/30',
        },
        {
          id: 'portals',
          icon: 'LayoutDashboard',
          isCore: true,
          title: 'Portales web y Paneles a medida',
          description:
            'Portales de clientes, paneles de alumnos, reservas y administración diseñados para simplificar tu operación diaria.',
          tags: ['Roles y accesos', 'Seguimiento vivo', 'Datos en la nube'],
          accent: 'from-cyan-500/25 via-blue-500/10 to-transparent',
          borderHover: 'group-hover:border-cyan-400/50',
          iconColor: 'text-cyan-300 bg-cyan-500/15 border-cyan-400/30',
        },
        {
          id: 'ai-agents',
          icon: 'Bot',
          isCore: false,
          title: 'Agentes de IA y Chatbots',
          description:
            'Agentes de soporte RAG con el conocimiento de tu negocio, asistentes de voz e integraciones MCP.',
          tags: ['Soporte RAG', 'Agentes de voz', 'Integraciones MCP'],
          accent: 'from-violet-500/25 via-fuchsia-500/10 to-transparent',
          borderHover: 'group-hover:border-violet-400/50',
          iconColor: 'text-violet-300 bg-violet-500/15 border-violet-400/30',
        },
        {
          id: 'automation',
          icon: 'Workflow',
          isCore: false,
          title: 'Automatización de flujos',
          description:
            'Pipelines en n8n, captura instantánea de leads, automatización de WhatsApp, sincronización CRM y reportes en Excel con IA.',
          tags: ['Pipelines n8n', 'WhatsApp Auto', 'Excel con IA'],
          accent: 'from-emerald-500/20 via-cyan-500/10 to-transparent',
          borderHover: 'group-hover:border-emerald-400/50',
          iconColor: 'text-emerald-300 bg-emerald-500/15 border-emerald-400/30',
        },
        {
          id: 'media',
          icon: 'Sparkles',
          isCore: false,
          title: 'Medios generativos con IA',
          description:
            'Imágenes de marca y videos cortos creados rápidamente con IA para redes sociales y campañas publicitarias.',
          tags: ['Imágenes IA', 'Videos cortos', 'Activos de marca'],
          accent: 'from-fuchsia-500/20 via-pink-500/10 to-transparent',
          borderHover: 'group-hover:border-fuchsia-400/50',
          iconColor: 'text-fuchsia-300 bg-fuchsia-500/15 border-fuchsia-400/30',
        },
        {
          id: 'apps',
          icon: 'Smartphone',
          isCore: false,
          title: 'Apps móviles e integraciones',
          description:
            'Aplicaciones multiplataforma, conectores API, pasarelas de pago e integraciones externas adaptadas a tu flujo.',
          tags: ['API Sync', 'Mobile-First', 'Lógica a medida'],
          accent: 'from-amber-500/20 via-orange-500/10 to-transparent',
          borderHover: 'group-hover:border-amber-400/50',
          iconColor: 'text-amber-300 bg-amber-500/15 border-amber-400/30',
        },
      ],
    },
    portfolio: {
      eyebrow: 'Casos reales en vivo',
      title: 'Plataformas en producción sirviendo usuarios reales',
      subtitle:
        'No son simples maquetas: explora dos sistemas en producción que impulsan una academia de ajedrez en Coimbatore.',
      liveLabel: 'En producción',
      builtWithLabel: 'Creado con',
      visitLabel: 'Visitar sitio',
      items: [
        {
          id: 'ccc-website',
          title: 'Sitio web Coimbatore Chess Centre',
          url: 'https://coimbatorechesscentre.com',
          displayUrl: 'coimbatorechesscentre.com',
          builtWith: 'Bolt.new & Antigravity',
          category: 'Sitio web comercial',
          description:
            'Presentación de academia pensada para padres, con programas claros, logros, horarios y consultas directas por WhatsApp.',
          highlights: [
            'Gran velocidad móvil para búsquedas locales',
            'Rutas de formación claras y reservas de clase de prueba',
            'Jerarquía visual limpia que genera confianza',
          ],
          mockupType: 'website',
        },
        {
          id: 'ccc-portal',
          title: 'Portal Coimbatore Chess Centre',
          url: 'https://portal.coimbatorechesscentre.com',
          displayUrl: 'portal.coimbatorechesscentre.com',
          builtWith: 'Bolt.new & Antigravity',
          category: 'Portal web personalizado',
          description:
            'Portal operativo que agiliza la gestión académica, seguimiento de alumnos activos, horarios de grupos y comunicación.',
          highlights: [
            'Diseñado para gestionar más de 200 alumnos activos',
            'Panel centralizado que reemplaza hojas dispersas',
            'Interfaz segura y responsiva en móvil y escritorio',
          ],
          mockupType: 'portal',
        },
      ],
    },
    techStrip: {
      eyebrow: 'Impulsado por herramientas modernas de IA y Web',
      title: 'El stack detrás de entregas rápidas y fiables',
    },
    process: {
      eyebrow: 'Cómo trabajamos',
      title: 'De la idea al sistema en vivo en 3 pasos',
      subtitle:
        'Sin agencias lentas ni demoras innecesarias: comunicación directa, ejecución asistida por IA y entrega ordenada.',
      steps: [
        {
          num: '01',
          title: 'Llamada de descubrimiento',
          description:
            'Definimos tus objetivos, audiencia, retos y entregables exactos en una conversación clara y sin tecnicismos.',
          detail: 'Consulta gratis de 20–30 min',
        },
        {
          num: '02',
          title: 'Desarrollo rápido asistido por IA',
          description:
            'Con ingeniería asistida por IA y frameworks sólidos, avanzamos rápido mostrando vistas previas en vivo.',
          detail: 'Actualizaciones transparentes por hito',
        },
        {
          num: '03',
          title: 'Lanzamiento y automatización',
          description:
            'Desplegamos en producción, conectamos tus automatizaciones de WhatsApp/leads, probamos y entregamos con guía.',
          detail: 'Despliegue activo + recorrido',
        },
      ],
    },
    about: {
      eyebrow: 'Sobre el fundador',
      title: 'Creado por un ingeniero, educador y especialista en IA',
      name: 'Naveenkumar',
      role: 'Fundador, SD AI Studio',
      location: 'Coimbatore, Tamil Nadu, India',
      credentials:
        'B.E. in Electronics and Communication Engineering | Especialista certificado en automatización IA y fuerza laboral digital',
      bio: 'Combino disciplina de ingeniería con comunicación cercana. Tras diez años entrenando ajedrez y orientando familias, sé escuchar, simplificar lo complejo y entregar sistemas que la gente disfruta usar.',
      badges: [
        {
          title: 'B.E. ECE',
          subtitle: 'Sri Krishna College of Engineering and Technology, Coimbatore',
        },
        {
          title: '3× AI Career Accelerator',
          subtitle: 'Certificado en herramientas IA y automatización (octubre 2026)',
        },
        {
          title: 'Árbitro Internacional y jugador FIDE',
          subtitle: 'Precisión de torneo, disciplina y ejecución serena',
        },
        {
          title: '10 años de coaching y trato al cliente',
          subtitle: '1,000+ alumnos formados • 200 activos hoy',
        },
      ],
      stats: [
        { value: '10+', label: 'Años de experiencia' },
        { value: '1,000+', label: 'Alumnos formados' },
        { value: '200', label: 'Alumnos activos' },
        { value: '3×', label: 'Certificado IA' },
      ],
      connectLabel: 'Conectar directamente',
    },
    contact: {
      eyebrow: 'Inicia un proyecto',
      title: '¿Listo para construir algo real?',
      subtitle:
        'Cuéntame qué necesitas y envía para abrir un mensaje de WhatsApp prellenado directamente a Naveenkumar.',
      form: {
        nameLabel: 'Tu nombre',
        namePlaceholder: 'ej. Carlos Mendoza',
        contactLabel: 'Correo o WhatsApp',
        contactPlaceholder: '+91 98765 43210 o correo',
        serviceLabel: 'Servicio necesario',
        services: [
          'Sitio web / Landing Page',
          'Portal web / Panel a medida',
          'Agente IA / Chatbot RAG',
          'Automatización n8n / WhatsApp',
          'Medios generativos IA (Imagen / Video)',
          'App móvil / Integración personalizada',
          'No estoy seguro — necesito guía',
        ],
        detailsLabel: 'Detalles del proyecto',
        detailsPlaceholder: 'Describe brevemente tu negocio, metas y plazo ideal...',
        submitLabel: 'Enviar por WhatsApp',
        helper: 'Abre WhatsApp directamente a +91 85268 57215 con tu consulta lista.',
        errorMsg: 'Por favor ingresa tu nombre y una breve nota del proyecto.',
      },
      founderCard: {
        name: 'Naveenkumar',
        role: 'Fundador, SD AI Studio',
        note: 'Responde rápido por WhatsApp y correo',
      },
      cards: {
        whatsapp: 'Chat de WhatsApp',
        phone: 'Llamada directa',
        email: 'Correo',
        location: 'Ubicación',
        availability: 'Coimbatore, Tamil Nadu • India y todo el mundo',
      },
    },
    footer: {
      tagline: 'Sitios web modernos, portales personalizados y automatización IA para un crecimiento medible.',
      quickLinksTitle: 'Enlaces rápidos',
      connectTitle: 'Contacto',
      location: 'Coimbatore, Tamil Nadu, India',
      copyright: '© 2026 SD AI Studio. Hecho en Coimbatore para el mundo.',
    },
    fab: {
      whatsappTitle: 'Chatear en WhatsApp',
      callTitle: 'Llamar +91 85268 57215',
    },
  },

  pt: {
    nav: {
      links: [
        { label: 'Serviços', href: '#services' },
        { label: 'Portfólio', href: '#portfolio' },
        { label: 'Processo', href: '#process' },
        { label: 'Sobre', href: '#about' },
        { label: 'Contato', href: '#contact' },
      ],
      cta: 'Chamada gratuita',
      switchLanguageLabel: 'Selecionar idioma',
    },
    hero: {
      badge: 'Estúdio Web AI-First • Coimbatore, Índia',
      headline: 'Sites, Portais & Automação IA feitos para crescer.',
      subheadline:
        'Transformamos necessidades reais de negócio em sites no ar, portais sob medida, agentes de IA e fluxos automatizados — com rapidez.',
      primaryCta: 'Iniciar projeto',
      secondaryCta: 'Ver trabalhos reais',
      interactiveHint: 'Arraste ou mova o cursor para interagir com o núcleo 3D',
      trustItems: [
        '10+ anos com clientes',
        '2 plataformas em produção',
        '3× certificações IA',
        'Índia e todo o mundo',
      ],
      floatingStats: [
        { value: '2', label: 'Plataformas ativas' },
        { value: '1.000+', label: 'Alunos treinados' },
        { value: '3×', label: 'Certificado IA' },
      ],
    },
    services: {
      eyebrow: 'Serviços',
      title: 'Sistemas digitais criados para poupar tempo e atrair clientes',
      subtitle:
        'De sites focados em conversão a fluxos autônomos de IA, cada entrega une velocidade, clareza e retorno real.',
      coreBadge: 'Essencial',
      cta: 'Falar no WhatsApp',
      items: [
        {
          id: 'websites',
          icon: 'Globe',
          isCore: true,
          title: 'Sites Comerciais e Landing Pages',
          description:
            'Sites rápidos, mobile-first e preparados para SEO, projetados para converter visitantes em contatos no WhatsApp, ligações e vendas.',
          tags: ['UI Responsiva', 'Pronto p/ SEO', 'Hospedagem rápida'],
          accent: 'from-indigo-500/25 via-violet-500/10 to-transparent',
          borderHover: 'group-hover:border-indigo-400/50',
          iconColor: 'text-indigo-300 bg-indigo-500/15 border-indigo-400/30',
        },
        {
          id: 'portals',
          icon: 'LayoutDashboard',
          isCore: true,
          title: 'Portais Web e Painéis Sob Medida',
          description:
            'Portais de clientes, áreas de alunos, agendamentos e painéis administrativos que simplificam sua rotina.',
          tags: ['Acesso por perfil', 'Tempo real', 'Dados na nuvem'],
          accent: 'from-cyan-500/25 via-blue-500/10 to-transparent',
          borderHover: 'group-hover:border-cyan-400/50',
          iconColor: 'text-cyan-300 bg-cyan-500/15 border-cyan-400/30',
        },
        {
          id: 'ai-agents',
          icon: 'Bot',
          isCore: false,
          title: 'Agentes de IA e Chatbots',
          description:
            'Agentes de suporte RAG baseados no seu conteúdo, agentes de voz e integrações com ferramentas MCP.',
          tags: ['Suporte RAG', 'Agentes de voz', 'Integrações MCP'],
          accent: 'from-violet-500/25 via-fuchsia-500/10 to-transparent',
          borderHover: 'group-hover:border-violet-400/50',
          iconColor: 'text-violet-300 bg-violet-500/15 border-violet-400/30',
        },
        {
          id: 'automation',
          icon: 'Workflow',
          isCore: false,
          title: 'Automação de Fluxos',
          description:
            'Pipelines n8n completos, captura automática de leads, automação no WhatsApp, CRM e relatórios no Excel com IA.',
          tags: ['Pipelines n8n', 'WhatsApp Auto', 'Excel com IA'],
          accent: 'from-emerald-500/20 via-cyan-500/10 to-transparent',
          borderHover: 'group-hover:border-emerald-400/50',
          iconColor: 'text-emerald-300 bg-emerald-500/15 border-emerald-400/30',
        },
        {
          id: 'media',
          icon: 'Sparkles',
          isCore: false,
          title: 'Mídia Generativa com IA',
          description:
            'Imagens alinhadas à sua marca e vídeos curtos gerados rapidamente com IA para redes sociais e anúncios.',
          tags: ['Imagens IA', 'Vídeos curtos', 'Ativos de marca'],
          accent: 'from-fuchsia-500/20 via-pink-500/10 to-transparent',
          borderHover: 'group-hover:border-fuchsia-400/50',
          iconColor: 'text-fuchsia-300 bg-fuchsia-500/15 border-fuchsia-400/30',
        },
        {
          id: 'apps',
          icon: 'Smartphone',
          isCore: false,
          title: 'Apps Móveis e Integrações',
          description:
            'Aplicativos multiplataforma, conectores API, meios de pagamento e integrações personalizadas ao seu negócio.',
          tags: ['API Sync', 'Mobile-First', 'Lógica própria'],
          accent: 'from-amber-500/20 via-orange-500/10 to-transparent',
          borderHover: 'group-hover:border-amber-400/50',
          iconColor: 'text-amber-300 bg-amber-500/15 border-amber-400/30',
        },
      ],
    },
    portfolio: {
      eyebrow: 'Estudos de caso reais',
      title: 'Plataformas em produção atendendo usuários reais',
      subtitle:
        'Não são apenas protótipos — conheça dois sistemas ativos que apoiam uma academia de xadrez em Coimbatore.',
      liveLabel: 'Em produção',
      builtWithLabel: 'Feito com',
      visitLabel: 'Visitar site',
      items: [
        {
          id: 'ccc-website',
          title: 'Site Coimbatore Chess Centre',
          url: 'https://coimbatorechesscentre.com',
          displayUrl: 'coimbatorechesscentre.com',
          builtWith: 'Bolt.new & Antigravity',
          category: 'Site institucional',
          description:
            'Vitrine criada para transmitir confiança aos pais, com programas organizados, conquistas, horários e contato direto no WhatsApp.',
          highlights: [
            'Alto desempenho móvel para buscas locais',
            'Trilhas de ensino claras e aula experimental direta',
            'Visual limpo que reforça a credibilidade da academia',
          ],
          mockupType: 'website',
        },
        {
          id: 'ccc-portal',
          title: 'Portal Coimbatore Chess Centre',
          url: 'https://portal.coimbatorechesscentre.com',
          displayUrl: 'portal.coimbatorechesscentre.com',
          builtWith: 'Bolt.new & Antigravity',
          category: 'Portal web personalizado',
          description:
            'Portal dedicado que centraliza gestão da academia, alunos ativos, organização de turmas e comunicação.',
          highlights: [
            'Estruturado para atender 200+ alunos ativos',
            'Painel único substituindo planilhas espalhadas',
            'Interface segura e responsiva em celular e desktop',
          ],
          mockupType: 'portal',
        },
      ],
    },
    techStrip: {
      eyebrow: 'Feito com ferramentas modernas de IA e Web',
      title: 'A stack por trás de entregas rápidas e confiáveis',
    },
    process: {
      eyebrow: 'Como trabalhamos',
      title: 'Da ideia ao sistema no ar em 3 passos',
      subtitle:
        'Sem burocracia de agência nem atrasos — comunicação clara, execução assistida por IA e entrega tranquila.',
      steps: [
        {
          num: '01',
          title: 'Reunião inicial',
          description:
            'Entendemos seus objetivos, público, gargalos e entregas exatas em uma conversa objetiva, sem jargões.',
          detail: 'Consulta gratuita de 20–30 min',
        },
        {
          num: '02',
          title: 'Desenvolvimento ágil com IA',
          description:
            'Com engenharia assistida por IA e frameworks sólidos, construímos rápido e compartilhamos prévias reais.',
          detail: 'Atualizações claras por etapa',
        },
        {
          num: '03',
          title: 'Lançamento e automação',
          description:
            'Publicamos em produção, integramos automações de WhatsApp/leads, testamos tudo e entregamos com orientação.',
          detail: 'Deploy no ar + treinamento',
        },
      ],
    },
    about: {
      eyebrow: 'Sobre o fundador',
      title: 'Criado por um engenheiro, educador e especialista em IA',
      name: 'Naveenkumar',
      role: 'Fundador, SD AI Studio',
      location: 'Coimbatore, Tamil Nadu, Índia',
      credentials:
        'B.E. in Electronics and Communication Engineering | Especialista certificado em automação IA e força de trabalho digital',
      bio: 'Uno rigor de engenharia e comunicação humana. Depois de dez anos treinando xadrez e orientando famílias, sei ouvir de perto, simplificar a complexidade e entregar sistemas que as pessoas gostam de usar.',
      badges: [
        {
          title: 'B.E. ECE',
          subtitle: 'Sri Krishna College of Engineering and Technology, Coimbatore',
        },
        {
          title: '3× AI Career Accelerator',
          subtitle: 'Certificado em ferramentas de IA e automação (outubro 2026)',
        },
        {
          title: 'Árbitro Internacional e jogador FIDE',
          subtitle: 'Precisão de torneio, disciplina e execução calma',
        },
        {
          title: '10 anos de ensino e foco no cliente',
          subtitle: '1.000+ alunos treinados • 200 ativos hoje',
        },
      ],
      stats: [
        { value: '10+', label: 'Anos de experiência' },
        { value: '1.000+', label: 'Alunos treinados' },
        { value: '200', label: 'Alunos ativos' },
        { value: '3×', label: 'Certificado IA' },
      ],
      connectLabel: 'Conectar diretamente',
    },
    contact: {
      eyebrow: 'Inicie um projeto',
      title: 'Pronto para construir algo real?',
      subtitle:
        'Conte o que você precisa e envie para abrir uma mensagem pré-preenchida no WhatsApp direto para Naveenkumar.',
      form: {
        nameLabel: 'Seu nome',
        namePlaceholder: 'ex. Lucas Almeida',
        contactLabel: 'E-mail ou WhatsApp',
        contactPlaceholder: '+91 98765 43210 ou e-mail',
        serviceLabel: 'Serviço desejado',
        services: [
          'Site Comercial / Landing Page',
          'Portal Web / Painel Sob Medida',
          'Agente IA / Chatbot RAG',
          'Automação n8n / WhatsApp',
          'Mídia Generativa IA (Imagem / Vídeo)',
          'App móvel / Integração personalizada',
          'Não tenho certeza — preciso de ajuda',
        ],
        detailsLabel: 'Detalhes do projeto',
        detailsPlaceholder: 'Descreva brevemente seu negócio, metas e prazo desejado...',
        submitLabel: 'Enviar pelo WhatsApp',
        helper: 'Abre o WhatsApp direto para +91 85268 57215 com sua mensagem pronta.',
        errorMsg: 'Por favor informe seu nome e um breve resumo do projeto.',
      },
      founderCard: {
        name: 'Naveenkumar',
        role: 'Fundador, SD AI Studio',
        note: 'Responde rápido no WhatsApp e e-mail',
      },
      cards: {
        whatsapp: 'Chat no WhatsApp',
        phone: 'Ligação direta',
        email: 'E-mail',
        location: 'Localização',
        availability: 'Coimbatore, Tamil Nadu • Índia e todo o mundo',
      },
    },
    footer: {
      tagline: 'Sites modernos, portais personalizados e automação IA para crescimento mensurável.',
      quickLinksTitle: 'Links rápidos',
      connectTitle: 'Contato',
      location: 'Coimbatore, Tamil Nadu, Índia',
      copyright: '© 2026 SD AI Studio. Criado em Coimbatore para o mundo.',
    },
    fab: {
      whatsappTitle: 'Conversar no WhatsApp',
      callTitle: 'Ligar +91 85268 57215',
    },
  },

  ru: {
    nav: {
      links: [
        { label: 'Услуги', href: '#services' },
        { label: 'Портфолио', href: '#portfolio' },
        { label: 'Процесс', href: '#process' },
        { label: 'О нас', href: '#about' },
        { label: 'Контакты', href: '#contact' },
      ],
      cta: 'Бесплатный звонок',
      switchLanguageLabel: 'Выбрать язык',
    },
    hero: {
      badge: 'AI-First веб-студия • Коимбатур, Индия',
      headline: 'Сайты, Порталы & ИИ-автоматизация для роста.',
      subheadline:
        'Превращаем реальные задачи бизнеса в рабочие сайты, веб-порталы, ИИ-агентов и автоматизированные процессы — быстро.',
      primaryCta: 'Начать проект',
      secondaryCta: 'Живые кейсы',
      interactiveHint: 'Потяните или двигайте курсор, чтобы вращать 3D-ядро',
      trustItems: [
        '10+ лет работы с клиентами',
        '2 действующие платформы',
        '3× сертификата ИИ',
        'Индия и весь мир',
      ],
      floatingStats: [
        { value: '2', label: 'Живых проекта' },
        { value: '1 000+', label: 'Учеников обучено' },
        { value: '3×', label: 'Сертифицирован ИИ' },
      ],
    },
    services: {
      eyebrow: 'Возможности',
      title: 'Цифровые системы, которые экономят время и приводят клиентов',
      subtitle:
        'От продающих сайтов до автономных ИИ-процессов — каждое решение создаётся ради скорости, ясности и реальной окупаемости.',
      coreBadge: 'Основа',
      cta: 'Написать в WhatsApp',
      items: [
        {
          id: 'websites',
          icon: 'Globe',
          isCore: true,
          title: 'Сайты для бизнеса и лендинги',
          description:
            'Быстрые, мобильные и SEO-готовые сайты, которые превращают посетителей в обращения в WhatsApp, звонки и заявки.',
          tags: ['Адаптивный UI', 'SEO-база', 'Быстрый хостинг'],
          accent: 'from-indigo-500/25 via-violet-500/10 to-transparent',
          borderHover: 'group-hover:border-indigo-400/50',
          iconColor: 'text-indigo-300 bg-indigo-500/15 border-indigo-400/30',
        },
        {
          id: 'portals',
          icon: 'LayoutDashboard',
          isCore: true,
          title: 'Веб-порталы и дашборды',
          description:
            'Личные кабинеты клиентов, порталы учеников, системы записи и админ-панели для удобной ежедневной работы.',
          tags: ['Ролевой доступ', 'Онлайн-учёт', 'Облачные данные'],
          accent: 'from-cyan-500/25 via-blue-500/10 to-transparent',
          borderHover: 'group-hover:border-cyan-400/50',
          iconColor: 'text-cyan-300 bg-cyan-500/15 border-cyan-400/30',
        },
        {
          id: 'ai-agents',
          icon: 'Bot',
          isCore: false,
          title: 'ИИ-агенты и чат-боты',
          description:
            'Умные RAG-агенты поддержки на базе знаний вашей компании, голосовые агенты и MCP-интеграции.',
          tags: ['RAG-поддержка', 'Голосовые боты', 'MCP-интеграции'],
          accent: 'from-violet-500/25 via-fuchsia-500/10 to-transparent',
          borderHover: 'group-hover:border-violet-400/50',
          iconColor: 'text-violet-300 bg-violet-500/15 border-violet-400/30',
        },
        {
          id: 'automation',
          icon: 'Workflow',
          isCore: false,
          title: 'Автоматизация процессов',
          description:
            'Пайплайны n8n, мгновенный сбор заявок, автоматизация WhatsApp, синхронизация CRM и отчёты Excel с ИИ.',
          tags: ['Пайплайны n8n', 'WhatsApp-авто', 'Excel с ИИ'],
          accent: 'from-emerald-500/20 via-cyan-500/10 to-transparent',
          borderHover: 'group-hover:border-emerald-400/50',
          iconColor: 'text-emerald-300 bg-emerald-500/15 border-emerald-400/30',
        },
        {
          id: 'media',
          icon: 'Sparkles',
          isCore: false,
          title: 'Генеративные ИИ-медиа',
          description:
            'Брендовые ИИ-изображения, рекламные креативы и короткие ролики для соцсетей и продвижения.',
          tags: ['ИИ-изображения', 'Короткие видео', 'Бренд-контент'],
          accent: 'from-fuchsia-500/20 via-pink-500/10 to-transparent',
          borderHover: 'group-hover:border-fuchsia-400/50',
          iconColor: 'text-fuchsia-300 bg-fuchsia-500/15 border-fuchsia-400/30',
        },
        {
          id: 'apps',
          icon: 'Smartphone',
          isCore: false,
          title: 'Мобильные приложения и интеграции',
          description:
            'Кроссплатформенные приложения, API-коннекторы, платёжные шлюзы и интеграции под ваш бизнес-процесс.',
          tags: ['API-обмен', 'Mobile-First', 'Кастомная логика'],
          accent: 'from-amber-500/20 via-orange-500/10 to-transparent',
          borderHover: 'group-hover:border-amber-400/50',
          iconColor: 'text-amber-300 bg-amber-500/15 border-amber-400/30',
        },
      ],
    },
    portfolio: {
      eyebrow: 'Живые кейсы',
      title: 'Действующие платформы для реальных пользователей',
      subtitle:
        'Не просто макеты — изучите два рабочих проекта, ежедневно обслуживающих шахматную академию в Коимбатуре.',
      liveLabel: 'В продакшене',
      builtWithLabel: 'Создано с помощью',
      visitLabel: 'Открыть сайт',
      items: [
        {
          id: 'ccc-website',
          title: 'Сайт Coimbatore Chess Centre',
          url: 'https://coimbatorechesscentre.com',
          displayUrl: 'coimbatorechesscentre.com',
          builtWith: 'Bolt.new & Antigravity',
          category: 'Публичный сайт',
          description:
            'Сайт академии для доверия родителей: программы обучения, достижения, расписание и запись на пробный урок через WhatsApp.',
          highlights: [
            'Быстрая мобильная загрузка для локального поиска',
            'Понятные уровни обучения и кнопки записи',
            'Чистая визуальная структура, повышающая доверие',
          ],
          mockupType: 'website',
        },
        {
          id: 'ccc-portal',
          title: 'Портал Coimbatore Chess Centre',
          url: 'https://portal.coimbatorechesscentre.com',
          displayUrl: 'portal.coimbatorechesscentre.com',
          builtWith: 'Bolt.new & Antigravity',
          category: 'Индивидуальный веб-портал',
          description:
            'Операционный портал для управления академией, учёта активных учеников, групп и удобного общения.',
          highlights: [
            'Рассчитан на удобную работу с 200+ активными учениками',
            'Единый дашборд вместо разрозненных таблиц',
            'Надёжный адаптивный интерфейс для телефона и ПК',
          ],
          mockupType: 'portal',
        },
      ],
    },
    techStrip: {
      eyebrow: 'Современные ИИ и веб-инструменты',
      title: 'Стек для быстрой и надёжной реализации',
    },
    process: {
      eyebrow: 'Как мы работаем',
      title: 'От идеи до запуска за 3 чётких шага',
      subtitle:
        'Без громоздких агентств и задержек — ясное общение, разработка с поддержкой ИИ и аккуратная передача проекта.',
      steps: [
        {
          num: '01',
          title: 'Знакомство и бриф',
          description:
            'Уточняем цели, аудиторию, задачи и точный состав работ в простом разговоре без лишнего жаргона.',
          detail: 'Бесплатная консультация 20–30 мин',
        },
        {
          num: '02',
          title: 'Быстрая ИИ-разработка',
          description:
            'С помощью современных ИИ-инструментов и проверенных фреймворков быстро показываем живые превью.',
          detail: 'Прозрачные обновления по этапам',
        },
        {
          num: '03',
          title: 'Запуск и автоматизация',
          description:
            'Публикуем проект, подключаем WhatsApp/лид-автоматизацию, тестируем на всех устройствах и передаём с инструкцией.',
          detail: 'Релиз + подробный показ',
        },
      ],
    },
    about: {
      eyebrow: 'Об основателе',
      title: 'Создано инженером, педагогом и специалистом по ИИ',
      name: 'Naveenkumar',
      role: 'Основатель, SD AI Studio',
      location: 'Коимбатур, Тамилнад, Индия',
      credentials:
        'B.E. in Electronics and Communication Engineering | Сертифицированный специалист по ИИ-автоматизации и цифровым командам',
      bio: 'Я объединяю инженерную точность и умение слышать людей. За десять лет работы тренером по шахматам я научился упрощать сложное и создавать системы, которыми приятно пользоваться.',
      badges: [
        {
          title: 'B.E. ECE',
          subtitle: 'Sri Krishna College of Engineering and Technology, Coimbatore',
        },
        {
          title: '3× AI Career Accelerator',
          subtitle: 'Сертификация по ИИ-инструментам и автоматизации (октябрь 2026)',
        },
        {
          title: 'Международный арбитр и игрок FIDE',
          subtitle: 'Турнирная точность, дисциплина и спокойное исполнение',
        },
        {
          title: '10 лет обучения и клиентского опыта',
          subtitle: '1 000+ учеников • 200 активны сейчас',
        },
      ],
      stats: [
        { value: '10+', label: 'Лет опыта' },
        { value: '1 000+', label: 'Учеников' },
        { value: '200', label: 'Активных учеников' },
        { value: '3×', label: 'Сертификат ИИ' },
      ],
      connectLabel: 'Связаться напрямую',
    },
    contact: {
      eyebrow: 'Начать проект',
      title: 'Готовы создать что-то стоящее?',
      subtitle:
        'Опишите задачу — при отправке откроется готовое сообщение в WhatsApp напрямую для Naveenkumar.',
      form: {
        nameLabel: 'Ваше имя',
        namePlaceholder: 'например, Алексей Петров',
        contactLabel: 'Email или номер WhatsApp',
        contactPlaceholder: '+91 98765 43210 или email',
        serviceLabel: 'Нужная услуга',
        services: [
          'Сайт для бизнеса / Лендинг',
          'Веб-портал / Дашборд',
          'ИИ-агент / RAG чат-бот',
          'Автоматизация n8n / WhatsApp',
          'Генеративные ИИ-медиа (Фото / Видео)',
          'Мобильное приложение / Интеграция',
          'Пока не уверен — нужна консультация',
        ],
        detailsLabel: 'Детали проекта',
        detailsPlaceholder: 'Кратко опишите бизнес, цели и желаемые сроки...',
        submitLabel: 'Отправить в WhatsApp',
        helper: 'Откроет WhatsApp на +91 85268 57215 с готовым текстом заявки.',
        errorMsg: 'Пожалуйста, укажите имя и краткое описание проекта.',
      },
      founderCard: {
        name: 'Naveenkumar',
        role: 'Основатель, SD AI Studio',
        note: 'Быстро отвечает в WhatsApp и по Email',
      },
      cards: {
        whatsapp: 'Чат WhatsApp',
        phone: 'Прямой звонок',
        email: 'Email',
        location: 'Локация',
        availability: 'Коимбатур, Тамилнад • Индия и весь мир',
      },
    },
    footer: {
      tagline: 'Современные сайты, веб-порталы и ИИ-автоматизация для измеримого роста бизнеса.',
      quickLinksTitle: 'Быстрые ссылки',
      connectTitle: 'Связь',
      location: 'Коимбатур, Тамилнад, Индия',
      copyright: '© 2026 SD AI Studio. Создано в Коимбатуре для всего мира.',
    },
    fab: {
      whatsappTitle: 'Написать в WhatsApp',
      callTitle: 'Позвонить +91 85268 57215',
    },
  },
};
