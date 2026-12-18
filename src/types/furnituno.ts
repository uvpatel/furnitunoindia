export interface CategoryMeta {
  slug: string;
  route: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
  group: "Lounge & Living" | "Tables & Chairs" | "Bedroom Furniture" | "More";
  featuredOnHome?: boolean;
}

export interface ProductSwatch {
  name: string;
  color: string;
}

export type ImageFitMode = "contain" | "cover";

export interface ProductItem {
  id: string;
  slug: string;
  name: string;
  category: string;
  categorySlug: string;
  badge?: "Bespoke" | "Signature" | "Imported" | "Custom";
  shortDescription: string;
  about: string;
  materials: string;
  craftsmanship: string;
  sourcing: string;
  origin: string;
  customization: string;
  dimensions?: string[];
  image: string;
  images: string[];
  sourceUrl: string;
  studioImage: string;
  hoverImage: string;
  studioFit: ImageFitMode;
  hoverFit: ImageFitMode;
  gallery: string[];
  galleryFits: ImageFitMode[];
  swatches: ProductSwatch[];
  featuredHome?: boolean;
  freshPick?: boolean;
}

export type ProjectCategory =
  | "Residential"
  | "Commercial"
  | "Hospitality"
  | "Exhibition & Events";

export interface ProjectItem {
  slug: string;
  title: string;
  location: string;
  scope: string;
  image: string;
  category: ProjectCategory;
  tagline: string;
  materials?: string[];
  deliverables?: string[];
  timeline?: string;
  featuredOnHome?: boolean;
}

export interface BlogArticle {
  slug: string;
  date: string;
  category: string;
  title: string;
  excerpt: string;
  image: string;
  readTime: string;
  paragraphs: { heading?: string; body: string }[];
}

export interface FaqItem {
  number: string;
  question: string;
  answer: string;
  group: "Services" | "Customization" | "Pricing" | "Sourcing & Delivery";
}

export interface TestimonialItem {
  quote: string;
  author: string;
  role: string;
}

export interface ServicePillar {
  id: string;
  title: string;
  description: string;
  icon: "bespoke" | "sourcing" | "interior" | "turnkey";
}

export interface RoomHotspot {
  id: string;
  productSlug: string;
  title: string;
  category: string;
  xPct: number;
  yPct: number;
  cardPosition: "below" | "left" | "right";
}

export interface BagItem {
  slug: string;
  name: string;
  category: string;
  finish: string;
  image: string;
  quantity: number;
  unitPrice?: number | null;
}

export interface InquiryOrder {
  id: string;
  createdAt: string;
  customerName: string;
  email: string;
  phone: string;
  projectName?: string;
  city: string;
  deliveryMethod: string;
  items: BagItem[];
}

export interface HeroSlide {
  id: string;
  image: string;
  alt: string;
  title: string;
  subtitle?: string;
  objectPosition?: string;
  captionTone?: "dark" | "light";
  hasArchitecturalLightWall?: boolean;
}
