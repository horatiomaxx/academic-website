import { SkillGroup, TimelineItem, UpdateItem } from '../types/academic';

export const recentUpdates: UpdateItem[] = [
  // {
  //   id: 'upd-shg-2026',
  //   date: 'Nov 2026',
  //   year: '2026',
  //   badge: 'Preprint',
  //   text: 'First-author preprint "Cavity-enhanced second harmonic generation from Rydberg excitons in Cu₂O" posted on arXiv.',
  //   linkLabel: 'arXiv:2611.09705',
  //   linkUrl: 'https://arxiv.org/abs/2611.09705',
  // },
  {
    id: 'upd-postdoc-2026',
    date: 'Oct 2026',
    year: '2026',
    badge: 'Milestone',
    text: 'Started as a postdoctoral researcher in Rydberg excitons in ZnP₂ at Durham University.',
  },
  {
    id: 'upd-phd_end-2026',
    date: 'May 2026',
    year: '2026',
    badge: 'Milestone',
    text: 'Completed PhD thesis "Microwave-to-optical Conversion via Rydberg Excitons in Cu₂O" at Durham University.',
  },
  {
    id: 'upd-afhea-2026',
    date: 'Oct 2024',
    year: '2024',
    badge: 'Fellowship',
    text: 'Received the AFHEA Fellowship for outstanding contributions to higher education.',
  },
  {
    id: 'upd-phd_start-2026',
    date: 'Oct 2022',
    year: '2022',
    badge: 'Milestone',
    text: 'Began PhD studies in Physics at Durham University.',
  },
];

export const timelineItems: TimelineItem[] = [
  {
    id: 'durham-phd',
    period: '– 2026',
    role: 'PhD Researcher in Physics',
    institution: 'Durham University',
    location: 'Durham, UK',
    description: [
      'Thesis: "Microwave-to-optical Conversion via Rydberg Excitons in Cu₂O".',
      'Designed and conducted cryogenic laser & microwave-optical spectroscopy experiments on natural cuprous oxide crystals and optical microcavities.',
      'Collaborated across Durham, Cardiff, and St Andrews on cavity-enhanced second-harmonic generation, giant Kerr nonlinearities, and Floquet spectroscopy.',
    ],
    highlights: ['Quantum Light & Matter Group', 'Cryogenic Photonics', 'RF / Microwave Engineering'],
  },
  {
    id: 'quantum-walks-collab',
    period: '2024',
    role: 'Quantum Algorithms Collaborator',
    institution: 'Durham & Strathclyde Quantum Computing Collaboration',
    location: 'United Kingdom',
    description: [
      'Investigated multistage continuous-time quantum walks for combinatorial optimization benchmarks against QAOA.',
      'Simulated Hamiltonian evolution, spectral gaps, and parameter schedules in Python.',
    ],
    highlights: ['Continuous-Time Quantum Walks', 'Variational Algorithms'],
  },
];

export const skillGroups: SkillGroup[] = [
  {
    category: 'Experimental Quantum Optics',
    items: [
      'Cryogenic Optical Spectroscopy (< 4 K)',
      'Narrow-Linewidth Tunable Lasers',
      'Optical Microcavities & SHG',
      'Microwave–Optical Heterodyne Detection',
      'RF / Microwave Resonator Coupling',
      'Single-Photon & High-Sensitivity Detection',
    ],
  },
  {
    category: 'Computation & Theory',
    items: [
      'Python (NumPy, SciPy, QuTiP, Matplotlib)',
      'Floquet & Non-Perturbative Hamiltonian Diagonalisation',
      'High-Performance Computing (HPC)',
      'Quantum Walk & QAOA Simulation',
      'Electromagnetic / Cavity Mode Modelling',
      'LaTeX & Scientific Visualization',
    ],
  },
];
