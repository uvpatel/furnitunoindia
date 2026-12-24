import Link from "next/link";
import {
  BLOG_ARTICLES,
  CATEGORIES,
  HERO_ASSETS,
} from "@/lib/furnituno-data";
import { Reveal } from "@/components/sites/furnituno/reveal";
import { OptimizedImage } from "@/components/ui/optimized-image";
import { IMAGE_SIZES } from "@/lib/assets/images";
import { StaggerContainer } from "@/components/animations/stagger-container";
import { StaggerItem } from "@/components/animations/stagger-item";
import { BlurRevealHeading } from "@/components/animations/BlurRevealHeading";
import { BlurRevealParagraph } from "@/components/animations/BlurRevealParagraph";

import { FreshPicksCarousel } from "@/components/sites/furnituno/home/fresh-picks-carousel";

import Testimonial from "@/components/home/Testimonial";

import OurProjectShowcase from "@/components/home/OurProjectShowcase";

import RoomHotspotsSectionHero from "@/components/home/hotspot";
import Homesignature from "@/components/home/homesignature";

import WelcomeIntroduction from "@/components/home/WelcomeIntroduction";
import HeroSection3 from "@/components/home/HeroSection";
import HeroSection from "@/components/home/HeroSection";
import { PagePatternLayer } from "@/components/ui/page-pattern-layer";


export default function HomePage() {
  const homeArticles = BLOG_ARTICLES.slice(0, 3);

  return (
    <div className="relative isolate overflow-hidden">
      <PagePatternLayer page="home" />
      {/* 1. Hero Section */}
      

      <HeroSection />


      {/* 2. Signature Collection 8-Card Product Grid */}
     
      <Homesignature />

      {/* 3. Brand Introduction ("Welcome to Furnituno") + 4 Services Strip */}
      <WelcomeIntroduction />


      {/* 5. Our Product Range Carousel */}
      <FreshPicksCarousel categories={CATEGORIES} />


      {/* 6. Featured Project — Interactive Room Scene */}
      
      <RoomHotspotsSectionHero />


      {/* 7. Shop by Category / Collection Highlight Cards */}
      
      {/* 8. Client Testimonials + Frequent Questions */}
      <Testimonial />
      

      {/* 9. Recent Works (Projects) */}
     
      <OurProjectShowcase />


      {/* 10. Our Blog Preview */}
      <Reveal className="relative isolate overflow-hidden pt-12 pb-20 md:pt-16 md:pb-28">
        <div className="bp-container">
        <div className="flex items-end justify-between gap-4 mb-8">
          <BlurRevealHeading
            as="h2"
            tier="section"
            className="font-heading text-[30px] md:text-[36px] font-normal tracking-[-0.02em] text-[#151311] dark:text-[#f4efe8]"
          >
            Our Blog
          </BlurRevealHeading>
          <Link
            href="/blog-page"
            className="brand-button inline-flex h-10 items-center rounded-full px-5 text-[14px] font-medium shrink-0"
          >
            View all
          </Link>
        </div>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {homeArticles.map((art) => (
            <StaggerItem key={art.slug}>
              <Link href={`/blog-page/${art.slug}`} className="group block">
                <div className="relative overflow-hidden rounded-[16px] bg-[#f4f2ef] dark:bg-[#24201c] aspect-[4/3]">
                  <OptimizedImage
                    src={art.image}
                    alt={art.title}
                    fill
                    preset="editorial"
                    sizes={IMAGE_SIZES.cardGrid3}
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                </div>
                <p className="font-label mt-4 text-[13px] text-[#6f6962] dark:text-[#a89f95]">
                  {art.category} · {art.date}
                </p>
                <BlurRevealHeading
                  as="h3"
                  tier="card"
                  className="mt-1.5 font-heading text-[22px] font-normal leading-[1.25] text-[#151311] dark:text-[#f4efe8] brand-link-group"
                >
                  {art.title}
                </BlurRevealHeading>
                <BlurRevealParagraph
                  tier="card"
                  className="mt-2 text-[14px] leading-[1.6] text-[#6f6962] dark:text-[#a89f95]"
                >
                  {art.excerpt}
                </BlurRevealParagraph>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>
        </div>
      </Reveal>
          
     
    </div>
  );
}
