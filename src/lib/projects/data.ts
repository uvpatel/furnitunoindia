import { PROJECT_IMAGES_MANIFEST } from "./images-manifest";
import type {
  PortfolioCategory,
  PortfolioProject,
  ProjectFilterCategory,
  ProjectImageAsset,
} from "./types";

function withAlt(
  asset: Omit<ProjectImageAsset, "alt">,
  alt: string,
  caption?: string
): ProjectImageAsset {
  return {
    ...asset,
    alt,
    ...(caption ? { caption } : {}),
  };
}

function withThumbAlt(
  asset: Omit<ProjectImageAsset, "alt">,
  alt: string
): ProjectImageAsset {
  return {
    ...asset,
    src: asset.thumbnailSrc,
    width: asset.thumbnailWidth,
    height: asset.thumbnailHeight,
    alt,
  };
}

function buildGallery(
  slug: keyof typeof PROJECT_IMAGES_MANIFEST,
  title: string,
  location?: string
): ProjectImageAsset[] {
  const manifest = PROJECT_IMAGES_MANIFEST[slug];
  const locSuffix = location ? ` in ${location}` : "";
  return manifest.gallery.map((item, idx) =>
    withAlt(
      item,
      `${title}${locSuffix} — Interior & Architectural View ${String(idx + 1).padStart(2, "0")}`
    )
  );
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: "the-courtyard-villa",
    slug: "the-courtyard-villa",
    title: "The Courtyard Villa",
    category: "Residential",
    location: "Ahmedabad",
    featured: true,
    shortDescription:
      "Warm teak joinery, coral and stone upholstery, slatted timber partitions, and calm botanical bedrooms tailored for an open-plan residence.",
    description: [
      "The Courtyard Villa balances open-plan spatial flow with intimate residential pockets defined by vertical timber slat screens, bespoke upholstery, and tactile natural surfaces.",
      "Across the living, dining, and bedroom suites, warm teak cabinetry, solid-wood bedframes, terracotta and neutral seating, and curated lighting come together in a cohesive architectural composition.",
    ],
    highlights: [
      "Vertical timber slat room dividers with integrated sculptural console",
      "Coral and stone-toned living room seating paired with solid teak media joinery",
      "Bespoke spindle-back teak beds framed by botanical wall treatments and pendant lighting",
    ],
    tags: ["Solid Teak Joinery", "Slat Partitions", "Botanical Suite"],
    heroImage: withAlt(
      PROJECT_IMAGES_MANIFEST["the-courtyard-villa"].hero,
      "The Courtyard Villa in Ahmedabad — bespoke solid teak bedroom with botanical mural and sage pendant lamps"
    ),
    thumbnailImage: withThumbAlt(
      PROJECT_IMAGES_MANIFEST["the-courtyard-villa"].hero,
      "The Courtyard Villa — Ahmedabad"
    ),
    galleryImages: buildGallery(
      "the-courtyard-villa",
      "The Courtyard Villa",
      "Ahmedabad"
    ),
    specifications: [
      { label: "Typology", value: "Private Villa Residence" },
      { label: "Scope", value: "Bespoke Furniture & Interior Styling" },
    ],
    relatedProjects: ["adx-villa", "applewoods-villa", "the-open-shut-house"],
  },
  {
    id: "top-urban-design-projects",
    slug: "top-urban-design-projects",
    title: "Top Urban Design Projects",
    category: "Commercial",
    location: "Ahmedabad",
    featured: true,
    shortDescription:
      "Architectural collaboration featuring double-height raw concrete volumes, exposed brickwork, tan leather seating, and suspended timber swings.",
    description: [
      "Executed in collaboration with architectural studios in Ahmedabad, Top Urban Design Projects showcases bespoke furniture crafted for bold spatial volumes.",
      "Raw cast concrete walls and terracotta brick backdrops are softened with saddle-tan leather sofas, custom suspended wooden swings, nesting stone coffee tables, and tailored lounge silhouettes.",
    ],
    highlights: [
      "Double-height concrete living volume anchored by custom leather seating",
      "Suspended solid-wood jhula swing framing an exposed terracotta brick lounge",
      "Curated accent armchairs, stone-top tables, and sculptural dining ensembles",
    ],
    tags: ["Cast Concrete & Brick", "Tan Leather Seating", "Suspended Jhula"],
    heroImage: withAlt(
      PROJECT_IMAGES_MANIFEST["top-urban-design-projects"].hero,
      "Top Urban Design Projects in Ahmedabad — double-height concrete living room with tan leather sofa and suspended wooden swing"
    ),
    thumbnailImage: withThumbAlt(
      PROJECT_IMAGES_MANIFEST["top-urban-design-projects"].hero,
      "Top Urban Design Projects — Ahmedabad"
    ),
    galleryImages: buildGallery(
      "top-urban-design-projects",
      "Top Urban Design Projects",
      "Ahmedabad"
    ),
    specifications: [
      { label: "Typology", value: "Architectural Collaboration" },
      { label: "Scope", value: "Custom Furniture & Spatial Curation" },
    ],
    relatedProjects: ["hedonfit-studio", "tamanna-boutique", "the-courtyard-villa"],
  },
  {
    id: "adx-villa",
    slug: "adx-villa",
    title: "ADX Villa",
    category: "Residential",
    location: "VVN, Anand",
    featured: true,
    shortDescription:
      "Full-height walnut wall paneling, sculpted mid-century teak armchairs, marble-top fluted coffee tables, and landscaped courtyard veranda seating.",
    description: [
      "ADX Villa brings together indoor-outdoor living in Vallabh Vidyanagar, Anand, connecting formal reception rooms with a planted stone courtyard veranda.",
      "Inside, warm vertical timber paneling anchors structured sectional seating and sculpted wooden armchairs; outside, woven-cane lounge chairs and weather-ready sectionals frame the garden steps.",
    ],
    highlights: [
      "Full-height wood-paneled living wall with tailored two-tone sectional sofa",
      "Sculpted solid-wood lounge armchairs paired with fluted marble-top coffee tables",
      "Covered garden veranda furnished with woven-cane armchairs and outdoor seating",
    ],
    tags: ["Walnut Wall Paneling", "Fluted Marble Tables", "Veranda Cane Seating"],
    heroImage: withAlt(
      PROJECT_IMAGES_MANIFEST["adx-villa"].hero,
      "ADX Villa in VVN, Anand — wood-paneled living room with tailored sectional and sculpted teak armchairs"
    ),
    thumbnailImage: withThumbAlt(
      PROJECT_IMAGES_MANIFEST["adx-villa"].hero,
      "ADX Villa — VVN, Anand"
    ),
    galleryImages: buildGallery("adx-villa", "ADX Villa", "VVN, Anand"),
    specifications: [
      { label: "Typology", value: "Private Villa & Courtyard" },
      { label: "Scope", value: "Indoor & Veranda Bespoke Furniture" },
    ],
    relatedProjects: ["the-courtyard-villa", "aarambh", "the-open-shut-house"],
  },
  {
    id: "hedonfit-studio",
    slug: "hedonfit-studio",
    title: "Hedonfit Studio",
    category: "Commercial",
    location: "Bopal - Ambli, Ahmedabad",
    featured: true,
    shortDescription:
      "Deep emerald tufted Chesterfield seating, dark paneled millwork, fluted black consoles, and warm consultation desks for a bespoke cloth studio.",
    description: [
      "Designed for a bespoke tailoring and menswear studio in Bopal-Ambli, Ahmedabad, Hedonfit Studio pairs classic architectural wainscoting with jewel-toned upholstery.",
      "Emerald tufted sofas, leather-wrapped work chairs, brass-accented fluted consoles, and backlit fitting mirrors create an inviting, lounge-inspired retail and consultation environment.",
    ],
    highlights: [
      "Emerald velvet tufted Chesterfield lounge seating in the consultation salon",
      "Dark stained paneled millwork paired with fluted black and brass consoles",
      "Tailored solid-wood writing desks, leather-clad armchairs, and fitting benches",
    ],
    tags: ["Emerald Tufted Sofa", "Dark Paneled Millwork", "Fluted Brass Console"],
    heroImage: withAlt(
      PROJECT_IMAGES_MANIFEST["hedonfit-studio"].hero,
      "Hedonfit Studio in Bopal - Ambli, Ahmedabad — emerald tufted sofa and dark wood paneled consultation suite"
    ),
    thumbnailImage: withThumbAlt(
      PROJECT_IMAGES_MANIFEST["hedonfit-studio"].hero,
      "Hedonfit Studio — Bopal - Ambli, Ahmedabad"
    ),
    galleryImages: buildGallery(
      "hedonfit-studio",
      "Hedonfit Studio",
      "Bopal - Ambli, Ahmedabad"
    ),
    specifications: [
      { label: "Typology", value: "Bespoke Retail & Cloth Studio" },
      { label: "Scope", value: "Commercial Furniture & Millwork Styling" },
    ],
    relatedProjects: ["tamanna-boutique", "top-urban-design-projects", "kj-residency"],
  },
  {
    id: "applewoods-villa",
    slug: "applewoods-villa",
    title: "Applewoods Villa",
    category: "Residential",
    location: "Shela, Ahmedabad",
    featured: true,
    shortDescription:
      "Quiet contemporary rooms defined by curved bouclé sectionals, open teak shelving, terracotta jaali entry screens, and leather-strap lounge chairs.",
    description: [
      "Applewoods Villa in Shela, Ahmedabad expresses calm architectural restraint through rounded upholstery profiles, warm timber joinery, and sunlit thresholds.",
      "From the perforated terracotta jaali entryway to bespoke curved bookshelves, hexagonal stone-and-glass coffee tables, and strap-arm lounge chairs, every element emphasizes tactile comfort.",
    ],
    highlights: [
      "Perforated terracotta jaali entry foyer with fluted solid-wood main door",
      "Modular neutral bouclé sofa paired with leather-strapped timber armchairs",
      "Curved open teak display shelving and custom bedroom suites",
    ],
    tags: ["Modular Bouclé", "Curved Teak Shelving", "Terracotta Jaali"],
    heroImage: withAlt(
      PROJECT_IMAGES_MANIFEST["applewoods-villa"].hero,
      "Applewoods Villa — cream upholstered armchairs beside tall windows in a marble-floored living space"
    ),
    thumbnailImage: withThumbAlt(
      PROJECT_IMAGES_MANIFEST["applewoods-villa"].hero,
      "Applewoods Villa — cream armchairs in a bright residence"
    ),
    galleryImages: buildGallery(
      "applewoods-villa",
      "Applewoods Villa",
      "Shela, Ahmedabad"
    ),
    specifications: [
      { label: "Typology", value: "Contemporary Villa Residence" },
      { label: "Scope", value: "Living, Dining & Bedroom Furniture" },
    ],
    relatedProjects: ["the-courtyard-villa", "adx-villa", "kj-residency"],
  },
  {
    id: "tamanna-boutique",
    slug: "tamanna-boutique",
    title: "Tamanna Boutique",
    category: "Commercial",
    location: "Applewoods Villa",
    featured: false,
    shortDescription:
      "Solid teak and woven-cane armchairs, fluted powder-blue consultation counter, backlit timber garment shelving, and brass globe pendants.",
    description: [
      "Tamanna Boutique is a curated apparel and saree atelier crafted around warm natural materials that allow vibrant handwoven textiles to take center stage.",
      "Backlit solid-wood shelving lines limewashed walls, anchored by a fluted powder-blue consultation table, Chandigarh-inspired cane armchairs, and warm brass pendant globes.",
    ],
    highlights: [
      "Solid teak and woven-cane armchairs around a fluted consultation counter",
      "Backlit modular timber display shelving with brass garment rails",
      "Sculptural brass globe pendant lighting over terracotta tiled floors",
    ],
    tags: ["Teak & Cane Chairs", "Fluted Display Counter", "Brass Globe Lighting"],
    heroImage: withAlt(
      PROJECT_IMAGES_MANIFEST["tamanna-boutique"].hero,
      "Tamanna Boutique in Applewoods Villa — colorful garments on timber shelving around a fluted blue counter and cane chairs"
    ),
    thumbnailImage: withThumbAlt(
      PROJECT_IMAGES_MANIFEST["tamanna-boutique"].hero,
      "Tamanna Boutique — textile showroom with timber shelves, a blue counter, and cane chairs"
    ),
    galleryImages: buildGallery(
      "tamanna-boutique",
      "Tamanna Boutique",
      "Applewoods Villa"
    ),
    specifications: [
      { label: "Typology", value: "Apparel & Textile Boutique" },
      { label: "Scope", value: "Display Fixtures & Seating" },
    ],
    relatedProjects: ["hedonfit-studio", "vinyas-exhibition-2025", "applewoods-villa"],
  },
  {
    id: "the-open-shut-house",
    slug: "the-open-shut-house",
    title: "The Open-Shut House",
    category: "Residential",
    location: "A. V. Road, Anand",
    featured: true,
    shortDescription:
      "Operable timber louvre screens filtering daylight across deep teal velvet sofas, fluted wood partitions, and slender solid-teak tables.",
    description: [
      "Located on A. V. Road in Anand, The Open-Shut House celebrates shifting daylight and controlled privacy through operable vertical timber louvre screens.",
      "Inside, jewel-toned teal sofas, slender-legged teak coffee tables, fluted wood room dividers, and bespoke bedroom pieces respond effortlessly to the rhythm of light and shadow.",
    ],
    highlights: [
      "Operable timber louvre facade screens modulating natural daylight",
      "Deep teal velvet sofas paired with minimalist solid-teak nesting tables",
      "Fluted vertical wood partitions and warm handcrafted bedroom joinery",
    ],
    tags: ["Timber Louvre Screens", "Teal Velvet Seating", "Solid-Teak Tables"],
    heroImage: withAlt(
      PROJECT_IMAGES_MANIFEST["the-open-shut-house"].hero,
      "The Open-Shut House on A. V. Road, Anand — sunlit living space with deep teal sofas and operable timber louvres"
    ),
    thumbnailImage: withThumbAlt(
      PROJECT_IMAGES_MANIFEST["the-open-shut-house"].hero,
      "The Open-Shut House — A. V. Road, Anand"
    ),
    galleryImages: buildGallery(
      "the-open-shut-house",
      "The Open-Shut House",
      "A. V. Road, Anand"
    ),
    specifications: [
      { label: "Typology", value: "Private Residence" },
      { label: "Scope", value: "Custom Woodwork & Living Seating" },
    ],
    relatedProjects: ["the-courtyard-villa", "adx-villa", "aarambh"],
  },
  {
    id: "kj-residency",
    slug: "kj-residency",
    title: "KJ Residency",
    category: "Hospitality",
    location: "Paldi, Ahmedabad",
    featured: true,
    shortDescription:
      "Curved bouclé reception lounges, deep indigo barrel armchairs, wood-wrapped architectural beams, and fluted oak cylinder tables.",
    description: [
      "KJ Residency in Paldi, Ahmedabad brings hospitality-grade comfort and architectural warmth to expansive shared lounges, dining areas, and private suites.",
      "Wood-wrapped structural beams frame curved ivory sofas, deep navy barrel armchairs, travertine and timber cylindrical side tables, and bespoke stone-backed media consoles.",
    ],
    highlights: [
      "Curved ivory bouclé sofas paired with deep indigo velvet barrel armchairs",
      "Fluted timber cylindrical side tables and marble-topped center tables",
      "Custom walnut media consoles, dining ensembles, and private suite furnishings",
    ],
    tags: ["Curved Bouclé Sofa", "Indigo Barrel Chairs", "Wood-Framed Beams"],
    heroImage: withAlt(
      PROJECT_IMAGES_MANIFEST["kj-residency"].hero,
      "KJ Residency in Paldi, Ahmedabad — curved ivory sofa, navy barrel chairs, and timber-framed lounge"
    ),
    thumbnailImage: withThumbAlt(
      PROJECT_IMAGES_MANIFEST["kj-residency"].hero,
      "KJ Residency — Paldi, Ahmedabad"
    ),
    galleryImages: buildGallery(
      "kj-residency",
      "KJ Residency",
      "Paldi, Ahmedabad"
    ),
    specifications: [
      { label: "Typology", value: "Residency & Hospitality Suites" },
      { label: "Scope", value: "Lounge, Dining & Suite Furnishings" },
    ],
    relatedProjects: ["applewoods-villa", "adx-villa", "top-urban-design-projects"],
  },
  {
    id: "vinyas-exhibition-2025",
    slug: "vinyas-exhibition-2025",
    title: "Vinyas Exhibition 2025",
    category: "Exhibition & Events",
    location: "Anand",
    year: "2025",
    featured: false,
    shortDescription:
      "A terracotta-walled exhibition pavilion featuring arched apertures, bamboo lanterns, woven-cane chairs, and organic bouclé seating.",
    description: [
      "Created for Vinyas Exhibition 2025 in Anand, Furnituno’s pavilion translated material craft into an immersive terracotta architectural enclosure.",
      "Curved portals invited visitors into curated vignettes showcasing woven-cane and saddle-leather lounge chairs, organic marble coffee tables, and sculpted bouclé sofas.",
    ],
    highlights: [
      "Terracotta-toned pavilion with arched architectural viewing cutouts",
      "Signature woven-cane and tan leather accent chair elevated on plinth",
      "Curved bouclé lounge sofa paired with organic stone and timber side tables",
    ],
    tags: ["Terracotta Pavilion", "Woven-Cane Seating", "Bamboo Lanterns"],
    heroImage: withAlt(
      PROJECT_IMAGES_MANIFEST["vinyas-exhibition-2025"].hero,
      "Vinyas Exhibition 2025 in Anand — terracotta pavilion featuring woven-cane lounge chairs and bamboo pendant lighting"
    ),
    thumbnailImage: withThumbAlt(
      PROJECT_IMAGES_MANIFEST["vinyas-exhibition-2025"].hero,
      "Vinyas Exhibition 2025 — Anand"
    ),
    galleryImages: buildGallery(
      "vinyas-exhibition-2025",
      "Vinyas Exhibition 2025",
      "Anand"
    ),
    specifications: [
      { label: "Typology", value: "Design Exhibition Pavilion" },
      { label: "Year", value: "2025" },
    ],
    relatedProjects: ["tamanna-boutique", "hedonfit-studio", "aarambh"],
  },
  {
    id: "aarambh",
    slug: "aarambh",
    title: "Aarambh",
    category: "Residential",
    location: "Anand",
    featured: false,
    shortDescription:
      "Marble-topped dining spaces with ochre fluted chairs, illuminated arched display niches, and bespoke timber joinery across a modern residence.",
    description: [
      "Aarambh in Anand pairs contemporary architectural geometry—marked by geometric entry jaalis and clean stone facades—with warm, expressive interior craftsmanship.",
      "Inside, a marble dining table surrounded by ochre fluted armchairs opens onto custom wood-framed ceiling coves, illuminated arched display niches, and serene private suites.",
    ],
    highlights: [
      "Ochre fluted dining chairs arranged around a natural stone dining table",
      "Custom illuminated arched display niche with integrated credenza storage",
      "Bespoke bedroom joinery, timber wall paneling, and brass-accented cabinetry",
    ],
    tags: ["Marble Dining Suite", "Ochre Fluted Chairs", "Arched Display Niche"],
    heroImage: withAlt(
      PROJECT_IMAGES_MANIFEST["aarambh"].hero,
      "Aarambh in Anand — warm neutral living room with bespoke sofas, patterned wall art, and a timber ceiling"
    ),
    thumbnailImage: withThumbAlt(
      PROJECT_IMAGES_MANIFEST["aarambh"].hero,
      "Aarambh — neutral sofa lounge with a timber ceiling"
    ),
    galleryImages: buildGallery("aarambh", "Aarambh", "Anand"),
    specifications: [
      { label: "Typology", value: "Private Residence" },
      { label: "Scope", value: "Custom Furniture & Interior Woodwork" },
    ],
    relatedProjects: ["adx-villa", "the-open-shut-house", "the-courtyard-villa"],
  },
];

