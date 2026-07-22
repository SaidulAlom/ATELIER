import { Project, ProcessStep, Testimonial, Service, ClientLogo } from '../types';

export const PROJECTS_DATA: Project[] = [
  {
    id: 'solace-spatial',
    title: 'Solace Acoustics',
    client: 'Solace Audio Systems',
    category: '3D & Spatial',
    year: '2025',
    location: 'Copenhagen, Denmark',
    tagline: 'Sculptural audio architecture for modern living spaces',
    description: 'A complete spatial design and digital product ecosystem for Solace Acoustics. We merged tactile industrial design with interactive web-gl soundscape previewers.',
    challenge: 'Solace required a brand and digital presence that matched their premium $15,000 architectural sound sculptures without losing the physical tactile warmth.',
    solution: 'We crafted a soft clay-textured digital experience featuring real-time 3D audio spatializers, custom typography, and editorial imagery showcasing raw aluminum and travertine finishes.',
    impactMetrics: [
      { label: 'E-commerce Conversion', value: '+142%' },
      { label: 'Global Press Coverage', value: '38 Articles' },
      { label: 'Average Session Time', value: '4m 12s' }
    ],
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1400&auto=format&fit=crop',
    secondaryImages: [
      'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1000&auto=format&fit=crop'
    ],
    accentColor: '#FFB6A6',
    tags: ['WebGL', '3D Configurator', 'Industrial Identity', 'E-Commerce'],
    featured: true
  },
  {
    id: 'kanso-time',
    title: 'Kanso Horology',
    client: 'Kanso Watches',
    category: 'Brand Identity',
    year: '2025',
    location: 'Kyoto, Japan',
    tagline: 'Minimalist timekeeping reinterpreted for the digital era',
    description: 'A holistic brand rebirth and packaging system for Kyoto-based horology house Kanso. Honoring traditional Japanese joinery through modern editorial layouts.',
    challenge: 'Bridging 120 years of artisan watchmaking tradition with a young, design-forward global audience in Western Europe and North America.',
    solution: 'An elegant bespoke typographic system, tactile linen packaging design, and a serene web flagship experience with micro-interactions simulating watch movement.',
    impactMetrics: [
      { label: 'Pre-Orders Sold Out', value: '18 Minutes' },
      { label: 'Brand Value Uplift', value: '3.4x' },
      { label: 'D2C Direct Sales', value: '84%' }
    ],
    image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=1400&auto=format&fit=crop',
    secondaryImages: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=1000&auto=format&fit=crop'
    ],
    accentColor: '#9BCEC1',
    tags: ['Typography', 'Tactile Packaging', 'E-Commerce', 'Brand System'],
    featured: true
  },
  {
    id: 'lumin-app',
    title: 'Lumin Health',
    client: 'Lumin Bioscience',
    category: 'Digital Products',
    year: '2024',
    location: 'Stockholm, Sweden',
    tagline: 'Circadian rhythm tracking powered by bio-adaptive AI',
    description: 'Designing the flagship iOS application and web portal for Lumin, a light therapy bio-tracking device that optimizes sleep and cognitive focus.',
    challenge: 'Transforming complex biometric circadian algorithms into a calming, intuitive daily routine interface without clutter or visual stress.',
    solution: 'A serene UI palette based on natural light temperatures, fluid fluid-dynamics charts, and gentle micro-animations guiding morning light sessions.',
    impactMetrics: [
      { label: 'App Store Rating', value: '4.9 ★' },
      { label: 'Active Daily Users', value: '220k+' },
      { label: 'Series A Funding', value: '$18M' }
    ],
    image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=1400&auto=format&fit=crop',
    secondaryImages: [
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=1000&auto=format&fit=crop'
    ],
    accentColor: '#67A2C5',
    tags: ['Mobile Design', 'Design System', 'Data Visualization', 'Healthcare'],
    featured: true
  },
  {
    id: 'arch-monograph',
    title: 'Atlas Architectural Quarterly',
    client: 'Atlas Publishing',
    category: 'Editorial',
    year: '2024',
    location: 'London & Berlin',
    tagline: 'An uncompromising physical and digital architectural journal',
    description: 'Art direction, editorial design, and web archiving for Atlas Journal issue 04: "Subterranean Light & Raw Concrete Architecture".',
    challenge: 'Translating heavy oversized print typography and textured uncoated paper stock into a high-performance web journal.',
    solution: 'Custom CSS typography engine, interactive blueprint overlays, and high-contrast photography galleries with tactile smooth scrolling.',
    impactMetrics: [
      { label: 'Print Run Sold', value: '10,000 copies' },
      { label: 'Web Traffic Growth', value: '+310%' },
      { label: 'Design Award', value: 'Awwwards SOTD' }
    ],
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1400&auto=format&fit=crop',
    secondaryImages: [
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1000&auto=format&fit=crop'
    ],
    accentColor: '#FFEBD3',
    tags: ['Editorial', 'Print & Digital', 'Art Direction', 'Custom Grid'],
    featured: true
  }
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Discovery & Strategic Intuition',
    subtitle: 'Unearthing core truth before a single pixel moves',
    description: 'We immerse ourselves in your brand heritage, market positioning, and user psychology. Through qualitative interviews, material exploration, and positioning workshops, we pinpoint the singular narrative anchor that sets you apart.',
    deliverables: ['Strategic Blueprint', 'Audience Archetypes', 'Brand Positioning Map', 'Visual Mood Directions'],
    iconType: 'compass'
  },
  {
    number: '02',
    title: 'Creative Direction & Concepting',
    subtitle: 'Where tactile form meets digital rhythm',
    description: 'We test wild spatial and typographic hypotheses. Developing bespoke 3D assets, color palettes inspired by natural minerals, custom typography pairs, and key interactive wireframes that bring emotion to screen.',
    deliverables: ['Creative Concept Decks', 'Interactive 3D Prototypes', 'Typography & Palette System', 'Design Motion Guidelines'],
    iconType: 'layers'
  },
  {
    number: '03',
    title: 'Precision Craft & Engineering',
    subtitle: 'Executing with mathematical and optical fidelity',
    description: 'We build responsive, fluid digital architecture with pixel-perfect attention to detail. Every transition, custom 3D shader, smooth scroll curve, and micro-interaction is handcrafted for 60fps performance.',
    deliverables: ['Production Web/App Codebase', '3D Asset Pipeline', 'Design System Library', 'Accessibility & SEO Audit'],
    iconType: 'sparkles'
  },
  {
    number: '04',
    title: 'Launch, Measurement & Evolution',
    subtitle: 'Releasing work into the wild and sharpening its impact',
    description: 'We support full multi-region deployment, performance tuning, and ongoing iteration based on real user analytics. We treat launch as the beginning of brand acceleration.',
    deliverables: ['Global Cloud Deployment', 'Performance Benchmarks', 'CMS Training', 'Growth Roadmap'],
    iconType: 'rocket'
  }
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: '1',
    quote: 'Atelier did not just redesign our product — they redefined how our global customers feel when they interact with our brand. Their mastery of spatial 3D and editorial detail is unmatched in Northern Europe.',
    author: 'Elena Lindqvist',
    role: 'Chief Creative Officer',
    company: 'Solace Audio',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop',
    projectRef: 'Solace Acoustics'
  },
  {
    id: '2',
    quote: 'Working with Atelier felt like collaborating with a master craftsmanship studio. Every detail — from the paper grain texture on web to micro-interactions — was delivered with quiet perfection.',
    author: 'Kenji Takahashi',
    role: 'Founder & Master Watchmaker',
    company: 'Kanso Horology Kyoto',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop',
    projectRef: 'Kanso Horology'
  },
  {
    id: '3',
    quote: 'The team raised our Series A valuation significantly purely on the strength of the brand and product experience they built. They understand how design drives commercial velocity.',
    author: 'Dr. Marcus Vance',
    role: 'Co-Founder & CEO',
    company: 'Lumin Health Stockholm',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400&auto=format&fit=crop',
    projectRef: 'Lumin Health'
  },
  {
    id: '4',
    quote: 'Rarely do you find an agency that bridges ultra-high-end physical design sensibilities with cutting-edge web technologies. Atelier is in a league of their own.',
    author: 'Sienna Miller-Devon',
    role: 'Editor-in-Chief',
    company: 'Atlas Architectural Review',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&auto=format&fit=crop',
    projectRef: 'Atlas Quarterly'
  }
];

