import Link from "next/link";
import { ArrowUpRightIcon } from "@/components/sites/furnituno/icons";
import { BlurRevealHeading } from "@/components/animations/BlurRevealHeading";
import { BlurRevealParagraph } from "@/components/animations/BlurRevealParagraph";

export function BlogNewsletter() {
  return (
    <section
      aria-label="Consult Furnituno Studio"
      className="max-w-[680px] mx-auto rounded-[20px] border border-black/8 dark:border-white/10 bg-[#f4f2ef] dark:bg-[#1d1a17] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5"
    >
      <div className="space-y-1.5 max-w-[44ch]">
        <BlurRevealParagraph
          tier="section"
          className="font-label text-[12px] font-medium uppercase tracking-[0.1em] text-[var(--color-brand-terracotta)]"
        >
          Bespoke Furniture Studio
        </BlurRevealParagraph>
        <BlurRevealHeading
          as="h2"
          tier="section"
          className="font-heading text-[22px] font-normal leading-[1.25] text-[#151311] dark:text-[#f4efe8]"
        >
          Tailoring pieces for your living room or project?
        </BlurRevealHeading>
        <BlurRevealParagraph
          tier="section"
          className="text-[14px] leading-[1.6] text-[#6f6962] dark:text-[#a89f95]"
        >
          Explore custom upholstery, wood species, and made-to-order proportions with our Anand studio team.
        </BlurRevealParagraph>
      </div>

      <div className="flex flex-wrap items-center gap-3 shrink-0">
        <Link
          href="/contacts"
          className="brand-button inline-flex h-10 items-center gap-2 rounded-full px-5 text-[13px] font-medium whitespace-nowrap"
        >
          <span>Speak with us</span>
          <ArrowUpRightIcon className="w-3.5 h-3.5" />
        </Link>
      </div>
    </section>
  );
}
