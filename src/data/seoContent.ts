import type {BlogPost, FaqItem} from '../types/telechat';

export const SEO_IMAGES = {
  heroStudio: '/src/assets/images/hero_telechat_studio_1796412599534.jpg',
  websiteBuilder:
    '/src/assets/images/feature_website_builder_1796412599982.jpg',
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
    title: 'TeleChat — Your Intelligent AI Assistant (2026)',
    description:
      'Use TeleChat 2026 AI Chat, live HTML Website Builder, Code Assistant, and SEO tools in your browser—with voice, team workspaces, and more coming in 2027.',
    keywords:
      'telechat, ai assistant 2026, ai chat, chat with ai, ai website builder, ai code generator, create website with ai, intelligent chatbot, telechat 2027 roadmap',
  },
  '/features': {
    title: 'TeleChat Features — All 2026 Tools & 2027 Roadmap',
    description:
      'Explore all TeleChat 2026 features including AI Chat, Website Builder, Code Assistant, File Analysis, and SEO—plus voice and team tools coming in 2027.',
    keywords:
      'telechat 2026 features, ai website builder, ai code generator, file analysis ai, telechat 2027 coming soon',
  },
  '/pricing': {
    title: 'TeleChat Pricing — Free, Plus & Pro Web Plans',
    description:
      'Compare TeleChat Free, Plus, and Pro web plans. Start chatting and building websites with AI for free, or scale with unlimited file analysis.',
    keywords:
      'free ai assistant, telechat pricing, ai chat subscription, ai website builder pricing',
  },
  '/about': {
    title: 'About TeleChat — Mission & Web Platform Architecture',
    description:
      'Learn how TeleChat combines fast streaming AI reasoning, clean semantic web architecture, and privacy-first design for everyday builders.',
    keywords:
      'about telechat, ai platform, intelligent assistant engineering, privacy-first ai',
  },
  '/blog': {
    title: 'TeleChat Blog — AI Engineering, SEO & Web Guides',
    description:
      'Read practical guides on building websites with AI, technical SEO architecture, code generation workflows, and modern web productivity.',
    keywords:
      'ai blog, create website with ai, ai coding workflows, seo for ai websites',
  },
  '/contact': {
    title: 'Contact & Help Center — TeleChat Web Support',
    description:
      'Browse TeleChat FAQs, technical SEO documentation, or send a direct message to our support and engineering team.',
    keywords: 'telechat support, telechat help center, contact telechat',
  },
  '/login': {
    title: 'Sign In to TeleChat — AI Assistant Web Account',
    description:
      'Sign in to your TeleChat account to access saved AI conversations, generated website builds, and personalized preferences.',
    keywords: 'telechat login, ai chat sign in',
  },
  '/signup': {
    title: 'Create a TeleChat Account — Start Free Today',
    description:
      'Register for a free TeleChat web account to chat with AI, build responsive websites, write code, and analyze documents.',
    keywords: 'telechat signup, free ai assistant account',
  },
  '/reset-password': {
    title: 'Reset Password — TeleChat Account Recovery',
    description:
      'Recover access to your TeleChat web account securely with instant password reset.',
    keywords: 'telechat password reset, account recovery',
  },
  '/chat': {
    title: 'Chat with TeleChat — Live AI Assistant & Builder',
    description:
      'Use TeleChat live in your browser for fast AI answers, responsive HTML website generation, code writing, and document analysis.',
    keywords: 'telechat chat, chat with ai, ai website builder, free ai assistant',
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
      {label: 'History & Sync', value: 'Cloud web history'},
      {label: 'Response speed', value: 'Fast streaming'},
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
      {label: 'Website Builder', value: 'Unlimited previews & HTML export'},
      {label: 'File uploads', value: 'Up to 25 MB (CSV, JSON, code, images)'},
      {label: 'History & Sync', value: 'Full searchable archive'},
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
      'Dedicated capacity, batch analysis, custom SEO meta exports, and shared team prompt libraries.',
    cta: 'Choose Pro',
    highlighted: false,
    limits: [
      {label: 'Daily messages', value: 'Unlimited + batch processing'},
      {label: 'Website Builder', value: 'Multi-page export + SEO metadata'},
      {label: 'File uploads', value: 'Up to 100 MB per workspace'},
      {label: 'History & Sync', value: 'Team shared libraries'},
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
          'Once the live preview renders, you can request targeted refinements—such as adjusting mobile column stacking or adding a pricing calculator—and export the complete standalone HTML file in one click.',
        ],
      },
    ],
  },
  {
    slug: 'seo-architecture-for-ai-saas-platforms',
    title: 'Technical SEO Architecture for AI Websites in 2026',
    excerpt:
      'A practical checklist covering semantic headings, dynamic XML sitemaps, canonical hygiene, and Schema.org structured data for web products.',
    category: 'SEO & Growth',
    author: 'Marcus Chen',
    authorRole: 'Growth Systems Engineer',
    publishedAt: 'November 12, 2026',
    readTime: '6 min read',
    metaTitle: 'Technical SEO Architecture for AI Websites | TeleChat Blog',
    metaDescription:
      'Implement clean permalinks, XML sitemaps, Open Graph cards, and Schema.org JSON-LD markup so Google indexes your website cleanly.',
    sections: [
      {
        heading: 'Why clean URLs and semantic headings still win',
        paragraphs: [
          'Search engines evaluate structure before aesthetics. Every public route should expose one unambiguous H1 element, unique 50–60 character title tags, and descriptive 150–160 character meta descriptions without keyword stuffing.',
          'Avoid parameterized query routes like /page?id=42 for primary documentation or feature pages. Clean permalinks such as /features, /pricing, and /blog/seo-architecture-for-ai-saas-platforms improve crawl clarity and click-through trust.',
        ],
      },
      {
        heading: 'Embedding Schema.org JSON-LD for rich snippets',
        paragraphs: [
          'Adding SoftwareApplication, Organization, and FAQPage JSON-LD blocks gives crawlers machine-readable context about pricing tiers, supported capabilities, and common user questions.',
        ],
        codeSnippet: `{
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "name": "TeleChat — AI Assistant",
  "applicationCategory": "ProductivityApplication",
  "operatingSystem": "Web"
}`,
      },
    ],
  },
  {
    slug: 'ai-prompting-patterns-for-seo-content',
    title: 'Writing High-Ranking Technical Guides with AI Assistance',
    excerpt:
      'How editorial teams combine structured outlines, real benchmarks, and clean semantic HTML to rank faster on Google Search.',
    category: 'SEO & Growth',
    author: 'Priya Nair',
    authorRole: 'Editorial Systems Lead',
    publishedAt: 'November 4, 2026',
    readTime: '5 min read',
    metaTitle: 'Writing High-Ranking Technical Guides with AI | TeleChat',
    metaDescription:
      'Discover practical workflows for drafting clear, search-optimized articles with clean headings, concrete examples, and accurate metadata.',
    sections: [
      {
        heading: 'Lead with search intent and concrete answers',
        paragraphs: [
          'Search engines reward pages that answer the reader’s question immediately instead of burying solutions under generic filler paragraphs. Start every section with the core takeaway, then back it up with examples or code.',
        ],
      },
      {
        heading: 'Optimize titles, descriptions, and internal links',
        paragraphs: [
          'Pair each article with a concise 50–60 character title tag, a 150–160 character meta description, and natural internal links connecting related feature and pricing pages.',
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

export interface RoadmapItem {
  id: string;
  quarter: string;
  title: string;
  summary: string;
  detail: string;
}

export const ROADMAP_2027: RoadmapItem[] = [
  {
    id: 'voice-2027',
    quarter: 'Q1 2027',
    title: 'Real-Time Voice & Live Audio Mode',
    summary: 'Hands-free two-way voice conversations directly in the browser.',
    detail:
      'Speak naturally with TeleChat for rapid brainstorming, live code walkthroughs, and spoken explanations with low-latency audio streaming.',
  },
  {
    id: 'multipage-2027',
    quarter: 'Q1 2027',
    title: 'Multi-Page Website & Project ZIP Export',
    summary: 'Generate full multi-route websites with shared navigation and SEO.',
    detail:
      'Expand Website Builder from single-page previews into complete multi-page HTML and Tailwind project bundles ready to deploy anywhere.',
  },
  {
    id: 'grounding-2027',
    quarter: 'Q2 2027',
    title: 'Live Web Search & Source Citations',
    summary: 'Verified answers backed by live web results and clickable links.',
    detail:
      'Pull current documentation, benchmarks, and market updates directly into your chat threads with inline source verification.',
  },
  {
    id: 'teams-2027',
    quarter: 'Q2 2027',
    title: 'Shared Team Workspaces & Prompt Libraries',
    summary: 'Collaborate on threads, saved builds, and reusable team prompts.',
    detail:
      'Organize shared folders for engineering, editorial, and growth teams with role permissions and consistent brand instructions.',
  },
  {
    id: 'visuals-2027',
    quarter: 'Q3 2027',
    title: 'Built-In Visual & Diagram Generation',
    summary: 'Generate custom hero visuals and social cards inside the chat.',
    detail:
      'Pair Website Builder and Content Studio with instant bespoke graphics and Open Graph banners sized for web publishing.',
  },
  {
    id: 'deploy-2027',
    quarter: 'Q4 2027',
    title: 'Automated SEO Audits & One-Click Publish',
    summary: 'Continuous title, sitemap, and Git repository deployment checks.',
    detail:
      'Validate meta lengths, canonical links, and structured data before shipping generated sites straight to your live domain.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    category: 'General',
    question: 'What is included in TeleChat in 2026?',
    answer:
      'TeleChat 2026 runs directly in your browser and includes six production tools: Instant and Deep streaming AI Chat, Live HTML Website Builder, Full-Stack Code Assistant, File & Image Analysis, SEO Content Writing, and Technical SEO infrastructure (XML sitemap, robots.txt, and JSON-LD).',
  },
  {
    category: '2027 Roadmap',
    question: 'What new features are coming to TeleChat in 2027?',
    answer:
      'Planned 2027 releases include Real-Time Browser Voice Mode, Multi-Page Website Project Exports, Live Web Search Citations, Shared Team Workspaces, Built-In Visual Generation, and Automated SEO Audits & One-Click Publishing.',
  },
  {
    category: 'Website Builder',
    question: 'Can I preview and export websites generated by TeleChat?',
    answer:
      'Yes. In Website Builder mode, TeleChat renders an interactive live preview directly beside the generated source code so you can inspect the layout and download a standalone HTML file.',
  },
  {
    category: 'SEO',
    question: 'How is the TeleChat website optimized for Google Search?',
    answer:
      'Every route features a unique 50–60 character title tag, a 150–160 character meta description, a single H1 heading, clean permalinks, Open Graph and Twitter metadata, dynamic XML sitemap, robots.txt, and Schema.org JSON-LD structured data.',
  },
  {
    category: 'Pricing',
    question: 'Is there a free plan for TeleChat?',
    answer:
      'Yes. The Free tier gives you 50 daily messages, starter Website Builder previews, and 2 MB file uploads with no credit card required.',
  },
  {
    category: 'Security & Privacy',
    question: 'How are my account credentials and AI requests handled?',
    answer:
      'Passwords are hashed with bcrypt, sessions use signed JWT tokens, and AI requests are routed strictly through our server-side API layer so provider keys never reach the browser.',
  },
];
