export interface HeroSlide {
  src: string;
  bg: string;
  panel: string;
  ghostText: string;
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
}

export interface ProjectItem {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  stack: string[];
  github: string;
  live?: string;
  bg: string;
  panel: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    src: 'https://fifth-gentle-45902158.figma.site/_components/v2/4de492f6d9cf8244ad5293233e5c6f52407d42fc/1.02464a56.png',
    bg: '#F4845F',
    panel: '#F79B7F',
    ghostText: 'JAGJEET',
    title: 'JAGJEET KUMAR',
    description:
      'B.Tech CSE (AI/ML) student & software developer in Ghaziabad. Building desktop apps, local AI tools, and scalable web solutions.',
    ctaLabel: 'DISCOVER IT',
    ctaHref: '#projects',
  },
  {
    src: 'https://fifth-gentle-45902158.figma.site/_components/v2/4de492f6d9cf8244ad5293233e5c6f52407d42fc/2.b977faab.png',
    bg: '#6BBF7A',
    panel: '#85CC92',
    ghostText: 'POLYVOICE',
    title: 'POLYVOICE AI',
    description:
      'Real-time bidirectional voice translation desktop app integrating audio capture, transcription, translation, and speech synthesis.',
    ctaLabel: 'SEE PROJECTS',
    ctaHref: '#projects',
  },
  {
    src: 'https://fifth-gentle-45902158.figma.site/_components/v2/4de492f6d9cf8244ad5293233e5c6f52407d42fc/3.4df853b4.png',
    bg: '#E882B4',
    panel: '#ED9DC4',
    ghostText: 'PARAKH AI',
    title: 'PARAKH · SIH 2026',
    description:
      'MPLADS AI vigilance platform with explainable AI, geospatial risk diagnostics, and real-time anomaly auditing.',
    ctaLabel: 'VIEW WORK',
    ctaHref: '#projects',
  },
  {
    src: 'https://fifth-gentle-45902158.figma.site/_components/v2/4de492f6d9cf8244ad5293233e5c6f52407d42fc/4.4457fbce.png',
    bg: '#6EB5FF',
    panel: '#8DC4FF',
    ghostText: 'ICPC 2026',
    title: 'CODE & COMPETE',
    description:
      'ICPC Asia West 2026 Regionalist (Amritapuri) & Domain Head at Kaizen Intelligence. Solving problems in C++ and Python.',
    ctaLabel: 'ABOUT ME',
    ctaHref: '#about',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: '01',
    name: 'POLYVOICE',
    subtitle: 'Real-Time Bidirectional Voice Translator',
    description:
      'Desktop application built with Electron, React, FastAPI, and Python. Integrates live audio capture, speech transcription, translation, and text-to-speech for seamless communication across VoIP apps.',
    stack: ['Electron', 'React', 'FastAPI', 'Python'],
    github: 'https://github.com/JagguDada01/polyvoice',
    bg: '#F4845F',
    panel: '#F79B7F',
  },
  {
    id: '02',
    name: 'PARAKH',
    subtitle: 'MPLADS AI Vigilance & Intelligence Platform',
    description:
      'Explainable AI, geospatial risk diagnostics, and real-time anomaly audit system for MPLAD Scheme implementation. Built with TypeScript for Smart India Hackathon 2026.',
    stack: ['TypeScript', 'Explainable AI', 'Geospatial'],
    github: 'https://github.com/JagguDada01/PARAKH',
    live: 'https://parakh-cl7p.vercel.app',
    bg: '#6BBF7A',
    panel: '#85CC92',
  },
  {
    id: '03',
    name: 'OPENTRACK',
    subtitle: 'True Offline Music Player for macOS',
    description:
      'High-fidelity open-source desktop music streaming and offline player tailored for macOS (Apple Silicon) with a clean, native-feeling interface.',
    stack: ['Electron', 'React', 'Tailwind CSS', 'JavaScript'],
    github: 'https://github.com/JagguDada01/OpenTrack',
    bg: '#E882B4',
    panel: '#ED9DC4',
  },
  {
    id: '04',
    name: 'NOA',
    subtitle: 'Local AI Terminal Assistant',
    description:
      'Terminal-based AI assistant powered by Python and Ollama. Supports streaming chat responses, automatic local model detection, and instant model switching.',
    stack: ['Python', 'Ollama', 'Local LLMs', 'CLI'],
    github: 'https://github.com/JagguDada01/noa',
    bg: '#6EB5FF',
    panel: '#8DC4FF',
  },
  {
    id: '05',
    name: 'INDIA POLLUTION MAP',
    subtitle: 'Interactive Air-Quality Dashboard',
    description:
      'Interactive geospatial visualization dashboard built with Dash, Plotly, and Pandas to explore PM2.5 pollution levels across Indian cities.',
    stack: ['Python', 'Dash', 'Plotly', 'Pandas'],
    github: 'https://github.com/JagguDada01/pollution-map',
    bg: '#F4845F',
    panel: '#F79B7F',
  },
];

export const SKILL_GROUPS = [
  {
    category: 'Languages & Core CS',
    accent: '#F4845F',
    items: ['C++', 'Python', 'JavaScript', 'Data Structures & Algorithms', 'Problem Solving'],
  },
  {
    category: 'Frontend & Desktop',
    accent: '#6BBF7A',
    items: ['React', 'HTML', 'CSS', 'Tailwind CSS', 'Electron', 'Desktop App Dev'],
  },
  {
    category: 'Backend, AI & Tools',
    accent: '#6EB5FF',
    items: ['FastAPI', 'Ollama', 'Local LLMs', 'API Integration', 'Git', 'GitHub', 'VS Code'],
  },
];

export const SOCIAL_LINKS = [
  { label: 'GitHub', href: 'https://github.com/JagguDada01' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/jaggudada001/' },
  { label: 'LeetCode', href: 'https://leetcode.com/u/jaggudada01/' },
  { label: 'Codeforces', href: 'https://codeforces.com/profile/jaggudada01' },
  { label: 'CodeChef', href: 'https://www.codechef.com/users/jaggudada01' },
];
