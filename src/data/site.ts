export const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Approach', href: '#about' },
  { label: 'Work', href: '#work' },
  { label: 'Contact', href: '#contact' },
];

export const CONTACT = {
  email: 'hello@laycune.com',
  calendar: 'https://cal.com/laycune',
  linkedin: 'https://www.linkedin.com/company/laycune',
};

/** Capability labels shown on the scrolling marquee tiles. */
export const CAPABILITIES = [
  'Agent orchestration',
  'Retrieval pipelines',
  'Workflow automation',
  'Tool & API integration',
  'Human-in-the-loop review',
  'Evaluation harnesses',
  'Guardrails & policy',
  'Data preparation',
  'Observability',
  'Prompt systems',
  'Latency tuning',
  'Cost control',
  'Model selection',
  'Production deployment',
];

export const SERVICES = [
  {
    number: '01',
    name: 'AI Agents',
    description:
      'Autonomous agents that plan, call your tools and finish real work end to end. Scoped against a concrete job, measured on task completion, and shipped to production rather than to a demo.',
  },
  {
    number: '02',
    name: 'Workflow Automation',
    description:
      'We map the processes quietly eating your team’s week, then rebuild them as reliable pipelines — with retries, escalation paths and a human kept in the loop exactly where judgement is needed.',
  },
  {
    number: '03',
    name: 'Chatbots & Copilots',
    description:
      'Assistants grounded in your own documents and systems, so every answer arrives with sources, respects existing permissions, and leaves an audit trail your compliance team can actually read.',
  },
  {
    number: '04',
    name: 'System Integrations',
    description:
      'Connecting AI to the stack you already run — CRM, ERP, ticketing, warehouse, internal APIs — with clean interfaces, sane error handling and monitoring built in from day one.',
  },
  {
    number: '05',
    name: 'Support & Training',
    description:
      'Ongoing evaluation, model upgrades and hands-on enablement, so your team can operate, extend and improve everything we build together long after the engagement closes.',
  },
];

export type CaseStudy = {
  number: string;
  category: string;
  name: string;
  summary: string;
  result: string;
  images: [string, string, string];
};

/**
 * Placeholder case studies — swap the copy and imagery for real engagements
 * before the site goes live.
 */
export const CASE_STUDIES: CaseStudy[] = [
  {
    number: '01',
    category: 'B2B SaaS',
    name: 'Atlas Support Desk',
    summary:
      'A tier-one support agent wired into their help centre, billing system and ticket queue, with confident hand-off to humans on anything financial.',
    result: '68% of tier-one tickets resolved without a human touch',
    images: ['/visuals/case-1-a.svg', '/visuals/case-1-b.svg', '/visuals/case-1-c.svg'],
  },
  {
    number: '02',
    category: 'Logistics',
    name: 'Meridian Ops Copilot',
    summary:
      'A planning copilot that reads carrier exceptions, drafts the reroute and books it once a dispatcher approves — sitting directly inside their existing console.',
    result: 'Exception handling cut from 40 minutes to under 6',
    images: ['/visuals/case-2-a.svg', '/visuals/case-2-b.svg', '/visuals/case-2-c.svg'],
  },
  {
    number: '03',
    category: 'Financial services',
    name: 'Vault Intake Agent',
    summary:
      'Document intake and KYC pre-checks automated end to end, with every extraction traced back to the source page and flagged for review below a confidence floor.',
    result: '9,000 documents a month processed with full audit trail',
    images: ['/visuals/case-3-a.svg', '/visuals/case-3-b.svg', '/visuals/case-3-c.svg'],
  },
];

export const APPROACH_STATS = [
  { value: '2 weeks', label: 'From first call to a working prototype' },
  { value: '100%', label: 'Engagements shipped to production, not slideware' },
  { value: 'Your stack', label: 'We build inside the tools your team already uses' },
];
