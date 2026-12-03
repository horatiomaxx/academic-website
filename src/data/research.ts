import { ResearchTheme } from '../types/academic';

export const researchThemes: ResearchTheme[] = [
  {
    id: 'mw-optical-transduction',
    category: 'Quantum Optics',
    eyebrow: 'Solid-State Quantum Interfaces · Cu₂O',
    title: 'Microwave-to-Optical Conversion via Rydberg Excitons',
    summary:
      'Bridging superconducting-scale microwave frequencies and telecom/visible optical photons using giant dipole transitions between high-n Rydberg exciton states in cuprous oxide.',
    details:
      'Because dipole matrix elements between neighboring Rydberg exciton states scale as n², Cu₂O provides an intrinsic, solid-state medium for coherent microwave–optical mixing without requiring laser-cooled atomic vapor cells. My doctoral work characterizes the Kerr susceptibility, conversion bandwidth, and cryogenic resonator coupling required for efficient transduction.',
    keyMetrics: ['Dipole scaling ∝ n²', 'Giant cross-Kerr χ⁽³⁾', 'Cryogenic < 4 K Cu₂O'],
    relatedPubIds: ['wong2026microwave', 'pritchett2024giant', 'brewin2024microwave'],
  },
  {
    id: 'cavity-shg',
    category: 'Nonlinear Photonics',
    eyebrow: 'Microcavity Photonics · Frequency Doubling',
    title: 'Cavity-Enhanced Second Harmonic Generation',
    summary:
      'Coupling Rydberg excitons in Cu₂O to optical cavities to dramatically amplify second-order nonlinear optical processes at low pump powers.',
    details:
      'Even- and odd-parity exciton series in centrosymmetric Cu₂O offer narrow resonances with strong oscillator strengths. Embedding thin natural Cu₂O crystals inside photonic cavities resonantly enhances the local optical field, boosting second-harmonic generation efficiency across targeted Rydberg manifolds.',
    keyMetrics: ['Resonant SHG enhancement', 'Microcavity mode matching', 'Parity-selective spectroscopy'],
    relatedPubIds: ['wong2026cavity'],
  },
  {
    id: 'ultrastrong-driving',
    category: 'Theory & Modelling',
    eyebrow: 'Floquet Physics · HPC Modelling',
    title: 'Ultrastrong Microwave Driving & Cu₂O Modelling',
    summary:
      'Probing and numerically Diagonalising Rydberg exciton spectra beyond the rotating-wave approximation when microwave Rabi frequencies match bare state splittings.',
    details:
      'At high principal quantum numbers, adjacent Rydberg levels are separated by only a few GHz. Moderate microwave powers push the system into the ultrastrong driving regime, producing multi-photon sidebands, state hybridization, and Autler–Townes/Floquet manifolds that require non-perturbative numerical modelling.',
    keyMetrics: ['Beyond RWA (Ω ≈ ω₀)', 'Floquet Hamiltonian solver', 'Valence-band luttinger mixing'],
    relatedPubIds: ['brewin2024microwave', 'brewincomputational'],
  },
  {
    id: 'quantum-walks',
    category: 'Quantum Computing',
    eyebrow: 'Continuous-Time Quantum Algorithms',
    title: 'Multistage Quantum Walks vs. QAOA',
    summary:
      'Designing multistage continuous-time quantum walk schedules that outperform gate-based QAOA on combinatorial optimization problems with simpler parameter landscapes.',
    details:
      'Variational algorithms like QAOA often suffer from barren plateaus and expensive classical optimization loops at high circuit depth. By staging hopping rates in continuous-time quantum walks, we retain monotonic energy reduction guarantees while achieving stronger approximation ratios.',
    keyMetrics: ['Continuous-time dynamics', 'Reduced variational overhead', 'Combinatorial optimization'],
    relatedPubIds: ['gerblich2024advantages'],
  },
];
