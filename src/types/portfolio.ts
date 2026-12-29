export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  icon:
    | 'share2'
    | 'search'
    | 'target'
    | 'fileText'
    | 'trendingUp'
    | 'compass'
    | 'mail'
    | 'layers';
  tag: string;
}

export interface SkillItem {
  name: string;
  category: string;
  status: 'Core Focus' | 'Editable Placeholder';
}

export interface ToolItem {
  id:
    | 'ga4'
    | 'google-ads'
    | 'gsc'
    | 'meta-ads'
    | 'canva'
    | 'wordpress'
    | 'mailchimp'
    | 'gtm';
  name: string;
  category: string;
  description: string;
  editableNote: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  isDemo: boolean;
  visualTheme: 'lime' | 'emerald' | 'cyan' | 'amber' | 'violet' | 'slate';
  thumbnailLabel: string;
  summary: string;
  overview: string;
  role: string;
  strategy: string[];
  results: string;
  tools: string[];
}

export interface ValuePropItem {
  number: string;
  title: string;
  description: string;
  icon: 'brain' | 'sparkles' | 'barChart3' | 'rocket';
}

export interface JourneyItem {
  id: string;
  type: string;
  period: string;
  title: string;
  organization: string;
  description: string;
  isPlaceholder: boolean;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  isPlaceholder: boolean;
}

export interface SocialLink {
  name: 'LinkedIn' | 'Instagram' | 'Facebook' | 'X' | 'GitHub';
  url: string;
  isPlaceholder: boolean;
}