export const PROJECT_CATEGORIES: ProjectFilterCategory[] = [
  "All Projects",
  ...(Array.from(
    new Set(PORTFOLIO_PROJECTS.map((project) => project.category))
  ) as PortfolioCategory[]),
];

export function getAllProjects(): PortfolioProject[] {
  return PORTFOLIO_PROJECTS;
}

export function getProjectBySlug(slug: string): PortfolioProject | undefined {
  return PORTFOLIO_PROJECTS.find((project) => project.slug === slug);
}

export function getRelatedProjects(
  project: PortfolioProject,
  limit = 3
): PortfolioProject[] {
  const bySlug = new Map(PORTFOLIO_PROJECTS.map((p) => [p.slug, p]));
  const result: PortfolioProject[] = [];

  if (project.relatedProjects) {
    for (const relSlug of project.relatedProjects) {
      if (relSlug === project.slug) continue;
      const found = bySlug.get(relSlug);
      if (found && !result.some((p) => p.slug === found.slug)) {
        result.push(found);
      }
    }
  }

  for (const candidate of PORTFOLIO_PROJECTS) {
    if (result.length >= limit) break;
    if (
      candidate.slug !== project.slug &&
      candidate.category === project.category &&
      !result.some((p) => p.slug === candidate.slug)
    ) {
      result.push(candidate);
    }
  }

  for (const candidate of PORTFOLIO_PROJECTS) {
    if (result.length >= limit) break;
    if (
      candidate.slug !== project.slug &&
      !result.some((p) => p.slug === candidate.slug)
    ) {
      result.push(candidate);
    }
  }

  return result.slice(0, limit);
}

export function getAdjacentProjects(slug: string): {
  previous: PortfolioProject;
  next: PortfolioProject;
} {
  const index = PORTFOLIO_PROJECTS.findIndex((p) => p.slug === slug);
  const safeIndex = index === -1 ? 0 : index;
  const total = PORTFOLIO_PROJECTS.length;
  const previous = PORTFOLIO_PROJECTS[(safeIndex - 1 + total) % total];
  const next = PORTFOLIO_PROJECTS[(safeIndex + 1) % total];
  return { previous, next };
}
