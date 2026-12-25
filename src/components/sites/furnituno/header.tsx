
"use client";

import React, { useMemo, useRef, useState, ViewTransition } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";

import { BRAND, PRODUCTS } from "@/lib/furnituno-data";
import {
  ALL_MENU_CATEGORIES,
  getDefaultCategoryForPath,
} from "@/lib/category-data";
import { preloadCategoryPreviewImage } from "@/lib/assets/categories";
import { DURATION, EASE_OUT } from "@/components/animations/motion-tokens";
import {
  CategoryMenu,
  MobileCategoryMenu,
} from "@/components/navigation/category-menu";
import {
  ArrowUpRightIcon,
  ChevronDownIcon,
  InstagramIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  WhatsAppIcon,
  YouTubeIcon,
  type IconProps,
} from "@/components/icons";
import { AnimatedLogo } from "@/components/ui/animated-logo";
import { OptimizedImage } from "@/components/ui/optimized-image";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { useStore } from "./store-provider";

import {
  ArrowRightIcon,
  BagIcon,
  CloseIcon,
  HeartIcon,
  MenuIcon,
  SearchIcon,
} from "./icons";

const MOBILE_SOCIAL_ICONS: Record<string, React.ComponentType<IconProps>> = {
  Instagram: InstagramIcon,
  YouTube: YouTubeIcon,
  WhatsApp: WhatsAppIcon,
};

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
  const [mobileCollectionsOpen, setMobileCollectionsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [prevPathname, setPrevPathname] = useState(pathname);

  const searchWrapRef = useRef<HTMLDivElement>(null);
  const megaMenuRef = useRef<HTMLDivElement>(null);

  // Reset open menus when the route changes.
  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setMobileMenuOpen(false);
    setMobileCollectionsOpen(false);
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

  // Lock background scroll while mobile drawer is open, and close if viewport crosses to desktop.
  React.useEffect(() => {
    if (!mobileMenuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const desktopQuery = window.matchMedia("(min-width: 1024px)");
    const handleViewportChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setMobileMenuOpen(false);
      }
    };

    desktopQuery.addEventListener("change", handleViewportChange);

    return () => {
      document.body.style.overflow = previousOverflow;
      desktopQuery.removeEventListener("change", handleViewportChange);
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
    "text-[var(--color-brand-terracotta)]";

  const inactiveNavClass =
    "text-[var(--color-text-primary)]";

  const navLinkBaseClass =
    "inline-flex min-h-11 items-center justify-center whitespace-nowrap px-2 xl:px-4 text-[14px] leading-none no-underline transition-colors duration-150 hover:text-[var(--color-brand-terracotta)] focus-visible:text-[var(--color-brand-terracotta)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand-terracotta)]";

  return (
    <>
      <header
        style={{ viewTransitionName: "site-header" }}
        className={`sticky top-0 z-100 w-full border-b backdrop-blur-md transition-[background-color,border-color,box-shadow] duration-250 ${
          scrolled
            ? "border-black/8 dark:border-white/10 bg-white/95 dark:bg-[#151311]/92 shadow-[0_8px_28px_rgba(21,19,17,0.05)] dark:shadow-[0_8px_28px_rgba(0,0,0,0.45)]"
            : "border-transparent bg-white/90 dark:bg-[#151311]/88"
        }`}
      >
        <div
          className={`bp-container relative grid items-center gap-2 sm:gap-4 ${
            variant === "centered"
              ? "h-[76px] grid-cols-[1fr_auto_1fr] lg:h-[112px] lg:grid-rows-[64px_48px]"
              : "h-[76px] grid-cols-[auto_1fr_auto] sm:grid-cols-[1fr_auto_1fr]"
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
            <ViewTransition name="brand-logo" share="morph" default="none">
              <span className="inline-flex">
                <AnimatedLogo
                  decorative
                  showTopBar={false}
                  className={`block h-auto text-[#435152] dark:text-[#F4EFE8] transition-colors duration-200 ${
                    variant === "centered"
                      ? "w-[122px] sm:w-[190px] md:w-[204px] lg:w-[228px] xl:w-[250px]"
                      : "w-[132px] sm:w-[190px] md:w-[200px] lg:w-[196px] xl:w-[220px]"
                  }`}
                />
              </span>
            </ViewTransition>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Main navigation"
            onMouseLeave={() => setMegaOpen(false)}
            className={`hidden self-stretch items-center justify-center gap-2 lg:flex ${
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
                const warmDefaultPreview = () => {
                  preloadCategoryPreviewImage(
                    getDefaultCategoryForPath(pathname)
                  );
                };

                return (
                  <div
                    key={item.href}
                    ref={megaMenuRef}
                    className="flex h-full items-center"
                    onMouseEnter={() => {
                      warmDefaultPreview();
                      setMegaOpen(true);
                    }}
                    onMouseLeave={() => setMegaOpen(false)}
                    onFocus={() => {
                      warmDefaultPreview();
                      setMegaOpen(true);
                    }}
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
                      aria-current={active ? "page" : undefined}
                      aria-haspopup="true"
                      aria-expanded={megaOpen}
                      className={`${navLinkBaseClass} ${
                        active ? activeNavClass : inactiveNavClass
                      }`}
                    >
                      {item.label}
                    </Link>

                    <CategoryMenu
                      open={megaOpen}
                      pathname={pathname}
                      onClose={() => setMegaOpen(false)}
                    />
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`${navLinkBaseClass} ${
                    active ? activeNavClass : inactiveNavClass
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Controls */}
          <div
            className={`flex items-center gap-1.5 sm:gap-2.5 lg:gap-3.5 ${
              variant === "centered"
                ? "col-start-3 row-start-1 justify-self-end"
                : "col-start-3 row-start-1 justify-self-end"
            }`}
          >
            {/* Desktop Search */}
            <div
              ref={searchWrapRef}
              className="relative hidden lg:block"
            >
              <form
                onSubmit={handleSearchSubmit}
                className="brand-input flex h-[40px] w-[180px] xl:w-[220px] items-center gap-2 rounded-full bg-[#f4f2ef] dark:bg-[#24201c] px-4 focus-within:bg-white dark:focus-within:bg-[#1d1a17]"
              >
                <SearchIcon className="h-4 w-4 shrink-0 text-[#6f6962] dark:text-[#a89f95]" />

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
                    className="absolute right-0 top-[48px] z-50 max-h-[calc(100dvh-120px)] w-[340px] overflow-y-auto rounded-[20px] border border-black/8 dark:border-white/10 bg-white dark:bg-[#1d1a17] p-3 shadow-[0_24px_64px_rgba(21,19,17,0.14)] dark:shadow-[0_24px_64px_rgba(0,0,0,0.55)]"
                  >
                    <p className="px-2 pb-2 text-[12px] text-[#6f6962] dark:text-[#a89f95]">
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
                          className="group flex items-center justify-between gap-3 rounded-xl p-2 no-underline transition-colors hover:bg-[#f4f2ef] dark:hover:bg-[#24201c]"
                        >
                          <div className="flex min-w-0 items-center gap-3">
                            <OptimizedImage
                              src={product.studioImage}
                              alt={product.name}
                              width={44}
                              height={44}
                              preset="micro"
                              sizes="44px"
                              className={`h-11 w-11 shrink-0 rounded-lg bg-[#f4f2ef] dark:bg-[#e8e2da] ${
                                product.studioFit === "cover"
                                  ? "object-cover"
                                  : "object-contain p-1"
                              }`}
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
                      className="group mt-2 flex items-center justify-between border-t border-black/8 dark:border-white/10 px-2 pb-1 pt-2.5 text-[13px] font-medium text-[var(--color-text-primary)] no-underline"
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

            {/* Theme Toggle */}
            <ThemeToggle />

            {/* Wishlist */}
            <Link
              href="/wishlist"
              aria-label="Wishlist"
              className={`relative hidden h-9 w-9 sm:inline-flex items-center justify-center no-underline transition-transform duration-150 active:scale-95 ${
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
              className="relative inline-flex h-9 w-9 lg:h-8 lg:w-8 cursor-pointer items-center justify-center text-[var(--color-text-primary)] transition-transform duration-150 active:scale-95"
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

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMobileMenuOpen((open) => !open)}
              className={`inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full transition-colors duration-150 active:scale-95 lg:hidden ${
                mobileMenuOpen
                  ? "bg-[#151311] text-white dark:bg-[#f4efe8] dark:text-[#151311]"
                  : "bg-[#f4f2ef] dark:bg-[#24201c] text-[var(--color-text-primary)]"
              }`}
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
            role="region"
            aria-label="Mobile menu"
            data-lenis-prevent
            initial={
              reduceMotion
                ? { opacity: 0 }
                : { opacity: 0, y: -10 }
            }
            animate={
              reduceMotion
                ? { opacity: 1 }
                : { opacity: 1, y: 0 }
            }
            exit={
              reduceMotion
                ? { opacity: 0 }
                : { opacity: 0, y: -10 }
            }
            transition={{
              duration: DURATION.ui,
              ease: EASE_OUT,
            }}
            className="fixed inset-x-0 bottom-0 top-[76px] z-40 overflow-y-auto overscroll-contain bg-white dark:bg-[#151311] px-4 sm:px-6 pt-4 pb-[max(2rem,env(safe-area-inset-bottom))] lg:hidden"
          >
            <div className="mx-auto max-w-[560px]">
              {/* Mobile Search */}
              <form onSubmit={handleSearchSubmit} className="mb-4">
                <div className="brand-input flex h-12 items-center gap-2 rounded-full bg-[#f4f2ef] dark:bg-[#24201c] pl-4 pr-2 focus-within:bg-white dark:focus-within:bg-[#1d1a17]">
                  <SearchIcon className="h-4 w-4 shrink-0 text-[#6f6962] dark:text-[#a89f95]" />

                  <input
                    type="search"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="Search bespoke furniture"
                    aria-label="Search furniture"
                    enterKeyHint="search"
                    className="w-full bg-transparent text-[16px] text-[var(--color-text-primary)] placeholder:text-[var(--color-text-secondary)] focus:outline-none"
                  />

                  {query.length > 0 && (
                    <button
                      type="button"
                      aria-label="Clear search"
                      onClick={() => setQuery("")}
                      className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full text-[var(--color-text-secondary)] transition-colors hover:bg-black/5 dark:hover:bg-white/10"
                    >
                      <CloseIcon className="h-3 w-3" />
                    </button>
                  )}

                  {query.trim().length > 0 && (
                    <button
                      type="submit"
                      aria-label="Search all matching furniture"
                      className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#151311] text-white dark:bg-[#f4efe8] dark:text-[#151311] transition-transform active:scale-95"
                    >
                      <ArrowRightIcon className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </form>

              {query.trim().length > 0 ? (
                /* Instant Mobile Search Results */
                <div className="space-y-2 pb-6">
                  <p className="font-label px-1 text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--color-text-secondary)]">
                    {searchResults.length > 0
                      ? `${searchResults.length} matching pieces`
                      : `No pieces matching "${query.trim()}"`}
                  </p>

                  {searchResults.length > 0 && (
                    <div className="space-y-2">
                      {searchResults.map((product) => (
                        <Link
                          key={product.slug}
                          href={`/products/${product.slug}`}
                          onClick={() => setMobileMenuOpen(false)}
                          className="flex items-center justify-between gap-3 rounded-[14px] border border-black/7 bg-[#f4f2ef]/75 p-2.5 no-underline transition-transform duration-150 active:scale-[0.98] dark:border-white/10 dark:bg-[#24201c]/80"
                        >
                          <div className="flex min-w-0 items-center gap-3">
                            <OptimizedImage
                              src={product.studioImage}
                              alt={product.name}
                              width={48}
                              height={48}
                              preset="micro"
                              sizes="48px"
                              className={`h-12 w-12 shrink-0 rounded-xl bg-white dark:bg-[#e8e2da] ${
                                product.studioFit === "cover"
                                  ? "object-cover"
                                  : "object-contain p-1"
                              }`}
                            />
                            <div className="min-w-0">
                              <p className="truncate text-[15px] font-medium text-[var(--color-text-primary)]">
                                {product.name}
                              </p>
                              <p className="font-label text-[11px] uppercase tracking-[0.08em] text-[var(--color-text-secondary)]">
                                {product.category}
                              </p>
                            </div>
                          </div>

                          <ArrowRightIcon className="mr-1 h-4 w-4 shrink-0 text-[var(--color-brand-terracotta)]" />
                        </Link>
                      ))}
                    </div>
                  )}

                  <Link
                    href={`/collections?q=${encodeURIComponent(query.trim())}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className="mt-2 flex min-h-11 w-full items-center justify-between rounded-[14px] bg-[#151311] px-4 py-3 text-[14px] font-medium text-white no-underline transition-transform active:scale-[0.99] dark:bg-[#f4efe8] dark:text-[#151311]"
                  >
                    <span>
                      See all results for &ldquo;{query.trim()}&rdquo;
                    </span>
                    <ArrowRightIcon className="h-4 w-4" />
                  </Link>
                </div>
              ) : (
                <>
                  {/* Quick Utility Actions */}
                  <div className="mb-5 grid grid-cols-2 gap-2.5">
                    <Link
                      href="/wishlist"
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex min-h-[48px] items-center justify-between rounded-[14px] border px-3.5 py-2.5 no-underline transition-transform duration-150 active:scale-[0.98] ${
                        pathname === "/wishlist"
                          ? "border-[var(--color-brand-terracotta)] bg-[var(--color-brand-terracotta)]/10 text-[var(--color-brand-terracotta)]"
                          : "border-black/7 bg-[#f4f2ef] text-[var(--color-text-primary)] dark:border-white/10 dark:bg-[#24201c]"
                      }`}
                    >
                      <span className="inline-flex items-center gap-2 text-[14px] font-medium">
                        <HeartIcon className="h-4 w-4" />
                        <span>Wishlist</span>
                      </span>

                      {wishlist.length > 0 ? (
                        <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[var(--color-brand-terracotta)] px-1.5 text-[11px] font-medium text-white">
                          {wishlist.length}
                        </span>
                      ) : (
                        <ArrowUpRightIcon className="h-3.5 w-3.5 text-[var(--color-text-secondary)]" />
                      )}
                    </Link>

                    <button
                      type="button"
                      onClick={() => {
                        setMobileMenuOpen(false);
                        setBagOpen(true);
                      }}
                      className="flex min-h-[48px] cursor-pointer items-center justify-between rounded-[14px] border border-black/7 bg-[#f4f2ef] px-3.5 py-2.5 text-[var(--color-text-primary)] transition-transform duration-150 active:scale-[0.98] dark:border-white/10 dark:bg-[#24201c]"
                    >
                      <span className="inline-flex items-center gap-2 text-[14px] font-medium">
                        <BagIcon className="h-4 w-4" />
                        <span>Your Bag</span>
                      </span>

                      {bagCount > 0 ? (
                        <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[var(--color-brand-terracotta)] px-1.5 text-[11px] font-medium text-white">
                          {bagCount}
                        </span>
                      ) : (
                        <ArrowRightIcon className="h-3.5 w-3.5 text-[var(--color-text-secondary)]" />
                      )}
                    </button>
                  </div>

                  {/* Editorial Studio Navigation */}
                  <p className="font-label mb-1 px-1 text-[11px] font-medium uppercase tracking-[0.16em] text-[var(--color-text-secondary)]">
                    Explore Studio
                  </p>

                  <nav
                    className="flex flex-col divide-y divide-black/8 dark:divide-white/10"
                    aria-label="Mobile navigation"
                  >
                    {NAV_LINKS.map((item, index) => {
                      const isActive =
                        item.href === "/"
                          ? pathname === "/"
                          : pathname.startsWith(item.href);
                      const stepNumber = `0${index + 1}`;

                      if (item.href === "/collections") {
                        return (
                          <div key={item.href}>
                            <div className="flex items-center justify-between gap-2 py-2">
                              <Link
                                href={item.href}
                                aria-current={isActive ? "page" : undefined}
                                onClick={() => setMobileMenuOpen(false)}
                                className={`flex min-h-11 flex-1 items-center gap-3 font-heading text-[20px] font-medium tracking-[-0.02em] no-underline transition-colors duration-150 active:opacity-75 ${
                                  isActive
                                    ? activeNavClass
                                    : inactiveNavClass
                                }`}
                              >
                                <span
                                  aria-hidden="true"
                                  className="font-label w-5 text-[11px] font-medium tabular-nums text-[var(--color-text-secondary)]"
                                >
                                  {stepNumber}
                                </span>
                                <span>{item.label}</span>
                              </Link>

                              <button
                                type="button"
                                aria-expanded={mobileCollectionsOpen}
                                aria-controls="mobile-collections-panel"
                                aria-label={
                                  mobileCollectionsOpen
                                    ? "Hide collection categories"
                                    : "Show collection categories"
                                }
                                onClick={() =>
                                  setMobileCollectionsOpen((open) => !open)
                                }
                                className={`inline-flex h-9 shrink-0 cursor-pointer items-center gap-1.5 rounded-full border px-3 text-[12px] font-medium transition-colors duration-150 active:scale-[0.97] ${
                                  mobileCollectionsOpen
                                    ? "border-[var(--color-brand-terracotta)] bg-[var(--color-brand-terracotta)]/10 text-[var(--color-brand-terracotta)]"
                                    : "border-black/10 bg-[#f4f2ef] text-[var(--color-text-primary)] dark:border-white/12 dark:bg-[#24201c]"
                                }`}
                              >
                                <span>Categories</span>
                                <span className="font-label text-[10px] opacity-70">
                                  {ALL_MENU_CATEGORIES.length}
                                </span>
                                <ChevronDownIcon
                                  aria-hidden="true"
                                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                                    mobileCollectionsOpen
                                      ? "rotate-180"
                                      : "rotate-0"
                                  }`}
                                />
                              </button>
                            </div>

                            <AnimatePresence initial={false}>
                              {mobileCollectionsOpen && (
                                <motion.div
                                  initial={
                                    reduceMotion
                                      ? { opacity: 0 }
                                      : { opacity: 0, height: 0 }
                                  }
                                  animate={
                                    reduceMotion
                                      ? { opacity: 1 }
                                      : { opacity: 1, height: "auto" }
                                  }
                                  exit={
                                    reduceMotion
                                      ? { opacity: 0 }
                                      : { opacity: 0, height: 0 }
                                  }
                                  transition={{
                                    duration: DURATION.ui,
                                    ease: EASE_OUT,
                                  }}
                                  className="overflow-hidden"
                                >
                                  <MobileCategoryMenu
                                    pathname={pathname}
                                    onNavigate={() => {
                                      setMobileCollectionsOpen(false);
                                      setMobileMenuOpen(false);
                                    }}
                                  />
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
                          aria-current={isActive ? "page" : undefined}
                          onClick={() => setMobileMenuOpen(false)}
                          className={`group flex min-h-[54px] items-center justify-between py-2 font-heading text-[20px] font-medium tracking-[-0.02em] no-underline transition-opacity duration-150 active:opacity-75 ${
                            isActive ? activeNavClass : inactiveNavClass
                          }`}
                        >
                          <span className="flex items-center gap-3">
                            <span
                              aria-hidden="true"
                              className="font-label w-5 text-[11px] font-medium tabular-nums text-[var(--color-text-secondary)]"
                            >
                              {stepNumber}
                            </span>
                            <span>{item.label}</span>
                          </span>

                          <ArrowRightIcon
                            aria-hidden="true"
                            className={`h-4 w-4 transition-transform duration-200 group-active:translate-x-0.5 ${
                              isActive
                                ? "text-[var(--color-brand-terracotta)]"
                                : "text-[var(--color-text-secondary)]"
                            }`}
                          />
                        </Link>
                      );
                    })}
                  </nav>

                  {/* Studio Contact & Socials */}
                  <div className="mt-6 rounded-[18px] border border-black/7 bg-[#f4f2ef] p-4 dark:border-white/10 dark:bg-[#24201c]">
                    <div className="mb-3 flex items-center justify-between gap-2">
                      <div>
                        <p className="font-heading text-[15px] font-medium text-[var(--color-text-primary)]">
                          {BRAND.fullName}
                        </p>
                        <p className="text-[12px] text-[var(--color-text-secondary)]">
                          {BRAND.tagline}
                        </p>
                      </div>

                      <div className="flex items-center gap-1.5">
                        {BRAND.socials.map((social) => {
                          const Icon = MOBILE_SOCIAL_ICONS[social.name];
                          return (
                            <a
                              key={social.name}
                              href={social.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={social.name}
                              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-black/8 bg-white text-[var(--color-text-primary)] no-underline transition-transform duration-150 active:scale-95 dark:border-white/10 dark:bg-[#1d1a17]"
                            >
                              {Icon ? (
                                <Icon className="h-4 w-4" />
                              ) : (
                                <ArrowUpRightIcon className="h-4 w-4" />
                              )}
                            </a>
                          );
                        })}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-1.5 border-t border-black/8 pt-3 text-[13px] dark:border-white/10">
                      <a
                        href={BRAND.phoneHref}
                        className="inline-flex min-h-9 items-center gap-2.5 text-[var(--color-text-primary)] no-underline"
                      >
                        <PhoneIcon className="h-3.5 w-3.5 shrink-0 text-[var(--color-brand-terracotta)]" />
                        <span>{BRAND.phone}</span>
                      </a>

                      <a
                        href={BRAND.emailHref}
                        className="inline-flex min-h-9 items-center gap-2.5 text-[var(--color-text-primary)] no-underline"
                      >
                        <MailIcon className="h-3.5 w-3.5 shrink-0 text-[var(--color-brand-terracotta)]" />
                        <span>{BRAND.email}</span>
                      </a>

                      <Link
                        href="/contacts"
                        onClick={() => setMobileMenuOpen(false)}
                        className="inline-flex min-h-9 items-center justify-between gap-2 text-[var(--color-text-secondary)] no-underline"
                      >
                        <span className="inline-flex items-center gap-2.5">
                          <MapPinIcon className="h-3.5 w-3.5 shrink-0 text-[var(--color-brand-terracotta)]" />
                          <span>{BRAND.address}</span>
                        </span>
                        <ArrowUpRightIcon className="h-3.5 w-3.5 shrink-0" />
                      </Link>
                    </div>
                  </div>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
