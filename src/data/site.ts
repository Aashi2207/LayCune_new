export const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Approach', href: '#about' },
  { label: 'Work', href: '#work' },
  { label: 'Contact', href: '#contact' },
];

export const CONTACT = {
  email: 'contact@laycune.com',
  linkedin: 'https://www.linkedin.com/company/laycune',
};

/**
 * Enquiry form delivery. No server needed either way — both providers accept a
 * POST from the browser and email the result to CONTACT.email.
 *
 * 'formsubmit' (current) — no account, no signup, nothing to configure.
 *   ONE-TIME ACTIVATION: the very first submission triggers a confirmation
 *   email to contact@laycune.com. Click the link in it once and every
 *   submission after that lands in the inbox. Until that click, nothing is
 *   delivered — so send yourself a test as soon as the site is up.
 *
 * 'web3forms' — needs a free account, but is the sturdier long-term option.
 *   Sign up at https://web3forms.com with contact@laycune.com, copy the access
 *   key they give you into WEB3FORMS_ACCESS_KEY below, then flip
 *   FORM_PROVIDER to 'web3forms'. Nothing else changes.
 */
export const FORM_PROVIDER: 'formsubmit' | 'web3forms' = 'formsubmit';

export const WEB3FORMS_ACCESS_KEY = 'PASTE-YOUR-WEB3FORMS-ACCESS-KEY-HERE';

/** Each build card's `kicker` pre-selects its option here, so the wording must match. */
export const SERVICE_OPTIONS = [
  'AI lead generation',
  'AI customer support',
  'Workflow automation',
  'Business websites',
  'Not sure yet',
];

/**
 * Hero copy. The headline is two lines on phones and tablets, and a single line
 * from 1024px up. Lines never wrap on their own, so if you change the wording,
 * check that it still fits and adjust the vw sizes in HeroSection.tsx.
 */
export const HERO = {
  headline: ['we build ai,', 'automation & websites'],
  subline:
    'Agents, automation, integrations and digital experiences — engineered to solve real problems and run reliably in production.',
};

/**
 * Marquee tiles. Each artwork is drawn specifically for its label and maps to
 * one of the six services, so the strip reads as an illustrated table of
 * contents rather than decoration.
 */
export const CAPABILITIES = [
  { label: 'AI that does the work', src: '/visuals/agent-orchestration.svg' },
  { label: 'Connects to your tools', src: '/visuals/tool-calling.svg' },
  { label: 'Answers from your own files', src: '/visuals/grounded-retrieval.svg' },
  { label: 'Repetitive work, automated', src: '/visuals/workflow-automation.svg' },
  { label: 'Works on every device', src: '/visuals/every-device.svg' },
  { label: 'Hours back every week', src: '/visuals/hours-back.svg' },
  { label: 'Chat assistants', src: '/visuals/chat-copilots.svg' },
  { label: 'Answers at any hour', src: '/visuals/always-on.svg' },
  { label: 'Works with your systems', src: '/visuals/system-integrations.svg' },
  { label: 'We keep an eye on it', src: '/visuals/monitoring-alerts.svg' },
  { label: 'Website design & build', src: '/visuals/web-build.svg' },
  { label: 'Fast pages, found on Google', src: '/visuals/page-speed.svg' },
  { label: 'Edit it yourself', src: '/visuals/self-editing.svg' },
  { label: 'Support & training', src: '/visuals/support-training.svg' },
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
    name: 'Web Design & Development',
    description:
      'Business websites that load fast, rank and convert — built on WordPress when you need to edit them yourself, or a custom stack when you do not. AI features optional, never forced.',
  },
  {
    number: '06',
    name: 'Support & Training',
    description:
      'Ongoing evaluation, model upgrades and hands-on enablement, so your team can operate, extend and improve everything we build together long after the engagement closes.',
  },
];

export type Build = {
  number: string;
  kicker: string;
  title: string;
  description: string;
  scenario: string;
  features: string[];
  image: string;
};

/**
 * Examples of the kinds of systems LayCune builds. These are capabilities, not
 * client work — deliberately no company names, no metrics and no results
 * claims. If a real engagement ever goes here, it needs the client's sign-off
 * and figures you can actually stand behind.
 */
export const BUILDS: Build[] = [
  {
    number: '01',
    kicker: 'AI lead generation',
    title: 'Find, qualify and follow up with potential customers automatically.',
    description:
      'We build systems that capture leads from your website and campaigns, qualify them against your criteria, fill in the missing details, send a personalised follow-up, and tell your team when someone is ready to talk.',
    scenario:
      'Someone fills in your enquiry form at 11pm. By the time you open your laptop they have been qualified, added to your CRM, followed up, and flagged to whoever should call them.',
    features: [
      'Website forms',
      'Lead qualification',
      'CRM updates',
      'Email follow-ups',
      'Lead scoring',
      'Sales notifications',
    ],
    image: '/visuals/build-leads.svg',
  },
  {
    number: '02',
    kicker: 'AI customer support',
    title: 'Answer questions, handle routine requests and bring in a human when needed.',
    description:
      'An assistant that works across your website, your documents and your business systems — answering customer questions, finding information and handling the repetitive requests, while passing anything complex or sensitive straight to your team.',
    scenario:
      'A customer asks a question on your site at midday. They get an answer immediately, drawn only from information you have approved — and a real person steps in the moment the question needs judgement.',
    features: [
      'Website chat',
      'Knowledge base',
      'FAQs',
      'Ticket creation',
      'CRM integration',
      'Human handover',
    ],
    image: '/visuals/build-support.svg',
  },
  {
    number: '03',
    kicker: 'Workflow automation',
    title: 'Take repetitive work off your team’s plate.',
    description:
      'We connect the tools your business already runs on and automate the steps in between — from an email or form arriving, through to your CRM being updated, tasks being created and the right people being told.',
    scenario:
      'An enquiry arrives. Nobody retypes it from an inbox into a spreadsheet and then into your CRM. It moves through the process on its own, and everyone who needs to know, knows.',
    features: [
      'Approvals',
      'Data entry',
      'Emails',
      'Reports',
      'CRM workflows',
      'Notifications',
      'Internal processes',
    ],
    image: '/visuals/build-workflow.svg',
  },
  {
    number: '04',
    kicker: 'Business websites',
    title: 'Websites that look good, work fast and are easy for your team to manage.',
    description:
      'Modern business websites that make your services clear, guide visitors towards doing something about it, and hand your team proper control over the everyday content.',
    scenario:
      'A visitor lands on your site, understands what you offer within seconds, finds the right service and books. Next week your team changes the opening hours themselves.',
    features: [
      'WordPress',
      'Landing pages',
      'Service websites',
      'Booking systems',
      'SEO foundations',
      'Custom development',
    ],
    image: '/visuals/build-web.svg',
  },
];

export const APPROACH_POINTS = [
  {
    title: 'Right-sized',
    description: 'We build what you need, without unnecessary complexity.',
  },
  {
    title: 'Production-ready',
    description: 'Built to work in the real world, not just in a demo.',
  },
  {
    title: 'Your stack',
    description: 'We build inside the tools your team already uses.',
  },
];
