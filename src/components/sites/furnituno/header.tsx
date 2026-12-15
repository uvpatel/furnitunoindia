
"use client";

import React, { useMemo, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";

import { BRAND, CATEGORIES, PRODUCTS } from "@/lib/furnituno-data";
import { DURATION, EASE_OUT } from "@/components/animations/motion-tokens";
import { useStore } from "./store-provider";

import {
  ArrowRightIcon,
  BagIcon,
  CloseIcon,
  HeartIcon,
  MenuIcon,
  SearchIcon,
  UserIcon,
} from "./icons";

type SiteHeaderProps = {
  variant?: "centered" | "standard";
};

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us" },
  { label: "Collections", href: "/collections" },
  { label: "Our Projects", href: "/our-projects" },
  { label: "Blog Page", href: "/blog-page" },
  { label: "Contacts", href: "/contacts" },
];

const CATEGORY_MENU_GROUPS = [
  {
    label: "Lounge & Living",
    categories: [
      { slug: "sofa", label: "Sofas" },
      { slug: "consoles", label: "Console" },
      { slug: "loungers", label: "Lounger" },
      { slug: "puffy", label: "Ottoman & Puffy" },
      { slug: "recliners", label: "Recliners" },
      { slug: "book-shelves", label: "Book Shelves" },
    ],
  },
  {
    label: "Tables & Chairs",
    categories: [
      { slug: "armchairs", label: "Armchair" },
      { slug: "dining", label: "Dining" },
      { slug: "chairs", label: "Chair" },
      { slug: "bar-chair", label: "Bar Chair" },
      { slug: "coffee-tables", label: "Coffee Table" },
      { slug: "rocking-chairs", label: "Rocking Chair" },
    ],
  },
  {
    label: "Bedroom Furniture",
    categories: [
      { slug: "beds", label: "Bed" },
      { slug: "kids", label: "Kids" },
      { slug: "sofa-cum-bed", label: "Sofa Cum Bed" },
      { slug: "bench", label: "Bench" },
      { slug: "lamps", label: "Lamps" },
    ],
  },
] as const;

function getCategoryRoute(slug: string) {
  const category = CATEGORIES.find((item) => item.slug === slug);

  if (!category) {
    throw new Error(`Navbar category "${slug}" is missing from CATEGORIES.`);
  }

  return category.route;
}

