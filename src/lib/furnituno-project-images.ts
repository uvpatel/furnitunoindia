import { PORTFOLIO_PROJECTS } from "./projects/data";

export const PROJECT_IMAGE_OVERRIDES: Record<string, string> = Object.fromEntries(
  PORTFOLIO_PROJECTS.map((project) => [project.slug, project.thumbnailImage.src])
);
