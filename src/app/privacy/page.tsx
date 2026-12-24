import type { Metadata } from "next";
import { BRAND } from "@/lib/furnituno-data";
import {
  LegalPageHeader,
  LegalSections,
  type LegalBlock,
} from "@/components/sites/furnituno/legal-sections";
import { PagePatternLayer } from "@/components/ui/page-pattern-layer";

export const metadata: Metadata = {
  title: "Privacy Policy | Furnituno India",
  description: `How ${BRAND.fullName} handles inquiry details, local browser storage, and studio communications.`,
};

const BLOCKS: LegalBlock[] = [
  {
    id: "collect",
    title: "Information we collect",
    body: "When you submit an inquiry or subscribe to updates, we collect your name, email address, phone number, project location, and any architectural plans or reference files you share.",
  },
  {
    id: "use",
    title: "How we use it",
    body: "We use your details solely to prepare bespoke furniture quotations, coordinate international sourcing or domestic delivery, and share collection updates if you opt in.",
  },
  {
    id: "storage",
    title: "Local browser storage",
    body: "Your wishlist, selection bag, and submitted inquiries are stored locally in your browser so your selections stay available between visits.",
  },
  {
    id: "contact",
    title: "Contact us",
    body: `For privacy questions or to update your records, contact ${BRAND.fullName} at ${BRAND.email} or ${BRAND.phone} (${BRAND.address}).`,
    showContactLinks: true,
  },
];

export default function PrivacyPage() {
  return (
    <div className="relative isolate overflow-hidden">
      <PagePatternLayer page="subpage" />
      <div className="bp-container space-y-12 pt-12 pb-24 md:pt-16 md:pb-32">
      <LegalPageHeader
        title="Privacy policy"
        subtitle={`How ${BRAND.fullName} handles inquiry details and studio communications.`}
        activeRoute="/privacy"
      />

      <LegalSections
        blocks={BLOCKS}
        idPrefix="privacy"
        navLabel="Privacy policy sections"
      />
      </div>
    </div>
  );
}
