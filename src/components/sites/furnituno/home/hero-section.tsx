import { HERO_SLIDES } from "@/lib/furnituno-data";
import { EditorialHero } from "./editorial-hero";

export type HeroVariant = "editorial" | "showcase";

export interface HeroSectionProps {
  variant?: HeroVariant;
  intervalMs?: number;
}

export function HeroSection({
  variant = "editorial",
  intervalMs = 1000,
}: HeroSectionProps) {

  return <EditorialHero slides={HERO_SLIDES} intervalMs={intervalMs} />;
}
