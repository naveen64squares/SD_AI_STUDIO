import { DE_FR_LOCALES } from './locales/de_fr.js';
import { ES_PT_RU_LOCALES } from './locales/es_pt_ru.js';
import { HI_AR_LOCALES } from './locales/hi_ar.js';
import { CJK_LOCALES } from './locales/cjk.js';

export const LANGUAGES = [
  { code: 'en', shortCode: 'EN', nativeName: 'English', englishName: 'English', dir: 'ltr' },
  { code: 'de', shortCode: 'DE', nativeName: 'Deutsch', englishName: 'German', dir: 'ltr' },
  { code: 'fr', shortCode: 'FR', nativeName: 'Français', englishName: 'French', dir: 'ltr' },
  { code: 'ta', shortCode: 'TA', nativeName: 'தமிழ்', englishName: 'Tamil', dir: 'ltr' },
  { code: 'hi', shortCode: 'HI', nativeName: 'हिन्दी', englishName: 'Hindi', dir: 'ltr' },
  { code: 'es', shortCode: 'ES', nativeName: 'Español', englishName: 'Spanish', dir: 'ltr' },
  { code: 'pt', shortCode: 'PT', nativeName: 'Português', englishName: 'Portuguese', dir: 'ltr' },
  { code: 'ar', shortCode: 'AR', nativeName: 'العربية', englishName: 'Arabic', dir: 'rtl' },
  { code: 'zh', shortCode: 'ZH', nativeName: '中文', englishName: 'Simplified Chinese', dir: 'ltr' },
  { code: 'ja', shortCode: 'JA', nativeName: '日本語', englishName: 'Japanese', dir: 'ltr' },
  { code: 'ko', shortCode: 'KO', nativeName: '한국어', englishName: 'Korean', dir: 'ltr' },
  { code: 'ru', shortCode: 'RU', nativeName: 'Русский', englishName: 'Russian', dir: 'ltr' },
];

export const CONTACT = {
  brand: 'SD AI Studio',
  founder: 'Naveenkumar',
  phoneDisplay: '+91 85268 57215',
  phoneHref: 'tel:+918526857215',
  whatsappNumber: '918526857215',
  whatsappUrl: 'https://wa.me/918526857215',
  whatsappPrefilledUrl:
    "https://wa.me/918526857215?text=Hi%20Naveenkumar,%20I'd%20like%20to%20discuss%20a%20project%20with%20SD%20AI%20Studio.",
  email: 'sdaistudio29@gmail.com',
  emailHref: 'mailto:sdaistudio29@gmail.com',
  linkedin: 'https://linkedin.com/in/naveen64squares',
  github: 'https://github.com/naveen64squares',
  locationEn: 'Coimbatore, Tamil Nadu, India',
  locationTa: 'கோயம்புத்தூர், தமிழ்நாடு, இந்தியா',
  servingEn: 'Serving India & Worldwide',
  servingTa: 'இந்தியா மற்றும் உலகளாவிய சேவை',
};

export const TECH_STACK = [
  { name: 'Claude', category: 'AI Reasoning', accent: 'from-amber-400/25 to-orange-500/20 text-amber-200 border-amber-400/30' },
  { name: 'Bolt.new', category: 'Rapid Build', accent: 'from-sky-400/25 to-indigo-500/20 text-sky-200 border-sky-400/30' },
  { name: 'Antigravity', category: 'Agentic IDE', accent: 'from-indigo-400/25 to-violet-500/20 text-indigo-200 border-indigo-400/30' },
  { name: 'Lovable', category: 'UI Generation', accent: 'from-pink-400/25 to-rose-500/20 text-pink-200 border-pink-400/30' },
  { name: 'Emergent', category: 'Full-Stack AI', accent: 'from-violet-400/25 to-purple-500/20 text-violet-200 border-violet-400/30' },
  { name: 'n8n', category: 'Workflow Engine', accent: 'from-rose-400/25 to-orange-500/20 text-rose-200 border-rose-400/30' },
  { name: 'Pinecone', category: 'Vector DB', accent: 'from-cyan-400/25 to-teal-500/20 text-cyan-200 border-cyan-400/30' },
  { name: 'GitHub', category: 'Version Control', accent: 'from-slate-300/20 to-slate-500/20 text-slate-100 border-slate-400/30' },
  { name: 'Excel with AI', category: 'Data Automation', accent: 'from-emerald-400/25 to-green-500/20 text-emerald-200 border-emerald-400/30' },
];

