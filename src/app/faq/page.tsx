import type { Metadata } from "next";
import Link from "next/link";
import { BRAND, FAQS } from "@/lib/furnituno-data";
import { FaqAccordion } from "@/components/sites/furnituno/home/faq-accordion";
import { ArrowUpRightIcon } from "@/components/sites/furnituno/icons";

export const metadata: Metadata = {
  title: "Frequent Questions — Help & FAQ | Furnituno India",
  description:
    "Answers on bespoke furniture customization, pricing flexibility, design revisions, international sourcing, and delivery across India.",
};

export default function FaqPage() {
  const groups = Array.from(new Set(FAQS.map((f) => f.group)));

  return (
    <div className="bp-container py-12 md:py-16 space-y-16">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-black/10 dark:border-white/10 pb-8">
        <div>
          <p className="eyebrow font-label text-[13px] text-[#6f6962] dark:text-[#a89f95] mb-2">Help center</p>
          <h1 className="font-heading text-[40px] md:text-[52px] font-normal leading-[1.08] tracking-[-0.025em] text-[#151311] dark:text-[#f4efe8]">
            Frequent questions
          </h1>
        </div>
        <p className="text-[15px] leading-[1.6] text-[#6f6962] dark:text-[#a89f95] max-w-[400px]">
          Furnituno: Bringing the world&apos;s finest designs to your doorstep.
        </p>
      </div>

      <div className="space-y-14">
        {groups.map((grp) => (
          <div key={grp} className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <h2 className="lg:col-span-4 font-heading text-[26px] font-normal text-[#151311] dark:text-[#f4efe8]">
              {grp}
            </h2>
            <div className="lg:col-span-8">
              <FaqAccordion items={FAQS.filter((f) => f.group === grp)} />
            </div>
          </div>
        ))}
      </div>

     
    </div>
  );
}
