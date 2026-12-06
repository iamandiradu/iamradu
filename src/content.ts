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

// TODO: add the recurring Visma tech talks with titles and dates
export const talks: Talk[] = [
  {
    when: 'Jun 2026',
    title: 'Panel: AI integration and when to apply it in business',
    where: 'Bittnet Learning · Enterprise AI Adoption event, representing Visma',
    notes: [
      'Reluctance towards AI is usually caution, not closed minds. It makes sense once you know the rules other departments work under.',
      'The hard questions: when does AI really make sense, and how do we keep growing juniors when tools take over the starter tasks?',
      'Business strategy and the view from people building with the tech every day belong at the same table.',
    ],
  },
  {
    when: 'Recurring',
    title: 'Tech talks on AI in software engineering',
    where: 'Visma, internal',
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
