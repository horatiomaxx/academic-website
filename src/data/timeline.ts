import { SkillGroup, TimelineItem, UpdateItem } from '../types/academic';

export const recentUpdates: UpdateItem[] = [
  {
    id: 'upd-shg-2026',
    date: 'Nov 2026',
    year: '2026',
    badge: 'Preprint',
    text: 'First-author preprint "Cavity-enhanced second harmonic generation from Rydberg excitons in Cu₂O" posted on arXiv.',
    linkLabel: 'arXiv:2611.09705',
    linkUrl: 'https://arxiv.org/abs/2611.09705',
  },
  {
    id: 'upd-phd-2026',
    date: '2026',
    year: '2026',
    badge: 'Milestone',
    text: 'Completed PhD thesis "Microwave-to-optical Conversion via Rydberg Excitons in Cu₂O" at Durham University.',
  },
  {
    id: 'upd-njp-2024',
    date: 'Nov 2024',
    year: '2024',
    badge: 'Publication',
    text: 'Paper on "Microwave-optical spectroscopy of Rydberg excitons in the ultrastrong driving regime" published in New Journal of Physics.',
    linkLabel: 'New J. Phys. 26 113018',
    linkUrl: 'https://iopscience.iop.org/article/10.1088/1367-2630/ad8d78',
  },
  {
    id: 'upd-qw-2024',
    date: 'Jul 2024',
    year: '2024',
    badge: 'Preprint',
    text: 'Released collaborative quantum algorithms study "Advantages of multistage quantum walks over QAOA" on arXiv.',
    linkLabel: 'arXiv:2407.06663',
    linkUrl: 'https://arxiv.org/abs/2407.06663',
  },
  {
    id: 'upd-apl-2024',
    date: 'Mar 2024',
    year: '2024',
    badge: 'Publication',
    text: '"Giant microwave–optical Kerr nonlinearity via Rydberg excitons in cuprous oxide" published in APL Photonics.',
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