export const SERVICES_DATA: Service[] = [
  {
    id: 'brand-strategy',
    title: 'Brand Identity & Art Direction',
    subtitle: 'Nurturing distinct visual personalities for industry leaders',
    description: 'We construct holistic visual languages, from bespoke typography and physical packaging to digital brand guidelines that maintain integrity across every touchpoint.',
    features: ['Strategic Positioning', 'Custom Typography & Logotypes', 'Tactile Packaging Design', 'Brand Architecture Systems'],
    tags: ['Identity', 'Strategy', 'Art Direction'],
    icon: 'Palette'
  },
  {
    id: '3d-spatial',
    title: '3D & Interactive WebGL',
    subtitle: 'Bringing tactile depth and physical motion to digital screens',
    description: 'Custom 3D product visualizers, interactive WebGL shaders, spatial web environments, and realistic clay/metallic renders that captivate users.',
    features: ['Real-time 3D Configurator', 'Custom Shaders & Canvas FX', 'Interactive Product Showcases', 'Spatial Web Environments'],
    tags: ['Three.js', 'WebGL', '3D Modeling'],
    icon: 'Box'
  },
  {
    id: 'digital-product',
    title: 'Digital Products & Platforms',
    subtitle: 'Crafting interfaces with optical balance and effortless utility',
    description: 'End-to-end web applications, iOS/Android experiences, design systems, and e-commerce flagships designed to feel lightweight and responsive.',
    features: ['Full-stack Web Applications', 'Design Systems & UI Kits', 'High-conversion E-commerce', 'Micro-interactions & Animation'],
    tags: ['React', 'Next.js', 'App Design'],
    icon: 'Layout'
  },
  {
    id: 'editorial-content',
    title: 'Editorial & Motion Design',
    subtitle: 'Storytelling engineered with rhythmic motion and typography',
    description: 'Film art direction, motion graphics, printed monographs, and digital journals that leave a lasting intellectual and emotional footprint.',
    features: ['Digital Monograph Systems', '2D/3D Motion Design', 'Launch Films & Teasers', 'Print & Packaging Supervision'],
    tags: ['Motion', 'Publication', 'Film'],
    icon: 'Film'
  }
];

export const CLIENT_LOGOS: ClientLogo[] = [
  { name: 'SOLACE', industry: 'Acoustics', svgIcon: 'Solace' },
  { name: 'KANSO', industry: 'Horology', svgIcon: 'Kanso' },
  { name: 'HERMÈS', industry: 'Luxury', svgIcon: 'Hermes' },
  { name: 'HERMAN MILLER', industry: 'Design', svgIcon: 'Miller' },
  { name: 'BANG & OLUFSEN', industry: 'Audio', svgIcon: 'BO' },
  { name: 'POLESTAR', industry: 'Mobility', svgIcon: 'Polestar' },
  { name: 'AESOP', industry: 'Formulations', svgIcon: 'Aesop' },
  { name: 'KIN FOLK', industry: 'Media', svgIcon: 'Kinfolk' }
];
