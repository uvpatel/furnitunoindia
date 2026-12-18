import type {
  GalleryImageEntry,
  GalleryRowLayout,
  PortfolioProject,
  ProjectImageAsset,
} from "./types";

/**
 * Combines hero and gallery images into a deduplicated sequence for the
 * interactive lightbox so the hero opens at index 0 without showing duplicates.
 */
export function getProjectLightboxData(project: PortfolioProject): {
  lightboxImages: ProjectImageAsset[];
  galleryEntries: GalleryImageEntry[];
  heroLightboxIndex: number;
} {
  const heroFilename = project.heroImage.src.split("/").pop();
  const matchingGalleryIdx = project.galleryImages.findIndex((img) => {
    if (img.src.split("/").pop() === heroFilename) return false;
    if (img.sourceHash && project.heroImage.sourceHash) {
      return img.sourceHash === project.heroImage.sourceHash;
    }
    return (
      img.width === project.heroImage.width &&
      img.height === project.heroImage.height
    );
  });

  // Build deduplicated lightbox list starting with gallery images or hero
  if (matchingGalleryIdx !== -1) {
    const lightboxImages = project.galleryImages;
    const galleryEntries: GalleryImageEntry[] = project.galleryImages
      .map((image, index) => ({ image, index }))
      .filter(({ index }) => index !== matchingGalleryIdx);

    return {
      lightboxImages,
      galleryEntries,
      heroLightboxIndex: matchingGalleryIdx,
    };
  }

  const lightboxImages = [project.heroImage, ...project.galleryImages];
  const galleryEntries: GalleryImageEntry[] = project.galleryImages.map(
    (image, idx) => ({
      image,
      index: idx + 1,
    })
  );

  return {
    lightboxImages,
    galleryEntries,
    heroLightboxIndex: 0,
  };
}

/**
 * Groups gallery images into an intentional editorial architectural rhythm
 * driven by each image's true orientation (landscape vs portrait).
 */
export function buildGalleryRows(
  entries: GalleryImageEntry[]
): GalleryRowLayout[] {
  const rows: GalleryRowLayout[] = [];
  let cursor = 0;
  let showcaseCounter = 0;

  while (cursor < entries.length) {
    const current = entries[cursor];
    const next = entries[cursor + 1];
    const third = entries[cursor + 2];

    if (!next) {
      if (current.image.orientation === "landscape") {
        rows.push({ kind: "full-landscape", items: [current] });
      } else {
        rows.push({ kind: "full-landscape", items: [current] });
      }
      cursor += 1;
      continue;
    }

    // Periodic full-width landscape architectural showcase every ~5 plates
    if (
      current.image.orientation === "landscape" &&
      (showcaseCounter === 0 || showcaseCounter % 3 === 0)
    ) {
      rows.push({ kind: "full-landscape", items: [current] });
      showcaseCounter += 1;
      cursor += 1;
      continue;
    }

    // Portrait + Portrait (+ Portrait trio when 3+ consecutive portraits remain cleanly)
    if (
      current.image.orientation === "portrait" &&
      next.image.orientation === "portrait"
    ) {
      if (
        third &&
        third.image.orientation === "portrait" &&
        entries.length - cursor >= 5 &&
        rows.length % 2 === 1
      ) {
        rows.push({ kind: "trio-portrait", items: [current, next, third] });
        cursor += 3;
      } else {
        rows.push({ kind: "pair-portrait", items: [current, next] });
        cursor += 2;
      }
      showcaseCounter += 1;
      continue;
    }

    // Landscape + Landscape pair
    if (
      current.image.orientation === "landscape" &&
      next.image.orientation === "landscape"
    ) {
      rows.push({ kind: "pair-landscape", items: [current, next] });
      showcaseCounter += 1;
      cursor += 2;
      continue;
    }

    // Mixed Landscape + Portrait or Portrait + Landscape asymmetric 7/5 pairing
    if (
      current.image.orientation === "landscape" &&
      next.image.orientation === "portrait"
    ) {
      rows.push({ kind: "asymmetric-lp", items: [current, next] });
      showcaseCounter += 1;
      cursor += 2;
      continue;
    }

    rows.push({ kind: "asymmetric-pl", items: [current, next] });
    showcaseCounter += 1;
    cursor += 2;
  }

  return rows;
}
