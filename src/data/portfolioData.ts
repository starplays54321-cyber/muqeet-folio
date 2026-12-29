import type {
  JourneyItem,
  ProjectItem,
  ServiceItem,
  SkillItem,
  SocialLink,
  TestimonialItem,
  ToolItem,
  ValuePropItem,
} from '../types/portfolio';

/**
 * ============================================================
 * CENTRALIZED PORTFOLIO CONFIGURATION
 * Update your personal details, links, CV URL, contact form
 * endpoint, projects, journey, and testimonials right here.
 * ============================================================
 */
export const PROFILE = {
  brandName: "Abdul Muqeed's Folio",
  ownerName: 'Abdul Muqeed',
  roles: 'Digital Marketer | Growth Strategist | Creative Thinker',
  eyebrow: "HELLO, I'M ABDUL MUQEED",
  availability: 'Available for Opportunities',
  headlineTop: 'Turning Digital Ideas',
  headlineHighlight: 'Into Measurable Growth.',
  taglineAlt: 'Digital Marketing That Makes Brands Grow.',
  heroDescription:
    "I'm Abdul Muqeed, a digital marketing enthusiast passionate about helping brands build their online presence, connect with the right audience, and achieve meaningful growth through creative and data-driven marketing strategies.",
  portraitPath: '/images/abdul-muqeed.jpg',
  portraitAlt: 'Portrait photograph of Abdul Muqeed',

  // Leave empty until you add your PDF to public/cv/abdul-muqeed-cv.pdf
  cvUrl: '',
  cvFileName: 'Abdul-Muqeed-CV.pdf',

  // About section copy
  aboutHeading: "More Than Marketing. It's About Making an Impact.",
  aboutParagraphs: [
    "I'm passionate about the ever-evolving world of digital marketing. I believe successful marketing is not just about reaching people; it's about understanding audiences, building meaningful connections, and turning attention into action.",
    'My approach combines creativity, strategic thinking, and analytical insights to create digital experiences that help brands grow.',
  ],
  aboutHighlights: [
    {
      label: 'Marketing Philosophy',
      text: 'Strategy before tactics. Understanding who you are speaking to—and why it matters—turns ordinary campaigns into lasting brand equity.',
    },
    {
      label: 'Career Goals',
      text: 'To collaborate with ambitious startups, businesses, and creative teams to craft digital growth systems that deliver real, measurable value.',
    },
  ],

  // Contact placeholders (replace with your real info)
  contact: {
    email: '[ADD YOUR EMAIL]',
    phone: '[ADD YOUR NUMBER]',
    location: '[ADD YOUR LOCATION]',
    // To activate live form submissions, create a free endpoint at https://formspree.io
    // or https://web3forms.com and paste the full URL below, e.g.:
    // formEndpoint: 'https://formspree.io/f/yourFormId',
    formEndpoint: '',
  },

  footerTagline:
    'Building connections. Creating strategies. Driving digital growth.',
  copyright: '© 2026 Abdul Muqeed. All Rights Reserved.',
};

export const SOCIAL_LINKS: SocialLink[] = [
  { name: 'LinkedIn', url: '#', isPlaceholder: true },
  { name: 'Instagram', url: '#', isPlaceholder: true },
  { name: 'Facebook', url: '#', isPlaceholder: true },
  { name: 'X', url: '#', isPlaceholder: true },
  { name: 'GitHub', url: '#', isPlaceholder: true },
];

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export const MARQUEE_ITEMS = [
  'SOCIAL MEDIA MARKETING',
  'SEO STRATEGY',
  'SEARCH ENGINE MARKETING',
  'CONTENT MARKETING',
  'PERFORMANCE MARKETING',
  'BRAND STRATEGY',
  'EMAIL MARKETING',
  'DIGITAL GROWTH',
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'social-media',
    number: '01',
    title: 'Social Media Marketing',
    description:
      'Building engaging social media strategies to increase brand awareness and audience engagement.',
    icon: 'share2',
    tag: 'Awareness & Community',
  },
  {
    id: 'seo',
    number: '02',
    title: 'Search Engine Optimization (SEO)',
    description:
      'Improving website visibility and helping businesses attract organic traffic.',
    icon: 'search',
    tag: 'Organic Growth',
  },
  {
    id: 'sem',
    number: '03',
    title: 'Search Engine Marketing (SEM)',
    description:
      'Creating strategic paid search campaigns focused on relevant audiences and business goals.',
    icon: 'target',
    tag: 'Paid Search',
  },
  {
    id: 'content-marketing',
    number: '04',
    title: 'Content Marketing',
    description:
      'Developing valuable content that attracts, engages, and builds trust with audiences.',
    icon: 'fileText',
    tag: 'Storytelling',
  },
  {
    id: 'performance-marketing',
    number: '05',
    title: 'Performance Marketing',
    description:
      'Using campaign data and optimization strategies to improve marketing performance.',
    icon: 'trendingUp',
    tag: 'Optimization',
  },
  {
    id: 'brand-strategy',
    number: '06',
    title: 'Brand Strategy',
    description:
      'Helping businesses develop a consistent digital identity and stronger market positioning.',
    icon: 'compass',
    tag: 'Positioning',
  },
  {
    id: 'email-marketing',
    number: '07',
    title: 'Email Marketing',
    description:
      'Creating targeted email campaigns to nurture relationships and encourage conversions.',
    icon: 'mail',
    tag: 'Retention',
  },
  {
    id: 'digital-strategy',
    number: '08',
    title: 'Digital Marketing Strategy',
    description:
      'Developing integrated marketing strategies aligned with business objectives.',
    icon: 'layers',
    tag: 'Full-Funnel',
  },
];

