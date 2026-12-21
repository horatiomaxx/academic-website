import { TeachingProfile } from '../types/academic';

export const teachingProfile: TeachingProfile = {
  overview:
    'Over a decade of experience teaching physics and mathematics across university laboratories, small-group tutorials, and tailored one-to-one tuition.',
  credential: {
    title: 'Associate Fellow of the Higher Education Academy (AFHEA)',
    issuer: 'Advance HE',
    year: 'Oct 2024',
    detail:
      'Accredited for reflective practice, inclusive laboratory instruction, and student-centred support in higher education.',
  },
  roles: [
    {
      id: 'private-tutoring',
      role: 'Private Physics & Mathematics Tutor',
      institution: 'Independent · In-person & Online',
      period: '10+ Years',
      category: 'Tutoring',
      summary:
        'Delivered personalised one-to-one tuition designed to build solid conceptual foundations, mathematical intuition, and exam confidence.',
    },
    {
      id: 'durham-teaching',
      role: 'Postgraduate Teaching Assistant & Lab Demonstrator',
      institution: 'Department of Physics, Durham University',
      period: '2022 – 2025',
      category: 'University',
      summary:
        'Supported undergraduate cohorts across experimental laboratories, problem classes, and formative assessment throughout doctoral training.',
    },
  ],
  superprofUrl:
    'https://www.superprof.co.uk/phd-graduate-atomic-physics-with-more-than-years-teaching-experience-offering-physics-and-maths-lessons-available-short.html',
  subjects: [
    {
      level: 'University & Undergraduate',
      topics: [
        'Classical & Quantum Mechanics',
        'Experimental Physics & Data Analysis',
      ],
    },
    {
      level: 'A-Level / IB / Pre-University',
      topics: [
        'Physics (Mechanics, Waves, Fields, Quantum)',
        'Mathematics & Further Mathematics',
        'University Admissions & Problem-Solving',
      ],
    },
    {
      level: 'GCSE & Foundation',
      topics: [
        'Core Physics & Quantitative Reasoning',
        'Algebra, Geometry & Calculus Foundations',
        'Exam Techniques',
      ],
    },
  ],
  inquiryNote:
    'Available for academic teaching collaborations, mentoring, and select one-to-one Physics & Mathematics tutoring inquiries.',
  inquiryCtaLabel: 'Inquire via Contact Form',
};
