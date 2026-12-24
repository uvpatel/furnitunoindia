
'use client'

import Image from 'next/image'
import { motion, useReducedMotion } from 'motion/react'
import { DecorativeBackground } from '@/components/ui/decorative-background'

const sections = [
  {
    number: '01',
    eyebrow: 'ROOTED IN HERITAGE',
    title: 'Rooted in Indian Craftsmanship',
    accent: 'Made with heritage. Designed for today.',
    description: [
      'Every piece is a tribute to India’s rich heritage of craftsmanship. Our artisans blend age-old techniques with contemporary design sensibilities, bringing to life furniture that is both timeless and distinct. From intricate detailing to flawless finishes, each creation showcases the precision and pride of skilled Indian hands.',
      'With a focus on quality materials, sustainable practices, and artistic integrity, our Indian-made pieces not only elevate living spaces but also honor the deep-rooted traditions of design and craftsmanship that define our culture.',
    ],
    image:
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85',
    imageAlt: 'Warm handcrafted furniture and refined Indian-inspired interior',
    imageLabel: 'The beauty of craftsmanship',
    imageLocation: 'MADE WITH PURPOSE',
    reverse: false,
  },
  {
    number: '02',
    eyebrow: 'BEYOND BOUNDARIES',
    title: 'International Sourcing',
    accent: 'From the world, to your home.',
    description: [
      'At Furnituno, our international presence enables us to bring the finest furniture from across the world directly to your home. We collaborate with top manufacturers from regions renowned for their craftsmanship, including Italy, Bali, Vietnam, Turkey, and China. Whether it’s a part-load or full container load, we handle every aspect of the import process to ensure seamless delivery.',
      'In addition to our curated selections, we offer custom-made furniture sourced from global manufacturers and crafted directly in their factories. These bespoke pieces are crafted to your unique specifications, blending international elegance with personalized designs. Through our network of trusted global manufacturers, we bring you furniture that reflects the latest international trends while meeting your individual style preferences.',
    ],
    image:
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=85',
    imageAlt: 'Contemporary luxury furniture and international interior design',
    imageLabel: 'A world of possibilities',
    imageLocation: 'GLOBAL DESIGN',
    reverse: true,
  },
]

const reveal = {
  hidden: { opacity: 0, y: 45 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.9,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
}

export default function CraftsmanshipSection() {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section className="relative isolate overflow-hidden py-20 md:py-28">
      <DecorativeBackground variant="editorial-left" />

      {/* Subtle background decoration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-1/4 h-[420px] w-[420px] rounded-full bg-[#B9A68B]/[0.06] blur-[110px]"
      />

      <div className="bp-container relative">

        {/* Section introduction */}
        <motion.div
          initial={shouldReduceMotion ? false : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          variants={reveal}
          className="mb-16 max-w-[680px] md:mb-24"
        >
          <div className="mb-5 flex items-center gap-3">
            <span className="h-px w-9 bg-[#9A8061] dark:bg-[#b89d7d]" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#8B7355] dark:text-[#b89d7d]">
              Our Philosophy
            </span>
          </div>

          <h2 className="font-heading text-[clamp(34px,5vw,58px)] font-normal leading-[1.08] tracking-[-0.035em] text-[#151311] dark:text-[#f4efe8]">
            A world of design,
            <br />
            <span className="text-[#A56247]">
              rooted in craftsmanship.
            </span>
          </h2>

          <p className="mt-6 max-w-[530px] text-[14px] leading-[1.9] text-[#6f6962] dark:text-[#a89f95] md:text-[15px]">
            Bringing together the finest global inspirations and the
            timeless artistry of Indian craftsmanship to create
            furniture that tells a story.
          </p>
        </motion.div>

        {/* Editorial content rows */}
        <div className="space-y-20 md:space-y-32">
          {sections.map((section) => (
            <motion.article
              key={section.number}
              initial={shouldReduceMotion ? false : 'hidden'}
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={reveal}
              className={`grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-20 ${
                section.reverse ? 'lg:[&>*:first-child]:order-2' : ''
              }`}
            >

              {/* Image */}
              <div className="group relative">

                {/* Image frame */}
                <div className="relative aspect-[5/4] overflow-hidden rounded-md bg-[#e9e4dc] dark:bg-[#24201c] md:aspect-[1.15/1]">

                  <Image
                    src={section.image}
                    alt={section.imageAlt}
                    fill
                    quality={80}
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.055]"
                  />

                  {/* Image overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-80" />

                  {/* Image number */}
                  <div className="absolute left-6 top-6 flex h-11 w-11 items-center justify-center rounded-full border border-white/50 text-[12px] font-medium text-white backdrop-blur-sm md:left-8 md:top-8">
                    {section.number}
                  </div>

                  {/* Image caption */}
                  <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between gap-4 md:bottom-8 md:left-8 md:right-8">
                    <span className="font-heading text-[19px]  text-white md:text-[24px]">
                      {section.imageLabel}
                    </span>

                    <span className="shrink-0 text-[9px] font-medium tracking-[0.18em] text-white/80">
                      {section.imageLocation}
                    </span>
                  </div>
                </div>

                {/* Decorative corner */}
                <div className="pointer-events-none absolute -bottom-3 -right-3 -z-10 h-28 w-28 border-b border-r border-[#B7A58D]/50" />
              </div>

              {/* Content */}
              <div className="relative flex flex-col justify-center lg:py-8">

                {/* Eyebrow */}
               
                {/* Heading */}
                <h3 className="max-w-[520px] font-heading text-[clamp(30px,3.6vw,46px)] font-normal leading-[1.12] tracking-[-0.035em] text-[#151311] dark:text-[#f4efe8]">
                  {section.title}
                </h3>

                {/* Accent text */}
                <p className="mt-4 font-heading text-[17px]  text-[#A56247] md:text-[19px]">
                  {section.accent}
                </p>

                {/* Divider */}
                <div className="my-7 h-px w-full max-w-[420px] bg-[#DCD5CA] dark:bg-white/12" />

                {/* Description */}
                <div className="max-w-[560px] space-y-5">
                  {section.description.map((paragraph, paragraphIndex) => (
                    <motion.p
                      key={paragraphIndex}
                      initial={shouldReduceMotion ? false : { opacity: 0, y: 15 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.7,
                        delay: paragraphIndex * 0.12,
                      }}
                      className="text-[14px] leading-[1.9] text-[#6f6962] dark:text-[#a89f95] md:text-[15px]"
                    >
                      {paragraph}
                    </motion.p>
                  ))}
                </div>

                {/* Bottom decorative line */}
                <div className="mt-9 flex items-center gap-3">
                  <span className="h-[3px] w-8 bg-[#9A8061] dark:bg-[#b89d7d]" />
                  <span className="h-px w-14 bg-[#DCD5CA] dark:bg-white/12" />
                </div>
              </div>
            </motion.article>
          ))}
        </div>

      </div>
    </section>
  )
}
