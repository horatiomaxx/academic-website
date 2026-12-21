import { ResearchTheme } from '../types/academic';

export const researchThemes: ResearchTheme[] = [
  {
    id: 'mw-optical-transduction',
    category: 'Quantum Optics',
    title: 'Microwave-to-Optical Conversion via Rydberg Excitons',
    summary:
      'Bridging superconducting-scale microwave frequencies and telecom/visible optical photons using giant dipole transitions between high-$n$ Rydberg exciton states in Cu₂O.',
    relatedPubIds: ['wong2026microwave', 'pritchett2024giant', 'brewin2024microwave'],
  },
  {
    id: 'cavity-shg',
    category: 'Nonlinear Optics',
    title: 'Cavity-Enhanced Second Harmonic Generation',
    summary:
      'Coupling Rydberg excitons in Cu₂O to optical cavities to dramatically amplify second-order nonlinear optical processes.',
    relatedPubIds: ['wong2026cavity'],
  },
  {
    id: 'quantum-walks',
    category: 'Quantum Algorithm',
    title: 'Multistage Quantum Walks vs. QAOA',
    summary:
      'Designing multistage continuous-time quantum walk schedules that outperform gate-based QAOA on combinatorial optimisation problems with simpler parameter landscapes.',
    relatedPubIds: ['gerblich2024advantages'],
  },
];
