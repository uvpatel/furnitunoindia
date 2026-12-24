import Link from "next/link";
import { ArrowUpRightIcon } from "@/components/sites/furnituno/icons";
import { BlurRevealHeading } from "@/components/animations/BlurRevealHeading";
import { BlurRevealParagraph } from "@/components/animations/BlurRevealParagraph";
import type { PortfolioProject } from "@/lib/projects/types";

interface ProjectOverviewProps {
  project: PortfolioProject;
  totalPhotos: number;
}

export function ProjectOverview({
  project,
  totalPhotos,
}: ProjectOverviewProps) {
  const infoRows: { label: string; value: string }[] = [
    { label: "Category", value: project.category },
    ...(project.location ? [{ label: "Location", value: project.location }] : []),
    ...(project.year ? [{ label: "Year", value: project.year }] : []),
    ...(project.specifications ?? []).filter(
      (spec) => spec.label !== "Year"
    ),
    { label: "Documentation", value: `${totalPhotos} Photographs` },
  ];

  return (
    <section
      aria-labelledby="project-overview-heading"
      className="bp-container py-10 md:py-16"
    >
      <div className="grid grid-cols-1 gap-10 border-y border-black/10 dark:border-white/10 py-10 md:py-14 lg:grid-cols-12 lg:gap-14">
        {/* Section B: Editorial Introduction & Highlights */}
        <div className="space-y-8 lg:col-span-7">
          <div className="space-y-4">
            <BlurRevealParagraph
              tier="section"
              className="eyebrow font-label text-[12px] font-medium uppercase tracking-[0.14em] text-[var(--color-brand-terracotta)]"
            >
              Project Overview
            </BlurRevealParagraph>
            <BlurRevealHeading
              as="h2"
              id="project-overview-heading"
              tier="section"
              className="font-heading text-[28px] sm:text-[34px] font-normal leading-[1.15] tracking-[-0.02em] text-[#151311] dark:text-[#f4efe8]"
            >
              Architecture, Craft &amp; Spatial Character
            </BlurRevealHeading>
          </div>

          <div className="space-y-4 font-body text-[15.5px] sm:text-[16px] leading-[1.75] text-[#151311]/85 dark:text-[#f4efe8]/85">
            {project.description.map((paragraph, idx) => (
              <BlurRevealParagraph key={idx} tier="section">
                {paragraph}
              </BlurRevealParagraph>
            ))}
          </div>

          {project.highlights && project.highlights.length > 0 && (
            <div className="space-y-3 pt-2">
              <BlurRevealHeading
                as="h3"
                tier="section"
                className="font-label text-[12px] font-medium uppercase tracking-[0.12em] text-[#6f6962] dark:text-[#a89f95]"
              >
                Interior &amp; Architectural Highlights
              </BlurRevealHeading>
              <ul className="divide-y divide-black/8 dark:divide-white/10 border-y border-black/8 dark:border-white/10">
                {project.highlights.map((highlight, idx) => (
                  <li
                    key={highlight}
                    className="flex items-baseline gap-4 py-3 text-[14.5px] leading-[1.6] text-[#151311] dark:text-[#f4efe8]"
                  >
                    <span className="font-label shrink-0 text-[11.5px] font-medium tabular-nums text-[var(--color-brand-terracotta)]">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Section D: Clean Project Information Metadata */}
        <aside className="lg:col-span-5">
          <div className="rounded-[20px] border border-black/8 dark:border-white/10 bg-[#f4f2ef]/75 dark:bg-[#1d1a17] p-6 sm:p-8 space-y-6">
            <div className="space-y-1">
              <BlurRevealParagraph
                tier="section"
                className="eyebrow font-label text-[11.5px] font-medium uppercase tracking-[0.14em] text-[#6f6962] dark:text-[#a89f95]"
              >
                Project Dossier
              </BlurRevealParagraph>
              <BlurRevealHeading
                as="h3"
                tier="section"
                className="font-heading text-[22px] font-normal text-[#151311] dark:text-[#f4efe8]"
              >
                Project Information
              </BlurRevealHeading>
            </div>

            <dl className="divide-y divide-black/8 dark:divide-white/10 border-y border-black/8 dark:border-white/10">
              {infoRows.map((row) => (
                <div
                  key={row.label}
                  className="flex items-baseline justify-between gap-4 py-3.5 text-[14px]"
                >
                  <dt className="font-label text-[12px] uppercase tracking-[0.08em] text-[#6f6962] dark:text-[#a89f95]">
                    {row.label}
                  </dt>
                  <dd className="text-right font-body font-medium text-[#151311] dark:text-[#f4efe8]">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>

            <Link
              href="/contacts"
              className="brand-button group inline-flex h-11 w-full items-center justify-center gap-2 rounded-full px-6 text-[14px] font-medium"
            >
              <span>Inquire About a Bespoke Space</span>
              <ArrowUpRightIcon className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </aside>
      </div>
    </section>
  );
}
