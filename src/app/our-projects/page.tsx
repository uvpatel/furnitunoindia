import type { Metadata } from "next";
import Link from "next/link";
import { BRAND, PROJECTS } from "@/lib/furnituno-data";
import { ArrowUpRightIcon } from "@/components/sites/furnituno/icons";
import { StaggerContainer } from "@/components/animations/stagger-container";
import { StaggerItem } from "@/components/animations/stagger-item";
import { Reveal } from "@/components/animations/reveal";

export const metadata: Metadata = {
  title: "Our Projects — Portfolio & Completed Works | Furnituno India",
  description:
    "Completed residential, commercial, boutique, and exhibition projects across Ahmedabad and Anand.",
};

export default function OurProjectsPage() {
  return (
    <div className="bp-container py-12 md:py-16 space-y-16">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-black/10 pb-8">
        <div>
          <p className="text-[13px] text-[#6f6962] mb-2">Portfolio</p>
          <h1 className="font-display text-[40px] md:text-[52px] font-normal leading-[1.08] tracking-[-0.025em] text-[#151311]">
            Our Projects
          </h1>
        </div>
        <p className="text-[15px] leading-[1.6] text-[#6f6962] max-w-[440px]">
          Completed residences, villas, studios, boutiques, and exhibitions crafted with bespoke furniture and turnkey coordination.
        </p>
      </div>

      <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
        {PROJECTS.map((proj) => (
          <StaggerItem key={proj.slug} className="group flex flex-col">
            <div className="overflow-hidden rounded-[20px] bg-[#f4f2ef] aspect-[4/3]">
              <img
                src={proj.image}
                alt={`${proj.title} — ${proj.location}`}
                className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
              />
            </div>
            <div className="mt-4 space-y-1">
              <div className="flex items-baseline justify-between gap-2">
                <h2 className="font-display text-[21px] font-normal text-[#151311]">
                  {proj.title}
                </h2>
                <span className="text-[13px] text-[#6f6962] shrink-0">
                  {proj.location}
                </span>
              </div>
              <p className="text-[14px] text-[#6f6962]">{proj.scope}</p>
            </div>
          </StaggerItem>
        ))}
      </StaggerContainer>

      {/* Closing CTA */}
   
    </div>
  );
}
