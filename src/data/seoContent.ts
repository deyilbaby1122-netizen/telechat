import type {BlogPost, FaqItem} from '../types/telechat';

export const SEO_IMAGES = {
  heroStudio: '/src/assets/images/hero_telechat_studio_1796412599534.jpg',
  websiteBuilder:
    '/src/assets/images/feature_website_builder_1796412599982.jpg',
  mobileShowcase:
    '/src/assets/images/mobile_telechat_showcase_1796412600117.jpg',
  blogEngineering:
    '/src/assets/images/blog_ai_engineering_1796412601109.jpg',
};

export interface RouteSeoConfig {
  title: string;
  description: string;
  keywords: string;
}

export const ROUTE_SEO: Record<string, RouteSeoConfig> = {
  '/': {
    title: 'TeleChat — Your Intelligent AI Assistant',
    description:
      'Chat with TeleChat AI, generate production code, build complete websites, and analyze documents across web, iOS, and Android.',
    keywords:
      'telechat, ai assistant, ai chat, chat with ai, ai website builder, ai code generator, create website with ai, ai app builder, intelligent chatbot, free ai assistant',
  },
  '/features': {
    title: 'TeleChat Features — AI Chat, Website Builder & Code',
    description:
      'Explore TeleChat capabilities including intelligent AI chat, instant HTML website generation, full-stack code assistance, and document analysis.',
    keywords:
      'ai website builder, ai code generator, file analysis ai, telechat features, intelligent chatbot',
  },
  '/pricing': {
    title: 'TeleChat Pricing — Free, Plus & Pro AI Plans',
    description:
      'Compare TeleChat Free, Plus, and Pro plans. Start chatting and building websites with AI for free, or scale with unlimited file analysis.',
    keywords:
      'free ai assistant, telechat pricing, ai chat subscription, ai website builder pricing',
  },
  '/about': {
    title: 'About TeleChat — Mission & Platform Architecture',
    description:
      'Learn how TeleChat combines fast streaming AI reasoning, clean web architecture, and native mobile engineering for everyday builders.',
    keywords:
      'about telechat, ai platform, intelligent assistant engineering, privacy-first ai',
  },
  '/blog': {
    title: 'TeleChat Blog — AI Engineering, SEO & Mobile Guides',
    description:
      'Read practical guides on building websites with AI, shipping React Native Expo mobile apps, technical SEO, and modern developer workflows.',
    keywords:
      'ai blog, create website with ai, ai coding workflows, seo for ai apps',
  },
  '/contact': {
    title: 'Contact & Help Center — TeleChat Support',
    description:
      'Browse TeleChat FAQs, technical setup documentation, or send a direct message to our engineering and billing support team.',
    keywords:
      'telechat support, telechat help center, contact telechat',
  },
  '/launch-kit': {
    title: 'TeleChat Launch Kit — App Store, Play Store & SEO',
    description:
      'Access ready-to-copy Google Play and Apple App Store ASO listings, Next.js SEO code, Express backend, Expo mobile code, and launch checklists.',
    keywords:
      'aso optimization, app store publishing, play store listing, telechat launch kit',
  },
  '/login': {
    title: 'Sign In to TeleChat — AI Assistant Workspace',
    description:
      'Sign in to your TeleChat account to access synced AI conversations, saved website builds, and cross-device mobile history.',
    keywords: 'telechat login, ai chat sign in',
  },
  '/signup': {
    title: 'Create a TeleChat Account — Start Free Today',
    description:
      'Register for a free TeleChat account to chat with AI, build websites, analyze documents, and sync across web, iOS, and Android.',
    keywords: 'telechat signup, free ai assistant account',
  },
  '/reset-password': {
    title: 'Reset Password — TeleChat Account Recovery',
    description:
      'Recover access to your TeleChat AI workspace securely with instant password reset.',
    keywords: 'telechat password reset, account recovery',
  },
  '/app': {
    title: 'TeleChat Workspace — AI Chat & Website Builder',
    description:
      'Interactive TeleChat AI workspace for real-time chat, live HTML website generation, code debugging, and document analysis.',
    keywords: 'telechat workspace, chat with ai, ai website builder',
  },
};

