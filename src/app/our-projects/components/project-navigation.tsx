import Image from "next/image";
import Link from "next/link";

import {
  ArrowLeftIcon,
  ArrowRightIcon,
} from "@/components/sites/furnituno/icons";
import { IMAGE_QUALITY } from "@/lib/assets/images";
import type { PortfolioProject } from "@/lib/projects/types";
import { BlurRevealParagraph } from "@/components/animations/BlurRevealParagraph";

interface ProjectNavigationProps {
  previous: PortfolioProject;
  next: PortfolioProject;
}

export function ProjectNavigation({
  previous,
  next,
}: ProjectNavigationProps) {
  return (
    <nav
      aria-label="Project sequence navigation"
      className="bp-container pb-10 md:pb-16"
    >
      <div className="grid grid-cols-1 gap-4 border-t border-black/10 dark:border-white/10 pt-10 sm:grid-cols-2 sm:gap-6">
        <Link
          href={`/our-projects/${previous.slug}`}
          className="group flex items-center gap-4 rounded-[18px] border border-black/8 dark:border-white/10 bg-[#f4f2ef]/55 dark:bg-[#1d1a17] p-4 transition-colors duration-200 hover:border-black/16 dark:hover:border-white/20 hover:bg-[#f4f2ef] dark:hover:bg-[#24201c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand-terracotta)]"
        >
          <div className="relative h-16 w-20 shrink-0 overflow-hidden rounded-[12px] bg-[#ece6de] dark:bg-[#2d2823]">
            <Image
              src={previous.thumbnailImage.src}
              alt=""
              fill
              loading="lazy"
              quality={IMAGE_QUALITY.thumbnail}
              sizes="80px"
              className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-105"
            />
          </div>

          <div className="min-w-0 flex-1">
            <span className="font-label inline-flex items-center gap-1.5 text-[11.5px] font-medium uppercase tracking-[0.12em] text-[#6f6962] dark:text-[#a89f95]">
              <ArrowLeftIcon className="h-3 w-3 transition-transform duration-200 group-hover:-translate-x-0.5" />
              <span>Previous Project</span>
            </span>
            <BlurRevealParagraph
              tier="section"
              className="mt-1 truncate font-heading text-[18px] sm:text-[20px] font-normal text-[#151311] dark:text-[#f4efe8] transition-colors duration-200 group-hover:text-[var(--color-brand-terracotta)]"
            >
              {previous.title}
            </BlurRevealParagraph>
          </div>
        </Link>

        <Link
          href={`/our-projects/${next.slug}`}
          className="group flex flex-row-reverse items-center gap-4 rounded-[18px] border border-black/8 dark:border-white/10 bg-[#f4f2ef]/55 dark:bg-[#1d1a17] p-4 text-right transition-colors duration-200 hover:border-black/16 dark:hover:border-white/20 hover:bg-[#f4f2ef] dark:hover:bg-[#24201c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand-terracotta)]"
        >
          <div className="relative h-16 w-20 shrink-0 overflow-hidden rounded-[12px] bg-[#ece6de] dark:bg-[#2d2823]">
            <Image
              src={next.thumbnailImage.src}
              alt=""
              fill
              loading="lazy"
              quality={IMAGE_QUALITY.thumbnail}
              sizes="80px"
              className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-105"
            />
          </div>

          <div className="min-w-0 flex-1">
            <span className="font-label inline-flex items-center justify-end gap-1.5 text-[11.5px] font-medium uppercase tracking-[0.12em] text-[#6f6962] dark:text-[#a89f95]">
              <span>Next Project</span>
              <ArrowRightIcon className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-0.5" />
            </span>
            <BlurRevealParagraph
              tier="section"
              className="mt-1 truncate font-heading text-[18px] sm:text-[20px] font-normal text-[#151311] dark:text-[#f4efe8] transition-colors duration-200 group-hover:text-[var(--color-brand-terracotta)]"
            >
              {next.title}
            </BlurRevealParagraph>
          </div>
        </Link>
      </div>
    </nav>
  );
}
