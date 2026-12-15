import type { Metadata } from "next";
import { ProjectsShowcase } from "@/components/sites/furnituno/projects-showcase";

export const metadata: Metadata = {
  title: "Our Projects — Portfolio & Completed Works | Furnituno India",
  description:
    "Completed residential, commercial, studio, and custom bespoke furniture projects across Ahmedabad and Anand.",
};

export default function OurProjectsPage() {
  return <ProjectsShowcase />;
}
