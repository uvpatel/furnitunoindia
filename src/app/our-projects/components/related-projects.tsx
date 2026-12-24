import Image from "next/image";
import Link from "next/link";

import { ArrowUpRightIcon } from "@/components/sites/furnituno/icons";
import { BlurRevealHeading } from "@/components/animations/BlurRevealHeading";
import { BlurRevealParagraph } from "@/components/animations/BlurRevealParagraph";
import { IMAGE_QUALITY, IMAGE_SIZES } from "@/lib/assets/images";
import type { PortfolioProject } from "@/lib/projects/types";

interface RelatedProjectsProps {
  projects: PortfolioProject[];
}

export function RelatedProjects({ projects }: RelatedProjectsProps) {
  if (projects.length === 0) return null;

  return (
    <section
      aria-labelledby="related-projects-heading"
      className="bp-container py-12 md:py-16"
    >
      <div className="border-t border-black/10 dark:border-white/10 pt-12 md:pt-16 space-y-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <BlurRevealParagraph
              tier="section"
              className="eyebrow font-label text-[12px] font-medium uppercase tracking-[0.14em] text-[var(--color-brand-terracotta)]"
            >
              Continue Exploring
            </BlurRevealParagraph>
            <BlurRevealHeading
              as="h2"
              id="related-projects-heading"
              tier="section"
              className="mt-1 font-heading text-[28px] sm:text-[34px] font-normal tracking-[-0.02em] text-[#151311] dark:text-[#f4efe8]"
            >
              Related Projects
            </BlurRevealHeading>
          </div>

          <Link
            href="/our-projects"
            className="font-label inline-flex items-center gap-1.5 text-[12.5px] font-medium uppercase tracking-[0.1em] text-[#151311] dark:text-[#f4efe8] transition-colors duration-200 hover:text-[var(--color-brand-terracotta)]"
          >
            <span>View All Projects</span>
            <ArrowUpRightIcon className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
          {projects.map((rel) => (
            <Link
              key={rel.slug}
              href={`/our-projects/${rel.slug}`}
              className="group block rounded-[18px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand-terracotta)] focus-visible:ring-offset-4"
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-[18px] bg-[#f4f2ef] dark:bg-[#24201c] ring-1 ring-black/[0.06] dark:ring-white/10">
                <Image
                  src={rel.thumbnailImage.src}
                  alt={rel.heroImage.alt}
                  fill
                  loading="lazy"
                  quality={IMAGE_QUALITY.thumbnail}
                  sizes={IMAGE_SIZES.cardGrid3}
                  className="object-cover transition-transform duration-600 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none md:group-hover:scale-[1.04]"
                />
              </div>

              <div className="mt-3.5 flex items-baseline justify-between gap-3">
                <div className="min-w-0">
                  <BlurRevealParagraph
                    tier="card"
                    className="font-label text-[11.5px] uppercase tracking-[0.1em] text-[var(--color-brand-terracotta)]"
                  >
                    {rel.category}
                  </BlurRevealParagraph>
                  <BlurRevealHeading
                    as="h3"
                    tier="card"
                    className="mt-0.5 truncate font-heading text-[20px] font-normal text-[#151311] dark:text-[#f4efe8] transition-colors duration-200 group-hover:text-[var(--color-brand-terracotta)]"
                  >
                    {rel.title}
                  </BlurRevealHeading>
                </div>

                {rel.location && (
                  <span className="font-label shrink-0 text-[12px] text-[#6f6962] dark:text-[#a89f95]">
                    {rel.location}
                  </span>
                )}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
