import type { Metadata } from "next";
import { BRAND } from "@/lib/furnituno-data";
import {
  LegalPageHeader,
  LegalSections,
  type LegalBlock,
} from "@/components/sites/furnituno/legal-sections";
import { PagePatternLayer } from "@/components/ui/page-pattern-layer";

export const metadata: Metadata = {
  title: "Terms of Service | Furnituno India",
  description: `Terms governing inquiries, bespoke orders, and international sourcing with ${BRAND.fullName}.`,
};

const BLOCKS: LegalBlock[] = [
  {
    id: "studio",
    title: "Who we are",
    body: `${BRAND.fullName} is a bespoke furniture and design studio based in ${BRAND.address}. Contact us at ${BRAND.email} or ${BRAND.phone}.`,
    showContactLinks: true,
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
    <div className="relative isolate overflow-hidden">
      <PagePatternLayer page="subpage" />
      <div className="bp-container space-y-12 pt-12 pb-24 md:pt-16 md:pb-32">
      <LegalPageHeader
        title="Terms of service"
        subtitle={`Terms governing inquiries, bespoke orders, and international sourcing with ${BRAND.fullName}.`}
        activeRoute="/terms"
      />

      <LegalSections
        blocks={BLOCKS}
        idPrefix="terms"
        navLabel="Terms of service sections"
      />
      </div>
    </div>
  );
}
