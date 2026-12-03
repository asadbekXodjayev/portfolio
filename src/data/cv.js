/**
 * Work CV content. Kept free of client names, revenue figures and any data that
 * belongs to an employer; it describes what was built and how.
 */

export const cvProfile = {
  name: 'Asadbek Xodjayev',
  title: 'Software Engineer · AI & Data Platforms',
  location: 'Tashkent, Uzbekistan',
  summary:
    'Software engineer who builds production web applications and the data and AI plumbing behind them. At MetalInvest I build the platform that lets a company AI assistant answer from live CRM and inventory data, with read-only access enforced in code. Before that: React and TypeScript platforms for logistics and commerce, and two years teaching web development. Finishing a B.S. in Computer Science and a B.A. in Economics (May 2027).',
};

/** @type {{ role: string, org: string, period: string, bullets: string[], tech: string[] }[]} */
export const cvJobs = [
  {
    role: 'Software Engineer, AI & Data Platform',
    org: 'MetalInvest · Tashkent',
    period: 'Oct 2026 – present',
    bullets: [
      "Designed and built an internal data platform that lets the company's AI assistant read live sales and stock data from the CRM (Bitrix24) and the inventory and accounting system (MoySklad). Read-only access is enforced in code and proven by tests.",
      'Backend in Python 3.14, FastAPI and PostgreSQL with strict typing, import-boundary checks, mocked-API tests and secret scanning in CI. It runs on one VM with Docker Compose.',
      'Built the management dashboard in Next.js, React, Tailwind and TanStack Query, for desktop, tablet and phone in light and dark themes.',
      'Turned company rules (what a deal stage, a loss reason or each of the three revenues means) into a reviewed knowledge base and Claude skills in Russian and Uzbek, so the AI answers from definitions instead of guesses.',
      'Run the work in gated stages with written plans, 18 architecture decision records and a threat model; every milestone goes through security review and verification before it ships.',
    ],
    tech: ['Python', 'FastAPI', 'PostgreSQL', 'Next.js', 'TypeScript', 'Docker', 'Bitrix24', 'MoySklad', 'Claude'],
  },
  {
    role: 'IT Manager Assistant',
    org: 'InterContinental Tashkent',
    period: '2026',
    bullets: [
      'Supported staff and guests with IT issues and kept the hotel network and guest Wi-Fi running.',
      'Worked with the property-management (PMS) and point-of-sale systems.',
      'Set up and maintained computers, printers and other devices.',
    ],
    tech: ['Networking', 'Wi-Fi', 'PMS', 'POS', 'Support'],
  },
  {
    role: 'Software Engineer (contract)',
    org: 'Business and logistics platforms',
    period: '2025 – 2026',
    bullets: [
      'Built production React and TypeScript front-ends for a freight marketplace, a logistics platform, a smart-TV streaming app and a US trucking site.',
      'Integrated REST APIs and designed the state layer with Zustand and Feature-Sliced Design.',
      'Shipped multi-language interfaces (EN, RU, UZ) and a reusable component library.',
      'Handled deployment on Vercel and worked directly with clients on scope and delivery.',
    ],
    tech: ['React', 'Next.js', 'TypeScript', 'Zustand', 'REST', 'i18n', 'FSD'],
  },
  {
    role: 'Web Development Instructor',
    org: 'IT-Academy',
    period: 'Mar 2023 – Aug 2025',
    bullets: [
      'Taught web development from HTML and JavaScript to React to student groups.',
      'Designed the curriculum and practical assignments.',
      'Ran weekly code reviews and mentored students on their projects.',
    ],
    tech: ['JavaScript', 'React', 'Git', 'Curriculum design'],
  },
];

export const cvOpenSource = [
  {
    label: 'NVIDIA Megatron-LM · PR #5445',
    text: "Fixed infinite recursion in the abstract tokenizer's special-token-ID properties.",
    url: 'https://github.com/NVIDIA/Megatron-LM/pull/5445',
  },
  {
    label: 'NVIDIA SkillSpector',
    text: 'Added detections for reflective exec through getattr() and for hidden instructions in Unicode Tag characters.',
    url: 'https://github.com/NVIDIA/SkillSpector',
  },
];

export const cvEducation = {
  school: 'Webster University, Tashkent',
  degree: 'B.S. Computer Science and B.A. Economics (dual degree)',
  period: '2023 – May 2027',
  note: 'GPA 3.51 / 4.00, CS GPA 3.62 / 4.00',
};

export const cvSkills = [
  { k: 'Languages', v: 'TypeScript, JavaScript, Python, C++, C#' },
  { k: 'Front-end', v: 'React, Next.js, Zustand, TanStack Query, Tailwind, Framer Motion, Three.js' },
  { k: 'Back-end & data', v: 'FastAPI, PostgreSQL, REST, Node.js, Bitrix24 and MoySklad APIs' },
  { k: 'AI', v: 'Claude and OpenAI APIs, agent skills, PyTorch, scikit-learn' },
  { k: 'Delivery', v: 'Docker, GitHub Actions, Vercel, Playwright, pytest, Vitest' },
  { k: 'Languages (spoken)', v: 'Uzbek, Russian, English' },
];
