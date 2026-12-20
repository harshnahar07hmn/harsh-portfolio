export interface ProjectItem {
  id: 'tracelock' | 'webmcp' | 'detective';
  index: string;
  title: string;
  subtitle: string;
  badge: string;
  role: string;
  summary: string;
  problem: string;
  architecture: string;
  highlights: string[];
  stack: string[];
  liveUrl?: string;
  githubUrl?: string;
}

export const PROFILE = {
  name: 'Harsh Nahar',
  shortName: 'HARSH.',
  role: 'B.Tech CS & AI Undergraduate',
  institution: 'Newton School of Technology, Bengaluru',
  location: 'Bengaluru, India',
  tagline:
    'CS & AI undergraduate building full-stack systems, open-source tools, and quantitative research.',
  about:
    "I'm Harsh Nahar, a B.Tech Computer Science & AI undergraduate at Newton School of Technology, Bengaluru. I build practical software systems—from cryptographic audit platforms to agent-native web apps—contribute to open-source projects, and explore quantitative research with WorldQuant.",
  email: 'harshnahar2607@gmail.com',
  githubUrl: 'https://github.com/harshnahar07hmn',
  linkedinUrl: 'https://www.linkedin.com/in/harsh-nahar-42b531412/',
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'tracelock',
    index: '01',
    title: 'TRACELOCK',
    subtitle: 'Digital Evidence Integrity & Tamper-Evident Platform',
    badge: 'Hackathon Build · Live Simulation',
    role: 'Team Build · Full-Stack & Security Architecture',
    summary:
      'Cryptographic audit-log and network telemetry platform that seals system events into a tamper-evident SHA-256 hash chain with WORM & Quai Testnet anchoring.',
    problem:
      'Attackers with privileged access can silently alter or delete audit logs to hide lateral movement. TraceLock ensures cryptographic non-repudiation and instant tamper detection.',
    architecture:
      'Canonicalizes incoming system & NetFlow payloads via RFC 8785, forward-chains SHA-256 digests (Hᵢ = SHA-256(Rᵢ || Hᵢ₋₁)), anchors 32-byte root commitments to Quai Orchard Testnet (Cyprus-1) & WORM vault storage, and verifies integrity in real time.',
    highlights: [
      '7-step Interactive Forensic Demo Lab simulating unauthorized ledger modification and vault recovery',
      'Live Event Ingress Dispatcher computing RFC 8785 + SHA-256 blocks directly in the browser',
      'Live SHA-256 Scratchpad demonstrating the cryptographic avalanche effect via SubtleCrypto',
      '12+ operational views including Network Intelligence (NetFlow/RFC 5424), Blockchain Checkpoints & Incident Timeline',
    ],
    stack: ['React', 'TypeScript', 'SHA-256 / SubtleCrypto', 'RFC 8785', 'Quai Testnet', 'Tailwind CSS'],
    liveUrl: 'https://trace-lock.vercel.app/',
    // Add your GitHub repo URL here once forked/pushed:
    githubUrl: undefined,
  },
  {
    id: 'webmcp',
    index: '02',
    title: 'Mock Interview Coach (WebMCP)',
    subtitle: 'Agent-Native Interactive Interview Platform',
    badge: 'OpenAI WebMCP Challenge · Team',
    role: 'Team Contributor · Frontend & WebMCP Integration',
    summary:
      'Agent-native mock interview app exposing 9 structured WebMCP browser tools so AI agents drive interactive interviews directly inside the page UI.',
    problem:
      'Traditional AI interviews trap users in linear chat threads. WebMCP lets an AI agent orchestrate structured UI state, wait for typed answers, and render rubric scorecards natively.',
    architecture:
      'Next.js 15 App Router & Zustand store wired to 9 registered WebMCP tools via a Promise-based answerBridge, backed by OpenAI API evaluation routes and a deterministic offline rubric fallback.',
    highlights: [
      '9 registered WebMCP tools (set_candidate_profile, start_interview, ask_next_question, wait_for_answer, evaluate_answer, etc.)',
      'Promise-based answerBridge allowing AI agents to block cleanly until the candidate submits an answer',
      'Dual-mode evaluation: live OpenAI API scoring (0–10, strengths, gaps) with automatic offline fallback',
      'Built-in Developer Inspector panel to test and invoke WebMCP tools in standard browsers',
    ],
    stack: ['Next.js 15', 'React 19', 'TypeScript', 'OpenAI SDK', 'Zustand', 'Tailwind CSS'],
    githubUrl: 'https://github.com/harshnahar07hmn/OpenAI-WebMCP',
  },
  {
    id: 'detective',
    index: '03',
    title: 'The Digital Detective',
    subtitle: 'Systems, CLI & Networking Investigation Suite',
    badge: 'Systems & Python · Open Source',
    role: 'Sole Author · Systems & Documentation',
    summary:
      '9-mission systems engineering repository covering macOS Terminal forensics, OS process/permission inspection, binary/hex Python tooling, and DNS/network diagnostics.',
    problem:
      'Bridging high-level application development with low-level OS, filesystem, process, and network mechanics through reproducible missions and CLI tools.',
    architecture:
      'Modular 9-mission workspace (`mission-00` through `mission-08`) pairing Python 3 CLI utilities (number base converter, runtime scripts) with structured command observations and Git PR workflows.',
    highlights: [
      'Python 3 CLI base-conversion utility translating decimal integers to binary and hexadecimal',
      'Hands-on OS diagnostics: process IDs (PIDs), rwx permission models, pipes, and shell flags',
      'Network-layer exploration covering DNS resolution, packet switching, and client-server HTTP flow',
      'Structured Git branching and pull-request workflow across 9 documented engineering missions',
    ],
    stack: ['Python 3', 'macOS CLI', 'Git & GitHub', 'Networking / DNS', 'OS Internals'],
    githubUrl: 'https://github.com/harshnahar07hmn/digital-detective-8419',
  },
];

export const CAPABILITIES = [
  {
    label: '01 / ENGINEERING',
    title: 'Full-Stack & Agentic Web',
    description:
      'Building responsive React, Next.js, and TypeScript interfaces wired to structured state, APIs, and emerging agent protocols like WebMCP.',
    items: ['React 19', 'Next.js 15', 'TypeScript', 'Tailwind CSS', 'Zustand', 'Node.js'],
  },
  {
    label: '02 / SECURITY & SYSTEMS',
    title: 'Cryptographic & OS Foundations',
    description:
      'Designing tamper-evident data pipelines with SHA-256 hash chaining, canonical JSON, and hands-on Unix/networking diagnostics.',
    items: ['Python 3', 'SHA-256 / WebCrypto', 'RFC 8785', 'Linux / macOS CLI', 'Git Workflows'],
  },
  {
    label: '03 / RESEARCH & OSS',
    title: 'Open Source & Quant Exploration',
    description:
      'Contributing to algorithmic repositories, collaborating in hackathon teams, and exploring systematic alpha research with WorldQuant.',
    items: ['Data Structures & Algorithms', 'JavaScript', 'WorldQuant BRAIN', 'Technical Writing', 'Vercel'],
  },
];
