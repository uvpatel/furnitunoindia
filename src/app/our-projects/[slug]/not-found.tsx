import Link from "next/link";
import { ArrowLeftIcon } from "@/components/sites/furnituno/icons";
import { BlurRevealHeading } from "@/components/animations/BlurRevealHeading";
import { BlurRevealParagraph } from "@/components/animations/BlurRevealParagraph";

export default function ProjectNotFound() {
  return (
    <section className="bp-container py-20 md:py-32">
      <div className="mx-auto max-w-[540px] space-y-6 text-center">
        <BlurRevealParagraph
          tier="hero"
          className="eyebrow font-label text-[12px] font-medium uppercase tracking-[0.16em] text-[var(--color-brand-terracotta)]"
        >
          Portfolio Archive
        </BlurRevealParagraph>
        <BlurRevealHeading
          as="h1"
          tier="hero"
          className="font-heading text-[36px] sm:text-[44px] font-normal leading-[1.1] tracking-[-0.025em] text-[#151311] dark:text-[#f4efe8]"
        >
          Project Not Found
        </BlurRevealHeading>
        <BlurRevealParagraph
          tier="hero"
          className="font-body text-[15.5px] leading-[1.68] text-[#6f6962] dark:text-[#a89f95]"
        >
          The project you are looking for may have moved or does not exist in
          our current portfolio collection.
        </BlurRevealParagraph>
        <div className="pt-2">
          <Link
            href="/our-projects"
            className="brand-button inline-flex h-11 items-center gap-2 rounded-full px-6 text-[14px] font-medium"
          >
            <ArrowLeftIcon className="h-3.5 w-3.5" />
            <span>Return to Our Projects</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
