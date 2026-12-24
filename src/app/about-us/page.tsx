import type { Metadata } from "next";
import {
  HERO_ASSETS,
  WHY_US_BENEFITS,
} from "@/lib/furnituno-data";
import { ServiceGlyph } from "@/components/sites/furnituno/icons";
import { Reveal } from "@/components/animations/reveal";
import { ImageReveal } from "@/components/animations/image-reveal";
import { IMAGE_SIZES } from "@/lib/assets/images";
import { StaggerContainer } from "@/components/animations/stagger-container";
import { StaggerItem } from "@/components/animations/stagger-item";
import CraftsmanshipSection from "@/components/home/Craftsmanship";
import { DecorativeBackground } from "@/components/ui/decorative-background";
import { PagePatternLayer } from "@/components/ui/page-pattern-layer";
import { BlurRevealHeading } from "@/components/animations/BlurRevealHeading";
import { BlurRevealParagraph } from "@/components/animations/BlurRevealParagraph";


import {
  AboutPageIntro,
} from "@/components/about/about-page-intro";

export const metadata: Metadata = {
  title: "About Us — Welcome to a World of Luxury | Furnituno India",
  description:
    "Founded by ID Harsh Kharadi in Anand, Gujarat, building on the four-decade legacy of Maruti Furniture (est. 1981).",
};

