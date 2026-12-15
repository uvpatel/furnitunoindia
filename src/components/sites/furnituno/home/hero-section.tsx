"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { HERO_ASSETS, PRODUCTS } from "@/lib/furnituno-data";
import { EASE_OUT } from "@/components/animations/motion-tokens";
import { ArrowUpRightIcon } from "../icons";

/* ---------- Magnetic CTA ---------- */
function MagneticLink({
  href,
  children,
  disabled,
}: {
  href: string;
  children: React.ReactNode;
  disabled?: boolean;
}) {
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 18 });
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 18 });

  return (
    <motion.div
      style={disabled ? undefined : { x, y }}
      className="inline-block"
      onMouseMove={(e) => {
        if (disabled) return;
        const r = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * 0.25);
        y.set((e.clientY - (r.top + r.height / 2)) * 0.25);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      <Link
        href={href}
        className="brand-button font-body group inline-flex h-[46px] items-center gap-2.5 rounded-full px-6 text-[14px] font-medium"
      >
        {children}
      </Link>
    </motion.div>
  );
}

/* ---------- Hotspots (edit copy/positions to match your real product) ---------- */
const HOTSPOTS = [
  { id: "back", x: "62%", y: "26%", title: "Sculpted back", text: "Hand-finished curved frame." },
  { id: "seat", x: "42%", y: "58%", title: "Deep seat", text: "Layered foam for lasting comfort." },
  { id: "legs", x: "70%", y: "86%", title: "Custom finish", text: "Choose your wood and fabric.", link: true },
];

