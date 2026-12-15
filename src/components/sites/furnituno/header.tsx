
"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { BRAND, CATEGORIES, PRODUCTS } from "@/lib/furnituno-data";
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

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us" },
  { label: "Collections", href: "/collections" },
  { label: "Our Projects", href: "/our-projects" },
  { label: "Blog Page", href: "/blog-page" },
  { label: "Contacts", href: "/contacts" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const { bag, wishlist, setBagOpen } = useStore();

  const [query, setQuery] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const searchWrapRef = useRef<HTMLDivElement>(null);
  const megaMenuRef = useRef<HTMLDivElement>(null);

  const bagCount = bag.reduce((sum, item) => sum + item.quantity, 0);

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();

    if (!q) return [];

    return PRODUCTS.filter(
      (product) =>
        product.name.toLowerCase().includes(q) ||
        product.category.toLowerCase().includes(q)
    ).slice(0, 5);
  }, [query]);

  const loungeCats = CATEGORIES.filter(
    (category) => category.group === "Lounge & Living"
  );

  const tableCats = CATEGORIES.filter(
    (category) => category.group === "Tables & Chairs"
  );

  const bedCats = CATEGORIES.filter(
    (category) => category.group === "Bedroom Furniture"
  );

  // Close menus when clicking outside.
  useEffect(() => {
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

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Close navigation menus when the route changes.
  useEffect(() => {
    setMobileMenuOpen(false);
    setMegaOpen(false);
    setSearchFocused(false);
  }, [pathname]);

  // Handle search submission.
  const handleSearchSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const q = query.trim();

    if (!q) return;

    setSearchFocused(false);
    setMobileMenuOpen(false);

    router.push(`/collections?q=${encodeURIComponent(q)}`);
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md">
        <div className="bp-container grid h-[76px] grid-cols-[1fr_auto_1fr] items-center gap-4">

          {/* Logo - Left */}
          <Link
            href="/"
            className="justify-self-start shrink-0"
            aria-label="Furnituno Home"
          >
            <Image
              src="/images/logo.png"
              alt="Furnituno Logo"
              width={150}
              height={23}
              priority
              className="h-auto w-[150px]"
            />
          </Link>

          {/* Desktop Navigation - Center */}
          <nav
            className="hidden lg:flex items-center justify-center gap-7"
            aria-label="Main navigation"
            onMouseLeave={() => setMegaOpen(false)}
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
                  >
                    <Link
                      href={item.href}
                      aria-haspopup="true"
                      aria-expanded={megaOpen}
                      className={`whitespace-nowrap text-[14px] leading-none transition-opacity hover:opacity-65 ${
                        active
                          ? "font-medium text-[#151311]"
                          : "text-[#151311]"
                      }`}
                    >
                      {item.label}
                    </Link>

                    {/* Collections Mega Menu */}
                    {megaOpen && (
                      <div className="absolute left-1/2 top-full z-50 w-[560px] -translate-x-1/2 pt-4">
                        <div className="grid grid-cols-3 gap-6 rounded-[20px] border border-black/10 bg-white p-6 shadow-[0_24px_64px_rgba(21,19,17,0.12)]">

                          {/* Lounge & Living */}
                          <div>
                            <p className="mb-2.5 text-[11px] font-medium uppercase tracking-[0.06em] text-[#6f6962]">
                              Lounge &amp; Living
                            </p>

                            <ul className="space-y-1.5">
                              {loungeCats.map((category) => (
                                <li key={category.slug}>
                                  <Link
                                    href={category.route}
                                    className="text-[13px] text-[#151311] transition-opacity hover:opacity-65"
                                  >
                                    {category.name}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>

                          {/* Tables & Chairs */}
                          <div>
                            <p className="mb-2.5 text-[11px] font-medium uppercase tracking-[0.06em] text-[#6f6962]">
                              Tables &amp; Chairs
                            </p>

                            <ul className="space-y-1.5">
                              {tableCats.map((category) => (
                                <li key={category.slug}>
                                  <Link
                                    href={category.route}
                                    className="text-[13px] text-[#151311] transition-opacity hover:opacity-65"
                                  >
                                    {category.name}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>

                          {/* Bedroom & More */}
                          <div>
                            <p className="mb-2.5 text-[11px] font-medium uppercase tracking-[0.06em] text-[#6f6962]">
                              Bedroom &amp; More
                            </p>

                            <ul className="space-y-1.5">
                              {bedCats.map((category) => (
                                <li key={category.slug}>
                                  <Link
                                    href={category.route}
                                    className="text-[13px] text-[#151311] transition-opacity hover:opacity-65"
                                  >
                                    {category.name}
                                  </Link>
                                </li>
                              ))}

                              <li className="border-t border-black/8 pt-2">
                                <Link
                                  href="/collections"
                                  className="inline-flex items-center gap-1 text-[13px] font-medium text-[#151311] hover:opacity-70"
                                >
                                  All 17 categories
                                  <ArrowRightIcon className="h-3.5 w-3.5" />
                                </Link>
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`whitespace-nowrap text-[14px] leading-none transition-opacity hover:opacity-65 ${
                    active
                      ? "font-medium text-[#151311]"
                      : "text-[#151311]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center justify-self-end gap-3.5">

            {/* Desktop Search */}
            <div
              ref={searchWrapRef}
              className="relative hidden md:block"
            >
              <form
                onSubmit={handleSearchSubmit}
                className="flex h-[40px] w-[220px] items-center gap-2 rounded-full bg-[#f4f2ef] px-4 transition-colors focus-within:bg-[#ece6de]"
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
                  className="w-full bg-transparent text-[14px] text-[#151311] placeholder:text-[#6f6962] focus:outline-none"
                />
              </form>

              {/* Search Suggestions */}
              {searchFocused && query.trim().length > 0 && (
                <div className="absolute right-0 top-[48px] z-50 w-[340px] rounded-[20px] border border-black/8 bg-white p-3 shadow-[0_24px_64px_rgba(21,19,17,0.14)]">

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
                        className="flex items-center justify-between gap-3 rounded-xl p-2 transition-colors hover:bg-[#f4f2ef]"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <img
                            src={product.studioImage}
                            alt={product.name}
                            className="h-11 w-11 shrink-0 rounded-lg bg-[#f4f2ef] object-cover"
                          />

                          <div className="min-w-0">
                            <p className="truncate text-[14px] font-medium text-[#151311]">
                              {product.name}
                            </p>

                            <p className="text-[12px] text-[#6f6962]">
                              {product.category}
                            </p>
                          </div>
                        </div>

                        <span className="shrink-0 text-[12px] font-medium text-[#6f6962]">
                          Bespoke
                        </span>
                      </Link>
                    ))}
                  </div>

                  <Link
                    href={`/collections?q=${encodeURIComponent(query.trim())}`}
                    onClick={() => setSearchFocused(false)}
                    className="mt-2 flex items-center justify-between border-t border-black/8 px-2 pb-1 pt-2.5 text-[13px] font-medium text-[#151311] hover:opacity-70"
                  >
                    <span>
                      See all results for &ldquo;{query.trim()}&rdquo;
                    </span>

                    <ArrowRightIcon className="h-4 w-4" />
                  </Link>
                </div>
              )}
            </div>

            {/* Wishlist */}
            <Link
              href="/wishlist"
              aria-label="Wishlist"
              className="relative inline-flex h-8 w-8 items-center justify-center text-[#151311] transition-opacity hover:opacity-65"
            >
              <HeartIcon className="h-[18px] w-[18px]" />

              {wishlist.length > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-[16px] min-w-[16px] items-center justify-center rounded-full bg-[#151311] px-1 text-[10px] font-medium text-white">
                  {wishlist.length}
                </span>
              )}
            </Link>

            {/* Shopping Bag */}
            <button
              type="button"
              aria-label="Bag"
              onClick={() => setBagOpen(true)}
              className="relative inline-flex h-8 w-8 cursor-pointer items-center justify-center text-[#151311] transition-opacity hover:opacity-65"
            >
              <BagIcon className="h-[18px] w-[18px]" />

              {bagCount > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-[16px] min-w-[16px] items-center justify-center rounded-full bg-[#151311] px-1 text-[10px] font-medium text-white">
                  {bagCount}
                </span>
              )}
            </button>

            {/* Account / Orders */}
            <Link
              href="/orders"
              aria-label="Your inquiries and orders"
              className="hidden h-8 w-8 items-center justify-center text-[#151311] transition-opacity hover:opacity-65 sm:inline-flex"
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
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#f4f2ef] text-[#151311] lg:hidden"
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
      {mobileMenuOpen && (
        <div
          id="mobile-navigation"
          className="fixed inset-0 top-[76px] z-40 overflow-y-auto bg-white px-5 py-6 lg:hidden"
        >
          {/* Mobile Search */}
          <form onSubmit={handleSearchSubmit} className="mb-6">
            <div className="flex h-11 items-center gap-2 rounded-full bg-[#f4f2ef] px-4">
              <SearchIcon className="h-4 w-4 text-[#6f6962]" />

              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search furniture"
                aria-label="Search furniture"
                className="w-full bg-transparent text-[15px] text-[#151311] placeholder:text-[#6f6962] focus:outline-none"
              />
            </div>
          </form>

          {/* Mobile Links */}
          <nav
            className="flex flex-col divide-y divide-black/8"
            aria-label="Mobile navigation"
          >
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center justify-between py-4 font-display text-[20px] text-[#151311] ${
                  pathname === item.href ||
                  (item.href !== "/" && pathname.startsWith(item.href))
                    ? "font-medium"
                    : ""
                }`}
              >
                <span>{item.label}</span>

                <ArrowRightIcon className="h-4 w-4 text-[#6f6962]" />
              </Link>
            ))}
          </nav>

          {/* Brand Information */}
          <div className="mt-6 space-y-2 border-t border-black/10 pt-6 text-[14px] text-[#6f6962]">
            <p className="font-medium text-[#151311]">
              {BRAND.fullName}
            </p>

            <p>
              <a
                href={BRAND.phoneHref}
                className="hover:text-[#151311]"
              >
                {BRAND.phone}
              </a>
            </p>

            <p>
              <a
                href={BRAND.emailHref}
                className="hover:text-[#151311]"
              >
                {BRAND.email}
              </a>
            </p>

            <p>{BRAND.address}</p>
          </div>
        </div>
      )}
    </>
  );
}
