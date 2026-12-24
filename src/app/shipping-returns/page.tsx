import type { Metadata } from "next";
import { BRAND } from "@/lib/furnituno-data";
import { DecorativeBackground } from "@/components/ui/decorative-background";
import { BlurRevealHeading } from "@/components/animations/BlurRevealHeading";
import { BlurRevealParagraph } from "@/components/animations/BlurRevealParagraph";

export const metadata: Metadata = {
  title: "International Sourcing & Delivery | Furnituno India",
  description:
    "How Furnituno manages bespoke Indian manufacturing, international container sourcing, and doorstep delivery across India.",
};

const SECTIONS = [
  {
    id: "sourcing",
    title: "International sourcing",
    body: "We collaborate with top manufacturers from Italy, Turkey, Bali, Vietnam, and China. Whether it’s a part-load or full container load, our team handles every aspect of the import process to ensure seamless delivery.",
  },
  {
    id: "custom-import",
    title: "Factory-direct custom pieces",
    body: "In addition to curated selections, we offer custom-made furniture sourced from global manufacturers and crafted directly in their factories to your unique specifications.",
  },
  {
    id: "indian-craft",
    title: "Bespoke Indian manufacturing",
    body: "Our Indian-made furniture is crafted by skilled artisans blending traditional techniques with contemporary design, customized in dimensions, materials, and finishes.",
  },
  {
    id: "delivery",
    title: "Doorstep delivery across India",
    body: `We coordinate end-to-end logistics and turnkey installation across India. Reach us at ${BRAND.email} or ${BRAND.phone} for project timelines.`,
  },
];

export default function ShippingReturnsPage() {
  return (
    <div className="relative isolate overflow-hidden">
      <DecorativeBackground variant="top-right" size="md" hideOnMobile seed={7391} />
      <div className="bp-container pt-12 pb-24 md:pt-16 md:pb-32 space-y-12">
      <div className="border-b border-black/10 dark:border-white/10 pb-8 max-w-[700px] space-y-3">
        <p className="eyebrow font-label text-[13px] text-[#6f6962] dark:text-[#a89f95]">Studio Guide</p>
        <BlurRevealHeading
          as="h1"
          tier="hero"
          className="font-heading text-[40px] md:text-[52px] font-normal leading-[1.08] tracking-[-0.025em] text-[#151311] dark:text-[#f4efe8]"
        >
          Sourcing &amp; Delivery
        </BlurRevealHeading>
        <BlurRevealParagraph
          tier="hero"
          className="text-[15px] leading-[1.6] text-[#6f6962] dark:text-[#a89f95]"
        >
          Seamless coordination from workshop crafting and global sourcing to doorstep delivery across India.
        </BlurRevealParagraph>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <aside className="lg:col-span-4 rounded-[18px] bg-[#f4f2ef] dark:bg-[#1d1a17] dark:border dark:border-white/[0.08] p-6 space-y-2.5 lg:sticky lg:top-24">
          <p className="text-[14px] font-medium text-[#151311] dark:text-[#f4efe8]">On this page</p>
          <ul className="space-y-2 text-[14px] text-[#6f6962] dark:text-[#a89f95]">
            {SECTIONS.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="brand-link">
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </aside>

        <div className="lg:col-span-8 divide-y divide-black/10 dark:divide-white/10">
          {SECTIONS.map((s) => (
            <section key={s.id} id={s.id} className="py-7 first:pt-0 space-y-2.5">
              <BlurRevealHeading
                as="h2"
                tier="section"
                className="font-heading text-[26px] font-normal text-[#151311] dark:text-[#f4efe8]"
              >
                {s.title}
              </BlurRevealHeading>
              <BlurRevealParagraph
                tier="section"
                className="text-[15px] leading-[1.7] text-[#6f6962] dark:text-[#a89f95]"
              >
                {s.body}
              </BlurRevealParagraph>
            </section>
          ))}
        </div>
      </div>
      </div>
    </div>
  );
}
