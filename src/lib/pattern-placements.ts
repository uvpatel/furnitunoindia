import type { TopographicPatternProps } from "@/components/ui/topographic-pattern";

export type PatternPageKey =
  | "home"
  | "aboutUs"
  | "collections"
  | "ourProjects"
  | "blog"
  | "contacts"
  | "product"
  | "subpage";

export interface PatternPlacement extends TopographicPatternProps {
  id: string;
}

export const PATTERN_PLACEMENTS: Record<PatternPageKey, PatternPlacement[]> = {
  home: [
    {
      id: "home-north-east-landmass",
      variant: "landmass",
      position: "top-[15%] -right-48 md:-right-80",
      size: "clamp(240px, 44vw, 600px)",
      rotation: -13,
      opacity: 0.13,
      contourCount: 14,
      seed: 1267,
      hideBelow: "lg",
    },
    {
      id: "home-mid-west-ridge",
      variant: "ridge",
      position: "top-[43%] -left-48 md:-left-80",
      size: { width: "clamp(250px, 45vw, 620px)", height: "clamp(210px, 36vw, 480px)" },
      rotation: 17,
      opacity: 0.12,
      contourCount: 12,
      seed: 9481,
    },
    {
      id: "home-south-east-cluster",
      variant: "cluster",
      position: "top-[72%] -right-40 md:-right-72",
      size: { width: "clamp(230px, 39vw, 530px)", height: "clamp(210px, 34vw, 460px)" },
      rotation: 8,
      opacity: 0.12,
      contourCount: 11,
      seed: 3821,
      hideBelow: "md",
    },
  ],

  aboutUs: [
    {
      id: "about-upper-west-landmass",
      variant: "landmass",
      position: "top-[8%] -left-48 md:-left-80",
      size: "clamp(240px, 42vw, 580px)",
      rotation: 14,
      opacity: 0.13,
      contourCount: 13,
      seed: 5261,
      hideBelow: "lg",
    },
    {
      id: "about-mid-east-cluster",
      variant: "cluster",
      position: "top-[38%] -right-48 md:-right-80",
      size: { width: "clamp(240px, 42vw, 580px)", height: "clamp(230px, 38vw, 500px)" },
      rotation: -19,
      opacity: 0.12,
      contourCount: 12,
      seed: 7159,
      hideBelow: "lg",
    },
    {
      id: "about-lower-west-ridge",
      variant: "ridge",
      position: "bottom-[5%] -left-40 md:-left-72",
      size: { width: "clamp(230px, 38vw, 520px)", height: "clamp(220px, 36vw, 480px)" },
      rotation: -8,
      opacity: 0.12,
      contourCount: 10,
      seed: 2903,
      hideBelow: "md",
    },
  ],

  collections: [
    {
      id: "collections-upper-west-ridge",
      variant: "ridge",
      position: "top-[20%] -left-48 md:-left-80",
      size: { width: "clamp(240px, 42vw, 580px)", height: "clamp(220px, 36vw, 480px)" },
      rotation: 12,
      opacity: 0.12,
      contourCount: 13,
      seed: 6613,
      hideBelow: "lg",
    },
    {
      id: "collections-mid-east-landmass",
      variant: "landmass",
      position: "top-[52%] -right-48 md:-right-80",
      size: "clamp(240px, 42vw, 580px)",
      rotation: -17,
      opacity: 0.12,
      contourCount: 12,
      seed: 8089,
      hideBelow: "lg",
    },
    {
      id: "collections-lower-east-cluster",
      variant: "cluster",
      position: "bottom-0 -right-40 md:-right-72",
      size: { width: "clamp(230px, 38vw, 520px)", height: "clamp(210px, 34vw, 460px)" },
      rotation: 10,
      opacity: 0.12,
      contourCount: 10,
      seed: 4307,
      hideBelow: "md",
    },
  ],

  ourProjects: [
    {
      id: "projects-upper-east-ridge",
      variant: "ridge",
      position: "top-[18%] -right-48 md:-right-80",
      size: { width: "clamp(240px, 44vw, 600px)", height: "clamp(220px, 36vw, 480px)" },
      rotation: -15,
      opacity: 0.13,
      contourCount: 14,
      seed: 3479,
      hideBelow: "lg",
    },
    {
      id: "projects-mid-west-landmass",
      variant: "landmass",
      position: "top-[50%] -left-48 md:-left-80",
      size: "clamp(240px, 43vw, 590px)",
      rotation: 18,
      opacity: 0.12,
      contourCount: 12,
      seed: 1021,
      hideBelow: "lg",
    },
    {
      id: "projects-lower-east-cluster",
      variant: "cluster",
      position: "bottom-0 -right-40 md:-right-72",
      size: { width: "clamp(230px, 38vw, 520px)", height: "clamp(220px, 36vw, 480px)" },
      rotation: -9,
      opacity: 0.12,
      contourCount: 10,
      seed: 7313,
      hideBelow: "md",
    },
  ],

  blog: [
    {
      id: "blog-upper-east-cluster",
      variant: "cluster",
      position: "top-0 -right-40 md:-right-72",
      size: { width: "clamp(230px, 38vw, 520px)", height: "clamp(210px, 34vw, 460px)" },
      rotation: 11,
      opacity: 0.11,
      contourCount: 11,
      seed: 8467,
      hideBelow: "md",
    },
    {
      id: "blog-lower-west-ridge",
      variant: "ridge",
      position: "bottom-0 -left-40 md:-left-72",
      size: { width: "clamp(230px, 40vw, 550px)", height: "clamp(210px, 34vw, 460px)" },
      rotation: -7,
      opacity: 0.11,
      contourCount: 12,
      seed: 5711,
      hideBelow: "md",
    },
  ],

  contacts: [
    {
      id: "contacts-mid-west-landmass",
      variant: "landmass",
      position: "top-[38%] -left-48 md:-left-80",
      size: "clamp(240px, 45vw, 620px)",
      rotation: -13,
      opacity: 0.12,
      contourCount: 14,
      seed: 1597,
      hideBelow: "lg",
    },
    {
      id: "contacts-lower-east-ridge",
      variant: "ridge",
      position: "bottom-0 -right-40 md:-right-72",
      size: { width: "clamp(230px, 39vw, 530px)", height: "clamp(220px, 36vw, 480px)" },
      rotation: 16,
      opacity: 0.11,
      contourCount: 11,
      seed: 4927,
      hideBelow: "md",
    },
  ],

  product: [
    {
      id: "product-upper-east-landmass",
      variant: "landmass",
      position: "top-[9%] -right-48 md:-right-80",
      size: "clamp(230px, 41vw, 560px)",
      rotation: 17,
      opacity: 0.11,
      contourCount: 12,
      seed: 6181,
      hideBelow: "lg",
    },
    {
      id: "product-lower-west-ridge",
      variant: "ridge",
      position: "top-[72%] -left-40 md:-left-72",
      size: { width: "clamp(230px, 38vw, 520px)", height: "clamp(210px, 34vw, 460px)" },
      rotation: -11,
      opacity: 0.11,
      contourCount: 10,
      seed: 9037,
      hideBelow: "md",
    },
  ],

  subpage: [
    {
      id: "subpage-upper-west-cluster",
      variant: "cluster",
      position: "top-[16%] -left-48 md:-left-80",
      size: { width: "clamp(240px, 42vw, 580px)", height: "clamp(220px, 36vw, 480px)" },
      rotation: 15,
      opacity: 0.12,
      contourCount: 13,
      seed: 2671,
      hideBelow: "lg",
    },
    {
      id: "subpage-lower-east-landmass",
      variant: "landmass",
      position: "bottom-0 -right-40 md:-right-72",
      size: "clamp(230px, 40vw, 550px)",
      rotation: -14,
      opacity: 0.11,
      contourCount: 11,
      seed: 3847,
      hideBelow: "md",
    },
  ],
};
