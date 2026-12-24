export const HI_AR_LOCALES = {
  hi: {
    nav: {
      links: [
        { label: 'सेवाएं', href: '#services' },
        { label: 'पोर्टफोलियो', href: '#portfolio' },
        { label: 'प्रक्रिया', href: '#process' },
        { label: 'हमारे बारे में', href: '#about' },
        { label: 'संपर्क', href: '#contact' },
      ],
      cta: 'निःशुल्क कॉल बुक करें',
      switchLanguageLabel: 'भाषा चुनें',
    },
    hero: {
      badge: 'AI-फर्स्ट वेब स्टूडियो • कोयंबटूर, भारत',
      headline: 'व्यवसाय वृद्धि के लिए वेबसाइट, पोर्टल और AI ऑटोमेशन।',
      subheadline:
        'हम आपकी वास्तविक व्यावसायिक ज़रूरतों को तेज़ी से लाइव वेबसाइट, कस्टम वेब पोर्टल, AI एजेंट और स्वचालित वर्कफ़्लो में बदलते हैं।',
      primaryCta: 'प्रोजेक्ट शुरू करें',
      secondaryCta: 'लाइव कार्य देखें',
      interactiveHint: '3D कोर को घुमाने के लिए ड्रैग करें या कर्सर हिलाएं',
      trustItems: [
        '10+ वर्षों का ग्राहक अनुभव',
        '2 लाइव प्रोडक्शन प्लेटफ़ॉर्म',
        '3× AI सर्टिफ़िकेशन',
        'भारत और विश्वव्यापी सेवा',
      ],
      floatingStats: [
        { value: '2', label: 'लाइव प्लेटफ़ॉर्म' },
        { value: '1,000+', label: 'प्रशिक्षित छात्र' },
        { value: '3×', label: 'AI प्रमाणित' },
      ],
    },
    services: {
      eyebrow: 'सेवाएं',
      title: 'समय बचाने और ग्राहक जोड़ने वाले डिजिटल सिस्टम',
      subtitle:
        'कन्वर्ज़न-केंद्रित वेबसाइट से लेकर स्वचालित AI वर्कफ़्लो तक, हर निर्माण गति, स्पष्टता और वास्तविक ROI के लिए तैयार किया जाता है।',
      coreBadge: 'मुख्य',
      cta: 'WhatsApp पर पूछें',
      items: [
        {
          id: 'websites',
          icon: 'Globe',
          isCore: true,
          title: 'बिज़नेस वेबसाइट और लैंडिंग पेज',
          description:
            'तेज़, मोबाइल-फ़र्स्ट और SEO-तैयार वेबसाइट जो विज़िटर्स को WhatsApp पूछताछ, कॉल और ग्राहकों में बदलती हैं।',
          tags: ['रिस्पॉन्सिव UI', 'SEO तैयार', 'तेज़ होस्टिंग'],
          accent: 'from-indigo-500/25 via-violet-500/10 to-transparent',
          borderHover: 'group-hover:border-indigo-400/50',
          iconColor: 'text-indigo-300 bg-indigo-500/15 border-indigo-400/30',
        },
        {
          id: 'portals',
          icon: 'LayoutDashboard',
          isCore: true,
          title: 'कस्टम वेब पोर्टल और डैशबोर्ड',
          description:
            'ग्राहक पोर्टल, छात्र डैशबोर्ड, बुकिंग टूल और एडमिन पैनल जो आपके दैनिक कार्य को आसान बनाते हैं।',
          tags: ['रोल एक्सेस', 'लाइव ट्रैकिंग', 'क्लाउड डेटा'],
          accent: 'from-cyan-500/25 via-blue-500/10 to-transparent',
          borderHover: 'group-hover:border-cyan-400/50',
          iconColor: 'text-cyan-300 bg-cyan-500/15 border-cyan-400/30',
        },
        {
          id: 'ai-agents',
          icon: 'Bot',
          isCore: false,
          title: 'AI एजेंट और चैटबॉट',
          description:
            'आपके व्यवसाय के डेटा पर आधारित स्मार्ट RAG सपोर्ट एजेंट, वॉइस एजेंट और MCP टूल इंटीग्रेशन।',
          tags: ['RAG सपोर्ट', 'वॉइस एजेंट', 'MCP इंटीग्रेशन'],
          accent: 'from-violet-500/25 via-fuchsia-500/10 to-transparent',
          borderHover: 'group-hover:border-violet-400/50',
          iconColor: 'text-violet-300 bg-violet-500/15 border-violet-400/30',
        },
        {
          id: 'automation',
          icon: 'Workflow',
          isCore: false,
          title: 'वर्कफ़्लो ऑटोमेशन',
          description:
            'एंड-टू-एंड n8n पाइपलाइन, तुरंत लीड कैप्चर, WhatsApp ऑटोमेशन, CRM सिंक और AI आधारित Excel रिपोर्टिंग।',
          tags: ['n8n पाइपलाइन', 'WhatsApp ऑटो', 'AI के साथ Excel'],
          accent: 'from-emerald-500/20 via-cyan-500/10 to-transparent',
          borderHover: 'group-hover:border-emerald-400/50',
          iconColor: 'text-emerald-300 bg-emerald-500/15 border-emerald-400/30',
        },
        {
          id: 'media',
          icon: 'Sparkles',
          isCore: false,
          title: 'जनरेटिव AI मीडिया',
          description:
            'सोशल मीडिया और विज्ञापनों के लिए ब्रांड-अनुरूप AI इमेज और शॉर्ट-फॉर्म वीडियो का तेज़ निर्माण।',
          tags: ['AI इमेज', 'शॉर्ट वीडियो', 'ब्रांड एसेट्स'],
          accent: 'from-fuchsia-500/20 via-pink-500/10 to-transparent',
          borderHover: 'group-hover:border-fuchsia-400/50',
          iconColor: 'text-fuchsia-300 bg-fuchsia-500/15 border-fuchsia-400/30',
        },
        {
          id: 'apps',
          icon: 'Smartphone',
          isCore: false,
          title: 'मोबाइल ऐप और कस्टम इंटीग्रेशन',
          description:
            'क्रॉस-प्लेटफ़ॉर्म मोबाइल ऐप, API कनेक्टर, पेमेंट गेटवे और आपके वर्कफ़्लो के अनुरूप थर्ड-पार्टी इंटीग्रेशन।',
          tags: ['API सिंक', 'मोबाइल-फ़र्स्ट', 'कस्टम लॉजिक'],
          accent: 'from-amber-500/20 via-orange-500/10 to-transparent',
          borderHover: 'group-hover:border-amber-400/50',
          iconColor: 'text-amber-300 bg-amber-500/15 border-amber-400/30',
        },
      ],
    },
    portfolio: {
      eyebrow: 'लाइव केस स्टडी',
      title: 'वास्तविक उपयोगकर्ताओं के लिए चल रहे प्रोडक्शन प्लेटफ़ॉर्म',
      subtitle:
        'सिर्फ़ मॉकअप नहीं — कोयंबटूर की एक सफल शतरंज अकादमी को चलाने वाले दो लाइव सिस्टम देखें।',
      liveLabel: 'प्रोडक्शन में लाइव',
      builtWithLabel: 'निर्मित',
      visitLabel: 'लाइव साइट देखें',
      items: [
        {
          id: 'ccc-website',
          title: 'Coimbatore Chess Centre वेबसाइट',
          url: 'https://coimbatorechesscentre.com',
          displayUrl: 'coimbatorechesscentre.com',
          builtWith: 'Bolt.new & Antigravity',
          category: 'बिज़नेस वेबसाइट',
          description:
            'अभिभावकों का विश्वास जीतने के लिए निर्मित वेबसाइट — स्पष्ट प्रशिक्षण कार्यक्रम, उपलब्धियां, शेड्यूल और डायरेक्ट WhatsApp पूछताछ।',
          highlights: [
            'स्थानीय खोजों के लिए तेज़ मोबाइल-फ़र्स्ट प्रदर्शन',
            'स्पष्ट कोचिंग ट्रैक और ट्रायल क्लास बुकिंग CTA',
            'अकादमी की विश्वसनीयता बढ़ाने वाला साफ़ डिज़ाइन',
          ],
          mockupType: 'website',
        },
        {
          id: 'ccc-portal',
          title: 'Coimbatore Chess Centre पोर्टल',
          url: 'https://portal.coimbatorechesscentre.com',
          displayUrl: 'portal.coimbatorechesscentre.com',
          builtWith: 'Bolt.new & Antigravity',
          category: 'कस्टम वेब पोर्टल',
          description:
            'अकादमी प्रबंधन, सक्रिय छात्र ट्रैकिंग, बैच समन्वय और सहज संवाद को आसान बनाने वाला समर्पित वेब पोर्टल।',
          highlights: [
            '200+ सक्रिय छात्रों के प्रबंधन के लिए निर्मित',
            'अलग-अलग शीट्स की जगह एक केंद्रीकृत डैशबोर्ड',
            'फ़ोन और डेस्कटॉप पर सुरक्षित, रिस्पॉन्सिव इंटरफ़ेस',
          ],
          mockupType: 'portal',
        },
      ],
    },
    techStrip: {
      eyebrow: 'आधुनिक AI और वेब टूल्स से संचालित',
      title: 'तेज़ और विश्वसनीय डिलीवरी के पीछे की तकनीक',
    },
    process: {
      eyebrow: 'हमारी कार्यप्रणाली',
      title: 'विचार से लाइव सिस्टम तक केवल 3 सरल चरण',
      subtitle:
        'न भारी एजेंसियां न लंबी देरी — स्पष्ट संवाद, AI-सहायता प्राप्त निर्माण और आसान हैंडऑफ़।',
      steps: [
        {
          num: '01',
          title: 'डिस्कवरी कॉल',
          description:
            'एक सीधी बातचीत में हम आपके लक्ष्य, ग्राहक, चुनौतियां और सटीक डिलीवरेबल्स तय करते हैं।',
          detail: 'निःशुल्क 20–30 मिनट परामर्श',
        },
        {
          num: '02',
          title: 'तेज़ AI-सहायता प्राप्त निर्माण',
          description:
            'आधुनिक AI इंजीनियरिंग और विश्वसनीय फ़्रेमवर्क के साथ हम तेज़ी से डिज़ाइन और लाइव प्रीव्यू साझा करते हैं।',
          detail: 'स्पष्ट माइलस्टोन अपडेट',
        },
        {
          num: '03',
          title: 'लॉन्च और ऑटोमेशन हैंडऑफ़',
          description:
            'प्रोडक्शन पर डिप्लॉय, WhatsApp/लीड ऑटोमेशन सेटअप, मोबाइल व डेस्कटॉप टेस्टिंग और मार्गदर्शन सहित हैंडओवर।',
          detail: 'लाइव डिप्लॉयमेंट + वॉकथ्रू',
        },
      ],
    },
    about: {
      eyebrow: 'संस्थापक के बारे में',
      title: 'एक इंजीनियर, प्रशिक्षक और AI ऑटोमेशन विशेषज्ञ द्वारा निर्मित',
      name: 'Naveenkumar',
      role: 'संस्थापक, SD AI Studio',
      location: 'कोयंबटूर, तमिलनाडु, भारत',
      credentials:
        'B.E. in Electronics and Communication Engineering | प्रमाणित AI ऑटोमेशन एवं डिजिटल वर्कफ़ोर्स विशेषज्ञ',
      bio: 'मैं इंजीनियरिंग की सटीकता को स्पष्ट संवाद के साथ जोड़ता हूं। दस वर्षों तक शतरंज कोचिंग और परिवारों का मार्गदर्शन करने के बाद, मैं जटिलता को सरल बनाकर उपयोगी सिस्टम तैयार करता हूं।',
      badges: [
        {
          title: 'B.E. ECE',
          subtitle: 'Sri Krishna College of Engineering and Technology, Coimbatore',
        },
        {
          title: '3× AI Career Accelerator',
          subtitle: 'AI टूल्स और ऑटोमेशन में प्रमाणित (अक्टूबर 2026)',
        },
        {
          title: 'International Arbiter & FIDE-Rated',
          subtitle: 'टूर्नामेंट स्तर की सटीकता और शांत निष्पादन',
        },
        {
          title: '10 वर्षों का कोचिंग और क्लाइंट अनुभव',
          subtitle: '1,000+ छात्र प्रशिक्षित • 200 वर्तमान में सक्रिय',
        },
      ],
      stats: [
        { value: '10+', label: 'वर्षों का अनुभव' },
        { value: '1,000+', label: 'प्रशिक्षित छात्र' },
        { value: '200', label: 'सक्रिय छात्र' },
        { value: '3×', label: 'AI प्रमाणित' },
      ],
      connectLabel: 'सीधे जुड़ें',
    },
    contact: {
      eyebrow: 'प्रोजेक्ट शुरू करें',
      title: 'कुछ बेहतरीन बनाने के लिए तैयार हैं?',
      subtitle:
        'अपनी ज़रूरत लिखें और सबमिट करें — Naveenkumar के लिए पहले से भरा हुआ WhatsApp संदेश सीधे खुलेगा।',
      form: {
        nameLabel: 'आपका नाम',
        namePlaceholder: 'जैसे: कार्तिक सुंदरम',
        contactLabel: 'ईमेल या WhatsApp नंबर',
        contactPlaceholder: '+91 98765 43210 या ईमेल',
        serviceLabel: 'आवश्यक सेवा',
        services: [
          'बिज़नेस वेबसाइट / लैंडिंग पेज',
          'कस्टम वेब पोर्टल / डैशबोर्ड',
          'AI एजेंट / RAG चैटबॉट',
          'n8n / WhatsApp वर्कफ़्लो ऑटोमेशन',
          'जनरेटिव AI मीडिया (इमेज / वीडियो)',
          'मोबाइल ऐप / कस्टम इंटीग्रेशन',
          'निश्चित नहीं — मार्गदर्शन चाहिए',
        ],
        detailsLabel: 'प्रोजेक्ट विवरण',
        detailsPlaceholder: 'अपने व्यवसाय, लक्ष्यों और समय-सीमा का संक्षिप्त विवरण लिखें...',
        submitLabel: 'WhatsApp पर भेजें',
        helper: 'आपकी जानकारी के साथ +91 85268 57215 पर WhatsApp सीधे खुलेगा।',
        errorMsg: 'कृपया भेजने से पहले अपना नाम और संक्षिप्त प्रोजेक्ट विवरण दर्ज करें।',
      },
      founderCard: {
        name: 'Naveenkumar',
        role: 'संस्थापक, SD AI Studio',
        note: 'WhatsApp और ईमेल पर त्वरित उत्तर',
      },
      cards: {
        whatsapp: 'WhatsApp चैट',
        phone: 'सीधी कॉल',
        email: 'ईमेल',
        location: 'स्थान',
        availability: 'कोयंबटूर, तमिलनाडु • भारत और विश्वव्यापी',
      },
    },
    footer: {
      tagline: 'व्यावसायिक वृद्धि के लिए आधुनिक वेबसाइट, कस्टम वेब पोर्टल और AI ऑटोमेशन।',
      quickLinksTitle: 'त्वरित लिंक',
      connectTitle: 'संपर्क करें',
      location: 'कोयंबटूर, तमिलनाडु, भारत',
      copyright: '© 2026 SD AI Studio. कोयंबटूर से विश्व के लिए निर्मित।',
    },
    fab: {
      whatsappTitle: 'WhatsApp पर चैट करें',
      callTitle: 'कॉल करें +91 85268 57215',
    },
  },

  ar: {
    nav: {
      links: [
        { label: 'الخدمات', href: '#services' },
        { label: 'الأعمال', href: '#portfolio' },
        { label: 'العملية', href: '#process' },
        { label: 'عن المؤسس', href: '#about' },
        { label: 'تواصل معنا', href: '#contact' },
      ],
      cta: 'احجز مكالمة مجانية',
      switchLanguageLabel: 'اختر اللغة',
    },
    hero: {
      badge: 'استوديو ويب بالذكاء الاصطناعي • كويمباتور، الهند',
      headline: 'مواقع وبوابات وأتمتة ذكاء اصطناعي للنمو.',
      subheadline:
        'نحوّل احتياجات عملك الحقيقية إلى مواقع فعّالة وبوابات ويب مخصصة ووكلاء ذكاء اصطناعي وسير عمل مؤتمت بسرعة.',
      primaryCta: 'ابدأ مشروعك',
      secondaryCta: 'استعرض الأعمال الحية',
      interactiveHint: 'اسحب أو حرّك المؤشر للتفاعل مع النواة ثلاثية الأبعاد',
      trustItems: [
        'أكثر من 10 سنوات خبرة مع العملاء',
        'منصتان حيتان في الإنتاج',
        '3× شهادات ذكاء اصطناعي',
        'نخدم الهند وجميع أنحاء العالم',
      ],
      floatingStats: [
        { value: '2', label: 'منصات حية' },
        { value: '1,000+', label: 'طالب تم تدريبهم' },
        { value: '3×', label: 'معتمد في AI' },
      ],
    },
    services: {
      eyebrow: 'الخدمات',
      title: 'أنظمة رقمية مصممة لتوفير الوقت وكسب العملاء',
      subtitle:
        'من المواقع عالية التحويل إلى أتمتة الذكاء الاصطناعي المستقلة، يُبنى كل مشروع لتحقيق السرعة والوضوح والعائد الحقيقي.',
      coreBadge: 'أساسي',
      cta: 'استفسر عبر واتساب',
      items: [
        {
          id: 'websites',
          icon: 'Globe',
          isCore: true,
          title: 'مواقع الأعمال وصفحات الهبوط',
          description:
            'مواقع سريعة متوافقة مع الجوال ومحسّنة لمحركات البحث لتحويل الزوار إلى رسائل واتساب ومكالمات وعملاء.',
          tags: ['تصميم متجاوب', 'جاهز للسيو', 'استضافة سريعة'],
          accent: 'from-indigo-500/25 via-violet-500/10 to-transparent',
          borderHover: 'group-hover:border-indigo-400/50',
          iconColor: 'text-indigo-300 bg-indigo-500/15 border-indigo-400/30',
        },
        {
          id: 'portals',
          icon: 'LayoutDashboard',
          isCore: true,
          title: 'بوابات الويب ولوحات التحكم المخصصة',
          description:
            'بوابات عملاء، لوحات طلاب، أدوات حجز ولوحات إدارة تبسّط عملياتك اليومية.',
          tags: ['صلاحيات مخصصة', 'تتبع مباشر', 'بيانات سحابية'],
          accent: 'from-cyan-500/25 via-blue-500/10 to-transparent',
          borderHover: 'group-hover:border-cyan-400/50',
          iconColor: 'text-cyan-300 bg-cyan-500/15 border-cyan-400/30',
        },
        {
          id: 'ai-agents',
          icon: 'Bot',
          isCore: false,
          title: 'وكلاء الذكاء الاصطناعي وروبوتات الدردشة',
          description:
            'وكلاء دعم RAG يعتمدون على معرفة عملك، ووكلاء صوتيون، وتكاملات MCP الذكية.',
          tags: ['دعم RAG', 'وكلاء صوتيون', 'تكاملات MCP'],
          accent: 'from-violet-500/25 via-fuchsia-500/10 to-transparent',
          borderHover: 'group-hover:border-violet-400/50',
          iconColor: 'text-violet-300 bg-violet-500/15 border-violet-400/30',
        },
        {
          id: 'automation',
          icon: 'Workflow',
          isCore: false,
          title: 'أتمتة سير العمل',
          description:
            'مسارات n8n متكاملة، التقاط فوري للعملاء المحتملين، أتمتة واتساب، مزامنة CRM وتقارير Excel بالذكاء الاصطناعي.',
          tags: ['مسارات n8n', 'أتمتة واتساب', 'Excel مع AI'],
          accent: 'from-emerald-500/20 via-cyan-500/10 to-transparent',
          borderHover: 'group-hover:border-emerald-400/50',
          iconColor: 'text-emerald-300 bg-emerald-500/15 border-emerald-400/30',
        },
        {
          id: 'media',
          icon: 'Sparkles',
          isCore: false,
          title: 'وسائط الذكاء الاصطناعي التوليدي',
          description:
            'صور بصرية متوافقة مع هويتك ومقاطع فيديو قصيرة تُنتج بسرعة لوسائل التواصل والإعلانات.',
          tags: ['صور AI', 'فيديو قصير', 'أصول العلامة'],
          accent: 'from-fuchsia-500/20 via-pink-500/10 to-transparent',
          borderHover: 'group-hover:border-fuchsia-400/50',
          iconColor: 'text-fuchsia-300 bg-fuchsia-500/15 border-fuchsia-400/30',
        },
        {
          id: 'apps',
          icon: 'Smartphone',
          isCore: false,
          title: 'تطبيقات الجوال والتكاملات المخصصة',
          description:
            'تطبيقات متعددة المنصات، موصلات API، بوابات دفع وتكاملات خارجية مصممة حول سير عملك.',
          tags: ['مزامنة API', 'الجوال أولاً', 'منطق مخصص'],
          accent: 'from-amber-500/20 via-orange-500/10 to-transparent',
          borderHover: 'group-hover:border-amber-400/50',
          iconColor: 'text-amber-300 bg-amber-500/15 border-amber-400/30',
        },
      ],
    },
    portfolio: {
      eyebrow: 'دراسات حالة حية',
      title: 'منصات إنتاجية تخدم مستخدمين حقيقيين بالفعل',
      subtitle:
        'ليست مجرد نماذج أولية — استكشف نظامين فعّالين يديران أكاديمية شطرنج نشطة في كويمباتور.',
      liveLabel: 'يعمل في الإنتاج',
      builtWithLabel: 'بُني باستخدام',
      visitLabel: 'زيارة الموقع',
      items: [
        {
          id: 'ccc-website',
          title: 'موقع Coimbatore Chess Centre',
          url: 'https://coimbatorechesscentre.com',
          displayUrl: 'coimbatorechesscentre.com',
          builtWith: 'Bolt.new & Antigravity',
          category: 'موقع أعمال عام',
          description:
            'واجهة أكاديمية موثوقة موجهة لأولياء الأمور، تضم البرامج المنظمة والإنجازات والجداول والتواصل المباشر عبر واتساب.',
          highlights: [
            'أداء سريع على الجوال لعمليات البحث المحلية',
            'مسارات تدريب واضحة وأزرار حجز حصة تجريبية',
            'تسلسل بصري نظيف يعكس مصداقية الأكاديمية',
          ],
          mockupType: 'website',
        },
        {
          id: 'ccc-portal',
          title: 'بوابة Coimbatore Chess Centre',
          url: 'https://portal.coimbatorechesscentre.com',
          displayUrl: 'portal.coimbatorechesscentre.com',
          builtWith: 'Bolt.new & Antigravity',
          category: 'بوابة ويب مخصصة',
          description:
            'بوابة تشغيلية مخصصة لتسهيل إدارة الأكاديمية ومتابعة الطلاب النشطين وتنظيم المجموعات والتواصل.',
          highlights: [
            'مصممة لدعم أكثر من 200 طالب نشط بكفاءة',
            'لوحة تحكم مركزية تحل محل الجداول اليدوية المتفرقة',
            'واجهة آمنة ومتجاوبة على الجوال والحاسوب',
          ],
          mockupType: 'portal',
        },
      ],
    },
    techStrip: {
      eyebrow: 'مدعوم بأحدث أدوات الذكاء الاصطناعي والويب',
      title: 'التقنيات وراء التسليم السريع والموثوق',
    },
    process: {
      eyebrow: 'كيف نعمل',
      title: 'من الفكرة إلى النظام الحي في 3 خطوات مركّزة',
      subtitle:
        'بلا تعقيدات وكالات أو تأخير — تواصل واضح وتنفيذ مدعوم بالذكاء الاصطناعي وتسليم سلس.',
      steps: [
        {
          num: '01',
          title: 'مكالمة استكشافية',
          description:
            'نحدد أهدافك وجمهورك والتحديات والمخرجات بدقة خلال مكالمة واضحة وبسيطة.',
          detail: 'استشارة مجانية 20–30 دقيقة',
        },
        {
          num: '02',
          title: 'بناء سريع بمساعدة الذكاء الاصطناعي',
          description:
            'باستخدام هندسة حديثة مدعومة بالذكاء الاصطناعي، نصمم ونطور ونشارك معك معاينات حية بسرعة.',
          detail: 'تحديثات واضحة لكل مرحلة',
        },
        {
          num: '03',
          title: 'الإطلاق وتسليم الأتمتة',
          description:
            'نطلق المشروع، ونربط أتمتة واتساب والعملاء، ونختبر على الجوال والحاسوب ثم نسلّم كل شيء مع شرح كامل.',
          detail: 'نشر مباشر + جولة تعريفية',
        },
      ],
    },
    about: {
      eyebrow: 'عن المؤسس',
      title: 'بإشراف مهندس ومعلّم ومتخصص في أتمتة الذكاء الاصطناعي',
      name: 'Naveenkumar',
      role: 'المؤسس، SD AI Studio',
      location: 'كويمباتور، تاميل نادو، الهند',
      credentials:
        'B.E. in Electronics and Communication Engineering | متخصص معتمد في أتمتة الذكاء الاصطناعي والقوى العاملة الرقمية',
      bio: 'أجمع بين الدقة الهندسية والتواصل الواضح. بعد عشر سنوات في تدريب الشطرنج وتوجيه الأسر، أستمع بعناية وأبسّط التعقيد وأسلّم أنظمة يحب الناس استخدامها.',
      badges: [
        {
          title: 'B.E. ECE',
          subtitle: 'Sri Krishna College of Engineering and Technology, Coimbatore',
        },
        {
          title: '3× AI Career Accelerator',
          subtitle: 'معتمد في أدوات الذكاء الاصطناعي والأتمتة (أكتوبر 2026)',
        },
        {
          title: 'حكم دولي ولاعب مصنّف لدى FIDE',
          subtitle: 'دقة البطولات والانضباط والتنفيذ الهادئ',
        },
        {
          title: '10 سنوات تدريب وتواصل مع العملاء',
          subtitle: 'أكثر من 1,000 طالب مدرّب • 200 نشط حالياً',
        },
      ],
      stats: [
        { value: '10+', label: 'سنوات خبرة' },
        { value: '1,000+', label: 'طالب مدرّب' },
        { value: '200', label: 'طالب نشط' },
        { value: '3×', label: 'معتمد في AI' },
      ],
      connectLabel: 'تواصل مباشرة',
    },
    contact: {
      eyebrow: 'ابدأ مشروعك',
      title: 'هل أنت مستعد لبناء شيء حقيقي؟',
      subtitle:
        'أخبرني بما تحتاج إليه وأرسل النموذج لفتح رسالة واتساب جاهزة مباشرة إلى Naveenkumar.',
      form: {
        nameLabel: 'الاسم الكامل',
        namePlaceholder: 'مثال: أحمد المنصور',
        contactLabel: 'البريد الإلكتروني أو واتساب',
        contactPlaceholder: '\u200e+91 98765 43210\u200e أو بريدك',
        serviceLabel: 'الخدمة المطلوبة',
        services: [
          'موقع أعمال / صفحة هبوط',
          'بوابة ويب / لوحة تحكم مخصصة',
          'وكيل ذكاء اصطناعي / روبوت RAG',
          'أتمتة n8n / واتساب',
          'وسائط AI توليدية (صور / فيديو)',
          'تطبيق جوال / تكامل مخصص',
          'غير متأكد — أحتاج توجيهاً',
        ],
        detailsLabel: 'تفاصيل المشروع',
        detailsPlaceholder: 'صف باختصار نشاطك التجاري وأهدافك والمدة المناسبة...',
        submitLabel: 'إرسال عبر واتساب',
        helper: 'يفتح واتساب مباشرة إلى ‎+91 85268 57215 مع رسالتك جاهزة.',
        errorMsg: 'يرجى إدخال اسمك ووصف مختصر للمشروع قبل الإرسال.',
      },
      founderCard: {
        name: 'Naveenkumar',
        role: 'المؤسس، SD AI Studio',
        note: 'يرد بسرعة عبر واتساب والبريد الإلكتروني',
      },
      cards: {
        whatsapp: 'دردشة واتساب',
        phone: 'اتصال مباشر',
        email: 'البريد الإلكتروني',
        location: 'الموقع',
        availability: 'كويمباتور، تاميل نادو • الهند والعالم',
      },
    },
    footer: {
      tagline: 'مواقع حديثة وبوابات مخصصة وأتمتة ذكاء اصطناعي لنمو أعمال ملموس.',
      quickLinksTitle: 'روابط سريعة',
      connectTitle: 'تواصل',
      location: 'كويمباتور، تاميل نادو، الهند',
      copyright: '© 2026 SD AI Studio. صُنع في كويمباتور للعالم.',
    },
    fab: {
      whatsappTitle: 'تحدث عبر واتساب',
      callTitle: 'اتصل +91 85268 57215',
    },
  },
};