export const MARKETING_SKILLS: SkillItem[] = [
  { name: 'Social Media Marketing', category: 'Channels', status: 'Editable Placeholder' },
  { name: 'SEO', category: 'Organic', status: 'Editable Placeholder' },
  { name: 'SEM', category: 'Paid', status: 'Editable Placeholder' },
  { name: 'Content Strategy', category: 'Creative', status: 'Editable Placeholder' },
  { name: 'Email Marketing', category: 'Retention', status: 'Editable Placeholder' },
  { name: 'Lead Generation', category: 'Growth', status: 'Editable Placeholder' },
  { name: 'Marketing Analytics', category: 'Data', status: 'Editable Placeholder' },
  { name: 'Audience Research', category: 'Strategy', status: 'Editable Placeholder' },
  { name: 'Campaign Strategy', category: 'Strategy', status: 'Editable Placeholder' },
  { name: 'Performance Marketing', category: 'Growth', status: 'Editable Placeholder' },
];

export const MARKETING_TOOLS: ToolItem[] = [
  {
    id: 'ga4',
    name: 'Google Analytics 4',
    category: 'Analytics',
    description: 'Event tracking, audience insights & funnel measurement.',
    editableNote: 'Editable placeholder',
  },
  {
    id: 'google-ads',
    name: 'Google Ads',
    category: 'Paid Search',
    description: 'Search, display, and keyword bidding campaign planning.',
    editableNote: 'Editable placeholder',
  },
  {
    id: 'gsc',
    name: 'Google Search Console',
    category: 'SEO',
    description: 'Indexing checks, query visibility & search health.',
    editableNote: 'Editable placeholder',
  },
  {
    id: 'meta-ads',
    name: 'Meta Ads Manager',
    category: 'Paid Social',
    description: 'Audience targeting, creative testing & campaign setup.',
    editableNote: 'Editable placeholder',
  },
  {
    id: 'canva',
    name: 'Canva',
    category: 'Design',
    description: 'Social media creatives, carousels & presentation decks.',
    editableNote: 'Editable placeholder',
  },
  {
    id: 'wordpress',
    name: 'WordPress',
    category: 'CMS & Web',
    description: 'Landing pages, content publishing & on-page SEO setup.',
    editableNote: 'Editable placeholder',
  },
  {
    id: 'mailchimp',
    name: 'Mailchimp',
    category: 'Email',
    description: 'Email lists, campaign newsletters & automation flows.',
    editableNote: 'Editable placeholder',
  },
  {
    id: 'gtm',
    name: 'Google Tag Manager',
    category: 'Tracking',
    description: 'Clean tag deployment without editing site source code.',
    editableNote: 'Editable placeholder',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'social-media-campaign',
    title: 'Social Media Campaign',
    category: 'Social Media',
    isDemo: true,
    visualTheme: 'lime',
    thumbnailLabel: 'CAMPAIGN CONCEPT // 01',
    summary:
      'A structured social content blueprint designed to lift engagement, clarify brand voice, and build a consistent posting cadence.',
    overview:
      '[Demonstration Project Placeholder] Replace this overview with details about your real social media campaign—the brand goal, target platforms, timeline, and creative direction.',
    role: '[Editable: e.g., Social Media Strategist / Content Planner]',
    strategy: [
      'Define target audience personas and core content pillars.',
      'Build a balanced weekly calendar mixing educational, storytelling, and promotional posts.',
      'Establish visual templates for consistent feed identity and clear CTAs.',
      'Track engagement signals and iterate monthly based on audience response.',
    ],
    results:
      '[Replace with verified outcomes once available — e.g., real reach, engagement rate, or follower growth metrics.]',
    tools: ['Meta Ads Manager', 'Canva', 'Analytics'],
  },
  {
    id: 'seo-optimization-project',
    title: 'SEO Optimization Project',
    category: 'SEO',
    isDemo: true,
    visualTheme: 'emerald',
    thumbnailLabel: 'SEARCH VISIBILITY // 02',
    summary:
      'A comprehensive on-page and technical SEO audit concept focused on search intent, clean structure, and organic discoverability.',
    overview:
      '[Demonstration Project Placeholder] Replace this section with an actual website SEO audit or optimization project, outlining the initial issues found and improvements made.',
    role: '[Editable: e.g., SEO Analyst / On-Page Specialist]',
    strategy: [
      'Conduct keyword and search-intent mapping for priority landing pages.',
      'Optimize title tags, meta descriptions, headings, and internal links.',
      'Audit mobile usability, page speed cues, and crawlability via Search Console.',
      'Create an editorial backlog targeting long-tail informational queries.',
    ],
    results:
      '[Replace with verified Search Console or Analytics metrics once your real project is complete.]',
    tools: ['Google Search Console', 'Google Analytics 4', 'WordPress'],
  },
  {
    id: 'google-ads-campaign',
    title: 'Google Ads Campaign',
    category: 'SEM & Paid',
    isDemo: true,
    visualTheme: 'cyan',
    thumbnailLabel: 'PAID SEARCH // 03',
    summary:
      'A paid search campaign architecture built around tightly themed ad groups, negative keyword discipline, and landing page relevance.',
    overview:
      '[Demonstration Project Placeholder] Use this slot to showcase a real Google Ads search campaign, including your campaign objective, keyword strategy, and ad copy testing approach.',
    role: '[Editable: e.g., Paid Search Strategist]',
    strategy: [
      'Structure high-intent keyword themes paired with negative keyword lists.',
      'Draft compelling responsive search ad variations aligned with user intent.',
      'Align ad messaging directly to focused landing page sections and CTAs.',
      'Set up conversion tracking through Tag Manager before scaling spend.',
    ],
    results:
      '[Replace with verified CTR, CPC, or conversion data when a real campaign is ready to share.]',
    tools: ['Google Ads', 'Google Tag Manager', 'Google Analytics 4'],
  },
  {
    id: 'brand-awareness-campaign',
    title: 'Brand Awareness Campaign',
    category: 'Brand Strategy',
    isDemo: true,
    visualTheme: 'amber',
    thumbnailLabel: 'BRAND IDENTITY // 04',
    summary:
      'A multi-channel positioning concept uniting messaging hierarchy, visual guidelines, and launch content for stronger brand recall.',
    overview:
      '[Demonstration Project Placeholder] Replace this with a real branding or awareness launch, explaining the positioning challenge and how the campaign connected with its audience.',
    role: '[Editable: e.g., Brand & Digital Strategist]',
    strategy: [
      'Clarify brand tone of voice, value proposition, and audience differentiators.',
      'Coordinate hero visuals and short-form storytelling across primary channels.',
      'Sequence teaser, launch, and follow-up touchpoints for momentum.',
      'Monitor brand sentiment, direct traffic, and recurring engagement.',
    ],
    results:
      '[Replace with real awareness indicators once completed—no invented metrics are displayed.]',
    tools: ['Canva', 'Meta Ads Manager', 'Content Strategy'],
  },
  {
    id: 'content-marketing-strategy',
    title: 'Content Marketing Strategy',
    category: 'Content',
    isDemo: true,
    visualTheme: 'violet',
    thumbnailLabel: 'CONTENT SYSTEM // 05',
    summary:
      'An editorial content framework connecting blog topics, social repurposing, and email nurturing into one repeatable growth engine.',
    overview:
      '[Demonstration Project Placeholder] Describe your content marketing workflow, audience insights, content formats produced, and distribution channels here.',
    role: '[Editable: e.g., Content Strategist]',
    strategy: [
      'Map content themes to awareness, consideration, and decision stages.',
      'Repurpose flagship long-form pieces into carousels, snippets, and emails.',
      'Maintain a consistent publishing workflow with clear editorial QA.',
      'Evaluate top-performing formats to refine upcoming topic briefs.',
    ],
    results:
      '[Replace with actual content performance observations once measured.]',
    tools: ['WordPress', 'Mailchimp', 'Canva'],
  },
  {
    id: 'website-marketing-project',
    title: 'Website Marketing Project',
    category: 'Full-Funnel',
    isDemo: true,
    visualTheme: 'slate',
    thumbnailLabel: 'CONVERSION FLOW // 06',
    summary:
      'A landing-page conversion and analytics setup concept focused on clear hierarchy, frictionless navigation, and measurable user actions.',
    overview:
      '[Demonstration Project Placeholder] Document a real website launch or optimization project here—covering UX messaging, SEO readiness, and tracking implementation.',
    role: '[Editable: e.g., Digital Marketing Strategist]',
    strategy: [
      'Refine hero messaging and CTA clarity to match visitor expectations.',
      'Improve mobile responsiveness, readability, and section flow.',
      'Configure clean event tracking for form submits and key button clicks.',
      'Connect landing traffic sources directly to post-click lead nurturing.',
    ],
    results:
      '[Replace with verified post-launch learnings and analytics takeaways.]',
    tools: ['WordPress', 'Google Analytics 4', 'Google Tag Manager'],
  },
];