export const PRICING_TIERS = [
  {
    id: 'free',
    name: 'Free',
    audience: 'For individual exploration',
    monthlyPrice: 0,
    annualPrice: 0,
    description:
      'Core conversational intelligence, code explanations, and starter website drafts at zero cost.',
    cta: 'Start Free',
    highlighted: false,
    limits: [
      {label: 'Daily messages', value: '50 messages / day'},
      {label: 'Website Builder', value: '3 live HTML previews / day'},
      {label: 'File uploads', value: 'Up to 2 MB per file'},
      {label: 'Mobile sync', value: 'Web, iOS & Android'},
      {label: 'Response speed', value: 'Standard streaming'},
    ],
  },
  {
    id: 'plus',
    name: 'Plus',
    audience: 'For builders & daily workflows',
    monthlyPrice: 20,
    annualPrice: 16,
    description:
      'Higher throughput for multi-file codebases, full website exports, and long document analysis.',
    cta: 'Upgrade to Plus',
    highlighted: true,
    limits: [
      {label: 'Daily messages', value: 'Unlimited standard prompts'},
      {label: 'Website Builder', value: 'Unlimited previews & ZIP export'},
      {label: 'File uploads', value: 'Up to 25 MB (PDF, CSV, code, images)'},
      {label: 'Mobile sync', value: 'Real-time cross-device history'},
      {label: 'Response speed', value: 'Priority low-latency lane'},
    ],
  },
  {
    id: 'pro',
    name: 'Pro',
    audience: 'For engineering teams & studios',
    monthlyPrice: 49,
    annualPrice: 39,
    description:
      'Dedicated workspace capacity, API access, custom system instructions, and team-wide shared libraries.',
    cta: 'Choose Pro',
    highlighted: false,
    limits: [
      {label: 'Daily messages', value: 'Unlimited + batch processing'},
      {label: 'Website Builder', value: 'Multi-page export + custom SEO meta'},
      {label: 'File uploads', value: 'Up to 100 MB per workspace'},
      {label: 'Mobile sync', value: 'Team workspaces & role controls'},
      {label: 'Response speed', value: 'Dedicated high-concurrency queue'},
    ],
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'how-telechat-builds-websites-in-seconds',
    title: 'How TeleChat Generates Production-Ready Websites from Plain Prompts',
    excerpt:
      'Inside the prompt architecture that turns natural language briefs into semantic HTML5, responsive Tailwind layouts, and clean previewable code.',
    category: 'Website Builder',
    author: 'Elena Vance',
    authorRole: 'Lead Product Architect',
    publishedAt: 'November 18, 2026',
    readTime: '5 min read',
    metaTitle: 'How TeleChat Builds Websites in Seconds | TeleChat Blog',
    metaDescription:
      'Learn how TeleChat Website Builder turns plain English prompts into semantic HTML5, responsive Tailwind CSS layouts, and live browser previews.',
    sections: [
      {
        heading: 'From static snippets to live sandboxed previews',
        paragraphs: [
          'Traditional AI chat interfaces dump raw HTML fragments into a markdown block and leave you to copy, save, and open a browser tab just to inspect spacing. TeleChat separates generation into a deterministic layout specification and an isolated preview sandbox.',
          'Every time you switch to Website Builder mode, TeleChat enforces semantic document structure: a single H1 headline, accessible contrast ratios, responsive grid breakpoints, and self-contained Tailwind utility styling.',
        ],
      },
      {
        heading: 'Structuring prompts for high-conversion landing pages',
        paragraphs: [
          'The clearest results come from specifying four elements: target audience, primary conversion action, visual palette constraints, and key proof points. Instead of asking for "a cool startup site," describe the exact sections your visitors need to make a decision.',
        ],
        codeSnippet: `Create a responsive B2B SaaS landing page for "Harbor Ledger", an automated bookkeeping platform for independent architecture studios. Include a 3-zone header, a split hero with a live trial form, a 3-tier pricing matrix, and a minimal footer.`,
      },
      {
        heading: 'Iterating and exporting clean code',
        paragraphs: [
          'Once the live iframe preview renders inside the TeleChat workspace, you can request targeted refinements—such as adjusting mobile column stacking or adding a pricing calculator—and export the complete standalone HTML file in one click.',
        ],
      },
    ],
  },
  {
    slug: 'seo-architecture-for-ai-saas-platforms',
    title: 'Technical SEO Architecture for AI SaaS Platforms in 2026',
    excerpt:
      'A practical checklist covering semantic headings, dynamic XML sitemaps, canonical hygiene, and Schema.org structured data for software products.',
    category: 'SEO & Growth',
    author: 'Marcus Chen',
    authorRole: 'Growth Systems Engineer',
    publishedAt: 'November 12, 2026',
    readTime: '6 min read',
    metaTitle: 'Technical SEO Architecture for AI SaaS | TeleChat Blog',
    metaDescription:
      'Implement clean permalinks, XML sitemaps, Open Graph cards, and Schema.org JSON-LD markup so Google indexes your AI web platform cleanly.',
    sections: [
      {
        heading: 'Why clean URLs and semantic headings still win',
        paragraphs: [
          'Search engines evaluate structure before aesthetics. Every public marketing route should expose one unambiguous H1 element, unique 50–60 character title tags, and descriptive 150–160 character meta descriptions without keyword stuffing.',
          'Avoid parameterized query routes like /page?id=42 for primary documentation or feature pages. Clean permalinks such as /features, /pricing, and /blog/seo-architecture-for-ai-saas-platforms improve crawl clarity and click-through trust.',
        ],
      },
      {
        heading: 'Embedding Schema.org JSON-LD for rich snippets',
        paragraphs: [
          'Adding SoftwareApplication, Organization, and FAQPage JSON-LD blocks gives crawlers machine-readable context about pricing tiers, supported operating systems (Web, iOS, Android), and common user questions.',
        ],
        codeSnippet: `{
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "name": "TeleChat — AI Assistant",
  "applicationCategory": "ProductivityApplication",
  "operatingSystem": "Web, iOS, Android"
}`,
      },
    ],
  },
  {
    slug: 'shipping-cross-platform-ai-apps-with-expo',
    title: 'Shipping One AI Assistant Codebase to iOS and Android with Expo',
    excerpt:
      'How we structured the TeleChat React Native mobile app with shared streaming clients, secure token storage, and App Store ASO metadata.',
    category: 'Mobile Apps',
    author: 'Priya Nair',
    authorRole: 'Mobile Platform Lead',
    publishedAt: 'November 4, 2026',
    readTime: '7 min read',
    metaTitle: 'Shipping Cross-Platform AI Apps with Expo | TeleChat',
    metaDescription:
      'Discover how TeleChat builds native iOS and Android apps from one Expo codebase with onboarding slides, chat drawer navigation, and ASO metadata.',
    sections: [
      {
        heading: 'Six focused screens instead of mobile bloat',
        paragraphs: [
          'Mobile AI assistants fail when desktop sidebars and multi-pane settings get crammed onto a 390px screen. TeleChat mobile focuses on six crisp native screens: Splash, 3-slide Onboarding, Auth, Chat, Slide-out Sidebar, and Settings.',
          'By keeping navigation shallow and touch targets at least 44px tall, users can move from opening the app to sending their first prompt in under two seconds.',
        ],
      },
      {
        heading: 'Preparing Play Store and App Store listings early',
        paragraphs: [
          'App Store Optimization starts before your final build. Aligning your app subtitle, 100-character iOS keyword field, and Google Play short description with real user search intent—such as "ai website builder" and "code generator"—dramatically lifts organic store impressions.',
        ],
      },
    ],
  },
  {
    slug: 'code-generation-workflows-for-engineering-teams',
    title: 'Code Generation Workflows That Actually Pass Production Review',
    excerpt:
      'Using TeleChat Code Assistant to scaffold API endpoints, review edge cases, and generate unit-testable TypeScript modules without boilerplate.',
    category: 'Engineering',
    author: 'David Park',
    authorRole: 'Principal Systems Engineer',
    publishedAt: 'October 28, 2026',
    readTime: '5 min read',
    metaTitle: 'Production Code Generation Workflows | TeleChat Blog',
    metaDescription:
      'Practical engineering workflows for using TeleChat Code Assistant to write, debug, and document typed TypeScript and Express APIs.',
    sections: [
      {
        heading: 'Treat the assistant as a pair programmer, not an autopilot',
        paragraphs: [
          'The highest-leverage engineering teams use TeleChat Code Assistant to explore architectural trade-offs, validate input schemas, and catch concurrency bugs before opening a pull request.',
          'When attaching an existing file in Analysis or Code mode, include the surrounding interface types so the generated patch integrates cleanly without mismatched signatures.',
        ],
      },
    ],
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    category: 'General',
    question: 'What can I build with TeleChat?',
    answer:
      'TeleChat combines five dedicated workflows in one workspace: conversational AI Chat, live HTML Website Builder, Code Assistant, File & Image Analysis, and long-form Content Creation.',
  },
  {
    category: 'Website Builder',
    question: 'Can I preview and export websites generated by TeleChat?',
    answer:
      'Yes. In Website Builder mode, TeleChat renders an interactive live preview directly beside the generated source code so you can inspect mobile and desktop layouts and download a standalone HTML file.',
  },
  {
    category: 'Mobile Apps',
    question: 'Are iOS and Android mobile apps included?',
    answer:
      'Yes. TeleChat includes a complete React Native + Expo mobile project covering Splash, Onboarding, Auth, Chat, Sidebar, and Settings screens, plus ready-to-submit Google Play and Apple App Store ASO metadata.',
  },
  {
    category: 'Pricing',
    question: 'Is there a free plan for TeleChat?',
    answer:
      'Yes. The Free tier gives you 50 daily messages, starter Website Builder previews, and 2 MB file uploads with no credit card required.',
  },
  {
    category: 'Security & Privacy',
    question: 'How are my account credentials and chat histories stored?',
    answer:
      'Passwords are hashed with bcrypt, sessions use signed JWT tokens, and AI requests are routed exclusively through our server-side API layer so provider keys never touch the browser.',
  },
];