export const CONTENT = {
  en: {
    nav: {
      links: [
        { label: 'Services', href: '#services' },
        { label: 'Portfolio', href: '#portfolio' },
        { label: 'Process', href: '#process' },
        { label: 'About', href: '#about' },
        { label: 'Contact', href: '#contact' },
      ],
      cta: 'Book a Free Call',
      toggleLabel: 'தமிழ்',
      switchLanguageLabel: 'Select language',
    },
    hero: {
      badge: 'AI-First Web Studio • Coimbatore, India',
      headline: 'Websites, Portals & AI Automation Built for Growth.',
      subheadline:
        'We turn real business needs into live websites, custom web portals, AI agents, and automated workflows—fast.',
      primaryCta: 'Start a Project',
      secondaryCta: 'View Live Work',
      interactiveHint: 'Drag or move cursor to interact with 3D core',
      trustItems: [
        '10+ Years Client Experience',
        '2 Live Production Platforms',
        '3× AI Certifications',
        'Serving India & Worldwide',
      ],
      floatingStats: [
        { value: '2', label: 'Live Platforms' },
        { value: '1,000+', label: 'Students Trained' },
        { value: '3×', label: 'AI Certified' },
      ],
    },
    services: {
      eyebrow: 'Capabilities',
      title: 'Digital Systems Engineered to Save Time & Win Clients',
      subtitle:
        'From conversion-focused websites to autonomous AI workflows, every build is crafted for speed, clarity, and real-world ROI.',
      coreBadge: 'Core',
      cta: 'Enquire on WhatsApp',
      items: [
        {
          id: 'websites',
          icon: 'Globe',
          isCore: true,
          title: 'Business Websites & Landing Pages',
          description:
            'Fast, mobile-first, SEO-ready websites designed to convert visitors into WhatsApp inquiries, calls, and booked clients.',
          tags: ['Responsive UI', 'SEO Ready', 'Fast Hosting'],
          accent: 'from-indigo-500/25 via-violet-500/10 to-transparent',
          borderHover: 'group-hover:border-indigo-400/50',
          iconColor: 'text-indigo-300 bg-indigo-500/15 border-indigo-400/30',
        },
        {
          id: 'portals',
          icon: 'LayoutDashboard',
          isCore: true,
          title: 'Custom Web Portals & Dashboards',
          description:
            'Tailored client portals, student dashboards, booking tools, and admin panels that streamline your day-to-day operations.',
          tags: ['Role Access', 'Live Tracking', 'Cloud Data'],
          accent: 'from-cyan-500/25 via-blue-500/10 to-transparent',
          borderHover: 'group-hover:border-cyan-400/50',
          iconColor: 'text-cyan-300 bg-cyan-500/15 border-cyan-400/30',
        },
        {
          id: 'ai-agents',
          icon: 'Bot',
          isCore: false,
          title: 'AI Agents & Chatbots',
          description:
            'Intelligent RAG support agents powered by your own business knowledge, voice agents, and MCP tool integrations.',
          tags: ['RAG Support', 'Voice Agents', 'MCP Integrations'],
          accent: 'from-violet-500/25 via-fuchsia-500/10 to-transparent',
          borderHover: 'group-hover:border-violet-400/50',
          iconColor: 'text-violet-300 bg-violet-500/15 border-violet-400/30',
        },
        {
          id: 'automation',
          icon: 'Workflow',
          isCore: false,
          title: 'Workflow Automation',
          description:
            'End-to-end n8n pipelines, instant lead capture, WhatsApp automation, CRM sync, and AI-powered Excel reporting.',
          tags: ['n8n Pipelines', 'WhatsApp Auto', 'Excel with AI'],
          accent: 'from-emerald-500/20 via-cyan-500/10 to-transparent',
          borderHover: 'group-hover:border-emerald-400/50',
          iconColor: 'text-emerald-300 bg-emerald-500/15 border-emerald-400/30',
        },
        {
          id: 'media',
          icon: 'Sparkles',
          isCore: false,
          title: 'Generative AI Media',
          description:
            'Brand-aligned AI visuals, campaign creatives, and short-form video assets produced rapidly for social media and ads.',
          tags: ['AI Images', 'Short Video', 'Brand Assets'],
          accent: 'from-fuchsia-500/20 via-pink-500/10 to-transparent',
          borderHover: 'group-hover:border-fuchsia-400/50',
          iconColor: 'text-fuchsia-300 bg-fuchsia-500/15 border-fuchsia-400/30',
        },
        {
          id: 'apps',
          icon: 'Smartphone',
          isCore: false,
          title: 'Mobile Apps & Custom Integrations',
          description:
            'Cross-platform mobile apps, API connectors, payment gateways, and third-party tool integrations built around your workflow.',
          tags: ['API Sync', 'Mobile-First', 'Custom Logic'],
          accent: 'from-amber-500/20 via-orange-500/10 to-transparent',
          borderHover: 'group-hover:border-amber-400/50',
          iconColor: 'text-amber-300 bg-amber-500/15 border-amber-400/30',
        },
      ],
    },
    portfolio: {
      eyebrow: 'Live Case Studies',
      title: 'Production Platforms Already Serving Real Users',
      subtitle:
        'Not just mockups or concepts — explore two live production systems actively powering a thriving chess academy in Coimbatore.',
      liveLabel: 'Live in Production',
      builtWithLabel: 'Built with',
      visitLabel: 'Visit Live Site',
      items: [
        {
          id: 'ccc-website',
          title: 'Coimbatore Chess Centre Website',
          url: 'https://coimbatorechesscentre.com',
          displayUrl: 'coimbatorechesscentre.com',
          builtWith: 'Bolt.new & Antigravity',
          category: 'Public Business Website',
          description:
            'High-trust academy showcase built for parent conversions, featuring structured chess programs, achievements, schedule highlights, and direct WhatsApp inquiry flows.',
          highlights: [
            'Fast mobile-first performance for local parent searches',
            'Clear coaching tracks & direct trial-class booking CTAs',
            'Clean visual hierarchy aligned with academy credibility',
          ],
          mockupType: 'website',
        },
        {
          id: 'ccc-portal',
          title: 'Coimbatore Chess Centre Portal',
          url: 'https://portal.coimbatorechesscentre.com',
          displayUrl: 'portal.coimbatorechesscentre.com',
          builtWith: 'Bolt.new & Antigravity',
          category: 'Custom Web Portal',
          description:
            'Dedicated operational web portal streamlining academy management, active student tracking, batch coordination, and seamless communication workflows.',
          highlights: [
            'Built to support 200+ active students efficiently',
            'Centralized dashboard replacing scattered manual sheets',
            'Secure, responsive interface accessible on phone & desktop',
          ],
          mockupType: 'portal',
        },
      ],
    },
    techStrip: {
      eyebrow: 'Powered by Modern AI & Web Tooling',
      title: 'The Stack Behind Rapid, Reliable Delivery',
    },
    process: {
      eyebrow: 'How We Work',
      title: 'From Idea to Live System in 3 Focused Steps',
      subtitle:
        'No bloated agencies or endless delays. Just clear communication, AI-accelerated execution, and a smooth handoff.',
      steps: [
        {
          num: '01',
          title: 'Discovery Call',
          description:
            'We clarify your goals, target audience, bottlenecks, and exact deliverables in a focused call—no technical jargon required.',
          detail: 'Free 20–30 min consultation',
        },
        {
          num: '02',
          title: 'Rapid AI-Assisted Build',
          description:
            'Using modern AI-assisted engineering and battle-tested frameworks, we design, develop, and share live progress previews quickly.',
          detail: 'Transparent milestone updates',
        },
        {
          num: '03',
          title: 'Launch & Automation Handoff',
          description:
            'We deploy to production, wire up your WhatsApp/lead automations, test on mobile & desktop, and hand over cleanly with guidance.',
          detail: 'Live deployment + walkthrough',
        },
      ],
    },
    about: {
      eyebrow: 'About the Founder',
      title: 'Built by an Engineer, Educator & AI Automation Specialist',
      name: 'Naveenkumar',
      role: 'Founder, SD AI Studio',
      location: 'Coimbatore, Tamil Nadu, India',
      credentials:
        'B.E. in Electronics and Communication Engineering | Certified AI Automation & Digital Workforce Specialist',
      bio: 'I bridge engineering discipline with real-world communication. After a decade coaching chess players and guiding families, I know how to listen closely, simplify complexity, and deliver systems people genuinely love using.',
      badges: [
        {
          title: 'B.E. ECE',
          subtitle: 'Sri Krishna College of Engineering and Technology, Coimbatore',
        },
        {
          title: '3× AI Career Accelerator',
          subtitle: 'Certified in AI Tools & Automation (October 2026)',
        },
        {
          title: 'International Arbiter & FIDE-Rated',
          subtitle: 'Tournament precision, rules discipline & calm execution',
        },
        {
          title: '10 Years Coaching & Client Focus',
          subtitle: '1,000+ students trained • 200 currently active',
        },
      ],
      stats: [
        { value: '10+', label: 'Years Experience' },
        { value: '1,000+', label: 'Students Trained' },
        { value: '200', label: 'Active Students' },
        { value: '3×', label: 'AI Certified' },
      ],
      connectLabel: 'Connect Directly',
    },
    contact: {
      eyebrow: 'Start a Project',
      title: 'Ready to Build Something Real?',
      subtitle:
        'Tell me what you need and submit to launch a pre-filled WhatsApp message directly to Naveenkumar — or reach out using any direct channel.',
      form: {
        nameLabel: 'Your Name',
        namePlaceholder: 'e.g. Karthik Sundaram',
        contactLabel: 'Email or WhatsApp Number',
        contactPlaceholder: '+91 98765 43210 or email',
        serviceLabel: 'Service Needed',
        services: [
          'Business Website / Landing Page',
          'Custom Web Portal / Dashboard',
          'AI Agent / RAG Chatbot',
          'n8n / WhatsApp Workflow Automation',
          'Generative AI Media (Images / Video)',
          'Mobile App / Custom Integration',
          'Not Sure — Need Guidance',
        ],
        detailsLabel: 'Project Details',
        detailsPlaceholder:
          'Briefly describe your business, goals, and ideal timeline...',
        submitLabel: 'Send via WhatsApp',
        helper: 'Opens WhatsApp directly to +91 85268 57215 with your inquiry pre-filled.',
        errorMsg: 'Please enter your name and a brief project note before sending.',
      },
      founderCard: {
        name: 'Naveenkumar',
        role: 'Founder, SD AI Studio',
        note: 'Replies quickly on WhatsApp & Email',
      },
      cards: {
        whatsapp: 'WhatsApp Chat',
        phone: 'Direct Call',
        email: 'Email',
        location: 'Location',
        availability: 'Coimbatore, Tamil Nadu • India & Worldwide',
      },
    },
    footer: {
      tagline: 'Modern websites, custom web portals & AI automation engineered for measurable business growth.',
      quickLinksTitle: 'Quick Links',
      connectTitle: 'Connect',
      location: 'Coimbatore, Tamil Nadu, India',
      copyright: '© 2026 SD AI Studio. Built in Coimbatore for the world.',
    },
    fab: {
      whatsappTitle: 'Chat on WhatsApp',
      callTitle: 'Call +91 85268 57215',
    },
  },

  ta: {
    nav: {
      links: [
        { label: 'சேவைகள்', href: '#services' },
        { label: 'திட்டங்கள்', href: '#portfolio' },
        { label: 'செயல்முறை', href: '#process' },
        { label: 'பற்றி', href: '#about' },
        { label: 'தொடர்பு', href: '#contact' },
      ],
      cta: 'இலவச ஆலோசனை',
      toggleLabel: 'EN',
      switchLanguageLabel: 'மொழியைத் தேர்ந்தெடுக்கவும்',
    },
    hero: {
      badge: 'AI-முதன்மை வலை வடிவமைப்பு ஸ்டுடியோ • கோயம்புத்தூர்',
      headline: 'வளர்ச்சிக்கான இணையதளங்கள், போர்ட்டல்கள் & AI ஆட்டோமேஷன்.',
      subheadline:
        'உங்கள் வணிகத் தேவைகளை நேரடி இணையதளங்கள், தனிப்பயன் வெப் போர்ட்டல்கள், AI ஏஜென்ட்கள் மற்றும் தானியங்கி பணிப்பாய்வுகளாக விரைவாக மாற்றுகிறோம்.',
      primaryCta: 'திட்டத்தைத் தொடங்குங்கள்',
      secondaryCta: 'நேரடி பணிகளைப் பார்க்க',
      interactiveHint: '3D மாதிரியைச் சுழற்ற மவுஸை நகர்த்தவும்',
      trustItems: [
        '10+ ஆண்டுகள் வாடிக்கையாளர் அனுபவம்',
        '2 நேரடி உற்பத்தி தளங்கள்',
        '3× AI சான்றிதழ்கள்',
        'இந்தியா & உலகளாவிய சேவை',
      ],
      floatingStats: [
        { value: '2', label: 'நேரடி தளங்கள்' },
        { value: '1,000+', label: 'பயிற்சி பெற்றோர்' },
        { value: '3×', label: 'AI சான்றிதழ்' },
      ],
    },
    services: {
      eyebrow: 'எமது சேவைகள்',
      title: 'நேரத்தைச் சேமித்து வாடிக்கையாளர்களை ஈர்க்கும் டிஜிட்டல் அமைப்புகள்',
      subtitle:
        'வாடிக்கையாளர்களை ஈர்க்கும் இணையதளங்கள் முதல் தானியங்கி AI பணிப்பாய்வுகள் வரை, அனைத்தும் வேகம் மற்றும் தரத்துடன் உருவாக்கப்படுகின்றன.',
      coreBadge: 'முக்கியம்',
      cta: 'WhatsApp-ல் கேளுங்கள்',
      items: [
        {
          id: 'websites',
          icon: 'Globe',
          isCore: true,
          title: 'வணிக இணையதளங்கள் & லேண்டிங் பக்கங்கள்',
          description:
            'பார்வையாளர்களை WhatsApp விசாரணைகள் மற்றும் அழைப்புகளாக மாற்றும் வேகமான, மொபைல்-நட்பு மற்றும் SEO-தயாரான இணையதளங்கள்.',
          tags: ['மொபைல் நட்பு', 'SEO தயார்', 'வேகமான ஹோஸ்டிங்'],
          accent: 'from-indigo-500/25 via-violet-500/10 to-transparent',
          borderHover: 'group-hover:border-indigo-400/50',
          iconColor: 'text-indigo-300 bg-indigo-500/15 border-indigo-400/30',
        },
        {
          id: 'portals',
          icon: 'LayoutDashboard',
          isCore: true,
          title: 'தனிப்பயன் வெப் போர்ட்டல்கள் & டாஷ்போர்டுகள்',
          description:
            'தினசரி செயல்பாடுகளை எளிதாக்கும் வாடிக்கையாளர் போர்ட்டல்கள், மாணவர் டாஷ்போர்டுகள் மற்றும் நிர்வாகப் பலகைகள்.',
          tags: ['பயனர் அணுகல்', 'நேரடி கண்காணிப்பு', 'கிளவுட் தரவு'],
          accent: 'from-cyan-500/25 via-blue-500/10 to-transparent',
          borderHover: 'group-hover:border-cyan-400/50',
          iconColor: 'text-cyan-300 bg-cyan-500/15 border-cyan-400/30',
        },
        {
          id: 'ai-agents',
          icon: 'Bot',
          isCore: false,
          title: 'AI ஏஜென்ட்கள் & சாட்பாட்கள்',
          description:
            'உங்கள் வணிகத் தரவைப் பயன்படுத்தி பதிலளிக்கும் RAG ஆதரவு ஏஜென்ட்கள், வாய்ஸ் ஏஜென்ட்கள் மற்றும் MCP ஒருங்கிணைப்புகள்.',
          tags: ['RAG ஆதரவு', 'வாய்ஸ் ஏஜென்ட்', 'MCP ஒருங்கிணைப்பு'],
          accent: 'from-violet-500/25 via-fuchsia-500/10 to-transparent',
          borderHover: 'group-hover:border-violet-400/50',
          iconColor: 'text-violet-300 bg-violet-500/15 border-violet-400/30',
        },
        {
          id: 'automation',
          icon: 'Workflow',
          isCore: false,
          title: 'பணிப்பாய்வு ஆட்டோமேஷன் (Automation)',
          description:
            'n8n பைப்லைன்கள், உடனடி லீட் சேகரிப்பு, WhatsApp ஆட்டோமேஷன் மற்றும் AI உதவியுடன் Excel அறிக்கைகள்.',
          tags: ['n8n பைப்லைன்', 'WhatsApp தானியங்கி', 'AI உடன் Excel'],
          accent: 'from-emerald-500/20 via-cyan-500/10 to-transparent',
          borderHover: 'group-hover:border-emerald-400/50',
          iconColor: 'text-emerald-300 bg-emerald-500/15 border-emerald-400/30',
        },
        {
          id: 'media',
          icon: 'Sparkles',
          isCore: false,
          title: 'ஜெனரேட்டிவ் AI மீடியா',
          description:
            'சமூக ஊடகங்கள் மற்றும் விளம்பரங்களுக்கான AI படங்கள் மற்றும் குறுகிய கால வீடியோ உருவாக்கம்.',
          tags: ['AI படங்கள்', 'குறு வீடியோ', 'பிராண்ட் படைப்பு'],
          accent: 'from-fuchsia-500/20 via-pink-500/10 to-transparent',
          borderHover: 'group-hover:border-fuchsia-400/50',
          iconColor: 'text-fuchsia-300 bg-fuchsia-500/15 border-fuchsia-400/30',
        },
        {
          id: 'apps',
          icon: 'Smartphone',
          isCore: false,
          title: 'மொபைல் செயலிகள் & தனிப்பயன் இணைப்புகள்',
          description:
            'உங்கள் வணிகத்திற்கு ஏற்ற மொபைல் செயலிகள், API இணைப்புகள் மற்றும் கட்டண வசதி ஒருங்கிணைப்புகள்.',
          tags: ['API இணைப்பு', 'மொபைல்-முதன்மை', 'தனிப்பயன் தர்க்கம்'],
          accent: 'from-amber-500/20 via-orange-500/10 to-transparent',
          borderHover: 'group-hover:border-amber-400/50',
          iconColor: 'text-amber-300 bg-amber-500/15 border-amber-400/30',
        },
      ],
    },
    portfolio: {
      eyebrow: 'நேரடி திட்டங்கள்',
      title: 'தற்போது பயன்பாட்டில் உள்ள நேரடி தளங்கள்',
      subtitle:
        'வெறும் மாதிரிகள் அல்ல — கோயம்புத்தூரில் உள்ள செஸ் அகாடமிக்காக வெற்றிகரமாக இயங்கும் 2 நேரடி தளங்களைப் பாருங்கள்.',
      liveLabel: 'நேரடி செயல்பாட்டில்',
      builtWithLabel: 'உருவாக்கப்பட்டது',
      visitLabel: 'தளத்தைப் பார்க்க',
      items: [
        {
          id: 'ccc-website',
          title: 'கோயம்புத்தூர் செஸ் சென்டர் இணையதளம்',
          url: 'https://coimbatorechesscentre.com',
          displayUrl: 'coimbatorechesscentre.com',
          builtWith: 'Bolt.new & Antigravity',
          category: 'பொது வணிக இணையதளம்',
          description:
            'பெற்றோர்களின் நம்பிக்கையைப் பெற்று நேரடி சேர்க்கையை அதிகரிக்கும் வகையில் பயிற்சித் திட்டங்கள், சாதனைகள் மற்றும் WhatsApp விசாரணை வசதியுடன் உருவாக்கப்பட்டது.',
          highlights: [
            'உள்ளூர் தேடல்களுக்கு வேகமான மொபைல்-நட்பு வடிவமைப்பு',
            'தெளிவான பயிற்சி பிரிவுகள் & இலவச மாதிரி வகுப்பு CTA',
            'அகாடமி நம்பகத்தன்மையை வெளிப்படுத்தும் நவீன தோற்றம்',
          ],
          mockupType: 'website',
        },
        {
          id: 'ccc-portal',
          title: 'கோயம்புத்தூர் செஸ் சென்டர் போர்ட்டல்',
          url: 'https://portal.coimbatorechesscentre.com',
          displayUrl: 'portal.coimbatorechesscentre.com',
          builtWith: 'Bolt.new & Antigravity',
          category: 'தனிப்பயன் வெப் போர்ட்டல்',
          description:
            'அகாடமி நிர்வாகம், மாணவர் கண்காணிப்பு, வகுப்பு ஒருங்கிணைப்பு மற்றும் தொடர்புகளை எளிதாக்கும் சிறப்பு வெப் போர்ட்டல்.',
          highlights: [
            '200+ செயல்பாட்டில் உள்ள மாணவர்களை நிர்வகிக்க வடிவமைப்பு',
            'கைமுறை தாள்களுக்குப் பதிலாக ஒரே மைய டாஷ்போர்டு',
            'மொபைல் & கணினியில் பாதுகாப்பான எளிய பயன்பாடு',
          ],
          mockupType: 'portal',
        },
      ],
    },
    techStrip: {
      eyebrow: 'நவீன AI & வெப் தொழில்நுட்பங்கள்',
      title: 'வேகமான, நம்பகமான உருவாக்கத்திற்கு உதவும் கருவிகள்',
    },
    process: {
      eyebrow: 'எமது செயல்முறை',
      title: 'யோசனையிலிருந்து நேரடி தளம் வரை 3 எளிய படிகள்',
      subtitle:
        'சிக்கலான தாமதங்கள் இல்லை. தெளிவான தொடர்பு, AI-வேகமான உருவாக்கம் மற்றும் எளிய ஒப்படைப்பு.',
      steps: [
        {
          num: '01',
          title: 'ஆலோசனை அழைப்பு (Discovery Call)',
          description:
            'உங்கள் இலக்குகள், தேவைகள் மற்றும் கால அளவை எளிய உரையாடலில் தெளிவுபடுத்துகிறோம்.',
          detail: 'இலவச 20–30 நிமிட ஆலோசனை',
        },
        {
          num: '02',
          title: 'விரைவான AI-உதவி உருவாக்கம்',
          description:
            'நவீன AI கருவிகள் மூலம் வேகமாக வடிவமைத்து, முன்னேற்றத்தை நேரடியாகப் பகிர்ந்து உருவாக்குகிறோம்.',
          detail: 'தெளிவான முன்னேற்றப் புதுப்பிப்புகள்',
        },
        {
          num: '03',
          title: 'வெளியீடு & ஆட்டோமேஷன் ஒப்படைப்பு',
          description:
            'தளத்தை வெளியிட்டு, WhatsApp மற்றும் லீட் ஆட்டோமேஷன்களை இணைத்து, முழு வழிகாட்டுதலுடன் ஒப்படைக்கிறோம்.',
          detail: 'நேரடி வெளியீடு + வழிகாட்டுதல்',
        },
      ],
    },
    about: {
      eyebrow: 'நிறுவனரைப் பற்றி',
      title: 'பொறியாளர், பயிற்சியாளர் & AI ஆட்டோமேஷன் நிபுணர்',
      name: 'நவீன்குமார் (Naveenkumar)',
      role: 'நிறுவனர், SD AI Studio',
      location: 'கோயம்புத்தூர், தமிழ்நாடு, இந்தியா',
      credentials:
        'B.E. மின்னணு மற்றும் தொடர்பியல் பொறியியல் | சான்றளிக்கப்பட்ட AI ஆட்டோமேஷன் & டிஜிட்டல் பணியாளர் நிபுணர்',
      bio: 'பொறியியல் துல்லியத்தையும் 10 ஆண்டுகால தொடர்பாடல் அனுபவத்தையும் இணைத்து செயல்படுகிறேன். சிக்கலான தொழில்நுட்பங்களை எளிதாக்கி, வணிகத்திற்கு உண்மையாகப் பயன்படும் அமைப்புகளை உருவாக்குவதே எமது நோக்கம்.',
      badges: [
        {
          title: 'B.E. ECE',
          subtitle: 'ஸ்ரீ கிருஷ்ணா பொறியியல் மற்றும் தொழில்நுட்பக் கல்லூரி, கோயம்புத்தூர்',
        },
        {
          title: '3× AI Career Accelerator',
          subtitle: 'AI கருவிகள் & ஆட்டோமேஷன் சான்றிதழ் (அக்டோபர் 2026)',
        },
        {
          title: 'International Arbiter & FIDE-Rated',
          subtitle: 'துல்லியமான விதிமுறை ஒழுங்கு & திட்டமிடல்',
        },
        {
          title: '10 ஆண்டுகள் பயிற்சி & வாடிக்கையாளர் சேவை',
          subtitle: '1,000+ மாணவர்களுக்குப் பயிற்சி • 200 பேர் தற்போது செயலில்',
        },
      ],
      stats: [
        { value: '10+', label: 'ஆண்டுகள் அனுபவம்' },
        { value: '1,000+', label: 'பயிற்சி பெற்றோர்' },
        { value: '200', label: 'தற்போதைய மாணவர்கள்' },
        { value: '3×', label: 'AI சான்றிதழ்' },
      ],
      connectLabel: 'நேரடியாக இணைய',
    },
    contact: {
      eyebrow: 'திட்டத்தைத் தொடங்குங்கள்',
      title: 'உங்கள் அடுத்த திட்டத்திற்கு தயாரா?',
      subtitle:
        'உங்கள் தேவையை எழுதி அனுப்பினால், நவீன்குமாருக்கு நேரடியாக WhatsApp செய்தி திறக்கும் — அல்லது கீழே உள்ள தொடர்பு வழிகளைப் பயன்படுத்தவும்.',
      form: {
        nameLabel: 'உங்கள் பெயர்',
        namePlaceholder: 'உதா: கார்த்திக் சுந்தரம்',
        contactLabel: 'மின்னஞ்சல் அல்லது WhatsApp எண்',
        contactPlaceholder: '+91 98765 43210 / மின்னஞ்சல்',
        serviceLabel: 'தேவையான சேவை',
        services: [
          'வணிக இணையதளம் / லேண்டிங் பக்கம்',
          'தனிப்பயன் வெப் போர்ட்டல் / டாஷ்போர்டு',
          'AI ஏஜென்ட் / RAG சாட்பாட்',
          'n8n / WhatsApp பணிப்பாய்வு ஆட்டோமேஷன்',
          'ஜெனரேட்டிவ் AI மீடியா (படங்கள் / வீடியோ)',
          'மொபைல் செயலி / தனிப்பயன் இணைப்பு',
          'தெரியவில்லை — வழிகாட்டுதல் தேவை',
        ],
        detailsLabel: 'திட்ட விவரங்கள்',
        detailsPlaceholder: 'உங்கள் வணிகம், இலக்குகள் மற்றும் கால அளவைச் சுருக்கமாக எழுதவும்...',
        submitLabel: 'WhatsApp-ல் அனுப்புக',
        helper: 'உங்கள் தகவல்களுடன் +91 85268 57215 எண்ணுக்கு WhatsApp திறக்கும்.',
        errorMsg: 'தயவுசெய்து உங்கள் பெயரையும் திட்ட விவரத்தையும் உள்ளிடவும்.',
      },
      founderCard: {
        name: 'நவீன்குமார் (Naveenkumar)',
        role: 'நிறுவனர், SD AI Studio',
        note: 'WhatsApp & மின்னஞ்சலில் விரைவாகப் பதிலளிப்பார்',
      },
      cards: {
        whatsapp: 'WhatsApp அரட்டை',
        phone: 'நேரடி அழைப்பு',
        email: 'மின்னஞ்சல்',
        location: 'இடம்',
        availability: 'கோயம்புத்தூர், தமிழ்நாடு • இந்தியா & உலகளாவிய சேவை',
      },
    },
    footer: {
      tagline: 'வணிக வளர்ச்சிக்கான நவீன இணையதளங்கள், வெப் போர்ட்டல்கள் & AI ஆட்டோமேஷன்.',
      quickLinksTitle: 'விரைவு இணைப்புகள்',
      connectTitle: 'தொடர்புக்கு',
      location: 'கோயம்புத்தூர், தமிழ்நாடு, இந்தியா',
      copyright: '© 2026 SD AI Studio. கோயம்புத்தூரில் உலகிற்காக உருவாக்கப்பட்டது.',
    },
    fab: {
      whatsappTitle: 'WhatsApp-ல் பேசுங்கள்',
      callTitle: 'அழைக்க +91 85268 57215',
    },
  },
  ...DE_FR_LOCALES,
  ...ES_PT_RU_LOCALES,
  ...HI_AR_LOCALES,
  ...CJK_LOCALES,
};