export const VALUE_PROPS: ValuePropItem[] = [
  {
    number: '01',
    title: 'Strategic Thinking',
    description: 'Every marketing decision should have a purpose.',
    icon: 'brain',
  },
  {
    number: '02',
    title: 'Creative Approach',
    description: 'Combining creativity with marketing strategy.',
    icon: 'sparkles',
  },
  {
    number: '03',
    title: 'Data-Driven Mindset',
    description:
      'Making decisions based on insights and measurable objectives.',
    icon: 'barChart3',
  },
  {
    number: '04',
    title: 'Growth-Oriented',
    description:
      'Focused on continuous improvement and meaningful results.',
    icon: 'rocket',
  },
];

export const JOURNEY_ITEMS: JourneyItem[] = [
  {
    id: 'education',
    type: 'Education',
    period: '[ADD DATE]',
    title: '[Your Degree / Program]',
    organization: '[Institution Name]',
    description:
      'Add details about your academic background, relevant coursework, or key projects that shaped your foundation.',
    isPlaceholder: true,
  },
  {
    id: 'learning-journey',
    type: 'Learning Journey',
    period: '[ADD DATE]',
    title: 'Digital Marketing Exploration & Self-Study',
    organization: '[Platform / Self-Directed]',
    description:
      'Share how you started exploring SEO, social media strategy, paid campaigns, content creation, and marketing analytics.',
    isPlaceholder: true,
  },
  {
    id: 'certifications',
    type: 'Certifications',
    period: '[ADD DATE]',
    title: '[Certification Name]',
    organization: '[Issuing Organization]',
    description:
      'List verified digital marketing certifications or specializations as you earn them.',
    isPlaceholder: true,
  },
  {
    id: 'training',
    type: 'Training',
    period: '[ADD DATE]',
    title: '[Workshop / Bootcamp / Course]',
    organization: '[Training Provider]',
    description:
      'Highlight practical workshops, hands-on bootcamps, or specialized training programs you completed.',
    isPlaceholder: true,
  },
  {
    id: 'experience',
    type: 'Professional Experience',
    period: '[ADD DATE]',
    title: '[Role Title / Freelance / Internship]',
    organization: '[Company or Self-Employed]',
    description:
      'Document genuine roles, internships, or freelance collaborations along with your responsibilities and real impact.',
    isPlaceholder: true,
  },
  {
    id: 'milestones',
    type: 'Important Milestones',
    period: '[ADD DATE]',
    title: '[Notable Milestone]',
    organization: '[Personal / Career]',
    description:
      'Capture launching this portfolio, completing your first major campaign, or other key milestones along the way.',
    isPlaceholder: true,
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'testimonial-1',
    quote:
      '[Placeholder Testimonial — Replace this with genuine feedback from a client, mentor, or collaborator once you have permission to share it.]',
    author: '[Client or Collaborator Name]',
    role: '[Role / Title]',
    company: '[Company or Project]',
    isPlaceholder: true,
  },
  {
    id: 'testimonial-2',
    quote:
      '[Placeholder Testimonial — Real words from someone who worked with you on a campaign, strategy, or creative project will appear here.]',
    author: '[Mentor or Partner Name]',
    role: '[Role / Title]',
    company: '[Organization]',
    isPlaceholder: true,
  },
  {
    id: 'testimonial-3',
    quote:
      '[Placeholder Testimonial — Add a short, honest quote highlighting your communication, strategic thinking, or execution quality.]',
    author: '[Teammate or Client Name]',
    role: '[Role / Title]',
    company: '[Brand Name]',
    isPlaceholder: true,
  },
];
