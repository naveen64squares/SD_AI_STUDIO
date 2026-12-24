export const CJK_LOCALES = {
  zh: {
    nav: {
      links: [
        { label: '服务', href: '#services' },
        { label: '案例', href: '#portfolio' },
        { label: '流程', href: '#process' },
        { label: '关于', href: '#about' },
        { label: '联系', href: '#contact' },
      ],
      cta: '预约免费咨询',
      switchLanguageLabel: '选择语言',
    },
    hero: {
      badge: 'AI 优先 Web 工作室 • 印度哥印拜陀',
      headline: '助力增长的网站、门户 & AI 自动化。',
      subheadline:
        '我们将真实业务需求快速转化为上线的网站、定制 Web 门户、AI 智能体与自动化工作流。',
      primaryCta: '启动项目',
      secondaryCta: '查看上线案例',
      interactiveHint: '拖动或移动光标与 3D 核心交互',
      trustItems: [
        '10+ 年客户沟通经验',
        '2 个线上生产平台',
        '3× AI 认证',
        '服务印度及全球',
      ],
      floatingStats: [
        { value: '2', label: '线上平台' },
        { value: '1,000+', label: '已培训学员' },
        { value: '3×', label: 'AI 认证' },
      ],
    },
    services: {
      eyebrow: '核心能力',
      title: '节省时间并赢得客户的数字系统',
      subtitle:
        '从高转化官网到自主 AI 工作流，每个项目都为速度、清晰度和实际 ROI 而打造。',
      coreBadge: '核心',
      cta: '通过 WhatsApp 咨询',
      items: [
        {
          id: 'websites',
          icon: 'Globe',
          isCore: true,
          title: '企业网站与落地页',
          description:
            '快速、移动优先且 SEO 友好的网站，将访客转化为 WhatsApp 咨询、电话和成交客户。',
          tags: ['响应式界面', 'SEO 就绪', '高速托管'],
          accent: 'from-indigo-500/25 via-violet-500/10 to-transparent',
          borderHover: 'group-hover:border-indigo-400/50',
          iconColor: 'text-indigo-300 bg-indigo-500/15 border-indigo-400/30',
        },
        {
          id: 'portals',
          icon: 'LayoutDashboard',
          isCore: true,
          title: '定制 Web 门户与仪表盘',
          description:
            '量身定制的客户门户、学员仪表盘、预约工具和管理后台，简化日常运营。',
          tags: ['角色权限', '实时追踪', '云端数据'],
          accent: 'from-cyan-500/25 via-blue-500/10 to-transparent',
          borderHover: 'group-hover:border-cyan-400/50',
          iconColor: 'text-cyan-300 bg-cyan-500/15 border-cyan-400/30',
        },
        {
          id: 'ai-agents',
          icon: 'Bot',
          isCore: false,
          title: 'AI 智能体与聊天机器人',
          description:
            '基于业务知识库的 RAG 客服智能体、语音智能体以及 MCP 工具集成。',
          tags: ['RAG 客服', '语音智能体', 'MCP 集成'],
          accent: 'from-violet-500/25 via-fuchsia-500/10 to-transparent',
          borderHover: 'group-hover:border-violet-400/50',
          iconColor: 'text-violet-300 bg-violet-500/15 border-violet-400/30',
        },
        {
          id: 'automation',
          icon: 'Workflow',
          isCore: false,
          title: '工作流自动化',
          description:
            '端到端 n8n 流程、即时线索捕获、WhatsApp 自动化、CRM 同步与 AI Excel 报表。',
          tags: ['n8n 流程', 'WhatsApp 自动', 'AI Excel'],
          accent: 'from-emerald-500/20 via-cyan-500/10 to-transparent',
          borderHover: 'group-hover:border-emerald-400/50',
          iconColor: 'text-emerald-300 bg-emerald-500/15 border-emerald-400/30',
        },
        {
          id: 'media',
          icon: 'Sparkles',
          isCore: false,
          title: '生成式 AI 媒体',
          description:
            '为社交媒体和广告快速制作契合品牌的 AI 图像、活动创意与短视频素材。',
          tags: ['AI 图像', '短视频', '品牌资产'],
          accent: 'from-fuchsia-500/20 via-pink-500/10 to-transparent',
          borderHover: 'group-hover:border-fuchsia-400/50',
          iconColor: 'text-fuchsia-300 bg-fuchsia-500/15 border-fuchsia-400/30',
        },
        {
          id: 'apps',
          icon: 'Smartphone',
          isCore: false,
          title: '移动应用与定制集成',
          description:
            '围绕您的业务流程打造跨平台移动应用、API 连接器、支付网关与第三方集成。',
          tags: ['API 同步', '移动优先', '定制逻辑'],
          accent: 'from-amber-500/20 via-orange-500/10 to-transparent',
          borderHover: 'group-hover:border-amber-400/50',
          iconColor: 'text-amber-300 bg-amber-500/15 border-amber-400/30',
        },
      ],
    },
    portfolio: {
      eyebrow: '上线案例',
      title: '正在服务真实用户的生产平台',
      subtitle:
        '不只是概念稿——探索两个正在支持哥印拜陀知名国际象棋学院的线上系统。',
      liveLabel: '线上运行中',
      builtWithLabel: '构建工具',
      visitLabel: '访问网站',
      items: [
        {
          id: 'ccc-website',
          title: 'Coimbatore Chess Centre 官网',
          url: 'https://coimbatorechesscentre.com',
          displayUrl: 'coimbatorechesscentre.com',
          builtWith: 'Bolt.new & Antigravity',
          category: '企业官网',
          description:
            '面向家长打造的高信任度学院展示站，涵盖课程体系、成就展示、课表亮点与 WhatsApp 直接咨询流程。',
          highlights: [
            '针对本地搜索优化的快速移动体验',
            '清晰的课程路径与试听预约引导',
            '突出学院公信力的清爽视觉层级',
          ],
          mockupType: 'website',
        },
        {
          id: 'ccc-portal',
          title: 'Coimbatore Chess Centre 门户',
          url: 'https://portal.coimbatorechesscentre.com',
          displayUrl: 'portal.coimbatorechesscentre.com',
          builtWith: 'Bolt.new & Antigravity',
          category: '定制 Web 门户',
          description:
            '专属运营门户，简化学院管理、在读学员追踪、班级协调与沟通流程。',
          highlights: [
            '高效支持 200+ 名活跃学员日常管理',
            '集中式仪表盘替代零散手工表格',
            '安全响应式界面，兼顾手机与桌面端',
          ],
          mockupType: 'portal',
        },
      ],
    },
    techStrip: {
      eyebrow: '由现代 AI 与 Web 工具驱动',
      title: '快速可靠交付背后的技术栈',
    },
    process: {
      eyebrow: '合作流程',
      title: '3 步从想法走到正式上线',
      subtitle:
        '告别繁琐的传统代理与漫长等待——清晰沟通、AI 加速构建与顺畅交付。',
      steps: [
        {
          num: '01',
          title: '需求沟通电话',
          description:
            '通过一场聚焦沟通明确目标、受众、痛点与具体交付物，无需技术术语。',
          detail: '免费 20–30 分钟咨询',
        },
        {
          num: '02',
          title: 'AI 辅助快速构建',
          description:
            '借助现代 AI 工程与成熟框架，快速设计开发并实时分享预览进度。',
          detail: '透明的里程碑更新',
        },
        {
          num: '03',
          title: '上线与自动化交付',
          description:
            '部署到生产环境，接通 WhatsApp 与线索自动化，完成双端测试并附带使用讲解。',
          detail: '正式上线 + 操作演示',
        },
      ],
    },
    about: {
      eyebrow: '关于创始人',
      title: '由工程师、教育者与 AI 自动化专家打造',
      name: 'Naveenkumar',
      role: '创始人，SD AI Studio',
      location: '印度泰米尔纳德邦哥印拜陀',
      credentials:
        'B.E. in Electronics and Communication Engineering | 认证 AI 自动化与数字劳动力专家',
      bio: '我将工程严谨性与真实沟通相结合。拥有十年国际象棋教学与家庭沟通经验，善于倾听需求、化繁为简，打造人们真正喜爱使用的系统。',
      badges: [
        {
          title: 'B.E. ECE',
          subtitle: 'Sri Krishna College of Engineering and Technology, Coimbatore',
        },
        {
          title: '3× AI Career Accelerator',
          subtitle: 'AI 工具与自动化认证（2026 年 10 月）',
        },
        {
          title: '国际裁判 & FIDE 评级棋手',
          subtitle: '赛事级精准、规则意识与沉稳执行',
        },
        {
          title: '10 年教学与客户沟通经验',
          subtitle: '累计培训 1,000+ 学员 • 当前活跃 200 人',
        },
      ],
      stats: [
        { value: '10+', label: '年经验' },
        { value: '1,000+', label: '已培训学员' },
        { value: '200', label: '在读学员' },
        { value: '3×', label: 'AI 认证' },
      ],
      connectLabel: '直接联系',
    },
    contact: {
      eyebrow: '启动项目',
      title: '准备好打造真正落地的产品了吗？',
      subtitle:
        '填写您的需求并提交，即可直接向 Naveenkumar 打开预填好的 WhatsApp 消息。',
      form: {
        nameLabel: '您的姓名',
        namePlaceholder: '例如：李明',
        contactLabel: '邮箱或 WhatsApp 号码',
        contactPlaceholder: '+91 98765 43210 或邮箱',
        serviceLabel: '所需服务',
        services: [
          '企业网站 / 落地页',
          '定制 Web 门户 / 仪表盘',
          'AI 智能体 / RAG 聊天机器人',
          'n8n / WhatsApp 工作流自动化',
          '生成式 AI 媒体（图像 / 视频）',
          '移动应用 / 定制集成',
          '暂不确定 — 需要建议',
        ],
        detailsLabel: '项目详情',
        detailsPlaceholder: '简要描述您的业务、目标和预期时间表...',
        submitLabel: '通过 WhatsApp 发送',
        helper: '将直接打开 +91 85268 57215 的 WhatsApp 并预填您的咨询内容。',
        errorMsg: '提交前请填写您的姓名和简要项目说明。',
      },
      founderCard: {
        name: 'Naveenkumar',
        role: '创始人，SD AI Studio',
        note: 'WhatsApp 与邮件快速回复',
      },
      cards: {
        whatsapp: 'WhatsApp 聊天',
        phone: '直接致电',
        email: '电子邮箱',
        location: '位置',
        availability: '哥印拜陀，泰米尔纳德邦 • 服务印度及全球',
      },
    },
    footer: {
      tagline: '面向可衡量业务增长的现代网站、定制门户与 AI 自动化。',
      quickLinksTitle: '快速链接',
      connectTitle: '联系方式',
      location: '印度泰米尔纳德邦哥印拜陀',
      copyright: '© 2026 SD AI Studio. 源于哥印拜陀，服务全球。',
    },
    fab: {
      whatsappTitle: 'WhatsApp 聊天',
      callTitle: '致电 +91 85268 57215',
    },
  },

  ja: {
    nav: {
      links: [
        { label: 'サービス', href: '#services' },
        { label: '実績', href: '#portfolio' },
        { label: 'プロセス', href: '#process' },
        { label: '代表について', href: '#about' },
        { label: 'お問い合わせ', href: '#contact' },
      ],
      cta: '無料相談を予約',
      switchLanguageLabel: '言語を選択',
    },
    hero: {
      badge: 'AI ファースト Web スタジオ • インド・コインバトール',
      headline: '成長を加速するWebサイト・ポータル & AI自動化。',
      subheadline:
        '実際のビジネス課題を、公開Webサイト、カスタムポータル、AIエージェント、自動化ワークフローへスピーディに具現化します。',
      primaryCta: 'プロジェクトを相談',
      secondaryCta: '公開実績を見る',
      interactiveHint: 'ドラッグまたはカーソル移動で3Dコアを操作できます',
      trustItems: [
        '10年以上の顧客対応経験',
        '2つの本番稼働プラットフォーム',
        '3× AI 認定資格',
        'インド＆世界対応',
      ],
      floatingStats: [
        { value: '2', label: '稼働プラットフォーム' },
        { value: '1,000+', label: '指導実績（名）' },
        { value: '3×', label: 'AI 認定' },
      ],
    },
    services: {
      eyebrow: 'サービス内容',
      title: '時間を生み出し、顧客を獲得するデジタルシステム',
      subtitle:
        '成果につながるWebサイトから自律型AIワークフローまで、スピード・明瞭さ・実用的なROIにこだわって構築します。',
      coreBadge: '中核',
      cta: 'WhatsAppで相談',
      items: [
        {
          id: 'websites',
          icon: 'Globe',
          isCore: true,
          title: '企業サイト・ランディングページ',
          description:
            '高速・モバイルファースト・SEO対応で、訪問者をWhatsAppでの問い合わせや成約へ導くWebサイト。',
          tags: ['レスポンシブUI', 'SEO対応', '高速ホスティング'],
          accent: 'from-indigo-500/25 via-violet-500/10 to-transparent',
          borderHover: 'group-hover:border-indigo-400/50',
          iconColor: 'text-indigo-300 bg-indigo-500/15 border-indigo-400/30',
        },
        {
          id: 'portals',
          icon: 'LayoutDashboard',
          isCore: true,
          title: 'カスタムWebポータル・ダッシュボード',
          description:
            '顧客ポータル、受講生ダッシュボード、予約機能、管理画面など日々の運用を効率化する仕組みを構築。',
          tags: ['権限管理', 'リアルタイム管理', 'クラウド連携'],
          accent: 'from-cyan-500/25 via-blue-500/10 to-transparent',
          borderHover: 'group-hover:border-cyan-400/50',
          iconColor: 'text-cyan-300 bg-cyan-500/15 border-cyan-400/30',
        },
        {
          id: 'ai-agents',
          icon: 'Bot',
          isCore: false,
          title: 'AIエージェント・チャットボット',
          description:
            '社内知識に基づくRAGサポートエージェント、音声エージェント、MCPツール連携を実装します。',
          tags: ['RAGサポート', '音声エージェント', 'MCP連携'],
          accent: 'from-violet-500/25 via-fuchsia-500/10 to-transparent',
          borderHover: 'group-hover:border-violet-400/50',
          iconColor: 'text-violet-300 bg-violet-500/15 border-violet-400/30',
        },
        {
          id: 'automation',
          icon: 'Workflow',
          isCore: false,
          title: 'ワークフロー自動化',
          description:
            'n8nパイプライン、即時リード獲得、WhatsApp自動化、CRM連携、AIを活用したExcelレポート作成。',
          tags: ['n8n自動化', 'WhatsApp連携', 'AI × Excel'],
          accent: 'from-emerald-500/20 via-cyan-500/10 to-transparent',
          borderHover: 'group-hover:border-emerald-400/50',
          iconColor: 'text-emerald-300 bg-emerald-500/15 border-emerald-400/30',
        },
        {
          id: 'media',
          icon: 'Sparkles',
          isCore: false,
          title: '生成AIメディア制作',
          description:
            'SNSや広告向けに、ブランドに沿ったAI画像やショート動画クリエイティブを素早く制作します。',
          tags: ['AI画像', 'ショート動画', 'ブランド素材'],
          accent: 'from-fuchsia-500/20 via-pink-500/10 to-transparent',
          borderHover: 'group-hover:border-fuchsia-400/50',
          iconColor: 'text-fuchsia-300 bg-fuchsia-500/15 border-fuchsia-400/30',
        },
        {
          id: 'apps',
          icon: 'Smartphone',
          isCore: false,
          title: 'モバイルアプリ・個別連携',
          description:
            '業務フローに合わせたクロスプラットフォームアプリ、API連携、決済導入、外部ツール統合を実現。',
          tags: ['API連携', 'モバイル対応', 'カスタム設計'],
          accent: 'from-amber-500/20 via-orange-500/10 to-transparent',
          borderHover: 'group-hover:border-amber-400/50',
          iconColor: 'text-amber-300 bg-amber-500/15 border-amber-400/30',
        },
      ],
    },
    portfolio: {
      eyebrow: '公開ケーススタディ',
      title: '実際のユーザーに利用されている本番システム',
      subtitle:
        'モックアップではありません。コインバトールのチェスアカデミーを支える2つの稼働プラットフォームをご覧ください。',
      liveLabel: '本番稼働中',
      builtWithLabel: '構築ツール',
      visitLabel: 'サイトを見る',
      items: [
        {
          id: 'ccc-website',
          title: 'Coimbatore Chess Centre 公式サイト',
          url: 'https://coimbatorechesscentre.com',
          displayUrl: 'coimbatorechesscentre.com',
          builtWith: 'Bolt.new & Antigravity',
          category: '公開Webサイト',
          description:
            '保護者の信頼を高める構成で、カリキュラム・実績・スケジュール・WhatsApp直接相談を備えたアカデミー公式サイト。',
          highlights: [
            '地域検索に強い高速なモバイル体験',
            'わかりやすいコース案内と無料体験予約CTA',
            '信頼感を高める整理されたビジュアル設計',
          ],
          mockupType: 'website',
        },
        {
          id: 'ccc-portal',
          title: 'Coimbatore Chess Centre ポータル',
          url: 'https://portal.coimbatorechesscentre.com',
          displayUrl: 'portal.coimbatorechesscentre.com',
          builtWith: 'Bolt.new & Antigravity',
          category: 'カスタムWebポータル',
          description:
            '運営管理、現役受講生の追跡、クラス編成、円滑な連絡フローを一元化する専用Webポータル。',
          highlights: [
            '200名以上の現役受講生を効率的に管理',
            '散在していた管理表を統合ダッシュボードへ集約',
            'スマホ・PC双方で安全に使えるレスポンシブ設計',
          ],
          mockupType: 'portal',
        },
      ],
    },
    techStrip: {
      eyebrow: '最新のAI・Webツールを活用',
      title: '迅速で確かな納品を支える技術スタック',
    },
    process: {
      eyebrow: '進め方',
      title: 'アイデアから公開まで、3つの明確なステップ',
      subtitle:
        '大掛かりな代理店の遅延は不要。明快な対話、AIを活用した高速開発、スムーズな引き継ぎを行います。',
      steps: [
        {
          num: '01',
          title: 'ヒアリング通話',
          description:
            '専門用語を使わず、目標・対象顧客・課題・成果物を短時間で明確化します。',
          detail: '20〜30分の無料相談',
        },
        {
          num: '02',
          title: 'AI活用による高速開発',
          description:
            'モダンなAI支援エンジニアリングで設計・開発を進め、ライブプレビューを随時共有します。',
          detail: '透明性の高い進捗共有',
        },
        {
          num: '03',
          title: '公開＆自動化引き継ぎ',
          description:
            '本番公開、WhatsApp・リード自動化の接続、PC・スマホ検証、操作説明まで丁寧に完了します。',
          detail: '本番公開＋操作ガイド',
        },
      ],
    },
    about: {
      eyebrow: '創業者について',
      title: 'エンジニア・教育者・AI自動化スペシャリストが構築',
      name: 'Naveenkumar',
      role: '創業者・SD AI Studio',
      location: 'インド・タミルナードゥ州コインバトール',
      credentials:
        'B.E. in Electronics and Communication Engineering | 認定AI自動化＆デジタルワークフォーススペシャリスト',
      bio: '工学的な精密さと誠実な対話を両立しています。10年間にわたりチェス指導と保護者対応を経験したからこそ、課題を丁寧に聴き、複雑さをシンプルにして使いやすいシステムをお届けします。',
      badges: [
        {
          title: 'B.E. ECE',
          subtitle: 'Sri Krishna College of Engineering and Technology, Coimbatore',
        },
        {
          title: '3× AI Career Accelerator',
          subtitle: 'AIツール＆自動化認定（2026年10月）',
        },
        {
          title: '国際審判員＆FIDEレーティング保持者',
          subtitle: '大会水準の正確さ・規律・落ち着いた実行力',
        },
        {
          title: '10年の指導・顧客対応経験',
          subtitle: '1,000名以上を指導 • 現在200名が在籍',
        },
      ],
      stats: [
        { value: '10+', label: '年の経験' },
        { value: '1,000+', label: '指導実績' },
        { value: '200', label: '在籍生徒' },
        { value: '3×', label: 'AI認定' },
      ],
      connectLabel: 'SNSでつながる',
    },
    contact: {
      eyebrow: 'プロジェクトを始める',
      title: '本格的なデジタル構築を始めませんか？',
      subtitle:
        '内容を入力して送信すると、Naveenkumar宛の入力済みWhatsAppメッセージが直接開きます。',
      form: {
        nameLabel: 'お名前',
        namePlaceholder: '例：佐藤 健太',
        contactLabel: 'メールまたはWhatsApp番号',
        contactPlaceholder: '+91 98765 43210 / メール',
        serviceLabel: 'ご希望のサービス',
        services: [
          '企業サイト・ランディングページ',
          'カスタムWebポータル・ダッシュボード',
          'AIエージェント・RAGチャットボット',
          'n8n・WhatsApp ワークフロー自動化',
          '生成AIメディア（画像・動画）',
          'モバイルアプリ・個別連携',
          '未定 — 相談したい',
        ],
        detailsLabel: 'プロジェクト内容',
        detailsPlaceholder: '事業内容、目標、ご希望のスケジュールを簡潔にご記入ください...',
        submitLabel: 'WhatsAppで送信',
        helper: '入力内容が反映された状態で +91 85268 57215 のWhatsAppが開きます。',
        errorMsg: '送信前にお名前と簡単なプロジェクト内容をご入力ください。',
      },
      founderCard: {
        name: 'Naveenkumar',
        role: '創業者・SD AI Studio',
        note: 'WhatsApp・メールで迅速に返信します',
      },
      cards: {
        whatsapp: 'WhatsAppチャット',
        phone: 'お電話',
        email: 'メール',
        location: '所在地',
        availability: 'コインバトール・タミルナードゥ州 • インド＆世界対応',
      },
    },
    footer: {
      tagline: '確かな事業成長のためのモダンWebサイト、カスタムポータル、AI自動化。',
      quickLinksTitle: 'クイックリンク',
      connectTitle: '連絡先',
      location: 'インド・タミルナードゥ州コインバトール',
      copyright: '© 2026 SD AI Studio. コインバトールから世界へ。',
    },
    fab: {
      whatsappTitle: 'WhatsAppで相談',
      callTitle: '電話 +91 85268 57215',
    },
  },

  ko: {
    nav: {
      links: [
        { label: '서비스', href: '#services' },
        { label: '포트폴리오', href: '#portfolio' },
        { label: '프로세스', href: '#process' },
        { label: '소개', href: '#about' },
        { label: '문의', href: '#contact' },
      ],
      cta: '무료 상담 예약',
      switchLanguageLabel: '언어 선택',
    },
    hero: {
      badge: 'AI 퍼스트 웹 스튜디오 • 인도 코임바토르',
      headline: '성장을 위한 웹사이트·포털 & AI 자동화.',
      subheadline:
        '실제 비즈니스 요구를 라이브 웹사이트, 맞춤형 웹 포털, AI 에이전트, 자동화 워크플로우로 빠르게 구현합니다.',
      primaryCta: '프로젝트 시작하기',
      secondaryCta: '라이브 작업 보기',
      interactiveHint: '드래그하거나 커서를 움직여 3D 코어와 상호작용하세요',
      trustItems: [
        '10년 이상의 고객 소통 경험',
        '2개의 실제 운영 플랫폼',
        '3× AI 인증',
        '인도 및 전 세계 서비스',
      ],
      floatingStats: [
        { value: '2', label: '운영 플랫폼' },
        { value: '1,000+', label: '교육 수료생' },
        { value: '3×', label: 'AI 인증' },
      ],
    },
    services: {
      eyebrow: '서비스 영역',
      title: '시간을 절약하고 고객을 확보하는 디지털 시스템',
      subtitle:
        '전환 중심 웹사이트부터 자율형 AI 워크플로우까지, 속도·명확성·실질적 ROI에 초점을 맞춰 구축합니다.',
      coreBadge: '핵심',
      cta: 'WhatsApp 문의',
      items: [
        {
          id: 'websites',
          icon: 'Globe',
          isCore: true,
          title: '비즈니스 웹사이트 & 랜딩 페이지',
          description:
            '방문자를 WhatsApp 문의, 전화 및 실제 고객으로 전환하도록 설계된 빠르고 SEO에 최적화된 모바일 우선 웹사이트.',
          tags: ['반응형 UI', 'SEO 최적화', '고속 호스팅'],
          accent: 'from-indigo-500/25 via-violet-500/10 to-transparent',
          borderHover: 'group-hover:border-indigo-400/50',
          iconColor: 'text-indigo-300 bg-indigo-500/15 border-indigo-400/30',
        },
        {
          id: 'portals',
          icon: 'LayoutDashboard',
          isCore: true,
          title: '맞춤형 웹 포털 & 대시보드',
          description:
            '고객 포털, 수강생 대시보드, 예약 도구 및 관리자 패널로 일상 운영을 간소화합니다.',
          tags: ['권한 관리', '실시간 추적', '클라우드 데이터'],
          accent: 'from-cyan-500/25 via-blue-500/10 to-transparent',
          borderHover: 'group-hover:border-cyan-400/50',
          iconColor: 'text-cyan-300 bg-cyan-500/15 border-cyan-400/30',
        },
        {
          id: 'ai-agents',
          icon: 'Bot',
          isCore: false,
          title: 'AI 에이전트 & 챗봇',
          description:
            '비즈니스 지식을 기반으로 작동하는 RAG 고객지원 에이전트, 음성 에이전트, MCP 도구 연동을 구축합니다.',
          tags: ['RAG 지원', '음성 에이전트', 'MCP 연동'],
          accent: 'from-violet-500/25 via-fuchsia-500/10 to-transparent',
          borderHover: 'group-hover:border-violet-400/50',
          iconColor: 'text-violet-300 bg-violet-500/15 border-violet-400/30',
        },
        {
          id: 'automation',
          icon: 'Workflow',
          isCore: false,
          title: '워크플로우 자동화',
          description:
            'n8n 파이프라인, 즉시 리드 수집, WhatsApp 자동화, CRM 동기화 및 AI 기반 Excel 리포팅을 구현합니다.',
          tags: ['n8n 파이프라인', 'WhatsApp 자동화', 'AI Excel'],
          accent: 'from-emerald-500/20 via-cyan-500/10 to-transparent',
          borderHover: 'group-hover:border-emerald-400/50',
          iconColor: 'text-emerald-300 bg-emerald-500/15 border-emerald-400/30',
        },
        {
          id: 'media',
          icon: 'Sparkles',
          isCore: false,
          title: '생성형 AI 미디어',
          description:
            '소셜 미디어와 광고를 위한 브랜드 맞춤형 AI 이미지 및 숏폼 비디오 콘텐츠를 빠르게 제작합니다.',
          tags: ['AI 이미지', '숏폼 영상', '브랜드 에셋'],
          accent: 'from-fuchsia-500/20 via-pink-500/10 to-transparent',
          borderHover: 'group-hover:border-fuchsia-400/50',
          iconColor: 'text-fuchsia-300 bg-fuchsia-500/15 border-fuchsia-400/30',
        },
        {
          id: 'apps',
          icon: 'Smartphone',
          isCore: false,
          title: '모바일 앱 & 맞춤형 연동',
          description:
            '업무 흐름에 맞춘 크로스 플랫폼 앱, API 커넥터, 결제 게이트웨이 및 서드파티 연동을 제공합니다.',
          tags: ['API 연동', '모바일 우선', '맞춤 로직'],
          accent: 'from-amber-500/20 via-orange-500/10 to-transparent',
          borderHover: 'group-hover:border-amber-400/50',
          iconColor: 'text-amber-300 bg-amber-500/15 border-amber-400/30',
        },
      ],
    },
    portfolio: {
      eyebrow: '라이브 케이스 스터디',
      title: '실제 사용자를 서비스 중인 운영 플랫폼',
      subtitle:
        '단순한 시안이 아닙니다 — 코임바토르의 체스 아카데미를 지원하는 2개의 실제 운영 시스템을 살펴보세요.',
      liveLabel: '운영 중',
      builtWithLabel: '사용 도구',
      visitLabel: '사이트 방문',
      items: [
        {
          id: 'ccc-website',
          title: 'Coimbatore Chess Centre 웹사이트',
          url: 'https://coimbatorechesscentre.com',
          displayUrl: 'coimbatorechesscentre.com',
          builtWith: 'Bolt.new & Antigravity',
          category: '공식 비즈니스 웹사이트',
          description:
            '학부모 신뢰를 높이는 커리큘럼, 성과, 일정 안내와 직관적인 WhatsApp 문의 흐름을 갖춘 아카데미 웹사이트.',
          highlights: [
            '지역 검색에 유리한 빠른 모바일 성능',
            '명확한 교육 과정과 체험 수업 예약 CTA',
            '신뢰감을 전달하는 깔끔한 시각적 계층',
          ],
          mockupType: 'website',
        },
        {
          id: 'ccc-portal',
          title: 'Coimbatore Chess Centre 포털',
          url: 'https://portal.coimbatorechesscentre.com',
          displayUrl: 'portal.coimbatorechesscentre.com',
          builtWith: 'Bolt.new & Antigravity',
          category: '맞춤형 웹 포털',
          description:
            '아카데미 운영, 재원생 관리, 반 편성 및 원활한 소통을 돕는 전용 운영 웹 포털.',
          highlights: [
            '200명 이상의 재원생을 효율적으로 관리',
            '흩어진 수동 시트를 통합 대시보드로 대체',
            '모바일·데스크톱 모두 안전한 반응형 UI',
          ],
          mockupType: 'portal',
        },
      ],
    },
    techStrip: {
      eyebrow: '최신 AI & 웹 도구 기반',
      title: '빠르고 안정적인 구축을 뒷받침하는 기술 스택',
    },
    process: {
      eyebrow: '진행 방식',
      title: '아이디어에서 출시까지 3단계 프로세스',
      subtitle:
        '복잡한 절차나 지연 없이 명확한 소통, AI 기반 빠른 실행, 깔끔한 인계로 진행합니다.',
      steps: [
        {
          num: '01',
          title: '디스커버리 콜',
          description:
            '어려운 용어 없이 목표, 타깃 고객, 병목 요소 및 정확한 산출물을 빠르게 정리합니다.',
          detail: '20–30분 무료 상담',
        },
        {
          num: '02',
          title: 'AI 기반 빠른 구축',
          description:
            '최신 AI 보조 엔지니어링과 검증된 프레임워크로 설계·개발하며 실시간 미리보기를 공유합니다.',
          detail: '투명한 마일스톤 업데이트',
        },
        {
          num: '03',
          title: '출시 및 자동화 인계',
          description:
            '운영 배포, WhatsApp·리드 자동화 연동, 모바일·데스크톱 테스트 및 안내와 함께 깔끔히 전달합니다.',
          detail: '라이브 배포 + 가이드 제공',
        },
      ],
    },
    about: {
      eyebrow: '창립자 소개',
      title: '엔지니어, 교육자 및 AI 자동화 전문가가 만듭니다',
      name: 'Naveenkumar',
      role: '창립자, SD AI Studio',
      location: '인도 타밀나두주 코임바토르',
      credentials:
        'B.E. in Electronics and Communication Engineering | 인증 AI 자동화 및 디지털 워크포스 전문가',
      bio: '공학적인 정확성과 진솔한 소통을 결합합니다. 10년간 체스 코칭과 학부모 소통을 해온 경험으로 요구를 세심히 듣고, 복잡함을 단순화해 누구나 편하게 쓰는 시스템을 만듭니다.',
      badges: [
        {
          title: 'B.E. ECE',
          subtitle: 'Sri Krishna College of Engineering and Technology, Coimbatore',
        },
        {
          title: '3× AI Career Accelerator',
          subtitle: 'AI 도구 및 자동화 인증 (2026년 10월)',
        },
        {
          title: '국제 심판 & FIDE 레이팅 선수',
          subtitle: '대회 수준의 정확성, 규율 및 차분한 실행력',
        },
        {
          title: '10년 코칭 및 고객 소통 경험',
          subtitle: '1,000+ 명 교육 • 현재 200명 활동 중',
        },
      ],
      stats: [
        { value: '10+', label: '년 경력' },
        { value: '1,000+', label: '교육 인원' },
        { value: '200', label: '활동 수강생' },
        { value: '3×', label: 'AI 인증' },
      ],
      connectLabel: '바로 연결하기',
    },
    contact: {
      eyebrow: '프로젝트 시작',
      title: '실제로 작동하는 시스템을 만들 준비가 되셨나요?',
      subtitle:
        '필요한 내용을 작성해 제출하면 Naveenkumar에게 보낼 WhatsApp 메시지가 자동으로 열립니다.',
      form: {
        nameLabel: '이름',
        namePlaceholder: '예: 김민수',
        contactLabel: '이메일 또는 WhatsApp 번호',
        contactPlaceholder: '+91 98765 43210 또는 이메일',
        serviceLabel: '필요한 서비스',
        services: [
          '비즈니스 웹사이트 / 랜딩 페이지',
          '맞춤형 웹 포털 / 대시보드',
          'AI 에이전트 / RAG 챗봇',
          'n8n / WhatsApp 워크플로우 자동화',
          '생성형 AI 미디어 (이미지 / 영상)',
          '모바일 앱 / 맞춤형 연동',
          '미정 — 상담이 필요합니다',
        ],
        detailsLabel: '프로젝트 상세',
        detailsPlaceholder: '비즈니스, 목표 및 희망 일정을 간단히 적어주세요...',
        submitLabel: 'WhatsApp으로 보내기',
        helper: '입력한 내용과 함께 +91 85268 57215 WhatsApp이 바로 열립니다.',
        errorMsg: '보내기 전에 이름과 간단한 프로젝트 설명을 입력해 주세요.',
      },
      founderCard: {
        name: 'Naveenkumar',
        role: '창립자, SD AI Studio',
        note: 'WhatsApp 및 이메일로 빠르게 답변합니다',
      },
      cards: {
        whatsapp: 'WhatsApp 채팅',
        phone: '직접 통화',
        email: '이메일',
        location: '위치',
        availability: '코임바토르, 타밀나두 • 인도 및 전 세계',
      },
    },
    footer: {
      tagline: '측정 가능한 비즈니스 성장을 위한 모던 웹사이트, 맞춤형 포털 및 AI 자동화.',
      quickLinksTitle: '빠른 링크',
      connectTitle: '연락처',
      location: '인도 타밀나두주 코임바토르',
      copyright: '© 2026 SD AI Studio. 코임바토르에서 세계로.',
    },
    fab: {
      whatsappTitle: 'WhatsApp 채팅',
      callTitle: '전화 +91 85268 57215',
    },
  },
};
