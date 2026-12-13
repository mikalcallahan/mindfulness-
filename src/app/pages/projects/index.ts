export interface Experience {
  company: string;
  role: string;
  dates: string;
  current: boolean;
  summary?: string;
}

export const experienceList: Experience[] = [
  {
    company: 'National Debt Relief',
    role: 'Lead Software Engineer',
    dates: '2025–Present',
    current: true,
    summary: 'My focus is the architecture and performance of multi-tenant systems.',
  },
  {
    company: 'Resource Innovations',
    role: 'Lead Software Engineer',
    dates: '2024–2025',
    current: false,
    summary: 'Rewrote the algorithm that evaluates display conditions to run 7x faster, managed a team of four engineers across frontend and backend projects, and set technical standards for three multi-tenant Angular applications.',
  },
  {
    company: 'Wonderlabs',
    role: 'Senior Frontend Engineer',
    dates: '2021–2024',
    current: false,
    summary: 'I built tooling that let my team maintain 15+ fintech apps from one codebase. I also mentored five developers and cut bundle size by 60% by tuning the build configuration.',
  },
  {
    company: 'Vish',
    role: 'Software Engineer',
    dates: '2019–2021',
    current: false,
    summary: 'I led development of the web and desktop apps and built a service that connected Vish to four other software providers.',
  },
  {
    company: 'Freelance',
    role: 'Independent development',
    dates: '2017–2019',
    current: false,
    summary: 'I built websites for artists and software integrations for startups. At Tiled, I led the Canvas integration that increased webinar registrations by 73%.',
  },
];
