import type { Metadata } from "next";
import { ContactsExperience } from "@/components/sites/furnituno/contacts-experience";

export const metadata: Metadata = {
  title: "Contact Furnituno — Bespoke Furniture & Interior Solutions",
  description:
    "Connect with Furnituno India for bespoke, imported, or turnkey furniture solutions for homes, hotels, and corporate spaces.",
};

export default function ContactsPage() {
  return <ContactsExperience />;
}