export function SiteHeader({
  variant = "centered",
}: SiteHeaderProps) {
  const pathname = usePathname();
  const router = useRouter();
  const reduceMotion = useReducedMotion();

  const { bag, wishlist, setBagOpen } = useStore();

  const [query, setQuery] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [prevPathname, setPrevPathname] = useState(pathname);

  const searchWrapRef = useRef<HTMLDivElement>(null);
  const megaMenuRef = useRef<HTMLDivElement>(null);

  // Reset open menus when the route changes.
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setMobileMenuOpen(false);
    setMegaOpen(false);
    setSearchFocused(false);
  }

  const bagCount = bag.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();

    if (!q) return [];

    return PRODUCTS.filter(
      (product) =>
        product.name.toLowerCase().includes(q) ||
        product.category.toLowerCase().includes(q)
    ).slice(0, 5);
  }, [query]);

  // Scroll backdrop.
  React.useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };

    onScroll();

    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Outside click and Escape handling.
  React.useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;

      if (
        searchWrapRef.current &&
        !searchWrapRef.current.contains(target)
      ) {
        setSearchFocused(false);
      }

      if (
        megaMenuRef.current &&
        !megaMenuRef.current.contains(target)
      ) {
        setMegaOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMegaOpen(false);
        setSearchFocused(false);
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  // Lock background scroll while mobile drawer is open.
  React.useEffect(() => {
    if (!mobileMenuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [mobileMenuOpen]);

  const handleSearchSubmit = (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    const value = query.trim();

    if (!value) return;

    setSearchFocused(false);
    setMobileMenuOpen(false);

    router.push(`/collections?q=${encodeURIComponent(value)}`);
  };

  const activeNavClass =
    "font-medium text-[var(--color-brand-terracotta)]";

  const inactiveNavClass =
    "text-[var(--color-text-primary)]";

  const headerGridClass =
    variant === "centered"
      ? "grid-cols-[1fr_auto_1fr] grid-rows-[64px_48px] lg:h-[112px]"
      : "grid-cols-[1fr_auto_1fr] grid-rows-[76px] h-[76px]";

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full border-b backdrop-blur-md transition-[background-color,border-color,box-shadow] duration-250 ${
          scrolled
            ? "border-black/8 bg-white/95 shadow-[0_8px_28px_rgba(21,19,17,0.05)]"
            : "border-transparent bg-white/90"
        }`}
      >
        <div
          className={`bp-container grid items-center gap-4 ${
            variant === "centered"
              ? "h-[76px] grid-cols-[1fr_auto_1fr] lg:h-[112px] lg:grid-rows-[64px_48px]"
              : "h-[76px] grid-cols-[1fr_auto_1fr]"
          }`}
        >
          {/* Logo */}
          <Link
            href="/"
            aria-label="Furnituno Home"
            className={`inline-flex shrink-0 items-center transition-opacity duration-200 hover:opacity-80 ${
              variant === "centered"
                ? "col-start-2 row-start-1 justify-self-center"
                : "col-start-1 row-start-1 justify-self-start"
            }`}
          >
            <Image
              src="/images/logo.png"
              alt="Furnituno Logo"
              width={250}
              height={20}
              priority
              className={`block h-auto ${
                variant === "centered"
                  ? "w-[152px] sm:w-[190px] md:w-[204px] lg:w-[228px] xl:w-[250px]"
                  : "w-[156px] sm:w-[190px] md:w-[200px] lg:w-[196px] xl:w-[220px]"
              }`}
            />
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Main navigation"
            onMouseLeave={() => setMegaOpen(false)}
            className={`hidden items-center justify-center gap-7 lg:flex ${
              variant === "centered"
                ? "col-span-3 col-start-1 row-start-2"
                : "col-start-2 row-start-1"
            }`}
          >
            {NAV_LINKS.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              if (item.href === "/collections") {
                return (
                  <div
                    key={item.href}
                    ref={megaMenuRef}
                    className="relative"
                    onMouseEnter={() => setMegaOpen(true)}
                    onFocus={() => setMegaOpen(true)}
                    onBlur={(event) => {
                      if (
                        !(event.relatedTarget instanceof Node) ||
                        !event.currentTarget.contains(event.relatedTarget)
                      ) {
                        setMegaOpen(false);
                      }
                    }}
                  >
                    <Link
                      href={item.href}
                      aria-haspopup="true"
                      aria-expanded={megaOpen}
                      className={`relative whitespace-nowrap py-1 text-[14px] leading-none no-underline transition-colors ${
                        active ? activeNavClass : inactiveNavClass
                      }`}
                    >
                      {item.label}

                      {active && (
                        <motion.span
                          layoutId={
                            reduceMotion
                              ? undefined
                              : "header-active-nav"
                          }
                          transition={{
                            duration: DURATION.fast,
                            ease: EASE_OUT,
                          }}
                          className="absolute -bottom-1 left-0 right-0 h-[2px] rounded-full bg-[var(--color-brand-terracotta)]"
                        />
                      )}
                    </Link>

                    {/* Collections Mega Menu */}
                    <AnimatePresence>
                      {megaOpen && (
                        <motion.div
                          initial={
                            reduceMotion
                              ? { opacity: 0 }
                              : { opacity: 0, y: -6, scale: 0.985 }
                          }
                          animate={
                            reduceMotion
                              ? { opacity: 1 }
                              : { opacity: 1, y: 0, scale: 1 }
                          }
                          exit={
                            reduceMotion
                              ? { opacity: 0 }
                              : { opacity: 0, y: -4, scale: 0.985 }
                          }
                          transition={{
                            duration: DURATION.fast,
                            ease: EASE_OUT,
                          }}
                          style={{ transformOrigin: "top center" }}
                          className="absolute left-1/2 top-full z-50 w-[min(960px,calc(100vw-2rem))] -translate-x-1/2 pt-4"
                        >
                          <div className="grid grid-cols-3 gap-8 rounded-[20px] border border-black/10 bg-white p-8 shadow-[0_24px_64px_rgba(21,19,17,0.12)]">
                            {CATEGORY_MENU_GROUPS.map((group) => (
                              <div key={group.label}>
                                <p className="mb-4 font-heading text-[22px] font-medium tracking-[-0.02em] text-[var(--color-text-primary)]">
                                  {group.label}
                                </p>

                                <ul className="space-y-1">
                                  {group.categories.map((category) => {
                                    const route = getCategoryRoute(
                                      category.slug
                                    );
                                    const isCurrent = pathname === route;

                                    return (
                                      <li key={category.slug}>
                                        <Link
                                          href={route}
                                          onClick={() => setMegaOpen(false)}
                                          className={`inline-flex min-h-9 items-center text-[17px] leading-6 no-underline transition-colors ${
                                            isCurrent
                                              ? activeNavClass
                                              : inactiveNavClass
                                          }`}
                                        >
                                          {category.label}
                                        </Link>
                                      </li>
                                    );
                                  })}
                                </ul>
                              </div>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative whitespace-nowrap py-1 text-[14px] leading-none no-underline transition-colors ${
                    active ? activeNavClass : inactiveNavClass
                  }`}
                >
                  {item.label}

                  {active && (
                    <motion.span
                      layoutId={
                        reduceMotion
                          ? undefined
                          : "header-active-nav"
                      }
                      transition={{
                        duration: DURATION.fast,
                        ease: EASE_OUT,
                      }}
                      className="absolute -bottom-1 left-0 right-0 h-[2px] rounded-full bg-[var(--color-brand-terracotta)]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Controls */}
          <div
            className={`flex items-center gap-3.5 ${
              variant === "centered"
                ? "col-start-3 row-start-1 justify-self-end"
                : "col-start-3 row-start-1 justify-self-end"
            }`}
          >
            {/* Desktop Search */}
            <div
              ref={searchWrapRef}
              className="relative hidden md:block"
            >
              <form
                onSubmit={handleSearchSubmit}
                className="brand-input flex h-[40px] w-[220px] items-center gap-2 rounded-full bg-[#f4f2ef] px-4 focus-within:bg-white"
              >
                <SearchIcon className="h-4 w-4 shrink-0 text-[#6f6962]" />

                <input
                  type="search"
                  value={query}
                  onFocus={() => setSearchFocused(true)}
                  onChange={(event) => {
                    setQuery(event.target.value);
                    setSearchFocused(true);
                  }}
                  placeholder="Search furniture"
                  aria-label="Search furniture"
                  className="w-full bg-transparent text-[14px] text-[var(--color-text-primary)] placeholder:text-[var(--color-text-secondary)] focus:outline-none"
                />
              </form>

              {/* Search Suggestions */}
              <AnimatePresence>
                {searchFocused && query.trim().length > 0 && (
                  <motion.div
                    initial={
                      reduceMotion
                        ? { opacity: 0 }
                        : { opacity: 0, y: -4, scale: 0.96 }
                    }
                    animate={
                      reduceMotion
                        ? { opacity: 1 }
                        : { opacity: 1, y: 0, scale: 1 }
                    }
                    exit={
                      reduceMotion
                        ? { opacity: 0 }
                        : { opacity: 0, y: -4, scale: 0.97 }
                    }
                    transition={{
                      duration: DURATION.fast,
                      ease: EASE_OUT,
                    }}
                    style={{ transformOrigin: "top right" }}
                    className="absolute right-0 top-[48px] z-50 w-[340px] rounded-[20px] border border-black/8 bg-white p-3 shadow-[0_24px_64px_rgba(21,19,17,0.14)]"
                  >
                    <p className="px-2 pb-2 text-[12px] text-[#6f6962]">
                      {searchResults.length > 0
                        ? `${searchResults.length} matching pieces`
                        : `No pieces matching "${query}"`}
                    </p>

                    <div className="space-y-1">
                      {searchResults.map((product) => (
                        <Link
                          key={product.slug}
                          href={`/products/${product.slug}`}
                          onClick={() => setSearchFocused(false)}
                          className="group flex items-center justify-between gap-3 rounded-xl p-2 no-underline transition-colors hover:bg-[#f4f2ef]"
                        >
                          <div className="flex min-w-0 items-center gap-3">
                            <Image
                              src={product.studioImage}
                              alt={product.name}
                              width={44}
                              height={44}
                              className="h-11 w-11 shrink-0 rounded-lg bg-[#f4f2ef] object-cover"
                            />

                            <div className="min-w-0">
                              <p className="truncate text-[14px] font-medium text-[var(--color-text-primary)]">
                                {product.name}
                              </p>
                              <p className="font-label text-[12px] text-[var(--color-text-secondary)]">
                                {product.category}
                              </p>
                            </div>
                          </div>

                          <span className="font-label shrink-0 text-[12px] font-medium text-[var(--color-brand-terracotta)]">
                            Bespoke
                          </span>
                        </Link>
                      ))}
                    </div>

                    <Link
                      href={`/collections?q=${encodeURIComponent(query.trim())}`}
                      onClick={() => setSearchFocused(false)}
                      className="group mt-2 flex items-center justify-between border-t border-black/8 px-2 pb-1 pt-2.5 text-[13px] font-medium text-[var(--color-text-primary)] no-underline"
                    >
                      <span>
                        See all results for &ldquo;{query.trim()}&rdquo;
                      </span>

                      <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </Link>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Wishlist */}
            <Link
              href="/wishlist"
              aria-label="Wishlist"
              className={`relative inline-flex h-8 w-8 items-center justify-center no-underline transition-transform duration-150 active:scale-95 ${
                pathname === "/wishlist"
                  ? "text-[var(--color-brand-terracotta)]"
                  : "text-[var(--color-text-primary)]"
              }`}
            >
              <HeartIcon className="h-[18px] w-[18px]" />

              <AnimatePresence mode="popLayout">
                {wishlist.length > 0 && (
                  <motion.span
                    key={wishlist.length}
                    initial={
                      reduceMotion
                        ? { opacity: 0 }
                        : { opacity: 0, scale: 0.75 }
                    }
                    animate={
                      reduceMotion
                        ? { opacity: 1 }
                        : { opacity: 1, scale: 1 }
                    }
                    exit={{ opacity: 0, scale: 0.75 }}
                    transition={{
                      duration: DURATION.fast,
                      ease: EASE_OUT,
                    }}
                    className="absolute -right-0.5 -top-0.5 flex h-[16px] min-w-[16px] items-center justify-center rounded-full bg-[var(--color-brand-terracotta)] px-1 text-[10px] font-medium text-white"
                  >
                    {wishlist.length}
                  </motion.span>
                )}
              </AnimatePresence>
            </Link>

            {/* Shopping Bag */}
            <button
              type="button"
              aria-label="Bag"
              onClick={() => setBagOpen(true)}
              className="relative inline-flex h-8 w-8 cursor-pointer items-center justify-center text-[var(--color-text-primary)] transition-transform duration-150 active:scale-95"
            >
              <BagIcon className="h-[18px] w-[18px]" />

              <AnimatePresence mode="popLayout">
                {bagCount > 0 && (
                  <motion.span
                    key={bagCount}
                    initial={
                      reduceMotion
                        ? { opacity: 0 }
                        : { opacity: 0, scale: 0.75 }
                    }
                    animate={
                      reduceMotion
                        ? { opacity: 1 }
                        : { opacity: 1, scale: 1 }
                    }
                    exit={{ opacity: 0, scale: 0.75 }}
                    transition={{
                      duration: DURATION.fast,
                      ease: EASE_OUT,
                    }}
                    className="absolute -right-0.5 -top-0.5 flex h-[16px] min-w-[16px] items-center justify-center rounded-full bg-[var(--color-brand-terracotta)] px-1 text-[10px] font-medium text-white"
                  >
                    {bagCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            {/* Account / Orders */}
            <Link
              href="/orders"
              aria-label="Your inquiries and orders"
              className={`hidden h-8 w-8 items-center justify-center no-underline transition-transform duration-150 active:scale-95 sm:inline-flex ${
                pathname === "/orders"
                  ? "text-[var(--color-brand-terracotta)]"
                  : "text-[var(--color-text-primary)]"
              }`}
            >
              <UserIcon className="h-[18px] w-[18px]" />
            </Link>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMobileMenuOpen((open) => !open)}
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#f4f2ef] text-[var(--color-text-primary)] transition-transform duration-150 active:scale-95 lg:hidden"
            >
              {mobileMenuOpen ? (
                <CloseIcon className="h-3.5 w-3.5" />
              ) : (
                <MenuIcon className="h-[18px] w-[18px]" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-navigation"
            initial={
              reduceMotion
                ? { opacity: 0 }
                : { opacity: 0, y: -12 }
            }
            animate={
              reduceMotion
                ? { opacity: 1 }
                : { opacity: 1, y: 0 }
            }
            exit={
              reduceMotion
                ? { opacity: 0 }
                : { opacity: 0, y: -12 }
            }
            transition={{
              duration: DURATION.ui,
              ease: EASE_OUT,
            }}
            className="fixed inset-x-0 bottom-0 top-[76px] z-40 overflow-y-auto bg-white px-5 py-6 lg:hidden"
          >
            {/* Mobile Search */}
            <form onSubmit={handleSearchSubmit} className="mb-6">
              <div className="brand-input flex h-11 items-center gap-2 rounded-full bg-[#f4f2ef] px-4 focus-within:bg-white">
                <SearchIcon className="h-4 w-4 text-[#6f6962]" />

                <input
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search furniture"
                  aria-label="Search furniture"
                  className="w-full bg-transparent text-[15px] text-[var(--color-text-primary)] placeholder:text-[var(--color-text-secondary)] focus:outline-none"
                />
              </div>
            </form>

            {/* Mobile Links */}
            <nav
              className="flex flex-col divide-y divide-black/8"
              aria-label="Mobile navigation"
            >
              {NAV_LINKS.map((item) => {
                const isActive =
                  pathname === item.href ||
                  (item.href !== "/" &&
                    pathname.startsWith(item.href));

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`group flex items-center justify-between py-4 font-body text-[20px] no-underline ${
                      isActive
                        ? activeNavClass
                        : inactiveNavClass
                    }`}
                  >
                    <span>{item.label}</span>

                    <ArrowRightIcon
                      className={`h-4 w-4 transition-[color,transform] duration-200 group-hover:translate-x-0.5 group-hover:text-[var(--color-brand-sage)] ${
                        isActive
                          ? "text-[var(--color-brand-terracotta)]"
                          : "text-[var(--color-text-secondary)]"
                      }`}
                    />
                  </Link>
                );
              })}
            </nav>

            {/* Brand Information */}
            <div className="mt-6 space-y-2 border-t border-black/10 pt-6 text-[14px] text-[#6f6962]">
              <p className="font-medium text-[#151311]">
                {BRAND.fullName}
              </p>

              <p>
                <a
                  href={BRAND.phoneHref}
                  className="no-underline"
                >
                  {BRAND.phone}
                </a>
              </p>

              <p>
                <a
                  href={BRAND.emailHref}
                  className="no-underline"
                >
                  {BRAND.email}
                </a>
              </p>

              <p>{BRAND.address}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