export const ASO_METADATA = {
  googlePlay: {
    title: 'TeleChat — AI Assistant & Chat',
    shortDescription:
      'Your intelligent AI assistant. Chat, write code, build websites, and create content instantly.',
    fullDescription: `TeleChat — Your all-in-one AI assistant!

Chat with advanced AI, write code instantly, build complete websites, analyze documents, and generate content — all in one powerful app.

FEATURES
• AI Chat — Smart conversations on any topic
• Code Assistant — Write, debug, and explain code
• Website Builder — Build complete websites instantly
• File Analysis — Read PDFs, docs, spreadsheets
• Content Creation — Emails, essays, social posts
• Web Search — Up-to-date information
• Dark Mode — Easy on the eyes

Download TeleChat — Your intelligent assistant, always with you.`,
    keywords:
      'ai,chat,assistant,chatbot,website builder,code generator,ai assistant,smart ai,personal assistant',
    category: 'Productivity / Tools',
    graphics: [
      'App Icon: 512 × 512 px PNG (32-bit, no alpha transparency issues)',
      'Feature Graphic: 1024 × 500 px PNG/JPEG',
      'Phone Screenshots: 5–8 screens (1080 × 1920 px or 1242 × 2688 px)',
    ],
  },
  appleAppStore: {
    name: 'TeleChat — AI Assistant',
    subtitle: 'Chat, Build & Create with AI',
    keywords:
      'ai,chat,assistant,chatbot,website builder,code generator,smart ai,personal assistant',
    category: 'Productivity',
    description: `TeleChat — Your all-in-one AI assistant!

Chat with advanced AI, write code instantly, build complete websites, analyze documents, and generate content — all in one powerful app.

FEATURES
• AI Chat — Smart conversations on any topic
• Code Assistant — Write, debug, and explain code
• Website Builder — Build complete websites instantly
• File Analysis — Read PDFs, docs, spreadsheets
• Content Creation — Emails, essays, social posts
• Web Search — Up-to-date information
• Dark Mode — Easy on the eyes

Download TeleChat — Your intelligent assistant, always with you.`,
    graphics: [
      'App Icon: 1024 × 1024 px PNG (no transparency, sRGB)',
      'iPhone 6.7" Screenshots: 5–8 screens (1290 × 2796 px)',
      'iPhone 6.5" Screenshots: 5–8 screens (1242 × 2688 px)',
    ],
  },
};