export default function AboutUsPage() {
  return (
    <AboutPageIntro className="bp-container relative isolate py-12 md:py-16 space-y-20">
      <PagePatternLayer page="aboutUs" />
      {/* Top Hero Header */}
      <div className="space-y-8">
        <div className="grid grid-cols-1 gap-y-8 lg:grid-cols-12 lg:gap-x-16 items-start">
          <div className="lg:col-span-6">
            <BlurRevealHeading
              as="h1"
              tier="hero"
              className="font-heading text-[clamp(2.5rem,4vw,3.75rem)] font-medium leading-[1.02] tracking-[-0.035em] text-black dark:text-[#f4efe8] text-balance"
            >
              Welcome to a World of Luxury
            </BlurRevealHeading>
          </div>
          <div className="flex h-full flex-col justify-center max-w-[58ch] space-y-5 text-pretty text-[16px] leading-[1.7] text-[#6f6962] dark:text-[#a89f95] lg:col-span-6">
            <BlurRevealParagraph tier="hero">
              Founded by ID Harsh Kharadi in Anand, Gujarat, Furnituno brings world-class luxury furniture to Indian spaces—bridging international elegance with Indian craftsmanship.
            </BlurRevealParagraph>

            <BlurRevealParagraph tier="hero">
              Building on over four decades of precision from Maruti Furniture, we unite artisanal heritage with contemporary global design.
            </BlurRevealParagraph>
          </div>
        </div>

        <ImageReveal
  src={HERO_ASSETS.workshopHero}
  alt="Furnituno workshop and artisans"
  immediate
  sizes="100vw"
  containerClassName="w-full max-w-none aspect-[4/3] sm:aspect-[16/10] lg:aspect-[16/9] max-h-[75dvh] rounded-[22px]"
  className="w-full h-full object-cover"
/>
      </div>

      {/* Brand Story: From Vision to Perfection */}
      <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center ">
        <div className="lg:col-span-6">
          <ImageReveal
            src={HERO_ASSETS.storyHands}
            alt="Artisanal tailoring and furniture craft"
            sizes={IMAGE_SIZES.halfSplit}
            containerClassName="aspect-[4/3] lg:aspect-[5/4] max-h-[70dvh] rounded-[22px]"
            className="object-cover"
          />
        </div>

        <div className="lg:col-span-6 space-y-5">
          <p className="eyebrow font-label text-[13px] text-[#6f6962] dark:text-[#a89f95]">Our story</p>
          <BlurRevealHeading
            as="h2"
            tier="section"
            className="font-heading text-[32px] md:text-[40px] font-normal leading-[1.12] tracking-[-0.02em] text-[#A56247]"
          >
            From Vision to Perfection
          </BlurRevealHeading>
          <div className="space-y-4 text-[15px] leading-[1.65] text-[#6f6962] dark:text-[#a89f95]">
            <BlurRevealParagraph tier="section">
              Transforming Indian living spaces with luxurious furniture, blending international elegance and bespoke Indian designs. At Furnituno, we are committed to redefining the way homes in India are furnished, offering a seamless fusion of global sophistication and personalized Indian aesthetics. Founded in 2020 by the innovative and charismatic ID Harsh Kharadi, Furnituno is the vision of a leader who lives and breathes quality, comfort, and design.
            </BlurRevealParagraph>
            <BlurRevealParagraph tier="section">
              A creative powerhouse and meticulous perfectionist, he personally oversees every detail—from global imports to customized excellence—driving Furnituno to set new standards in luxury furniture.
            </BlurRevealParagraph>
            <BlurRevealParagraph tier="section">
              Our journey is built on a legacy of craftsmanship and innovation. As a proud venture of Maruti Furniture, established in 1981, a trusted name with decades of expertise in delivering premium furniture, Furnituno, the sister brand of Maruti Furniture, marks a new chapter by focusing exclusively on bespoke and imported luxury furniture while continuing the tradition of excellence.
            </BlurRevealParagraph>
          </div>
        </div>
      </Reveal>

      {/* Key Legacy Stats */}
      <Reveal className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 border-t border-b border-black/10 dark:border-white/10 py-10">
        <div>
          <p className="font-heading text-[28px] sm:text-[36px] md:text-[42px] leading-tight font-normal text-[#A56247]">1981</p>
          <p className="text-[14px] text-[#6f6962] dark:text-[#a89f95]">Maruti Furniture heritage</p>
        </div>
        <div>
          <p className="font-heading text-[28px] sm:text-[36px] md:text-[42px] leading-tight font-normal text-[#A56247]">2020</p>
          <p className="text-[14px] text-[#6f6962] dark:text-[#a89f95]">Furnituno founded by ID Harsh Kharadi</p>
        </div>
        <div>
          <p className="font-heading text-[28px] sm:text-[36px] md:text-[42px] leading-tight font-normal text-[#A56247]">15+ yrs</p>
          <p className="text-[14px] text-[#6f6962] dark:text-[#a89f95]">Bespoke design &amp; manufacturing</p>
        </div>
        <div>
          <p className="font-heading text-[28px] sm:text-[36px] md:text-[42px] leading-tight font-normal text-[#A56247]">5 Countries</p>
          <p className="text-[14px] text-[#6f6962] dark:text-[#a89f95]">Italy, Turkey, Bali, Vietnam &amp; China</p>
        </div>
      </Reveal>

      {/* International Sourcing & Indian Craftsmanship */}
     
       <CraftsmanshipSection />
      {/* Testimonials */}
     

      {/* Why Choose Furnituno? */}
      <div className="relative isolate space-y-8">
        <DecorativeBackground variant="top-right" size="sm" hideOnMobile seed={2117} />
        <div>
          <p className="eyebrow font-label text-[13px] text-[#6f6962] dark:text-[#a89f95] mb-1.5">Why Us</p>
          <BlurRevealHeading
            as="h2"
            tier="section"
            className="font-heading text-[32px] md:text-[38px] font-normal text-[#151311] dark:text-[#f4efe8]"
          >
            Why Choose Furnituno?
          </BlurRevealHeading>
        </div>

        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
          {WHY_US_BENEFITS.map((b, i) => (
            <StaggerItem
              key={b.title}
              className="rounded-[18px] bg-[#f4f2ef] dark:bg-[#1d1a17] dark:border dark:border-white/[0.08] p-6 space-y-3"
            >
              <div className="w-10 h-10 rounded-[10px] bg-white dark:bg-[#24201c] flex items-center justify-center text-[var(--color-brand-terracotta)]">
                <ServiceGlyph
                  type={i % 2 === 0 ? "bespoke" : "sourcing"}
                  className="w-5 h-5"
                />
              </div>
              <BlurRevealHeading
                as="h2"
                tier="card"
                className="font-heading text-[20px] leading-[1.2] font-bold text-[#151311] dark:text-[#f4efe8]"
              >
                {b.title}
              </BlurRevealHeading>
              <BlurRevealParagraph
                tier="card"
                className="text-[13px] leading-[1.6] text-[#6f6962] dark:text-[#a89f95]"
              >
                {b.description}
              </BlurRevealParagraph>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>


    
    </AboutPageIntro>
  );
}
