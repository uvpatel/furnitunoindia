import type { ProjectItem } from "@/types/furnituno";
import { IMAGE_QUALITY, IMAGE_SIZES, type AssetImage } from "./images";

export function getProjectImageAsset(
  project: Pick<ProjectItem, "image" | "title" | "location">
): AssetImage {
  return {
    src: project.image,
    alt: `${project.title} — ${project.location}`,
    aspectRatio: "4/3",
    preset: "editorial",
  };
}

export const PROJECT_IMAGE_CONFIG = {
  quality: IMAGE_QUALITY.editorial,
  cardSizes: IMAGE_SIZES.cardGrid3,
  stageSizes: "(max-width: 1023px) 100vw, 62vw",
  modalSizes: "(max-width: 1023px) 100vw, 460px",
} as const;
