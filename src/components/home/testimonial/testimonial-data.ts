import { HERO_ASSETS, TESTIMONIALS } from "@/lib/furnituno-data";
import type { TestimonialItem } from "@/types/furnituno";

export interface TestimonialStory extends TestimonialItem {
  id: string;
  indexLabel: string;
  image: {
    src: string;
    alt: string;
    caption: string;
  };
}

const TESTIMONIAL_SCENES = [
  {
    id: "manthan-ganatra",
    src: HERO_ASSETS.aboutRoom,
    alt: "Warm fluted-wood bedroom interior furnished by Furnituno",
    caption: "Residential curation · Timeless warmth & refined finishes",
  },
  {
    id: "kamal-patel",
    src: HERO_ASSETS.atelierLeft,
    alt: "Architectural living room featuring sculptural sofa and timber table",
    caption: "Architectural partnership · Precision detailing & upholstery",
  },
] as const;

export const TESTIMONIAL_STORIES: TestimonialStory[] = TESTIMONIALS.map(
  (item, index) => {
    const scene = TESTIMONIAL_SCENES[index % TESTIMONIAL_SCENES.length];
    return {
      ...item,
      id: scene.id,
      indexLabel: String(index + 1).padStart(2, "0"),
      image: {
        src: scene.src,
        alt: scene.alt,
        caption: scene.caption,
      },
    };
  },
);
