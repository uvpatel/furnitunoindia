import type { Metadata } from "next";
import { BRAND } from "@/lib/furnituno-data";
import { TermsSections } from "@/components/sites/furnituno/terms-sections";

export const metadata: Metadata = {
  title: "Terms of Service | Furnituno India",
};

const BLOCKS = [
  {
    id: "studio",
    title: "Who we are",
    body: `${BRAND.fullName} is a bespoke furniture and design studio based in ${BRAND.address}. Contact us at ${BRAND.email} or ${BRAND.phone}.`,
  },
  {
    id: "bespoke",
    title: "Made-to-order & custom specifications",
    body: "Bespoke furniture pieces are tailored to your selected materials, finishes, and dimensions. Design specifications and delivery timelines are confirmed individually per project.",
  },
  {
    id: "sourcing",
    title: "International sourcing",
    body: "Imported pieces sourced from partner manufacturers in Italy, Turkey, Bali, Vietnam, and China are coordinated from order placement through doorstep delivery across India.",
  },
];

export default function TermsPage() {
  return (
    <div className="bp-container py-12 md:py-16 space-y-12">
      <div className="border-b border-black/10 pb-8 max-w-[700px] space-y-3">
        <p className="eyebrow font-label text-[13px] text-[#6f6962]">Legal</p>
        <h1 className="font-heading text-[40px] md:text-[52px] font-normal leading-[1.08] tracking-[-0.025em] text-[#151311]">
          Terms of service
        </h1>
        <p className="text-[15px] text-[#6f6962]">
          Terms governing inquiries, bespoke orders, and international sourcing with {BRAND.fullName}.
        </p>
      </div>

      <TermsSections blocks={BLOCKS} />
    </div>
  );
}
