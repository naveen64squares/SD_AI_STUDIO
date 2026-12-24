export const DE_FR_LOCALES = {
  de: {
    nav: {
      links: [
        { label: 'Leistungen', href: '#services' },
        { label: 'Portfolio', href: '#portfolio' },
        { label: 'Prozess', href: '#process' },
        { label: 'Über uns', href: '#about' },
        { label: 'Kontakt', href: '#contact' },
      ],
      cta: 'Kostenloses Gespräch',
      switchLanguageLabel: 'Sprache wählen',
    },
    hero: {
      badge: 'KI-First Webstudio • Coimbatore, Indien',
      headline: 'Websites, Portale & KI-Automatisierung für Wachstum.',
      subheadline:
        'Wir verwandeln echte Geschäftsanforderungen in Live-Websites, maßgeschneiderte Webportale, KI-Agenten und automatisierte Workflows – schnell.',
      primaryCta: 'Projekt starten',
      secondaryCta: 'Live-Projekte ansehen',
      interactiveHint: 'Ziehen oder Maus bewegen, um den 3D-Kern zu steuern',
      trustItems: [
        '10+ Jahre Kundenerfahrung',
        '2 Live-Produktionsplattformen',
        '3× AI-Zertifizierungen',
        'Für Indien & weltweit',
      ],
      floatingStats: [
        { value: '2', label: 'Live-Plattformen' },
        { value: '1.000+', label: 'Schüler trainiert' },
        { value: '3×', label: 'KI-zertifiziert' },
      ],
    },
    services: {
      eyebrow: 'Leistungen',
      title: 'Digitale Systeme, die Zeit sparen & Kunden gewinnen',
      subtitle:
        'Von konversionsstarken Websites bis zu autonomen KI-Workflows – jedes Projekt ist auf Geschwindigkeit, Klarheit und messbaren ROI ausgelegt.',
      coreBadge: 'Kern',
      cta: 'Per WhatsApp anfragen',
      items: [
        {
          id: 'websites',
          icon: 'Globe',
          isCore: true,
          title: 'Unternehmenswebsites & Landingpages',
          description:
            'Schnelle, mobile-first und SEO-starke Websites, die Besucher in WhatsApp-Anfragen, Anrufe und gebuchte Kunden verwandeln.',
          tags: ['Responsive UI', 'SEO-bereit', 'Schnelles Hosting'],
          accent: 'from-indigo-500/25 via-violet-500/10 to-transparent',
          borderHover: 'group-hover:border-indigo-400/50',
          iconColor: 'text-indigo-300 bg-indigo-500/15 border-indigo-400/30',
        },
        {
          id: 'portals',
          icon: 'LayoutDashboard',
          isCore: true,
          title: 'Individuelle Webportale & Dashboards',
          description:
            'Maßgeschneiderte Kundenportale, Schüler-Dashboards, Buchungstools und Admin-Panels zur Vereinfachung Ihres Alltags.',
          tags: ['Rollenzugriff', 'Live-Tracking', 'Cloud-Daten'],
          accent: 'from-cyan-500/25 via-blue-500/10 to-transparent',
          borderHover: 'group-hover:border-cyan-400/50',
          iconColor: 'text-cyan-300 bg-cyan-500/15 border-cyan-400/30',
        },
        {
          id: 'ai-agents',
          icon: 'Bot',
          isCore: false,
          title: 'KI-Agenten & Chatbots',
          description:
            'Intelligente RAG-Support-Agenten auf Basis Ihres Unternehmenswissens, Sprachagenten und MCP-Tool-Integrationen.',
          tags: ['RAG-Support', 'Sprachagenten', 'MCP-Integrationen'],
          accent: 'from-violet-500/25 via-fuchsia-500/10 to-transparent',
          borderHover: 'group-hover:border-violet-400/50',
          iconColor: 'text-violet-300 bg-violet-500/15 border-violet-400/30',
        },
        {
          id: 'automation',
          icon: 'Workflow',
          isCore: false,
          title: 'Workflow-Automatisierung',
          description:
            'End-to-End-n8n-Pipelines, sofortige Lead-Erfassung, WhatsApp-Automatisierung, CRM-Sync und KI-gestütztes Excel-Reporting.',
          tags: ['n8n-Pipelines', 'WhatsApp-Auto', 'Excel mit KI'],
          accent: 'from-emerald-500/20 via-cyan-500/10 to-transparent',
          borderHover: 'group-hover:border-emerald-400/50',
          iconColor: 'text-emerald-300 bg-emerald-500/15 border-emerald-400/30',
        },
        {
          id: 'media',
          icon: 'Sparkles',
          isCore: false,
          title: 'Generative KI-Medien',
          description:
            'Markenkonforme KI-Grafiken, Kampagnenmotive und Kurzvideos – schnell erstellt für Social Media und Werbeanzeigen.',
          tags: ['KI-Bilder', 'Kurzvideos', 'Markenassets'],
          accent: 'from-fuchsia-500/20 via-pink-500/10 to-transparent',
          borderHover: 'group-hover:border-fuchsia-400/50',
          iconColor: 'text-fuchsia-300 bg-fuchsia-500/15 border-fuchsia-400/30',
        },
        {
          id: 'apps',
          icon: 'Smartphone',
          isCore: false,
          title: 'Mobile Apps & Integrationen',
          description:
            'Plattformübergreifende Apps, API-Konnektoren, Zahlungsgateways und Drittanbieter-Integrationen rund um Ihren Ablauf.',
          tags: ['API-Sync', 'Mobile-First', 'Eigene Logik'],
          accent: 'from-amber-500/20 via-orange-500/10 to-transparent',
          borderHover: 'group-hover:border-amber-400/50',
          iconColor: 'text-amber-300 bg-amber-500/15 border-amber-400/30',
        },
      ],
    },
    portfolio: {
      eyebrow: 'Live-Fallstudien',
      title: 'Produktionsplattformen für echte Nutzer',
      subtitle:
        'Keine bloßen Konzepte – entdecken Sie zwei produktive Live-Systeme einer wachsenden Schachakademie in Coimbatore.',
      liveLabel: 'Live im Einsatz',
      builtWithLabel: 'Erstellt mit',
      visitLabel: 'Live-Seite besuchen',
      items: [
        {
          id: 'ccc-website',
          title: 'Coimbatore Chess Centre Website',
          url: 'https://coimbatorechesscentre.com',
          displayUrl: 'coimbatorechesscentre.com',
          builtWith: 'Bolt.new & Antigravity',
          category: 'Unternehmenswebsite',
          description:
            'Vertrauenswürdiger Akademie-Auftritt für Eltern-Anfragen mit klaren Trainingsprogrammen, Erfolgen, Terminübersicht und direktem WhatsApp-Flow.',
          highlights: [
            'Hohe mobile Geschwindigkeit für lokale Suchanfragen',
            'Klare Trainingsstufen & direkte Probestunden-CTAs',
            'Übersichtliche Struktur, die Vertrauen schafft',
          ],
          mockupType: 'website',
        },
        {
          id: 'ccc-portal',
          title: 'Coimbatore Chess Centre Portal',
          url: 'https://portal.coimbatorechesscentre.com',
          displayUrl: 'portal.coimbatorechesscentre.com',
          builtWith: 'Bolt.new & Antigravity',
          category: 'Individuelles Webportal',
          description:
            'Spezielles Verwaltungsportal für Akademieleitung, aktive Schülerverwaltung, Gruppenplanung und reibungslose Kommunikation.',
          highlights: [
            'Ausgelegt für die effiziente Verwaltung von 200+ aktiven Schülern',
            'Zentrales Dashboard statt verstreuter Einzeltabellen',
            'Sichere, responsive Oberfläche für Smartphone & Desktop',
          ],
          mockupType: 'portal',
        },
      ],
    },
    techStrip: {
      eyebrow: 'Angetrieben von modernen KI- & Web-Tools',
      title: 'Der Tech-Stack für schnelle, zuverlässige Ergebnisse',
    },
    process: {
      eyebrow: 'So arbeiten wir',
      title: 'Von der Idee zum Live-System in 3 klaren Schritten',
      subtitle:
        'Keine aufgeblähten Agenturen oder lange Wartezeiten – nur klare Kommunikation, KI-gestützte Umsetzung und saubere Übergabe.',
      steps: [
        {
          num: '01',
          title: 'Kennenlerngespräch',
          description:
            'Wir klären Ziele, Zielgruppe, Engpässe und den genauen Projektumfang – ganz ohne Fachchinesisch.',
          detail: 'Kostenlose 20–30 Min. Beratung',
        },
        {
          num: '02',
          title: 'Schnelle KI-gestützte Umsetzung',
          description:
            'Mit modernem KI-gestütztem Engineering und bewährten Frameworks liefern wir rasch sichtbare Live-Vorschauen.',
          detail: 'Transparente Meilenstein-Updates',
        },
        {
          num: '03',
          title: 'Launch & Automatisierungs-Übergabe',
          description:
            'Wir veröffentlichen Ihr Projekt, richten WhatsApp-/Lead-Automatisierungen ein, testen mobil & am Desktop und übergeben alles sauber.',
          detail: 'Live-Deployment + Einweisung',
        },
      ],
    },
    about: {
      eyebrow: 'Über den Gründer',
      title: 'Entwickelt von einem Ingenieur, Coach & KI-Spezialisten',
      name: 'Naveenkumar',
      role: 'Gründer, SD AI Studio',
      location: 'Coimbatore, Tamil Nadu, Indien',
      credentials:
        'B.E. in Electronics and Communication Engineering | Zertifizierter Spezialist für KI-Automatisierung & digitale Arbeitskräfte',
      bio: 'Ich verbinde ingenieurtechnische Disziplin mit klarer Kommunikation. Nach zehn Jahren als Schachtrainer und Berater weiß ich, wie man genau zuhört, Komplexität vereinfacht und Systeme baut, die Menschen gerne nutzen.',
      badges: [
        {
          title: 'B.E. ECE',
          subtitle: 'Sri Krishna College of Engineering and Technology, Coimbatore',
        },
        {
          title: '3× AI Career Accelerator',
          subtitle: 'Zertifiziert in KI-Tools & Automatisierung (Oktober 2026)',
        },
        {
          title: 'Internationaler Schiedsrichter & FIDE-Spieler',
          subtitle: 'Turnierpräzision, Regeldisziplin & ruhige Umsetzung',
        },
        {
          title: '10 Jahre Coaching & Kundenfokus',
          subtitle: '1.000+ Schüler trainiert • 200 aktuell aktiv',
        },
      ],
      stats: [
        { value: '10+', label: 'Jahre Erfahrung' },
        { value: '1.000+', label: 'Schüler trainiert' },
        { value: '200', label: 'Aktive Schüler' },
        { value: '3×', label: 'KI-zertifiziert' },
      ],
      connectLabel: 'Direkt vernetzen',
    },
    contact: {
      eyebrow: 'Projekt starten',
      title: 'Bereit, etwas Echtes zu bauen?',
      subtitle:
        'Beschreiben Sie kurz Ihren Bedarf – beim Absenden öffnet sich eine vorausgefüllte WhatsApp-Nachricht direkt an Naveenkumar.',
      form: {
        nameLabel: 'Ihr Name',
        namePlaceholder: 'z. B. Lukas Weber',
        contactLabel: 'E-Mail oder WhatsApp-Nummer',
        contactPlaceholder: '+91 98765 43210 oder E-Mail',
        serviceLabel: 'Gewünschte Leistung',
        services: [
          'Unternehmenswebsite / Landingpage',
          'Individuelles Webportal / Dashboard',
          'KI-Agent / RAG-Chatbot',
          'n8n / WhatsApp Workflow-Automatisierung',
          'Generative KI-Medien (Bilder / Video)',
          'Mobile App / Individuelle Integration',
          'Noch unsicher — Beratung gewünscht',
        ],
        detailsLabel: 'Projektdetails',
        detailsPlaceholder: 'Beschreiben Sie kurz Ihr Unternehmen, Ihre Ziele und den gewünschten Zeitrahmen...',
        submitLabel: 'Per WhatsApp senden',
        helper: 'Öffnet WhatsApp direkt an +91 85268 57215 mit Ihrer vorausgefüllten Anfrage.',
        errorMsg: 'Bitte geben Sie Ihren Namen und eine kurze Projektbeschreibung ein.',
      },
      founderCard: {
        name: 'Naveenkumar',
        role: 'Gründer, SD AI Studio',
        note: 'Antwortet schnell per WhatsApp & E-Mail',
      },
      cards: {
        whatsapp: 'WhatsApp-Chat',
        phone: 'Direktanruf',
        email: 'E-Mail',
        location: 'Standort',
        availability: 'Coimbatore, Tamil Nadu • Indien & weltweit',
      },
    },
    footer: {
      tagline: 'Moderne Websites, individuelle Webportale & KI-Automatisierung für messbares Wachstum.',
      quickLinksTitle: 'Schnelllinks',
      connectTitle: 'Kontakt',
      location: 'Coimbatore, Tamil Nadu, Indien',
      copyright: '© 2026 SD AI Studio. Gebaut in Coimbatore für die Welt.',
    },
    fab: {
      whatsappTitle: 'Auf WhatsApp chatten',
      callTitle: 'Anrufen +91 85268 57215',
    },
  },

  fr: {
    nav: {
      links: [
        { label: 'Services', href: '#services' },
        { label: 'Portfolio', href: '#portfolio' },
        { label: 'Processus', href: '#process' },
        { label: 'À propos', href: '#about' },
        { label: 'Contact', href: '#contact' },
      ],
      cta: 'Appel gratuit',
      switchLanguageLabel: 'Choisir la langue',
    },
    hero: {
      badge: 'Studio Web IA-First • Coimbatore, Inde',
      headline: 'Sites Web, Portails & Automatisation IA pour votre croissance.',
      subheadline:
        'Nous transformons vos besoins réels en sites web performants, portails sur mesure, agents IA et workflows automatisés — rapidement.',
      primaryCta: 'Lancer un projet',
      secondaryCta: 'Voir nos réalisations',
      interactiveHint: 'Glissez ou déplacez le curseur pour interagir avec le noyau 3D',
      trustItems: [
        '10+ ans d’expérience client',
        '2 plateformes en production',
        '3× certifications IA',
        'Inde & International',
      ],
      floatingStats: [
        { value: '2', label: 'Plateformes live' },
        { value: '1 000+', label: 'Élèves formés' },
        { value: '3×', label: 'Certifié IA' },
      ],
    },
    services: {
      eyebrow: 'Expertises',
      title: 'Des systèmes numériques conçus pour gagner du temps et des clients',
      subtitle:
        'Des sites orientés conversion aux automatisations IA autonomes, chaque réalisation vise rapidité, clarté et retour sur investissement concret.',
      coreBadge: 'Clé',
      cta: 'Demander sur WhatsApp',
      items: [
        {
          id: 'websites',
          icon: 'Globe',
          isCore: true,
          title: 'Sites Web & Pages d’atterrissage',
          description:
            'Des sites rapides, pensés mobile-first et optimisés SEO pour convertir vos visiteurs en messages WhatsApp, appels et clients.',
          tags: ['UI Responsive', 'Prêt SEO', 'Hébergement rapide'],
          accent: 'from-indigo-500/25 via-violet-500/10 to-transparent',
          borderHover: 'group-hover:border-indigo-400/50',
          iconColor: 'text-indigo-300 bg-indigo-500/15 border-indigo-400/30',
        },
        {
          id: 'portals',
          icon: 'LayoutDashboard',
          isCore: true,
          title: 'Portails Web & Tableaux de bord',
          description:
            'Portails clients sur mesure, espaces élèves, outils de réservation et panneaux d’administration pour fluidifier vos opérations.',
          tags: ['Accès par rôle', 'Suivi en direct', 'Données Cloud'],
          accent: 'from-cyan-500/25 via-blue-500/10 to-transparent',
          borderHover: 'group-hover:border-cyan-400/50',
          iconColor: 'text-cyan-300 bg-cyan-500/15 border-cyan-400/30',
        },
        {
          id: 'ai-agents',
          icon: 'Bot',
          isCore: false,
          title: 'Agents IA & Chatbots',
          description:
            'Agents support RAG alimentés par votre base de connaissances, agents vocaux et intégrations MCP sur mesure.',
          tags: ['Support RAG', 'Agents vocaux', 'Intégrations MCP'],
          accent: 'from-violet-500/25 via-fuchsia-500/10 to-transparent',
          borderHover: 'group-hover:border-violet-400/50',
          iconColor: 'text-violet-300 bg-violet-500/15 border-violet-400/30',
        },
        {
          id: 'automation',
          icon: 'Workflow',
          isCore: false,
          title: 'Automatisation des flux',
          description:
            'Pipelines n8n complets, capture de leads instantanée, automatisation WhatsApp, synchro CRM et reporting Excel avec IA.',
          tags: ['Pipelines n8n', 'WhatsApp Auto', 'Excel avec IA'],
          accent: 'from-emerald-500/20 via-cyan-500/10 to-transparent',
          borderHover: 'group-hover:border-emerald-400/50',
          iconColor: 'text-emerald-300 bg-emerald-500/15 border-emerald-400/30',
        },
        {
          id: 'media',
          icon: 'Sparkles',
          isCore: false,
          title: 'Médias IA génératifs',
          description:
            'Visuels IA alignés à votre marque, créations de campagnes et vidéos courtes produites rapidement pour vos réseaux sociaux.',
          tags: ['Images IA', 'Vidéos courtes', 'Visuels de marque'],
          accent: 'from-fuchsia-500/20 via-pink-500/10 to-transparent',
          borderHover: 'group-hover:border-fuchsia-400/50',
          iconColor: 'text-fuchsia-300 bg-fuchsia-500/15 border-fuchsia-400/30',
        },
        {
          id: 'apps',
          icon: 'Smartphone',
          isCore: false,
          title: 'Apps mobiles & Intégrations',
          description:
            'Applications multiplateformes, connecteurs API, passerelles de paiement et intégrations tierces adaptées à vos besoins.',
          tags: ['Synchro API', 'Mobile-First', 'Logique sur mesure'],
          accent: 'from-amber-500/20 via-orange-500/10 to-transparent',
          borderHover: 'group-hover:border-amber-400/50',
          iconColor: 'text-amber-300 bg-amber-500/15 border-amber-400/30',
        },
      ],
    },
    portfolio: {
      eyebrow: 'Études de cas en direct',
      title: 'Des plateformes en production utilisées au quotidien',
      subtitle:
        'Bien plus que des maquettes — découvrez deux systèmes réels qui font tourner une académie d’échecs dynamique à Coimbatore.',
      liveLabel: 'En production',
      builtWithLabel: 'Conçu avec',
      visitLabel: 'Visiter le site',
      items: [
        {
          id: 'ccc-website',
          title: 'Site Web Coimbatore Chess Centre',
          url: 'https://coimbatorechesscentre.com',
          displayUrl: 'coimbatorechesscentre.com',
          builtWith: 'Bolt.new & Antigravity',
          category: 'Site Vitrine',
          description:
            'Vitrine conçue pour inspirer confiance aux parents avec programmes structurés, palmarès, horaires et demande d’essai via WhatsApp.',
          highlights: [
            'Excellentes performances mobiles sur les recherches locales',
            'Parcours de cours clairs & boutons de séance d’essai',
            'Hiérarchie visuelle soignée et rassurante',
          ],
          mockupType: 'website',
        },
        {
          id: 'ccc-portal',
          title: 'Portail Coimbatore Chess Centre',
          url: 'https://portal.coimbatorechesscentre.com',
          displayUrl: 'portal.coimbatorechesscentre.com',
          builtWith: 'Bolt.new & Antigravity',
          category: 'Portail Web sur mesure',
          description:
            'Portail opérationnel dédié à la gestion de l’académie, au suivi des élèves actifs, à l’organisation des groupes et à la communication.',
          highlights: [
            'Conçu pour gérer efficacement 200+ élèves actifs',
            'Tableau de bord centralisé remplaçant les feuilles manuelles',
            'Interface sécurisée et responsive sur mobile & ordinateur',
          ],
          mockupType: 'portal',
        },
      ],
    },
    techStrip: {
      eyebrow: 'Propulsé par des outils IA & Web modernes',
      title: 'La stack derrière une livraison rapide et fiable',
    },
    process: {
      eyebrow: 'Notre méthode',
      title: 'De l’idée au lancement en 3 étapes simples',
      subtitle:
        'Sans lourdeur d’agence ni délais interminables — une communication claire, une exécution assistée par l’IA et un transfert fluide.',
      steps: [
        {
          num: '01',
          title: 'Appel découverte',
          description:
            'Nous clarifions vos objectifs, votre audience, vos blocages et vos livrables précis, sans jargon technique.',
          detail: 'Consultation gratuite 20–30 min',
        },
        {
          num: '02',
          title: 'Développement rapide assisté par IA',
          description:
            'Grâce à l’ingénierie IA moderne et à des frameworks éprouvés, nous partageons rapidement des aperçus en direct.',
          detail: 'Suivi transparent par jalons',
        },
        {
          num: '03',
          title: 'Lancement & Automatisation',
          description:
            'Mise en ligne, connexion de vos automatisations WhatsApp/leads, tests mobile & desktop et prise en main complète.',
          detail: 'Déploiement live + accompagnement',
        },
      ],
    },
    about: {
      eyebrow: 'À propos du fondateur',
      title: 'Conçu par un ingénieur, pédagogue & spécialiste IA',
      name: 'Naveenkumar',
      role: 'Fondateur, SD AI Studio',
      location: 'Coimbatore, Tamil Nadu, Inde',
      credentials:
        'B.E. in Electronics and Communication Engineering | Spécialiste certifié en automatisation IA & équipes numériques',
      bio: 'J’allie rigueur d’ingénieur et sens du dialogue. Après dix ans à entraîner des joueurs d’échecs et accompagner des familles, je sais écouter, simplifier la complexité et livrer des outils agréables à utiliser.',
      badges: [
        {
          title: 'B.E. ECE',
          subtitle: 'Sri Krishna College of Engineering and Technology, Coimbatore',
        },
        {
          title: '3× AI Career Accelerator',
          subtitle: 'Certifié en outils IA & automatisation (octobre 2026)',
        },
        {
          title: 'Arbitre International & classé FIDE',
          subtitle: 'Précision de tournoi, discipline & exécution sereine',
        },
        {
          title: '10 ans de coaching & relation client',
          subtitle: '1 000+ élèves formés • 200 actuellement actifs',
        },
      ],
      stats: [
        { value: '10+', label: 'Ans d’expérience' },
        { value: '1 000+', label: 'Élèves formés' },
        { value: '200', label: 'Élèves actifs' },
        { value: '3×', label: 'Certifié IA' },
      ],
      connectLabel: 'Se connecter',
    },
    contact: {
      eyebrow: 'Démarrer un projet',
      title: 'Prêt à construire quelque chose de concret ?',
      subtitle:
        'Décrivez votre besoin pour ouvrir un message WhatsApp pré-rempli directement vers Naveenkumar — ou choisissez un contact direct.',
      form: {
        nameLabel: 'Votre nom',
        namePlaceholder: 'ex. Camille Laurent',
        contactLabel: 'E-mail ou numéro WhatsApp',
        contactPlaceholder: '+91 98765 43210 ou e-mail',
        serviceLabel: 'Service souhaité',
        services: [
          'Site Web / Page d’atterrissage',
          'Portail Web / Tableau de bord',
          'Agent IA / Chatbot RAG',
          'Automatisation n8n / WhatsApp',
          'Médias IA génératifs (Images / Vidéo)',
          'Application mobile / Intégration sur mesure',
          'Pas sûr — besoin de conseils',
        ],
        detailsLabel: 'Détails du projet',
        detailsPlaceholder: 'Présentez brièvement votre activité, vos objectifs et vos délais...',
        submitLabel: 'Envoyer via WhatsApp',
        helper: 'Ouvre WhatsApp directement vers +91 85268 57215 avec votre demande pré-remplie.',
        errorMsg: 'Veuillez indiquer votre nom et quelques détails sur votre projet.',
      },
      founderCard: {
        name: 'Naveenkumar',
        role: 'Fondateur, SD AI Studio',
        note: 'Répond rapidement sur WhatsApp & E-mail',
      },
      cards: {
        whatsapp: 'Chat WhatsApp',
        phone: 'Appel direct',
        email: 'E-mail',
        location: 'Localisation',
        availability: 'Coimbatore, Tamil Nadu • Inde & International',
      },
    },
    footer: {
      tagline: 'Sites web modernes, portails sur mesure & automatisation IA pour une croissance mesurable.',
      quickLinksTitle: 'Liens rapides',
      connectTitle: 'Contact',
      location: 'Coimbatore, Tamil Nadu, Inde',
      copyright: '© 2026 SD AI Studio. Conçu à Coimbatore pour le monde.',
    },
    fab: {
      whatsappTitle: 'Discuter sur WhatsApp',
      callTitle: 'Appeler +91 85268 57215',
    },
  },
};
