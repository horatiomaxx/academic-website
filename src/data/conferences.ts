import { ConferenceItem } from '../types/academic';

export const conferences: ConferenceItem[] = [
  {
    id: 'conf-quamp-2025',
    conference: 'Quantum, Atomic and Molecular Physics (QuAMP) 2025',
    location: 'Newcastle upon Tyne, UK',
    date: 'Sept. 2025',
    presentationType: 'Talk',
    title: 'Microwave-to-optical Conversion via Rydberg Excitons in Cu₂O',
    photoUrl: '/media/conferences/quamp25.jpeg',
    photoAlt: 'Horatio Q.X. Wong presenting on split ring resonators at QuAMP 2025, Newcastle University',
  },
  {
    id: 'conf-iwres-2025',
    conference: '8th International Workshop on Rydberg Excitons in Semiconductors',
    location: 'Toulouse, France',
    date: 'Jun. 2025',
    presentationType: 'Talk',
    title: 'Cavity-Enhanced SHG of Rydberg Excitons in Cuprous Oxide Microcavity',
    photoUrl: '/media/conferences/rydex25.jpg',
    photoAlt:
      'Horatio Q.X. Wong presenting on phase matching and cavity-enhanced SHG at the 8th International Workshop on Rydberg Excitons in Semiconductors',
  },
  {
    id: 'conf-iwres-2024',
    conference: '7th International Workshop on Rydberg Excitons in Semiconductors',
    location: 'Dortmund, Germany',
    date: 'Jul. 2024',
    presentationType: 'Poster',
    title: 'Microwave-optical Coupling via Rydberg Excitons in Cu₂O',
    photoUrl: '/media/conferences/rydex24.webp',
    photoAlt:
      'Group photo from the 7th International Workshop on Rydberg Excitons in Semiconductors in Dortmund',
  },
];
