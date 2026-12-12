// All homepage copy lives here — edit this file to update the site.

export const SITE = {
  name: 'Lachlan Webb',
  handle: 'lachlan webb',
  title: 'Lachlan Webb',
  description:
    'Technical product manager in Sydney. Building credential systems, blockchain infrastructure and product tooling. Writing about product, DeFi and building with AI.',
  url: 'https://lachlanwebb.xyz',
}

export const BIO = {
  short: [
    'I’m a technical product manager in Sydney. I lead product at <a href="https://www.opencampus.xyz">Open Campus</a> (Animoca Brands), where I work on digital credentials, identity and the blockchain infrastructure underneath them.',
    'Before that I designed DeFi derivatives at Tracer, ran product at AgentFi, and started out pricing flights. I’m as happy in a PRD as in a terminal.',
  ],
  long: [
    'I’m a technical product manager in Sydney. I lead product at <a href="https://www.opencampus.xyz">Open Campus</a> (Animoca Brands), where I own a portfolio of credential, identity, engagement and infrastructure products — including tokenising 10M government credentials in India.',
    'Before that I was Head of Product & Partnerships at AgentFi, an AI/Web3 DeFi product, and before that I co-designed Perpetual Pools at Tracer DAO, which did more than US$700M in volume. I studied finance and economics at UQ, wrote an honours thesis on ESG and alpha, and taught financial modelling for a while.',
    'I like being the PM who can open the codebase: I write Python, prototype in React and Next.js, and pull on-chain data myself when a decision needs it. Outside work I build small side projects, read a lot, and [add a personal line here].',
  ],
}

export const NOW = [
  'Leading credentials and infrastructure products at Open Campus.',
  'Building side projects with coding agents, mostly in TypeScript and Python.',
  'Writing more — notes on product, DeFi and building with AI.',
]

export const EXPERIENCE = [
  { role: 'Product Lead / Technical PM', org: 'Open Campus (Animoca Brands)', years: '2024 — now', note: 'Credentials, identity and chain infrastructure. 10M credentials tokenised in India.' },
  { role: 'Head of Product & Partnerships', org: 'AgentFi', years: '2023 — 24', note: 'AI/Web3 DeFi product. Oversubscribed mint, US$2M+ TVL at launch.' },
  { role: 'Financial Engineering Lead', org: 'Tracer DAO / Mycelium', years: '2020 — 22', note: 'Co-designed Perpetual Pools: US$700M+ in trading volume.' },
  { role: 'Research Assistant / Casual Academic', org: 'University of Queensland', years: '2019 — 20', note: 'Climate-transition risk research; taught finance and modelling.' },
  { role: 'Commercial Analyst', org: 'Flight Centre', years: '2016 — 18', note: 'Pricing for online travel, from A$100k to A$1m a day.' },
]

export type Project = { name: string; desc: string; href?: string; year: string; kind: 'work' | 'side' }

export const PROJECTS: Project[] = [
  { name: 'Government-scale credentials', desc: 'OCID, Aadhaar KYC and verifiable credentials for national verification in India.', year: '2025', kind: 'work' },
  { name: 'Chain infrastructure migration', desc: 'RaaS vendors, RPCs, indexing, multisig and bridge UX for Open Campus.', year: '2025', kind: 'work' },
  { name: 'OC Hub', desc: 'Student engagement platform: achievements, apps, referral loops.', year: '2024', kind: 'work' },
  { name: 'Perpetual Pools', desc: 'Leveraged tokens without liquidations. Derivatives, AMMs and tokenomics.', year: '2021', kind: 'work' },
  { name: 'Thrasher', desc: 'Tracks what Triple M is thrashing across the east coast, with an artist leaderboard.', href: 'https://thrasher-khaki.vercel.app', year: '2023', kind: 'side' },
  { name: 'Terminal website', desc: 'An older version of this site you navigate with shell commands.', href: 'https://lachlan-webb.vercel.app', year: '2022', kind: 'side' },
]

export type ReadingItem = { title: string; author: string; href: string; note?: string }

// Placeholder entries — swap for things you've actually read.
export const READING: ReadingItem[] = [
  { title: 'The Mom Test', author: 'Rob Fitzpatrick', href: 'https://www.momtestbook.com/' },
  { title: 'Inspired', author: 'Marty Cagan', href: 'https://www.svpg.com/books/inspired-how-to-create-tech-products-customers-love-2nd-edition/' },
  { title: 'Flash Boys', author: 'Michael Lewis', href: 'https://en.wikipedia.org/wiki/Flash_Boys' },
  { title: 'The Bitcoin Standard', author: 'Saifedean Ammous', href: 'https://en.wikipedia.org/wiki/The_Bitcoin_Standard' },
]

export const ELSEWHERE = [
  { label: 'GitHub', href: 'https://github.com/greenbookwebb' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/' }, // TODO: add your LinkedIn handle
  { label: 'CV (PDF)', href: '/Lachlan-Webb-CV.pdf' },
  { label: 'RSS', href: '/rss.xml' },
]

// Email is assembled in the browser so it isn't sitting in the HTML for scrapers.
export const EMAIL = { user: 'lachlanwebb123', domain: 'gmail.com' }
