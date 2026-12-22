import Link from "next/link";
import {
  BLOG_ARTICLES,
  CATEGORIES,
  FAQS,
  HERO_ASSETS,
  PRODUCTS,
  PROJECTS,
  TESTIMONIALS,
} from "@/lib/furnituno-data";
import { ArrowUpRightIcon, QuoteIcon, StarIcon } from "@/components/sites/furnituno/icons";
import { ProductCard } from "@/components/sites/furnituno/product-card";
import { Reveal } from "@/components/sites/furnituno/reveal";
import { OptimizedImage } from "@/components/ui/optimized-image";
import { IMAGE_SIZES } from "@/lib/assets/images";
import { StaggerContainer } from "@/components/animations/stagger-container";
import { StaggerItem } from "@/components/animations/stagger-item";
import { HeroSection } from "@/components/sites/furnituno/home/hero-section";
import { FreshPicksCarousel } from "@/components/sites/furnituno/home/fresh-picks-carousel";

import { FaqAccordion } from "@/components/sites/furnituno/home/faq-accordion";
import { SiteHeader } from "@/components/sites/furnituno/header";
import Testimonial from "@/components/home/Testimonial";

import { OurProjectsPresence } from "@/components/home/projects";
import OurProjectShowcase from "@/components/home/OurProjectShowcase";

import RoomHotspotsSectionHero from "@/components/home/hotspot";
import Homesignature from "@/components/home/homesignature";
import HeroSection2 from "@/components/home/HeroSection";
import WelcomeIntroduction from "@/components/home/WelcomeIntroduction";
import HeroSection3 from "@/components/home/HeroSection3";

export default function HomePage() {
  const homeArticles = BLOG_ARTICLES.slice(0, 3);

  return (
    <div>
      {/* 1. Hero Section */}
      

      <HeroSection />

    <HeroSection2 />
    <HeroSection3 />


      {/* 2. Signature Collection 8-Card Product Grid */}
     
      <Homesignature />

      {/* 3. Brand Introduction ("Welcome to Furnituno") + 4 Services Strip */}
      <WelcomeIntroduction />

      {/* 4. Dual Promo Cards + 3-Panel Brand Statement Banner */}
      <Reveal className="bp-container space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <Link
            href="/sofa"
            className="group relative overflow-hidden rounded-[20px] bg-[#2e2824] min-h-[268px] p-8 md:p-10 flex flex-col justify-between"
          >
            <OptimizedImage
              src={HERO_ASSETS.promoSofas}
              alt="Living — Elegant Comfort"
              fill
              preset="editorial"
              sizes={IMAGE_SIZES.halfSplit}
              className="object-cover opacity-65 transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#151311]/85 via-[#151311]/55 to-transparent" />
            <div className="relative z-10 max-w-[320px] space-y-2.5">
              <p className="eyebrow font-label text-[12px] uppercase tracking-[0.08em] text-white/75">Living</p>
              <h2 className="font-heading text-[32px] md:text-[36px] font-normal leading-[1.12] text-white">
                Elegant Comfort
              </h2>
              <p className="text-[14px] text-white/80">
                From sleek straight designs to spacious modular arrangements crafted for luxury.
              </p>
            </div>
            <span className="relative z-10 mt-6 inline-flex h-10 w-fit items-center rounded-full bg-white px-5 text-[14px] font-medium text-[#151311] transition-colors duration-250 group-hover:bg-[var(--color-brand-terracotta)] group-hover:text-white">
              Discover Living
            </span>
          </Link>

          <Link
            href="/dining"
            className="group relative overflow-hidden rounded-[20px] bg-[#2e2824] min-h-[268px] p-8 md:p-10 flex flex-col justify-between"
          >
            <OptimizedImage
              src={HERO_ASSETS.promoDining}
              alt="Dining — Sophisticated Gatherings"
              fill
              preset="editorial"
              sizes={IMAGE_SIZES.halfSplit}
              className="object-cover opacity-65 transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#151311]/85 via-[#151311]/55 to-transparent" />
            <div className="relative z-10 max-w-[340px] space-y-2.5">
              <p className="eyebrow font-label text-[12px] uppercase tracking-[0.08em] text-white/75">Dining</p>
              <h2 className="font-heading text-[32px] md:text-[36px] font-normal leading-[1.12] text-white">
                Sophisticated Gatherings
              </h2>
              <p className="text-[14px] text-white/80">
                Exquisite tables and chairs blending timeless craftsmanship with modern elegance.
              </p>
            </div>
            <span className="relative z-10 mt-6 inline-flex h-10 w-fit items-center rounded-full bg-white px-5 text-[14px] font-medium text-[#151311] transition-colors duration-250 group-hover:bg-[var(--color-brand-terracotta)] group-hover:text-white">
              Discover Dining
            </span>
          </Link>
        </div>

        {/* 3-Panel Visual Brand Statement */}
      
      </Reveal>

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
      <Reveal className="bp-container py-12 md:py-16">
        <div className="flex items-end justify-between gap-4 mb-8">
          <h2 className="font-heading text-[30px] md:text-[36px] font-normal tracking-[-0.02em] text-[#151311] dark:text-[#f4efe8]">
            Our Blog
          </h2>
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
                <h3 className="mt-1.5 font-heading text-[22px] font-normal leading-[1.25] text-[#151311] dark:text-[#f4efe8] brand-link-group">
                  {art.title}
                </h3>
                <p className="mt-2 text-[14px] leading-[1.6] text-[#6f6962] dark:text-[#a89f95]">{art.excerpt}</p>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </Reveal>
          
     
    </div>
  );
}
