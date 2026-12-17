import type { Metadata } from "next";
import Link from "next/link";
import { BLOG_ARTICLES } from "@/lib/furnituno-data";
import { IMAGE_SIZES } from "@/lib/assets/images";
import { ArrowUpRightIcon } from "@/components/sites/furnituno/icons";
import { OptimizedImage } from "@/components/ui/optimized-image";
import { StaggerContainer } from "@/components/animations/stagger-container";
import { StaggerItem } from "@/components/animations/stagger-item";
import { Reveal } from "@/components/animations/reveal";

export const metadata: Metadata = {
  title: "Blog Page — Design Stories & Guides | Furnituno India",
  description:
    "Editorial stories, living room furniture trends, sofa sizing advice, and interior inspiration from Furnituno.",
};

export default function BlogPage() {
  const [featured, ...rest] = BLOG_ARTICLES;

  return (
    <div className="bp-container py-12 md:py-16 space-y-16">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-black/10 pb-8">
        <div>       
          <StaggerItem className="space-y-4 lg:col-span-6">
            <h1 className="font-heading text-[clamp(2.5rem,4vw,3.75rem)] font-medium leading-[1.02] tracking-[-0.035em] text-[#151311] text-balance">
             Blog Page
            </h1>
          </StaggerItem>      
        </div>
        <StaggerItem className="max-w-[54ch] text-pretty lg:col-span-6 lg:pt-8">
            <p className="font-body text-[16px] leading-[1.7] text-[#6f6962]">
              Notes on interiors, bespoke craftsmanship, upholstery choices, and timeless design from Furnituno.
            </p>
          </StaggerItem>
      </div>

      {/* Featured Article */}
      <Reveal>
        <Link
          href={`/blog-page/${featured.slug}`}
          className="group grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center border-b border-black/10 pb-14"
        >
          <div className="relative lg:col-span-6 overflow-hidden rounded-[20px] bg-[#f4f2ef] aspect-[4/3]">
            <OptimizedImage
              src={featured.image}
              alt={featured.title}
              fill
              isLcp
              preset="editorial"
              sizes={IMAGE_SIZES.halfSplit}
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
            />
          </div>
          <div className="lg:col-span-6 space-y-4">
            <p className="font-label text-[13px] text-[#6f6962]">
              {featured.category} · {featured.date}
            </p>
            <h2 className="font-heading text-[30px] md:text-[38px] font-normal leading-[1.15] text-[#151311] brand-link-group">
              {featured.title}
            </h2>
            <p className="text-[15px] leading-[1.65] text-[#6f6962]">
              {featured.excerpt}
            </p>
            <span className="inline-flex items-center gap-2 text-[14px] font-medium text-[#151311] pt-2 brand-link-group">
              <span>Read the article</span>
              <ArrowUpRightIcon className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>
        </Link>
      </Reveal>

      {/* More Articles Grid */}
      <div className="space-y-8">
        <h2 className="font-heading text-[26px] font-normal text-[#151311]">
          More from our blog
        </h2>

        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
          {rest.map((art) => (
            <StaggerItem key={art.slug}>
              <Link href={`/blog-page/${art.slug}`} className="group block">
                <div className="relative overflow-hidden rounded-[16px] bg-[#f4f2ef] aspect-[4/3]">
                  <OptimizedImage
                    src={art.image}
                    alt={art.title}
                    fill
                    preset="editorial"
                    sizes={IMAGE_SIZES.cardGrid3}
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                </div>
                <p className="font-label mt-4 text-[13px] text-[#6f6962]">
                  {art.date} — {art.category}
                </p>
                <h3 className="mt-1.5 font-heading text-[21px] font-normal leading-[1.25] text-[#151311] brand-link-group">
                  {art.title}
                </h3>
                <p className="mt-2 text-[14px] leading-[1.6] text-[#6f6962]">{art.excerpt}</p>
              </Link>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </div>
  );
}
