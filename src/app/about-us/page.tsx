import type { Metadata } from "next";
import Link from "next/link";
import {
  ABOUT_PARTNERS,
  BRAND,
  HERO_ASSETS,
  TESTIMONIALS,
  WHY_US_BENEFITS,
} from "@/lib/furnituno-data";
import { ArrowUpRightIcon, QuoteIcon, ServiceGlyph, StarIcon } from "@/components/sites/furnituno/icons";
import { Reveal } from "@/components/animations/reveal";
import { ImageReveal } from "@/components/animations/image-reveal";
import { StaggerContainer } from "@/components/animations/stagger-container";
import { StaggerItem } from "@/components/animations/stagger-item";

export const metadata: Metadata = {
  title: "About Us — Welcome to a World of Luxury | Furnituno India",
  description:
    "Founded by ID Harsh Kharadi in Anand, Gujarat, building on the four-decade legacy of Maruti Furniture (est. 1981).",
};

export default function AboutUsPage() {
  return (
    <div className="bp-container py-12 md:py-16 space-y-20">
      {/* Top Hero Header */}
      <div className="space-y-8">
        <div className="grid grid-cols-1 gap-y-8 lg:grid-cols-12 lg:gap-x-16 items-start">
          <div className="lg:col-span-6">
            <h1 className="font-heading text-[clamp(2.5rem,4vw,3.75rem)] font-medium leading-[1.02] tracking-[-0.035em] text-[#151311] text-balance">
              Welcome to a World of Luxury
            </h1>
          </div>
          <div className="max-w-[58ch] space-y-5 text-pretty text-[16px] leading-[1.7] text-[#6f6962] lg:col-span-6">
            <p>
              The story of Furnituno began with a vision to redefine how Indian homes experience luxury. Inspired by global design trends and driven by a passion for interiors, ID Harsh Kharadi embarked on a journey to bring world‑class furniture to Indian spaces. Rooted in Anand, Gujarat, this mission bridges international elegance with the rich tradition of Indian craftsmanship.
            </p>
            <p>
              For over four decades, our parent brand Maruti Furniture has set the standard for precision and detail. Today, Furnituno builds on that legacy—uniting age‑old artisanal skills with cutting‑edge global design.
            </p>
          </div>
        </div>

        <ImageReveal
          src={HERO_ASSETS.workshopHero}
          alt="Furnituno workshop and artisans"
          immediate
          containerClassName="rounded-[22px]"
          className="w-full h-[320px] sm:h-[460px] lg:h-[540px] object-cover"
        />
      </div>

      {/* Brand Story: From Vision to Perfection */}
      <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6">
          <ImageReveal
            src={HERO_ASSETS.storyHands}
            alt="Artisanal tailoring and furniture craft"
            containerClassName="rounded-[22px]"
            className="w-full h-[360px] lg:h-[440px] object-cover"
          />
        </div>

        <div className="lg:col-span-6 space-y-5">
          <p className="eyebrow font-label text-[13px] text-[#6f6962]">Our story</p>
          <h2 className="font-heading text-[32px] md:text-[40px] font-normal leading-[1.12] tracking-[-0.02em] text-[#151311]">
            From Vision to Perfection
          </h2>
          <div className="space-y-4 text-[15px] leading-[1.65] text-[#6f6962]">
            <p>
              Transforming Indian living spaces with luxurious furniture, blending international elegance and bespoke Indian designs. At Furnituno, we are committed to redefining the way homes in India are furnished, offering a seamless fusion of global sophistication and personalized Indian aesthetics. Founded in 2020 by the innovative and charismatic ID Harsh Kharadi, Furnituno is the vision of a leader who lives and breathes quality, comfort, and design.
            </p>
            <p>
              A creative powerhouse and meticulous perfectionist, he personally oversees every detail—from global imports to customized excellence—driving Furnituno to set new standards in luxury furniture.
            </p>
            <p>
              Our journey is built on a legacy of craftsmanship and innovation. As a proud venture of Maruti Furniture, established in 1981, a trusted name with decades of expertise in delivering premium furniture, Furnituno, the sister brand of Maruti Furniture, marks a new chapter by focusing exclusively on bespoke and imported luxury furniture while continuing the tradition of excellence.
            </p>
          </div>
        </div>
      </Reveal>

      {/* Key Legacy Stats */}
      <Reveal className="grid grid-cols-2 lg:grid-cols-4 gap-8 border-t border-b border-black/10 py-10">
        <div>
          <p className="font-heading text-[36px] md:text-[42px] font-normal text-[#151311]">1981</p>
          <p className="text-[14px] text-[#6f6962]">Maruti Furniture heritage</p>
        </div>
        <div>
          <p className="font-heading text-[36px] md:text-[42px] font-normal text-[#151311]">2020</p>
          <p className="text-[14px] text-[#6f6962]">Furnituno founded by ID Harsh Kharadi</p>
        </div>
        <div>
          <p className="font-heading text-[36px] md:text-[42px] font-normal text-[#151311]">15+ yrs</p>
          <p className="text-[14px] text-[#6f6962]">Bespoke design &amp; manufacturing</p>
        </div>
        <div>
          <p className="font-heading text-[36px] md:text-[42px] font-normal text-[#151311]">5 Countries</p>
          <p className="text-[14px] text-[#6f6962]">Italy, Turkey, Bali, Vietnam &amp; China</p>
        </div>
      </Reveal>

      {/* International Sourcing & Indian Craftsmanship */}
      <Reveal className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="rounded-[20px] bg-[#f4f2ef] p-8 md:p-10 space-y-4">
          <h2 className="font-heading text-[28px] font-normal text-[#151311]">
            International Sourcing
          </h2>
          <p className="text-[15px] leading-[1.65] text-[#6f6962]">
            At Furnituno, our international presence enables us to bring the finest furniture from across the world directly to your home. We collaborate with top manufacturers from regions renowned for their craftsmanship, including Italy, Bali, Vietnam, Turkey, and China. Whether it’s a part-load or full container load, we handle every aspect of the import process to ensure seamless delivery.
          </p>
          <p className="text-[15px] leading-[1.65] text-[#6f6962]">
            In addition to our curated selections, we offer custom-made furniture sourced from global manufacturers and crafted directly in their factories. These bespoke pieces are crafted to your unique specifications, blending international elegance with personalized designs. Through our network of trusted global manufacturers, we bring you furniture that reflects the latest international trends while meeting your individual style preferences.
          </p>
        </div>

        <div className="rounded-[20px] bg-[#f4f2ef] p-8 md:p-10 space-y-4">
          <h2 className="font-heading text-[28px] font-normal text-[#151311]">
            Rooted in Indian Craftsmanship
          </h2>
          <p className="text-[15px] leading-[1.65] text-[#6f6962]">
            Every piece is a tribute to India’s rich heritage of craftsmanship. Our artisans blend age-old techniques with contemporary design sensibilities, bringing to life furniture that is both timeless and distinct. From intricate detailing to flawless finishes, each creation showcases the precision and pride of skilled Indian hands.
          </p>
          <p className="text-[15px] leading-[1.65] text-[#6f6962]">
            With a focus on quality materials, sustainable practices, and artistic integrity, our Indian-made pieces not only elevate living spaces but also honor the deep-rooted traditions of design and craftsmanship that define our culture.
          </p>
        </div>
      </Reveal>

      {/* Testimonials */}
      <Reveal className="space-y-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="eyebrow font-label text-[13px] text-[#6f6962] mb-1.5">testimonials</p>
            <h2 className="font-heading text-[32px] md:text-[38px] font-normal text-[#151311]">
              What Clients Say About Us
            </h2>
          </div>
          <Link
            href="/our-projects"
            className="brand-button inline-flex h-10 items-center rounded-full px-5 text-[14px] font-medium shrink-0"
          >
            More Reviews
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.author}
              className="rounded-[20px] border border-black/10 bg-white p-7 md:p-8 flex flex-col justify-between gap-6"
            >
              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-[10px] bg-[#f4f2ef] flex items-center justify-center text-[var(--color-brand-terracotta)]">
                    <QuoteIcon className="w-5 h-5" />
                  </div>
                  <div className="flex items-center gap-1 text-[var(--color-brand-terracotta)]">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <StarIcon key={i} className="w-3.5 h-3.5" />
                    ))}
                  </div>
                </div>
                <p className="text-[15px] leading-[1.65] text-[#151311]">{t.quote}</p>
              </div>
              <div>
                <p className="text-[15px] font-medium text-[#151311]">{t.author}</p>
                <p className="text-[13px] text-[#6f6962]">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </Reveal>

      {/* Why Choose Furnituno? */}
      <div className="space-y-8">
        <div>
          <p className="eyebrow font-label text-[13px] text-[#6f6962] mb-1.5">Why Us</p>
          <h2 className="font-heading text-[32px] md:text-[38px] font-normal text-[#151311]">
            Why Choose Furnituno?
          </h2>
        </div>

        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {WHY_US_BENEFITS.map((b, i) => (
            <StaggerItem
              key={b.title}
              className="rounded-[18px] bg-[#f4f2ef] p-6 space-y-3"
            >
              <div className="w-10 h-10 rounded-[10px] bg-white flex items-center justify-center text-[var(--color-brand-terracotta)]">
                <ServiceGlyph
                  type={i % 2 === 0 ? "bespoke" : "sourcing"}
                  className="w-5 h-5"
                />
              </div>
              <h3 className="font-heading text-[17px] font-normal text-[#151311]">
                {b.title}
              </h3>
              <p className="text-[13px] leading-[1.6] text-[#6f6962]">
                {b.description}
              </p>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>

      {/* Partnering with Global Icons */}
      <div className="border-t border-b border-black/10 py-10 space-y-5">
        <p className="eyebrow font-label text-[13px] text-[#6f6962]">Partnering with Global Icons</p>
        <div className="flex flex-wrap items-center justify-between gap-4">
          {ABOUT_PARTNERS.map((partner) => (
            <span
              key={partner}
              className="font-heading text-[16px] md:text-[18px] text-[#151311]/75"
            >
              {partner}
            </span>
          ))}
        </div>
      </div>



    
    </div>
  );
}
