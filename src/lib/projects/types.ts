export type PortfolioCategory =
  | "Residential"
  | "Commercial"
  | "Hospitality"
  | "Exhibition & Events";

export type ProjectFilterCategory = "All Projects" | PortfolioCategory;

export type ImageOrientation = "landscape" | "portrait";

export interface ProjectImageAsset {
  src: string;
  thumbnailSrc: string;
  alt: string;
  width: number;
  height: number;
  thumbnailWidth: number;
  thumbnailHeight: number;
  aspectRatio: string;
  orientation: ImageOrientation;
  sourceHash?: string;
  caption?: string;
}

export interface ProjectSpecification {
  label: string;
  value: string;
}

export interface PortfolioProject {
  id: string;
  slug: string;
  title: string;
  category: PortfolioCategory;
  shortDescription: string;
  description: string[];
  highlights?: string[];
  tags?: string[];
  location?: string;
  year?: string;
  heroImage: ProjectImageAsset;
  thumbnailImage: ProjectImageAsset;
  galleryImages: ProjectImageAsset[];
  featured: boolean;
  specifications?: ProjectSpecification[];
  relatedProjects?: string[];
}

export type GalleryRowLayout =
  | { kind: "full-landscape"; items: [GalleryImageEntry] }
  | { kind: "pair-landscape"; items: [GalleryImageEntry, GalleryImageEntry] }
  | { kind: "pair-portrait"; items: [GalleryImageEntry, GalleryImageEntry] }
  | { kind: "trio-portrait"; items: [GalleryImageEntry, GalleryImageEntry, GalleryImageEntry] }
  | { kind: "asymmetric-lp"; items: [GalleryImageEntry, GalleryImageEntry] }
  | { kind: "asymmetric-pl"; items: [GalleryImageEntry, GalleryImageEntry] };

export interface GalleryImageEntry {
  image: ProjectImageAsset;
  index: number;
}
