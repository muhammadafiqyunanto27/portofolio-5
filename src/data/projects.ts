export interface ProjectGalleryItem {
  src: string;
  alt: string;
  caption: string;
  aspect: 'wide' | 'portrait' | 'square';
}

export interface Project {
  slug: string;
  title: string;
  client: string;
  year: string;
  category: string;
  summary: string;
  coverImage: string;
  coverAlt: string;
  coverPosition?: string;
  layoutVariant: 'feature' | 'tall' | 'wide' | 'split';
  role: string[];
  deliverables: string[];
  overview: string;
  challenge: string;
  solution: string;
  architectureNotes: string[];
  gallery: ProjectGalleryItem[];
  liveUrl?: string;
}

export const projects: Project[] = [
  {
    slug: 'vesterbro-acoustics',
    title: 'Vesterbro Acoustics',
    client: 'Vesterbro Sound Lab',
    year: '2026',
    category: 'Digital Flagship & Product System',
    summary:
      'An architectural web platform and acoustic material configurator for a Copenhagen studio crafting bespoke sound-absorbing timber and wool installations.',
    coverImage: '/images/project-acoustics.webp',
    coverAlt: 'Minimalist dark architectural interior with ribbed acoustic wood paneling and diffused daylight',
    coverPosition: 'center 45%',
    layoutVariant: 'feature',
    role: ['Creative Direction', 'Interface Design', 'Frontend Architecture'],
    deliverables: ['Design System', 'Interactive Specifier', 'Astro & React Platform'],
    overview:
      'Vesterbro Sound Lab needed a digital presence that reflected the quiet precision of their physical acoustic systems. Rather than a conventional e-commerce grid, we designed a calm, tactile browsing experience where architects can evaluate acoustic absorption profiles alongside real material photography.',
    challenge:
      'Technical acoustic data—NRC ratings, mounting depths, and fire classifications—often overwhelms visual storytelling. The previous site buried specification sheets inside PDFs, causing architects to abandon inquiries before requesting physical samples.',
    solution:
      'We introduced layered smoked-glass specification drawers that glide over full-bleed architectural photography. Visitors can inspect frequency absorption curves and request sample boxes without losing visual context of the space.',
    architectureNotes: [
      'Modular glass surface hierarchy separating primary photography from technical overlays.',
      'Keyboard-navigable material filter with zero layout shift across mobile and desktop.',
      'Pre-rendered static routes with island-hydrated interactive sample tray.',
    ],
    gallery: [
      {
        src: '/images/project-acoustics.webp',
        alt: 'Ribbed timber acoustic wall inside a serene contemporary studio',
        caption: 'Primary architectural hero framing natural light across slatted oak panels.',
        aspect: 'wide',
      },
      {
        src: '/images/detail-material.webp',
        alt: 'Close-up of dark brushed architectural stone and glass surfaces',
        caption: 'Material library detail emphasizing tactile grain and subtle specular highlights.',
        aspect: 'square',
      },
    ],
  },
  {
    slug: 'solis-mobility',
    title: 'Solis Urban Mobility',
    client: 'Solis Electric Vehicles',
    year: '2025',
    category: 'Connected Interface & Companion App',
    summary:
      'A high-legibility cockpit and mobile companion experience designed for compact electric commuters navigating dense northern European cities.',
    coverImage: '/images/project-mobility.webp',
    coverAlt: 'Sleek dark modern electric vehicle exterior detail under soft overcast architectural lighting',
    coverPosition: 'center 50%',
    layoutVariant: 'tall',
    role: ['Product Design', 'Motion System', 'Prototyping'],
    deliverables: ['Cockpit UI Kit', 'Mobile Companion', 'Interaction Guidelines'],
    overview:
      'Urban electric riders glance at their instruments for fractions of a second. Solis commissioned a unified interface spanning the handlebar display and iOS/Android companion app, prioritizing instant readability in rain, glare, and dusk.',
    challenge:
      'Balancing dense range, weather, and route telemetry on a compact 5-inch display without visual clutter or harsh neon contrast that causes night-time eye fatigue.',
    solution:
      'We calibrated a low-glare graphite palette paired with muted teal routing cues and soft lime charge indicators. Translucent frosted panels group secondary controls only when the vehicle is stationary.',
    architectureNotes: [
      'Adaptive luminance tokens calibrated for overcast daylight and night riding.',
      'Motion choreography respecting reduced-motion preferences with crisp 180ms state transitions.',
      'Single-thumb companion navigation for pre-ride climate and lock controls.',
    ],
    gallery: [
      {
        src: '/images/project-mobility.webp',
        alt: 'Dark sculpted automotive surface with soft ambient reflection',
        caption: 'Exterior form language translated into rounded 22px interface containers.',
        aspect: 'wide',
      },
    ],
  },
  {
    slug: 'forma-material-archive',
    title: 'Forma Material Archive',
    client: 'Forma Architectural Library',
    year: '2025',
    category: 'Editorial Archive & Search Platform',
    summary:
      'A curated digital catalog of architectural glass, raw concrete, and anodized aluminum samples built for interior studios and facade engineers.',
    coverImage: '/images/project-archive.webp',
    coverAlt: 'Contemporary glass and concrete building facade with geometric reflections',
    coverPosition: 'center 40%',
    layoutVariant: 'split',
    role: ['Art Direction', 'UX Architecture', 'Design Engineering'],
    deliverables: ['Editorial System', 'Faceted Archive', 'Documentation'],
    overview:
      'Forma bridges material manufacturers and architectural practices. We rebuilt their digital archive from the ground up so specifiers can compare surface finishes, light-transmittance values, and provenance in one cohesive workspace.',
    challenge:
      'Hundreds of material entries with inconsistent photography and dense technical metadata made side-by-side comparison slow and visually fatiguing.',
    solution:
      'A restrained dark graphite canvas lets subtle material tones breathe. Frosted glass metadata strips sit cleanly at the edge of each specimen, keeping focus on texture, thickness, and light response.',
    architectureNotes: [
      'Editorial asymmetric grid preventing repetitive card monotony.',
      'Structured JSON-LD product metadata for architectural search indexing.',
      'Optimized local WebP imagery with controlled focal-point cropping.',
    ],
    gallery: [
      {
        src: '/images/project-archive.webp',
        alt: 'Architectural glass facade reflecting muted sky tones',
        caption: 'Facade study demonstrating optical depth and restrained surface contrast.',
        aspect: 'wide',
      },
    ],
  },
  {
    slug: 'kora-environmental',
    title: 'Kora Environmental Systems',
    client: 'Kora Building Technologies',
    year: '2024',
    category: 'Spatial Telemetry & Control Suite',
    summary:
      'A calm, precision-engineered web interface for monitoring daylighting, passive ventilation, and thermal balance across commercial buildings.',
    coverImage: '/images/project-kora.webp',
    coverAlt: 'Minimalist modern glass atrium with structural steel and soft natural light',
    coverPosition: 'center 50%',
    layoutVariant: 'wide',
    role: ['Product Strategy', 'UI Engineering', 'Design System'],
    deliverables: ['Web Application UI', 'Component Library', 'Accessibility Audit'],
    overview:
      'Building management software is notoriously dense and dated. Kora wanted an interface that facility engineers could monitor all day without visual exhaustion, while allowing executive teams to review sustainability performance clearly.',
    challenge:
      'Presenting multi-floor environmental zones, airflow states, and automated shading schedules without turning the screen into an intimidating wall of alarms.',
    solution:
      'We organized the workspace around layered translucent panels over floorplan context. Quiet neutral surfaces hold steady-state readings, reserving soft lime and muted teal exclusively for active adjustments and threshold shifts.',
    architectureNotes: [
      'WCAG 2.2 AA contrast verified across all translucent and smoked glass layers.',
      'Componentized layout primitives scaling cleanly from 320px tablets to 1920px control displays.',
      'Semantic HTML landmarks and full keyboard focus management.',
    ],
    gallery: [
      {
        src: '/images/project-kora.webp',
        alt: 'Modern architectural glass atrium bathed in diffused light',
        caption: 'Spatial daylighting environment that informed the translucent UI hierarchy.',
        aspect: 'wide',
      },
    ],
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getAdjacentProjects(slug: string): {
  previous: Project | null;
  next: Project | null;
} {
  const index = projects.findIndex((project) => project.slug === slug);
  if (index === -1) {
    return { previous: null, next: null };
  }
  return {
    previous: index > 0 ? projects[index - 1] : projects[projects.length - 1],
    next: index < projects.length - 1 ? projects[index + 1] : projects[0],
  };
}
