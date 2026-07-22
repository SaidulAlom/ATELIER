export interface Project {
  id: string;
  title: string;
  client: string;
  category: 'Digital Products' | 'Brand Identity' | '3D & Spatial' | 'Editorial';
  year: string;
  location: string;
  tagline: string;
  description: string;
  challenge: string;
  solution: string;
  impactMetrics: { label: string; value: string }[];
  image: string;
  secondaryImages: string[];
  accentColor: string;
  tags: string[];
  featured: boolean;
}

export interface ProcessStep {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  iconType: 'compass' | 'layers' | 'sparkles' | 'rocket';
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  avatar: string;
  projectRef?: string;
}

export interface Service {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  tags: string[];
  icon: string;
}

export interface ClientLogo {
  name: string;
  industry: string;
  svgIcon: string;
}
