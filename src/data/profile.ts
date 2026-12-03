export const academicProfile = {
  name: 'Horatio Q.X. Wong',
  monogram: ['H', 'W'] as const,
  role: 'Quantum Optics & Condensed Matter Physicist',
  credentials: 'PhD in Physics · Durham University',
  location: 'Durham, United Kingdom',
  // Paste your Formspree endpoint (e.g. 'https://formspree.io/f/your-id') to receive form submissions privately
  contactFormEndpoint: 'https://formspree.io/f/mbgyrgya',
  // Drop your portrait image into academic/public/media/ and set e.g. '/media/portrait.jpg'
  photoUrl: '',
  heroTagline:
    'Investigating Rydberg excitons in cuprous oxide (Cu₂O) for microwave-to-optical quantum transduction, cavity-enhanced nonlinear optics, and quantum information processing.',
  links: {
    scholar: 'https://scholar.google.com/citations?user=vhss8awAAAAJ&hl=en',
    orcid: 'https://orcid.org/0009-0008-7519-6905',
    arxiv: 'https://arxiv.org/search/?query=Wong%2C+Horatio&searchtype=author',
    cvUrl: '#publications',
  },
  bio: [
    'I am an experimental and computational physicist specialising in solid-state quantum optics and light–matter interactions in cuprous oxide (Cu₂O). I completed my PhD in the Department of Physics at Durham University (2026) with the thesis "Microwave-to-optical Conversion via Rydberg Excitons in Cu₂O", working within the Durham Rydberg Exciton and Quantum Light–Matter research group.',
    'I am an experimental and computational physicist specialising in solid-state quantum optics and light–matter interactions in cuprous oxide (Cu₂O). I completed my PhD in the Department of Physics at Durham University (2026) with the thesis "Microwave-to-optical Conversion via Rydberg Excitons in Cu₂O", working within the Durham Rydberg Exciton and Quantum Light–Matter research group.',
    'Rydberg excitons—solid-state analogues of highly excited Rydberg atoms—exhibit giant electric dipole moments scaling with principal quantum number and strong optical nonlinearities in a monolithic crystal platform. My work explores how coupling these states to optical microcavities and microwave resonators unlocks giant Kerr nonlinearities, ultrastrong microwave driving phenomena, and cavity-enhanced second-harmonic generation.',
    'Alongside experimental cryogenic spectroscopy and computational modelling of Cu₂O exciton spectra, I have collaborated on continuous-time quantum computing theory, demonstrating performance advantages of multistage quantum walks over the Quantum Approximate Optimization Algorithm (QAOA).',
  ],
  affiliations: [
    { name: 'Durham University', detail: 'Department of Physics · PhD', period: '– 2026' },
    { name: 'Joint Quantum Centre', detail: 'Durham–Newcastle Collaboration', period: 'Quantum Optics' },
    { name: 'UK Collaborations', detail: 'Cardiff · St Andrews · Strathclyde', period: '2024 – 2026' },
  ],
  interests: [
    'Rydberg Excitons in Cu₂O & ZnP₂',
    'Solid-state quantum interfaces',
    'Microwave-to-optical transduction',
    'Nonlinear optics',
    'Cryogenic optical spectroscopy',
    'Quantum algorithms & optimisation',
  ],
};
