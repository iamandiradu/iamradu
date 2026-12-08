// All site copy lives here. Edit this file to update the portfolio.
// Entries marked TODO need real details (dates, links, names).

export const profile = {
  name: 'Radu Iamandi',
  brand: { before: 'FIX', caret: '|', after: 'E DUCK' },
  role: 'Senior software engineer · 10 years · AI-native workflows · Tech speaker',
  intro:
    'Ten years of building software, mostly in fintech. These days I build with AI as a first-class teammate, talk about it on stage, and debug everything else with a rubber duck.',
  github: 'https://github.com/iamandiradu',
  email: 'iamandiradustefan@gmail.com',
  linkedin: 'https://www.linkedin.com/in/raduiamandi/',
}

export const specs: { label: string; value: string }[] = [
  { label: 'Model', value: 'Senior software engineer' },
  { label: 'Service life', value: '10 years in production' },
  { label: 'Operating domains', value: 'Fintech (primary), medical, logistics' },
  { label: 'Core function', value: 'Shipping software with AI agents in the loop' },
  { label: 'Current station', value: 'Visma' },
  { label: 'Output', value: 'Regular internal tech talks' },
  { label: 'Field test', value: 'Technical voice on an AI adoption panel with business leaders' },
  { label: 'Stage fright', value: 'Not detected' },
  { label: 'Debug method', value: 'Rubber duck, explained out loud' },
]

export type Project = {
  title: string
  summary: string
  stack: string[]
  tag?: string
  repo?: string
  live?: string
}

export const projects: Project[] = [
  {
    title: 'MotoLink for CFMOTO',
    summary:
      'iPhone app for the CFMOTO 450 MT dash. Streams the phone screen or its own map, trip computer and ride data to the dash over Wi-Fi, controlled by the handlebar buttons. Not CarPlay: it speaks the dash\'s own protocol.',
    stack: ['React Native', 'TypeScript', 'Swift', 'Kotlin'],
    tag: 'ADV garage',
    repo: 'https://github.com/iamandiradu/motolink-cfmoto',
  },
  {
    title: 'tipizatul.eu',
    summary:
      'Free, open-source platform for filling in Romanian public-institution PDF forms in the browser. No account, no fees, and the filled data never leaves the device.',
    stack: ['React 19', 'Tailwind', 'pdf-lib', 'Firebase', 'Vercel'],
    tag: 'Civic tech',
    repo: 'https://github.com/iamandiradu/tipizatul.eu',
    live: 'https://tipizatul-eu.vercel.app',
  },
  {
    title: 'Transparenta.eu',
    summary:
      'Romanian public data made understandable: budgets, procurement, legislation, Parliament and institutions in one place, each figure tied to its official source. I help as a bug fixer.',
    stack: ['Open data', 'MCP server', 'AI-ready APIs'],
    tag: 'Bug fixer',
    live: 'https://transparenta.eu/',
  },
  {
    title: 'Epson God Mode',
    summary:
      'Open-source waste ink pad resetter and maintenance tool for Epson inkjet printers. Desktop app and CLI for Windows, macOS and Linux, with a built-in printer simulator.',
    stack: ['Python', 'CLI', 'Cross-platform'],
    tag: 'Restoration',
    repo: 'https://github.com/iamandiradu/epson-god-mode',
  },
  {
    title: 'Mac Checkup',
    summary:
      'Native diagnostics app for Apple Silicon Macs: live sensors, problems-first health check, stress tests, benchmarks and plain-language crash and log analysis. Every system change is confirmed and reversible.',
    stack: ['Swift', 'C', 'Apple Silicon'],
    tag: 'Diagnostics',
    repo: 'https://github.com/iamandiradu/mac-checkup',
  },
]

export type Talk = {
  when: string
  title: string
  where: string
  notes?: string[]
}

const flashTalk = 'Visma Flash Talks · 15 min, internal'

export const talks: Talk[] = [
  {
    when: 'Oct 2026',
    title: 'Personal travel agent',
    where: flashTalk,
    notes: [
      'How a Claude project and a living itinerary planned my honeymoon in Japan: Booking.com searches through Chrome, a day-by-day plan by area, reminders for train tickets.',
      'The method works for any long-running project, not just holidays.',
    ],
  },
  {
    when: 'Sep 2026',
    title: 'ADRs: write down the why',
    where: flashTalk,
    notes: [
      'Code says what, nothing says why. Architecture Decision Records keep the reasoning: one page, four sections, in the repo next to the code.',
      'A real one from work, including a decision we reversed six days later, and why that was cheap.',
    ],
  },
  {
    when: 'Aug 2026',
    title: 'The digital state exists. Just not on paper.',
    where: flashTalk,
    notes: [
      'eDirect lists 3,482 public procedures online, but most end in a scanned PDF you print and fill in by hand. Of 7,609 forms collected, only 2.9% were fillable.',
      'Live demo of making them fillable in the browser, with no account and no stored data.',
    ],
  },
  {
    when: 'Jul 2026',
    title: 'AI might be overkill',
    where: flashTalk,
    notes: [
      'Won an AI hackathon, then deleted the AI: Timbr, a deforestation detector that dropped AWS Bedrock for plain in-browser image processing, and why simpler won.',
    ],
  },
  {
    when: 'Jun 2026',
    title: 'Panel: AI integration and when to apply it in business',
    where: 'Bittnet Learning · Enterprise AI Adoption event, representing Visma',
    notes: [
      'The technical voice on a panel of business leaders, on AI adoption in Romanian companies.',
      'From code to procedures: once you know the rules other departments work under, reluctance towards AI reads as caution, not closed minds.',
      'The hard questions: when does AI really make sense, and how do we keep growing juniors when tools take over the starter tasks?',
      'Business strategy and the grassroots view of people who build with the tech every day belong at the same table.',
      'Best part: the hour after the panel, talking tech, education and the future with the audience.',
    ],
  },
  {
    when: 'Jun 2026',
    title: 'Flash Talks: the Claude plugin',
    where: flashTalk,
    notes: [
      'A Claude plugin that builds the slides for a Flash Talk, so speakers can focus on the content.',
    ],
  },
  {
    when: 'May 2026',
    title: 'Flash Talks: kick-off',
    where: flashTalk,
    notes: ['Introduced the Flash Talks format: short internal talks, 15 minutes each.'],
  },
]

export const appendix: { code: string; title: string; text: string }[] = [
  {
    code: 'A.1',
    title: 'Retro console restoration',
    text: 'Opening up old consoles, cleaning, recapping and bringing them back to life.',
  },
  {
    code: 'A.2',
    title: 'ADV motorcycle',
    text: 'Long rides, gravel roads and the occasional wrong turn that turns out right.',
  },
  {
    code: 'A.3',
    title: 'Social projects',
    text: 'Civic tech for Romania: open public data, simpler paperwork, and tools that make public money and law readable.',
  },
  {
    code: 'A.4',
    title: 'Rubber ducks',
    text: 'Collector, and firm believer in explaining the bug to the duck first.',
  },
]
