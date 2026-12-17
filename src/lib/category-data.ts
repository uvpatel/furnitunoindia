import { CATEGORIES } from "@/lib/furnituno-data";

export type FurnitureCategory = {
  slug: string;
  title: string;
  href: string;
  image: string;
  description?: string;
  alt: string;
};

export type FurnitureCategoryGroup = {
  label: string;
  categories: FurnitureCategory[];
};

type CategorySeed = {
  slug: string;
  title: string;
  image: string;
  alt: string;
};

const CATEGORY_SEEDS_BY_COLUMN: ReadonlyArray<{
  label: string;
  items: ReadonlyArray<CategorySeed>;
}> = [
  {
    label: "Lounge & Living",
    items: [
      {
        slug: "sofa",
        title: "Sofas",
        image: "/images/collections/lounge-living/sofas/the-57-sofa-3.jpg",
        alt: "Sculptural bespoke sofa in a warm textured architectural living room",
      },
      {
        slug: "consoles",
        title: "Console",
        image:
          "/images/collections/lounge-living/consoles/furnituno-sideboard-3.png",
        alt: "Modern sculpted timber console in a minimalist gallery interior",
      },
      {
        slug: "loungers",
        title: "Lounger",
        image: "/images/collections/lounge-living/loungers/lilypad-3.png",
        alt: "Curved upholstered lounger resting on a sculpted walnut plinth",
      },
      {
        slug: "puffy",
        title: "Ottoman & Puffy",
        image: "/images/collections/lounge-living/puffy/squash-3.png",
        alt: "Plush sage-toned ottoman and puffy lounge seating in a refined living space",
      },
      {
        slug: "recliners",
        title: "Recliners",
        image: "/images/collections/lounge-living/recliners/barbuda-3.png",
        alt: "Tailored fabric recliner seating in a warm terracotta-walled lounge",
      },
      {
        slug: "book-shelves",
        title: "Book Shelves",
        image: "/images/collections/lounge-living/book-shelves/celta-3.png",
        alt: "Architectural curved walnut bookshelf styled with art books and ceramics",
      },
    ],
  },
  {
    label: "Tables & Chairs",
    items: [
      {
        slug: "armchairs",
        title: "Armchair",
        image: "/images/collections/tables-chairs/armchairs/walrus-3.jpg",
        alt: "Pair of sculptural luxury armchairs in a sunlit plastered living space",
      },
      {
        slug: "dining",
        title: "Dining",
        image:
          "/sites/beetlepro/images/pCsPtjey54WCexRjteTVxoZT-4312c17dc7.jpg",
        alt: "Solid timber round dining table surrounded by crafted wooden dining chairs",
      },
      {
        slug: "chairs",
        title: "Chair",
        image: "/images/collections/tables-chairs/chairs/circle-2.jpg",
        alt: "Sculpted walnut and cream bouclé dining chair",
      },
      {
        slug: "bar-chair",
        title: "Bar Chair",
        image: "/images/collections/tables-chairs/bar-chairs/mela-3.png",
        alt: "Warm walnut and bouclé bar chairs lined along a stone kitchen island",
      },
      {
        slug: "coffee-tables",
        title: "Coffee Table",
        image: "/images/collections/tables-chairs/coffee-tables/sinya-3.png",
        alt: "Contemporary solid oak and walnut organic coffee tables",
      },
      {
        slug: "rocking-chairs",
        title: "Rocking Chair",
        image: "/images/collections/tables-chairs/rocking-chairs/khali-4.png",
        alt: "Handcrafted walnut rocking chair with linen cushions in a bright corner",
      },
    ],
  },
  {
    label: "Bedroom Furniture",
    items: [
      {
        slug: "beds",
        title: "Bed",
        image: "/images/collections/bedroom/beds/dallas-3.png",
        alt: "Tailored upholstered luxury bed in a serene architectural bedroom",
      },
      {
        slug: "kids",
        title: "Kids",
        image:
          "/images/collections/bedroom/kids/cilek-loof-large-bunk-bed.png",
        alt: "Warm natural oak kids bunk bed in a contemporary youth bedroom",
      },
      {
        slug: "sofa-cum-bed",
        title: "Sofa Cum Bed",
        image:
          "/images/collections/bedroom/sofa-cum-bed/limone-sofa-bed-4.png",
        alt: "Terracotta-toned convertible sofa cum bed in a sunlit apartment",
      },
      {
        slug: "bench",
        title: "Bench",
        image: "/images/collections/bedroom/benches/ardent-bench-2.png",
        alt: "Tailored striped upholstered bench with cylindrical bolster cushions",
      },
      {
        slug: "lamps",
        title: "Lamps",
        image: "/images/collections/bedroom/lamps/cusp-floor-lamp-4.png",
        alt: "Designer terracotta floor and table lamps illuminating a textured wall",
      },
    ],
  },
];

function resolveCategory(seed: CategorySeed): FurnitureCategory {
  const meta = CATEGORIES.find((item) => item.slug === seed.slug);

  if (!meta) {
    throw new Error(
      `Navbar category "${seed.slug}" is missing from CATEGORIES.`
    );
  }

  return {
    slug: seed.slug,
    title: seed.title,
    href: meta.route,
    image: seed.image,
    description: meta.tagline,
    alt: seed.alt,
  };
}

export const CATEGORY_MENU_COLUMNS: FurnitureCategoryGroup[] =
  CATEGORY_SEEDS_BY_COLUMN.map((group) => ({
    label: group.label,
    categories: group.items.map(resolveCategory),
  }));

export const ALL_MENU_CATEGORIES: FurnitureCategory[] =
  CATEGORY_MENU_COLUMNS.flatMap((group) => group.categories);

export const DEFAULT_PREVIEW_CATEGORY: FurnitureCategory =
  ALL_MENU_CATEGORIES[0];

export function getDefaultCategoryForPath(
  pathname: string
): FurnitureCategory {
  const match = ALL_MENU_CATEGORIES.find(
    (category) => category.href === pathname
  );

  return match ?? DEFAULT_PREVIEW_CATEGORY;
}