export function HeroSection() {
  const sofa = PRODUCTS.find((p) => p.slug === "the-57-sofa") ?? PRODUCTS[0];
  const chair = PRODUCTS.find((p) => p.slug === "eden-rock") ?? PRODUCTS[1];
  const reduceMotion = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);

  const [hoveredCard, setHoveredCard] = useState<string | null>(null);
  const [activeSpot, setActiveSpot] = useState<string | null>(null);

  /* Scroll parallax (unchanged) */
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const pendantsScrollY = useTransform(scrollYProgress, [0, 1], [0, -18]);
  const chairScrollY = useTransform(scrollYProgress, [0, 1], [0, -32]);

  /* Cursor tracking */
  const mx = useMotionValue(0); // -0.5 .. 0.5
  const my = useMotionValue(0);
  const px = useMotionValue(0); // pixels, for spotlight
  const py = useMotionValue(0);
  const spotlightOpacity = useSpring(useMotionValue(0), { stiffness: 120, damping: 20 });

  const smx = useSpring(mx, { stiffness: 70, damping: 18 });
  const smy = useSpring(my, { stiffness: 70, damping: 18 });

  const chairX = useTransform(smx, (v) => v * -26);
  const chairY = useTransform([chairScrollY, smy], ([s, m]: number[]) => s + m * -16);
  const pendantsX = useTransform(smx, (v) => v * 18);
  const pendantsY = useTransform([pendantsScrollY, smy], ([s, m]: number[]) => s + m * 10);

  const spotlight = useMotionTemplate`radial-gradient(520px circle at ${px}px ${py}px, rgba(255,255,255,0.75), transparent 60%)`;

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduceMotion) return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set(e.clientX - r.left);
    py.set(e.clientY - r.top);
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
    spotlightOpacity.set(1);
  };

  const handleLeave = () => {
    mx.set(0);
    my.set(0);
    spotlightOpacity.set(0);
  };

  const headline = "Bespoke Design Studio".split(" ");

  return (
    <section ref={heroRef} className="bp-hero-shell pt-1">
      <div
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        className="relative overflow-hidden rounded-[24px] bg-[#f4f2ef] px-6 pt-12 pb-10 md:px-16 md:pt-16 md:pb-16 lg:min-h-[756px] lg:flex lg:items-center"
      >
        {/* Cursor spotlight */}
        {!reduceMotion && (
          <motion.div
            aria-hidden
            style={{ background: spotlight, opacity: spotlightOpacity }}
            className="pointer-events-none absolute inset-0 hidden lg:block"
          />
        )}

        {/* Left Content Column */}
        <div className="relative z-10 max-w-[560px] space-y-6">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: reduceMotion ? 0.18 : 0.36, ease: EASE_OUT }}
            className="eyebrow font-label text-[18px] font-medium tracking-[0.01em] text-[#6f6962]"
          >
            Modern Family House
          </motion.p>

          <h1 className="font-heading text-[clamp(3rem,8vw,7rem)] font-medium leading-[1.05] tracking-[-0.03em] text-[#151311]">
            {headline.map((word, i) => (
              <span key={word + i} className="inline-block overflow-hidden align-bottom pb-[0.08em] mr-[0.22em]">
                <motion.span
                  className="inline-block"
                  initial={reduceMotion ? { opacity: 0 } : { y: "105%" }}
                  animate={reduceMotion ? { opacity: 1 } : { y: 0 }}
                  transition={{
                    duration: reduceMotion ? 0.2 : 0.6,
                    delay: reduceMotion ? 0 : 0.05 + i * 0.1,
                    ease: EASE_OUT,
                  }}
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
            animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
            transition={{
              duration: reduceMotion ? 0.2 : 0.48,
              delay: reduceMotion ? 0 : 0.2,
              ease: EASE_OUT,
            }}
            className="font-body text-[20px] font-normal leading-[1.6] text-[#6f6962] max-w-[440px]"
          >
            Blending bespoke Indian artistry with world-class designs — tailored furniture for homes, hotels, and commercial spaces.
          </motion.p>

          <motion.div
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
            animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
            transition={{
              duration: reduceMotion ? 0.2 : 0.44,
              delay: reduceMotion ? 0 : 0.28,
              ease: EASE_OUT,
            }}
            className="pt-1"
          >
            <MagneticLink href="/collections" disabled={!!reduceMotion}>
              <span>Discover More</span>
              <ArrowUpRightIcon className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </MagneticLink>
          </motion.div>

          {/* Floating Hero Product Cards */}
          <div className="pt-8 grid grid-cols-1 sm:grid-cols-2 gap-3.5 max-w-[490px]">
            {[
              { item: chair, tag: "Bespoke", delay: 0.34 },
              { item: sofa, tag: "Custom", delay: 0.4 },
            ].map(({ item, tag, delay }) => (
              <motion.div
                key={item.slug}
                initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
                animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
                transition={{
                  duration: reduceMotion ? 0.2 : 0.45,
                  delay: reduceMotion ? 0 : delay,
                  ease: EASE_OUT,
                }}
                onMouseEnter={() => setHoveredCard(item.slug)}
                onMouseLeave={() => setHoveredCard(null)}
                onFocus={() => setHoveredCard(item.slug)}
                onBlur={() => setHoveredCard(null)}
              >
             
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right Layered Visuals */}
        <motion.div
          initial={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
          animate={reduceMotion ? { opacity: 1 } : { opacity: 1, scale: 1 }}
          transition={{ duration: reduceMotion ? 0.2 : 0.65, ease: EASE_OUT }}
          className="relative mt-10 lg:mt-0 lg:absolute lg:inset-y-0 lg:right-0 lg:w-[54%] flex flex-col items-center justify-end select-none pointer-events-none"
        >
          {/* Pendants: cursor parallax + swing on hover */}
          <motion.div
            style={reduceMotion ? undefined : { x: pendantsX, y: pendantsY }}
            className="pointer-events-auto w-[170px] sm:w-[210px] lg:w-[235px] lg:absolute lg:top-0 lg:left-[30%]"
          >
            <motion.img
              src={HERO_ASSETS.pendants}
              alt="Suspended dome pendant lamps"
              draggable={false}
              style={{ transformOrigin: "50% 0%" }}
              whileHover={reduceMotion ? undefined : { rotate: [0, 5, -4, 2.5, -1.2, 0] }}
              transition={{ duration: 1.8, ease: "easeInOut" }}
              className="w-full object-contain cursor-pointer"
            />
          </motion.div>

          {/* Chair + hotspots */}
          <motion.div
            style={reduceMotion ? undefined : { x: chairX, y: chairY }}
            className="relative w-[320px] sm:w-[420px] lg:w-[495px] lg:mr-8 lg:mb-2"
          >
            <motion.div
              animate={{ scale: hoveredCard === chair.slug && !reduceMotion ? 1.035 : 1 }}
              transition={{ type: "spring", stiffness: 180, damping: 20 }}
              className="relative"
            >
              <img
                src={HERO_ASSETS.chair}
                alt="Sculpted upholstered lounge chair"
                draggable={false}
                className="w-full object-contain"
              />

              {HOTSPOTS.map((spot) => {
                const open = activeSpot === spot.id;
                return (
                  <div
                    key={spot.id}
                    className="pointer-events-auto absolute"
                    style={{ left: spot.x, top: spot.y }}
                    onMouseEnter={() => setActiveSpot(spot.id)}
                    onMouseLeave={() => setActiveSpot(null)}
                  >
                    <button
                      type="button"
                      aria-label={spot.title}
                      aria-expanded={open}
                      onClick={() => setActiveSpot(open ? null : spot.id)}
                      onFocus={() => setActiveSpot(spot.id)}
                      onBlur={() => setActiveSpot(null)}
                      className="relative -translate-x-1/2 -translate-y-1/2 flex h-6 w-6 items-center justify-center rounded-full"
                    >
                      {!reduceMotion && (
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--color-brand-terracotta)] opacity-40" />
                      )}
                      <span
                        className={`relative h-3.5 w-3.5 rounded-full border-2 border-white bg-[var(--color-brand-terracotta)] shadow-md transition-transform duration-200 ${
                          open ? "scale-125" : ""
                        }`}
                      />
                    </button>

                    <AnimatePresence>
                      {open && (
                        <motion.div
                          role="tooltip"
                          initial={{ opacity: 0, y: 6, x: "-50%" }}
                          animate={{ opacity: 1, y: 0, x: "-50%" }}
                          exit={{ opacity: 0, y: 4, x: "-50%" }}
                          transition={{ duration: 0.18, ease: EASE_OUT }}
                          className="absolute left-0 top-full z-20 mt-2 w-[190px] rounded-[14px] bg-white p-3 shadow-[0_12px_32px_rgba(21,19,17,0.14)]"
                        >
                          <p className="font-heading text-[14px] text-[#151311]">{spot.title}</p>
                          <p className="font-body pt-0.5 text-[12.5px] leading-snug text-[#6f6962]">{spot.text}</p>
                          {spot.link && (
                            <Link
                              href={`/products/${chair.slug}`}
                              className="font-label mt-2 inline-flex items-center gap-1 text-[12.5px] font-medium text-[var(--color-brand-terracotta)]"
                            >
                              View {chair.name}
                              <ArrowUpRightIcon className="h-3 w-3" />
                            </Link>
                          )}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}