// All homepage copy lives here — edit this file to update the site.

export const SITE = {
  name: 'Lachlan Webb',
  handle: 'lachlan webb',
  title: 'Lachlan Webb',
  description:
    'Product, sales and commercialisation at AXIS Robotics. Writing about robotics and building with AI.',
  url: 'https://lachlanwebb.xyz',
}

export const BIO = {
  short: [
    'I’m Head of Product at <a href="https://axisrobotics.ai">AXIS Robotics</a>, where I work across product, sales and commercialisation. We turn human demonstrations into training data and skills for robots.',
    'Before that I led credentials and infrastructure products at Open Campus, ran product at AgentFi, and designed DeFi derivatives at Tracer. I’m as happy in a PRD as in a terminal.',
  ],
  long: [
    'I’m Head of Product at <a href="https://axisrobotics.ai">AXIS Robotics</a>, where I lead product and work on sales and commercialisation for robot training data and skills.',
    'Previously, I led credential, identity and infrastructure products at Open Campus, including work on tokenising 10M government credentials in India. Before that I ran product and partnerships at AgentFi and co-designed Perpetual Pools at Tracer DAO, which did more than US$700M in volume.',
    'I studied finance and economics at UQ, wrote an honours thesis on ESG and alpha, and taught financial modelling. I like being the PM who can open the codebase: I write Python, prototype in React and Next.js, and pull on-chain data myself when a decision needs it.',
    'Outside work, I like going to the gym, travelling and reading. I’m also learning Mandarin.',
  ],
}

export const NOW = [
  'Leading product and working on sales and commercialisation at AXIS, from explaining how robot skills are trained to selling training data and skills.',
  'Learning more about robot learning: VLAs, reinforcement learning, sim-to-real and world models.',
  'Building small tools with coding agents.',
  'Writing more, mostly about robotics and product.',
]

export const EXPERIENCE = [
  { role: 'Head of Product', org: 'AXIS Robotics', years: 'Sep 2026 — now', note: 'Product, sales and commercialisation for robot training data and skills.' },
  { role: 'Product Lead / Technical PM', org: 'Open Campus (Animoca Brands)', years: '2024 — Sep 2026', note: 'Credentials, identity and chain infrastructure. 10M credentials tokenised in India.' },
  { role: 'Head of Product & Partnerships', org: 'AgentFi', years: '2023 — 24', note: 'AI/Web3 DeFi product. Oversubscribed mint, US$2M+ TVL at launch.' },
  { role: 'Financial Engineering Lead', org: 'Tracer DAO / Mycelium', years: '2020 — 22', note: 'Co-designed Perpetual Pools: US$700M+ in trading volume.' },
  { role: 'Research Assistant / Casual Academic', org: 'University of Queensland', years: '2019 — 20', note: 'Climate-transition risk research; taught finance and modelling.' },
  { role: 'Commercial Analyst', org: 'Flight Centre', years: '2016 — 18', note: 'Pricing for online travel, from A$100k to A$1m a day.' },
]

export type Project = { name: string; desc: string; href?: string; year: string; kind: 'work' | 'side' }

export const PROJECTS: Project[] = [
  { name: 'AXIS Skills Atlas', desc: 'Explore 11,199 robot tasks by skill, robot and scene, with linked demo videos.', href: 'https://axis-skills.up.railway.app/', year: '2026', kind: 'work' },
  { name: 'AXIS launch monitor', desc: 'A dashboard for public market data around the AXIS launch.', year: '2026', kind: 'work' },
  { name: 'ringwatch', desc: 'Re-ranks Kaito leaderboards by filtering out activity from reply rings and bots.', year: '2026', kind: 'side' },
  { name: 'Perpetual Pools', desc: 'Leveraged tokens without liquidations. Derivatives, AMMs and tokenomics.', year: '2021', kind: 'work' },
  { name: 'pay-check', desc: 'Checks that a monthly USDC payment landed while filtering out lookalike tokens and spam transfers.', year: '2026', kind: 'side' },
  { name: 'Government-scale credentials', desc: 'OCID, Aadhaar KYC and verifiable credentials for national verification in India.', year: '2025', kind: 'work' },
  { name: 'Thrasher', desc: 'Tracks what Triple M is thrashing across the east coast, with an artist leaderboard.', href: 'https://thrasher-khaki.vercel.app', year: '2023', kind: 'side' },
  { name: 'Terminal website', desc: 'An older version of this site you navigate with shell commands.', href: 'https://lachlan-webb.vercel.app', year: '2022', kind: 'side' },
]

export type ReadingItem = {
  title: string
  author: string
  href: string
  cover?: string
  note?: string
  citedIn?: { title: string; href: string }
}

export const READING: ReadingItem[] = [
  { title: 'Fiesta: The Sun Also Rises', author: 'Ernest Hemingway', href: 'https://www.goodreads.com/book/show/602925.Fiesta', cover: '/books/fiesta.jpg' },
  { title: 'Homage to Catalonia', author: 'George Orwell', href: 'https://www.goodreads.com/book/show/526517.Homage_to_Catalonia', cover: '/books/homage-to-catalonia.jpg' },
  { title: 'Pachinko', author: 'Min Jin Lee', href: 'https://www.goodreads.com/book/show/34051011-pachinko', cover: '/books/pachinko.jpg' },
]

export const GITHUB = { label: 'GitHub', href: 'https://github.com/greenbookwebb' }

export const ELSEWHERE = [
  GITHUB,
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/lachlan-webb-141048118' },
  { label: 'CV (PDF)', href: '/Lachlan-Webb-CV.pdf' },
  { label: 'RSS', href: '/rss.xml' },
]

// Email is assembled in the browser so it isn't sitting in the HTML for scrapers.
export const EMAIL = { user: 'lachlanwebb123', domain: 'gmail.com' }
