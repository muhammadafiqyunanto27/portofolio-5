export interface ExpertiseItem {
  id: string;
  title: string;
  summary: string;
  details: string;
  focusAreas: string[];
}

export interface ApproachStage {
  id: string;
  title: string;
  summary: string;
  principle: string;
}

export const studioInfo = {
  name: 'Kieran Halvorsen',
  wordmark: 'kieran.',
  role: 'Independent Digital Designer & Creative Technologist',
  location: 'Copenhagen, Denmark',
  email: 'hello@kieran-studio.example',
  siteUrl: 'https://kieran-studio.example',
  tagline:
    'Designing calm, tactile digital products and architectural web experiences with disciplined craft.',
  heroHeading: 'Digital craft shaped by light, depth, and quiet precision.',
  heroDescription:
    'I partner with architecture practices, product teams, and design-led studios to build contemporary web platforms, interface systems, and interactive digital experiences.',
  aboutLead:
    'With a background spanning industrial design and frontend engineering, I approach digital interfaces as physical materials—paying close attention to proportion, translucency, and how light interacts with surface.',
  aboutBody:
    'Over the past decade in Copenhagen, I have collaborated with founders and engineering teams across Europe to turn complex products into coherent, enduring digital spaces. Every engagement balances editorial clarity with production-grade code.',
  socials: [
    { label: 'GitHub', href: 'https://github.com' },
    { label: 'LinkedIn', href: 'https://linkedin.com' },
    { label: 'Read.cv', href: 'https://read.cv' },
  ],
};

export const expertiseItems: ExpertiseItem[] = [
  {
    id: 'art-direction',
    title: 'Digital Art Direction',
    summary: 'Visual systems anchored in photography, typography, and material restraint.',
    details:
      'Defining cohesive visual languages for product launches, architectural studios, and brand flagships. Every palette, typographic scale, and surface treatment is calibrated to serve the subject rather than compete with it.',
    focusAreas: ['Visual Identity Systems', 'Editorial Composition', 'Photographic Direction'],
  },
  {
    id: 'interface-design',
    title: 'Interface & Product Design',
    summary: 'Layered, legible software built for focus and everyday clarity.',
    details:
      'Structuring complex workflows, configurators, and connected interfaces with clear hierarchy, measured translucency, and accessible contrast across light and dark environments.',
    focusAreas: ['Design Systems', 'Interactive Prototyping', 'WCAG 2.2 AA Accessibility'],
  },
  {
    id: 'creative-engineering',
    title: 'Frontend Engineering',
    summary: 'Production architecture with modern web standards and fluid motion.',
    details:
      'Translating design direction directly into fast, semantic Astro, React, and TypeScript codebases—ensuring micro-interactions, responsive layouts, and performance budgets hold up in production.',
    focusAreas: ['Astro & React Architecture', 'Motion Choreography', 'Core Web Vitals'],
  },
  {
    id: 'advisory',
    title: 'Design Systems & Advisory',
    summary: 'Helping internal teams raise visual and technical consistency.',
    details:
      'Auditing existing product surfaces, establishing token architectures, and pairing with engineers to bridge the gap between design intent and shipped interfaces.',
    focusAreas: ['Token Architecture', 'Component Audits', 'Team Enablement'],
  },
];

export const approachStages: ApproachStage[] = [
  {
    id: 'observe',
    title: 'Observe & Frame',
    summary:
      'Every project begins by stripping away assumptions—studying the product, its physical context, and the exact friction points users encounter.',
    principle: 'Clarity precedes aesthetics.',
  },
  {
    id: 'compose',
    title: 'Material & Structure',
    summary:
      'We establish typographic proportions, optical depth, and glass surface hierarchy early in real browser prototypes rather than static slide decks.',
    principle: 'Test surfaces in motion, not isolation.',
  },
  {
    id: 'refine',
    title: 'Engineer & Refine',
    summary:
      'Design and code evolve together. Responsive breakpoints, reduced-motion fallbacks, and subtle hover transitions are tuned until the interface feels effortless.',
    principle: 'Restraint is what makes depth feel premium.',
  },
];
