import type { ImageFitMode, ProductItem, ProductSwatch } from "@/types/furnituno";

const CATEGORY_NAMES: Record<string, string> = {
  "sofa": "Sofa",
  "consoles": "Consoles",
  "loungers": "Loungers",
  "puffy": "Ottoman & Puffy",
  "recliners": "Recliners",
  "book-shelves": "Book Shelves",
  "armchairs": "Armchairs",
  "dining": "Dining",
  "chairs": "Chairs",
  "bar-chair": "Bar Chair",
  "coffee-tables": "Coffee Tables",
  "rocking-chairs": "Rocking Chairs",
  "beds": "Beds",
  "kids": "Kids",
  "sofa-cum-bed": "Sofa Cum Bed",
  "bench": "Bench",
  "lamps": "Lamps"
};

const CATEGORY_DESCRIPTIONS: Record<string, string> = {
  "sofa": "From sleek straight designs to spacious modular arrangements, our bespoke sofas are crafted for luxury and comfort.",
  "consoles": "A perfect blend of style and function, our consoles add sophistication to any space with their timeless design.",
  "loungers": "Unwind in style with our bespoke loungers, designed for ultimate relaxation and timeless elegance.",
  "puffy": "Soft, stylish, and versatile—our puffy seating adds a touch of elegance while offering comfort for any space.",
  "recliners": "Tailored reclining seating crafted for residential lounges and private media rooms.",
  "book-shelves": "From minimal open frames to grand closed cabinets, our bespoke bookshelves are crafted for elegance and organization.",
  "armchairs": "A perfect blend of style and comfort, our armchairs are designed to elevate any space with their luxurious aesthetics.",
  "dining": "Elevate your dining experience with our exquisite tables, blending timeless craftsmanship with modern elegance.",
  "chairs": "Designed for comfort, our dining chairs perfectly complement any table, offering a refined touch to your dining experience.",
  "bar-chair": "Elevate your kitchen island or bar area with stylish, ergonomic seating crafted for comfort and sophistication.",
  "coffee-tables": "Designed to be the centerpiece of any living space, our coffee tables combine elegance and functionality.",
  "rocking-chairs": "Blending timeless comfort with modern craftsmanship, our rocking chairs provide a soothing and stylish addition to any space.",
  "beds": "Experience luxury and comfort with our bespoke beds, crafted for restful sleep and elegant aesthetics.",
  "kids": "From playful themes to practical storage beds, our kids’ beds are designed for sweet dreams and smart living.",
  "sofa-cum-bed": "Convertible lounge seating crafted for modern apartments and guest rooms.",
  "bench": "Versatile and stylish, our benches add a touch of functionality and finesse to your bedroom or entryway.",
  "lamps": "From minimalist silhouettes to grand statement pieces, our bespoke lamps are crafted to illuminate your space with elegance and warmth."
};

const DEFAULT_SWATCHES: ProductSwatch[] = [
  { name: "Ivory Bouclé", color: "#EFECE6" },
  { name: "Warm Walnut", color: "#6E5038" },
  { name: "Charcoal Weave", color: "#363330" },
];

interface RawProductSeed {
  id: string;
  slug: string;
  name: string;
  categorySlug: string;
  images: string[];
  galleryFits: ImageFitMode[];
  sourceUrl: string;
  badge?: ProductItem["badge"];
  about?: string;
  dimensions?: string[];
  featuredHome?: boolean;
  freshPick?: boolean;
}

function buildProduct(seed: RawProductSeed): ProductItem {
  const category = CATEGORY_NAMES[seed.categorySlug] ?? seed.categorySlug;
  const shortDescription =
    CATEGORY_DESCRIPTIONS[seed.categorySlug] ??
    "Crafted to order with customizable materials, finishes, and dimensions for residential and hospitality interiors.";
  const studioImage = seed.images[0];
  const hoverImage = seed.images[1] ?? seed.images[0];
  const studioFit = seed.galleryFits[0] ?? "contain";
  const hoverFit = seed.galleryFits[1] ?? studioFit;

  return {
    id: seed.id,
    slug: seed.slug,
    name: seed.name,
    category,
    categorySlug: seed.categorySlug,
    badge: seed.badge,
    shortDescription,
    about:
      seed.about ??
      `${seed.name} is part of Furnituno’s curated ${category} collection, combining Indian artisanal craftsmanship with global design sensibilities. Dimensions, materials, and finishes can be customized to suit residential homes, hotels, and commercial spaces.`,
    materials:
      "Customizable timber frames, artisanal veneers, natural upholstery fabrics, and curated international finishes selected to your project specification.",
    craftsmanship:
      "Built on the legacy of Maruti Furniture (established 1981) and Furnituno’s Anand studio, combining precision joinery with hand-finished detailing.",
    sourcing:
      "Available as Indian-made bespoke furniture or factory-direct international sourcing from trusted partners in Italy, Turkey, Bali, Vietnam, and China.",
    origin: "Anand, Gujarat & Global Partner Workshops",
    customization: "Custom dimensions, materials & finishes available",
    dimensions: seed.dimensions,
    image: studioImage,
    images: seed.images,
    sourceUrl: seed.sourceUrl,
    studioImage,
    hoverImage,
    studioFit,
    hoverFit,
    gallery: seed.images,
    galleryFits: seed.galleryFits,
    swatches: DEFAULT_SWATCHES,
    featuredHome: seed.featuredHome,
    freshPick: seed.freshPick,
  };
}

const RAW_SEEDS: RawProductSeed[] = [
  {
    "id": "sofa-the-57-sofa",
    "slug": "the-57-sofa",
    "name": "The 57 Sofa",
    "categorySlug": "sofa",
    "images": [
      "/images/collections/lounge-living/sofas/the-57-sofa.png",
      "/images/collections/lounge-living/sofas/the-57-sofa-2.png",
      "/images/collections/lounge-living/sofas/the-57-sofa-3.jpg",
      "/images/collections/lounge-living/sofas/the-57-sofa-4.jpg"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/sofa/",
    "badge": "Signature",
    "about": "The 57 Sofa is a timeless piece designed by Finn Juhl in 1957, reflecting his signature sculptural aesthetics. This sofa features elegantly curved armrests and a unique floating backrest design, offering a balance between comfort and artistic expression. The sofa’s construction ensures ergonomic support while maintaining a light and airy appearance. Perfect for contemporary and modern interiors, it is a statement piece that embodies Scandinavian craftsmanship.",
    "dimensions": [
      "W: 234 cm | D: 83 cm | H: 86 cm",
      "W: 92.1 in | D: 32.7 in | H: 33.9 in",
      "Seat height: 38 cm"
    ],
    "featuredHome": true
  },
  {
    "id": "sofa-the-baker-sofa",
    "slug": "the-baker-sofa",
    "name": "The Baker Sofa",
    "categorySlug": "sofa",
    "images": [
      "/images/collections/lounge-living/sofas/the-baker-sofa.png",
      "/images/collections/lounge-living/sofas/the-baker-sofa-2.png",
      "/images/collections/lounge-living/sofas/the-baker-sofa-3.jpg",
      "/images/collections/lounge-living/sofas/the-baker-sofa-4.jpg"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/sofa/",
    "about": "Defined by its bold two-piece backrest, the Baker Sofa marked Finn Juhl’s American debut. Designed in 1951, it was part of a modern furniture collection Finn Juhl made for the Michigan-based manufacturer Hollis Baker in 1949, which later inspired the sofa’s name. The Baker Sofa is masterfully crafted with a wooden frame available in oak or walnut. The upholstery is all hand-sewn in textile or leather, and the cushion features springs to provide maximum comfort and durability.",
    "dimensions": [
      "W: 51 cm | D: 60 cm | H: 80 cm",
      "W: 20.1 in | D: 23.6 in | H: 31.5 in",
      "Seat height: 0 cm"
    ]
  },
  {
    "id": "sofa-parka",
    "slug": "parka",
    "name": "Parka",
    "categorySlug": "sofa",
    "images": [
      "/images/collections/lounge-living/sofas/parka.png",
      "/images/collections/lounge-living/sofas/parka-2.jpg",
      "/images/collections/lounge-living/sofas/parka-3.jpg",
      "/images/collections/lounge-living/sofas/parka-4.jpg"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/sofa/",
    "about": "The Parka seating collection is made up of modular elements: a 60° concave or convex armchair without armrests or with an end armrest – which also comes in a maxi version – on either the right or left. The Parka sofa is available with full Pelle Frau® leather upholstery, selected from the various types listed in the catalog, or in a combination of leather and fabric. In this case, the outer structure is covered in the first, while the seat, backrest and armrest are covered in the second. The stitching is tone-on-tone.",
    "dimensions": [
      "W: 195 cm | D: 80 cm | H: 98 cm",
      "W: 76.8 in | D: 31.5 in | H: 38.6 in",
      "Seat height: 44 cm"
    ]
  },
  {
    "id": "sofa-bamboo",
    "slug": "bamboo",
    "name": "Bamboo",
    "categorySlug": "sofa",
    "images": [
      "/images/collections/lounge-living/sofas/bamboo.png",
      "/images/collections/lounge-living/sofas/bamboo-2.jpg",
      "/images/collections/lounge-living/sofas/bamboo-3.jpg",
      "/images/collections/lounge-living/sofas/bamboo-4.jpg"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/sofa/",
    "about": "To imagine this collection, the Franco-Chinese artist Jiang Qiong Er drew inspiration from bamboo, a symbol of essential values in Chinese culture. With the Bamboo Mood seating, furniture, and decorative accessories, she reinterprets these values in a poetic, sometimes unconventional, and always elegant manner.",
    "dimensions": [
      "W: 305 cm | D: 104 cm | H: 82 cm",
      "W: 120.1 in | D: 40.9 in | H: 32.3 in",
      "Seat height: 0 cm"
    ]
  },
  {
    "id": "sofa-como",
    "slug": "como",
    "name": "Como",
    "categorySlug": "sofa",
    "images": [
      "/images/collections/lounge-living/sofas/como.png",
      "/images/collections/lounge-living/sofas/como-2.jpg",
      "/images/collections/lounge-living/sofas/como-3.jpg",
      "/images/collections/lounge-living/sofas/como-4.jpg"
    ],
    "galleryFits": [
      "contain",
      "cover",
      "contain",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/sofa/",
    "dimensions": [
      "W: 355 cm | D: 103 cm | H: 74 cm",
      "W: 139.8 in | D: 40.6 in | H: 29.1 in",
      "Seat height: 0 cm"
    ]
  },
  {
    "id": "sofa-itineraire",
    "slug": "itineraire",
    "name": "Itineraire",
    "categorySlug": "sofa",
    "images": [
      "/images/collections/lounge-living/sofas/itineraire.png",
      "/images/collections/lounge-living/sofas/itineraire-2.jpg",
      "/images/collections/lounge-living/sofas/itineraire-3.jpg",
      "/images/collections/lounge-living/sofas/itineraire-4.jpg"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/sofa/",
    "dimensions": [
      "W: 410 | D: 110 cm | H: 90",
      "W: 161.4 in | D: 43.3 in | H: 35.4 in",
      "Seat height: 0 cm"
    ]
  },
  {
    "id": "sofa-klem",
    "slug": "klem",
    "name": "Klem",
    "categorySlug": "sofa",
    "images": [
      "/images/collections/lounge-living/sofas/klem.png",
      "/images/collections/lounge-living/sofas/klem-2.jpg",
      "/images/collections/lounge-living/sofas/klem-3.jpg",
      "/images/collections/lounge-living/sofas/klem-4.jpg"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/sofa/",
    "about": "Modular sofa with solid canaletta walnut frame and cover in the fabrics of the collection. The cover is removable in fabric and fixed in leather. Internal structure in plywood, solid fir or poplar and elastic straps. Padding in polyurethane foam with different densities and polyester fibre cover. Back cushions, in sterilised feather with polyurethane foam insert, to be purchased separately. Nylon end-feet.",
    "dimensions": [
      "W: 0cm | D: 0cm | H: 0cm",
      "Seat height: 0 cm"
    ]
  },
  {
    "id": "sofa-allure",
    "slug": "allure",
    "name": "Allure",
    "categorySlug": "sofa",
    "images": [
      "/images/collections/lounge-living/sofas/allure.png",
      "/images/collections/lounge-living/sofas/allure-2.jpg",
      "/images/collections/lounge-living/sofas/allure-3.jpg",
      "/images/collections/lounge-living/sofas/allure-4.jpg"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/sofa/",
    "dimensions": [
      "W: 260 cm | D: 91 cm | H: 84 cm",
      "W: 102.4 in | D: 35.8 in | H: 33.1 in",
      "Seat height: 42 cm"
    ]
  },
  {
    "id": "sofa-allure-wood",
    "slug": "allure-wood",
    "name": "Allure Wood",
    "categorySlug": "sofa",
    "images": [
      "/images/collections/lounge-living/sofas/allure-wood.png",
      "/images/collections/lounge-living/sofas/allure-wood-2.jpg",
      "/images/collections/lounge-living/sofas/allure-wood-3.jpg",
      "/images/collections/lounge-living/sofas/allure-wood-4.jpg"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/sofa/",
    "about": "Wooder outer frame, inner frame in fabric or leather, depending on the seat material. Undeformable polyurethane foam padding of different densities. Base in metal finishing.",
    "dimensions": [
      "W: 260 cm | D: 91 cm | H: 84 cm",
      "W: 102.4 in | D: 35.8 in | H: 33.1 in",
      "Seat height: 42 cm"
    ]
  },
  {
    "id": "sofa-a-propos",
    "slug": "a-propos",
    "name": "A-Propos",
    "categorySlug": "sofa",
    "images": [
      "/images/collections/lounge-living/sofas/a-propos.png",
      "/images/collections/lounge-living/sofas/a-propos-2.png",
      "/images/collections/lounge-living/sofas/a-propos-3.png",
      "/images/collections/lounge-living/sofas/a-propos-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/sofa/",
    "about": "The piece is upholstered in either leather or fabric, with backs featuring an integrated swing mechanism (also available in a fixed version). The seat is made of bi-density polyurethane foam with a density of 35-25 kg/m³, while the back uses bi-density polyurethane foam of 21-42 kg/m³. The armrest cushions are filled with 100% goose and duck feathers, and the lumbar cushions contain polyester fiber flakes. Its structure combines solid fir wood, pine plywood, and particle board, supported by Extra Large High Resilience elastic straps for suspension. The base is crafted from solid linden or solid beech, both finished with a black stain. Optional decorative cushions are also available.",
    "dimensions": [
      "W: 429 cm | D: 164 cm | H: 83 cm",
      "W: 168.9 in | D: 64.6 in | H: 32.7 in",
      "Seat height: 38 cm"
    ]
  },
  {
    "id": "sofa-aston-villa-figure",
    "slug": "aston-villa-figure",
    "name": "Aston Villa Figure",
    "categorySlug": "sofa",
    "images": [
      "/images/collections/lounge-living/sofas/aston-villa-figure.png",
      "/images/collections/lounge-living/sofas/aston-villa-figure-2.png",
      "/images/collections/lounge-living/sofas/aston-villa-figure-3.png",
      "/images/collections/lounge-living/sofas/aston-villa-figure-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/sofa/",
    "about": "This single bed features extended seats in depth for added comfort. All seats are made with high-resilient foam of 35 kg/m³ density, ensuring durability and support. The frame is reinforced with plywood and strengthened using profiled metal bars for enhanced stability. The backrest includes hyper sponge padding for superior comfort. Built with a robust wooden frame, the bed comes with a 10-year warranty and is fully compliant with European standards.",
    "dimensions": [
      "W: 0 cm | D: 0 cm | H: 40.64 cm",
      "W: 0 in | D: 0 in | H: H: 16.0 in",
      "Seat height: 74.93 cm"
    ]
  },
  {
    "id": "sofa-beliani-mariferd",
    "slug": "beliani-mariferd",
    "name": "Beliani Mariferd",
    "categorySlug": "sofa",
    "images": [
      "/images/collections/lounge-living/sofas/beliani-mariferd.png",
      "/images/collections/lounge-living/sofas/beliani-mariferd-2.png",
      "/images/collections/lounge-living/sofas/beliani-mariferd-3.png",
      "/images/collections/lounge-living/sofas/beliani-mariferd-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/sofa/",
    "dimensions": [
      "W: 316 cm | D: 146 cm | H: 79 cm",
      "W: 124.4 in | D: 57.5 in | H: 31.1 in",
      "Seat height: 47 cm"
    ]
  },
  {
    "id": "sofa-fly-sc3",
    "slug": "fly-sc3",
    "name": "Fly SC3",
    "categorySlug": "sofa",
    "images": [
      "/images/collections/lounge-living/sofas/fly-sc3.png",
      "/images/collections/lounge-living/sofas/fly-sc3-2.png",
      "/images/collections/lounge-living/sofas/fly-sc3-3.png",
      "/images/collections/lounge-living/sofas/fly-sc3-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/sofa/",
    "dimensions": [
      "W: 240 cm | D: 80 cm | H: 70 cm",
      "W: 94.5 in | D: 31.5 in | H: 27.6 in",
      "Seat height: 40 cm"
    ]
  },
  {
    "id": "sofa-fox-xanax",
    "slug": "fox-xanax",
    "name": "Fox Xanax",
    "categorySlug": "sofa",
    "images": [
      "/images/collections/lounge-living/sofas/fox-xanax.png",
      "/images/collections/lounge-living/sofas/fox-xanax-2.png",
      "/images/collections/lounge-living/sofas/fox-xanax-3.png",
      "/images/collections/lounge-living/sofas/fox-xanax-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/sofa/",
    "about": "All seats are crafted with high-resilient foam of 35 kg/m³ density, ensuring long-lasting comfort and durability. The backrest is padded with soft goose feathers for added luxury. Its wooden frame is reinforced with profiled metal bars, offering superior strength and stability, and comes with a 10-year warranty in compliance with European standards. The modular structure allows for unlimited configuration options, enabling personalized layouts to suit any space or preference.",
    "dimensions": [
      "W: 0 cm | D: 0 cm | H: 83.8 cm",
      "Seat height: 38.1 cm"
    ]
  },
  {
    "id": "sofa-havana-kanape",
    "slug": "havana-kanape",
    "name": "Havana Kanape",
    "categorySlug": "sofa",
    "images": [
      "/images/collections/lounge-living/sofas/havana-kanape.png",
      "/images/collections/lounge-living/sofas/havana-kanape-2.png",
      "/images/collections/lounge-living/sofas/havana-kanape-3.png",
      "/images/collections/lounge-living/sofas/havana-kanape-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/sofa/",
    "dimensions": [
      "W: 234 cm | D: 83 cm | H: 80 cm",
      "W: 92.1 in | D: 32.7 in | H: 31.5 in",
      "Seat height: 42 cm"
    ]
  },
  {
    "id": "sofa-orbis",
    "slug": "orbis",
    "name": "Orbis",
    "categorySlug": "sofa",
    "images": [
      "/images/collections/lounge-living/sofas/orbis.png",
      "/images/collections/lounge-living/sofas/orbis-2.png",
      "/images/collections/lounge-living/sofas/orbis-3.png",
      "/images/collections/lounge-living/sofas/orbis-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/sofa/",
    "about": "This sofa features painted metal feet and a structure made of flexible polyurethane foam for durability and comfort. The seat is crafted with flexible multi-density polyurethane foam, providing balanced support and softness. It includes a pre-cover in cotton canvas and a removable final cover available in either fabric or leather. The backrest cushions are made of flexible polyurethane with a cotton canvas pre-cover and down filling for added comfort. Optional cushions, also in cotton canvas and down, are available to enhance the overall coziness and style of the sofa.",
    "dimensions": [
      "W: 0 cm | D: 0 cm | H: 0 cm",
      "Seat height: 0 cm"
    ]
  },
  {
    "id": "sofa-camaleonda",
    "slug": "camaleonda",
    "name": "Camaleonda",
    "categorySlug": "sofa",
    "images": [
      "/images/collections/lounge-living/sofas/camaleonda.png",
      "/images/collections/lounge-living/sofas/camaleonda-2.png",
      "/images/collections/lounge-living/sofas/camaleonda-3.png",
      "/images/collections/lounge-living/sofas/camaleonda-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/sofa/",
    "dimensions": [
      "W: 0 cm | D: 0 cm | H: 0 cm",
      "Seat height: 5 cm"
    ]
  },
  {
    "id": "sofa-chester-one",
    "slug": "chester-one",
    "name": "Chester One",
    "categorySlug": "sofa",
    "images": [
      "/images/collections/lounge-living/sofas/chester-one.png",
      "/images/collections/lounge-living/sofas/chester-one-2.png",
      "/images/collections/lounge-living/sofas/chester-one-3.png",
      "/images/collections/lounge-living/sofas/chester-one-4.png"
    ],
    "galleryFits": [
      "contain",
      "cover",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/sofa/",
    "about": "The supporting structure is crafted from seasoned beech wood, ensuring strength and longevity. The backrest and armrest padding are hand-shaped using vegetable horsehair, reflecting fine artisanal craftsmanship. Its spring system features hand-tied biconical springs secured with jute belts for optimal comfort and resilience. The seat cushion combines goose down and polyurethane foam for a plush yet supportive feel. The feet are available in spherical form, either lacquered black, walnut-stained wood, or covered in leather to complement the overall aesthetic.",
    "dimensions": [
      "W: 293 cm | D: 106 cm | H: 67 cm",
      "W: 115.4 in | D: 41.7 in | H: 26.4 in",
      "Seat height: 0 cm"
    ]
  },
  {
    "id": "sofa-alba-corner",
    "slug": "alba-corner",
    "name": "Alba Corner",
    "categorySlug": "sofa",
    "images": [
      "/images/collections/lounge-living/sofas/alba-corner.png",
      "/images/collections/lounge-living/sofas/alba-corner-2.png",
      "/images/collections/lounge-living/sofas/alba-corner-3.png",
      "/images/collections/lounge-living/sofas/alba-corner-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/sofa/",
    "about": "Bring timeless design to your homes with its elegant and soft lines. Feel the quality at every moment with its special construction.",
    "dimensions": [
      "W: 370 cm | D: 320 cm | H: 150 cm",
      "W: 145.67 in | D: 125.98 in | H: 59.06 in",
      "Seat height: 0 cm"
    ]
  },
  {
    "id": "sofa-elegant-corner",
    "slug": "elegant-corner",
    "name": "Elegant Corner",
    "categorySlug": "sofa",
    "images": [
      "/images/collections/lounge-living/sofas/elegant-corner.png",
      "/images/collections/lounge-living/sofas/elegant-corner-2.png",
      "/images/collections/lounge-living/sofas/elegant-corner-3.png"
    ],
    "galleryFits": [
      "contain",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/sofa/",
    "about": "W: 157.48 / 108.27 / 59.06 in | D: 39.37 in | H: 16.54 in",
    "dimensions": [
      "W: 400 / 275 / 150 cm | D: 100 cm | H: 42 cm",
      "Seat height: 0 cm"
    ]
  },
  {
    "id": "sofa-play-corner",
    "slug": "play-corner",
    "name": "Play Corner",
    "categorySlug": "sofa",
    "images": [
      "/images/collections/lounge-living/sofas/play-corner.png",
      "/images/collections/lounge-living/sofas/play-corner-2.png",
      "/images/collections/lounge-living/sofas/play-corner-3.png",
      "/images/collections/lounge-living/sofas/play-corner-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/sofa/",
    "dimensions": [
      "W: 300 cm | D: 375 cm | H: 62 cm",
      "W: 118.11 in | D: 147.64 in | H: 24.41 in",
      "Seat height: 0 cm"
    ]
  },
  {
    "id": "sofa-quatro",
    "slug": "quatro",
    "name": "Quatro",
    "categorySlug": "sofa",
    "images": [
      "/images/collections/lounge-living/sofas/quatro.png",
      "/images/collections/lounge-living/sofas/quatro-2.png",
      "/images/collections/lounge-living/sofas/quatro-3.png",
      "/images/collections/lounge-living/sofas/quatro-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/sofa/",
    "dimensions": [
      "W: 225 cm | D: 100 cm | H: 85 cm",
      "W: 88.58 in | D: 39.37 in | H: 33.46 in",
      "Seat height: 0 cm"
    ]
  },
  {
    "id": "sofa-natura",
    "slug": "natura",
    "name": "Natura",
    "categorySlug": "sofa",
    "images": [
      "/images/collections/lounge-living/sofas/natura.png",
      "/images/collections/lounge-living/sofas/natura-2.png",
      "/images/collections/lounge-living/sofas/natura-3.png",
      "/images/collections/lounge-living/sofas/natura-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/sofa/",
    "dimensions": [
      "W: 340 cm | D: 100 cm | H: 80 cm",
      "W: 133.86 in | D: 39.37 in | H: 31.50 in",
      "Seat height: 0 cm"
    ]
  },
  {
    "id": "consoles-speed-up",
    "slug": "speed-up",
    "name": "Speed Up",
    "categorySlug": "consoles",
    "images": [
      "/images/collections/lounge-living/consoles/speed-up.png",
      "/images/collections/lounge-living/consoles/speed-up-2.png",
      "/images/collections/lounge-living/consoles/speed-up-3.png",
      "/images/collections/lounge-living/consoles/speed-up-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "cover",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/consoles/",
    "about": "The Speed Up features two thermo-formed sliding doors with a distinctive water drop effect, crafted entirely in Dacquacryl—a 3mm-thick high-gloss PMMA veneer on engineered composite wood, available in various colors. The interior includes a drawer on the right side and a shelf made of 8mm-thick clear glass, providing both functionality and elegance. It rests on a central steel base with an epoxy lacquer finish, adding stability and a refined contemporary touch.",
    "dimensions": [
      "W: 220 cm | D: 50 cm | H: 74 cm",
      "Seat height: 0 cm"
    ]
  },
  {
    "id": "consoles-merto",
    "slug": "merto",
    "name": "Merto",
    "categorySlug": "consoles",
    "images": [
      "/images/collections/lounge-living/consoles/merto.png",
      "/images/collections/lounge-living/consoles/merto-2.png",
      "/images/collections/lounge-living/consoles/merto-3.png",
      "/images/collections/lounge-living/consoles/merto-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/consoles/",
    "about": "The Merto Console features a solid, architectural design inspired by column and beam structures, softened by smooth radius details. Crafted entirely from natural wood, it embodies sustainability and authenticity. Its round handles carry symbolic meaning—two on the right representing duality, four in the center symbolizing the elements of nature, and three on the left signifying the cycle of birth, life, and death.",
    "dimensions": [
      "W: 190 cm | D: 53 cm | H: 73 cm",
      "W: 74.8 in | D: 20.8 in | H: 28.7 in"
    ]
  },
  {
    "id": "consoles-arya",
    "slug": "arya",
    "name": "Arya",
    "categorySlug": "consoles",
    "images": [
      "/images/collections/lounge-living/consoles/arya.png",
      "/images/collections/lounge-living/consoles/arya-2.png",
      "/images/collections/lounge-living/consoles/arya-3.png",
      "/images/collections/lounge-living/consoles/arya-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/consoles/",
    "badge": "Signature",
    "dimensions": [
      "120 cm",
      "47.24 in"
    ],
    "featuredHome": true
  },
  {
    "id": "consoles-palis",
    "slug": "palis",
    "name": "Palis",
    "categorySlug": "consoles",
    "images": [
      "/images/collections/lounge-living/consoles/palis.png"
    ],
    "galleryFits": [
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/consoles/"
  },
  {
    "id": "consoles-bermuda",
    "slug": "bermuda",
    "name": "Bermuda",
    "categorySlug": "consoles",
    "images": [
      "/images/collections/lounge-living/consoles/bermuda.png",
      "/images/collections/lounge-living/consoles/bermuda-2.png",
      "/images/collections/lounge-living/consoles/bermuda-3.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/consoles/",
    "dimensions": [
      "W: 182 cm | D: 50.8 cm | H: 78.74 cm",
      "W: 72 in | D: 20 in | H: 31 in"
    ]
  },
  {
    "id": "consoles-holly",
    "slug": "holly",
    "name": "Holly",
    "categorySlug": "consoles",
    "images": [
      "/images/collections/lounge-living/consoles/holly.png",
      "/images/collections/lounge-living/consoles/holly-2.png",
      "/images/collections/lounge-living/consoles/holly-3.png",
      "/images/collections/lounge-living/consoles/holly-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/consoles/",
    "dimensions": [
      "W: 160 cm | D: 45 cm | H: 90 cm",
      "W: 63 in | D: 17.7 in | H: 35.4 in"
    ]
  },
  {
    "id": "consoles-komoda",
    "slug": "komoda",
    "name": "Komoda",
    "categorySlug": "consoles",
    "images": [
      "/images/collections/lounge-living/consoles/komoda.png"
    ],
    "galleryFits": [
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/consoles/"
  },
  {
    "id": "consoles-lester",
    "slug": "lester",
    "name": "Lester",
    "categorySlug": "consoles",
    "images": [
      "/images/collections/lounge-living/consoles/lester.png",
      "/images/collections/lounge-living/consoles/lester-2.png",
      "/images/collections/lounge-living/consoles/lester-3.png",
      "/images/collections/lounge-living/consoles/lester-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/consoles/",
    "dimensions": [
      "W: 179 cm | D: 52 cm | H: 88 cm",
      "W: 70.47 in | D: 20.47 in | H: 34.65 in"
    ]
  },
  {
    "id": "consoles-chubby",
    "slug": "chubby",
    "name": "Chubby",
    "categorySlug": "consoles",
    "images": [
      "/images/collections/lounge-living/consoles/chubby.png",
      "/images/collections/lounge-living/consoles/chubby-2.png",
      "/images/collections/lounge-living/consoles/chubby-3.png",
      "/images/collections/lounge-living/consoles/chubby-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/consoles/",
    "about": "Each piece is hand-made and carved in one single piece of Travertine without assembly. The stone is carefully selected to ensure the “fold” effect.",
    "dimensions": [
      "W: 119 cm | D: 40 cm | H: 85 cm",
      "W: 47 in | D: 15.7 in | H: 33.5 in"
    ]
  },
  {
    "id": "consoles-shark",
    "slug": "shark",
    "name": "Shark",
    "categorySlug": "consoles",
    "images": [
      "/images/collections/lounge-living/consoles/shark.png",
      "/images/collections/lounge-living/consoles/shark-2.png",
      "/images/collections/lounge-living/consoles/shark-3.png",
      "/images/collections/lounge-living/consoles/shark-4.png"
    ],
    "galleryFits": [
      "contain",
      "cover",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/consoles/",
    "about": "This table beautifully combines aesthetic appeal with everyday practicality. Its striking multicolor tempered glass top adds a burst of vibrancy to any setting while offering exceptional durability and heat resistance. Supported by sleek oak wood legs, it balances elegance with strength, making it a perfect fit for modern and eclectic interiors—whether in a home, office, or café.",
    "dimensions": [
      "W: 143 cm | D: 143 cm | H: 25 cm",
      "W: 56.2 in | D: 56.2 in | H: 9.8 in"
    ]
  },
  {
    "id": "consoles-bamboo-consoles",
    "slug": "bamboo-consoles",
    "name": "Bamboo",
    "categorySlug": "consoles",
    "images": [
      "/images/collections/lounge-living/consoles/bamboo.png",
      "/images/collections/lounge-living/consoles/bamboo-2.png",
      "/images/collections/lounge-living/consoles/bamboo-3.png",
      "/images/collections/lounge-living/consoles/bamboo-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/consoles/",
    "dimensions": [
      "W: 150 cm | D: 40 cm | H: 82 cm",
      "W: 59 in | D: 15.7 in | H: 32.2 in"
    ]
  },
  {
    "id": "consoles-mcqueen-low-chest",
    "slug": "mcqueen-low-chest",
    "name": "MCQueen Low Chest",
    "categorySlug": "consoles",
    "images": [
      "/images/collections/lounge-living/consoles/mcqueen-low-chest.png",
      "/images/collections/lounge-living/consoles/mcqueen-low-chest-2.png",
      "/images/collections/lounge-living/consoles/mcqueen-low-chest-3.png",
      "/images/collections/lounge-living/consoles/mcqueen-low-chest-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/consoles/",
    "about": "McQueen Chests provide ample storage in classic forms with a beautiful contrast of materials. The solid wood body is punctuated with cast iron drawer pulls and feet. Each drawer front is made from a single plank of timber, carefully chosen for its beauty and proportions and how well the unique colour and grain works with the other drawer fronts. Drawers are detailed with dovetail joinery and a soft-close mechanism.",
    "dimensions": [
      "W: 131 cm | D: 49 cm | H: 54.5 cm",
      "W: 51.5 in | D: 19.2 in | H: 21.4 in"
    ]
  },
  {
    "id": "consoles-sideboard",
    "slug": "sideboard",
    "name": "Sideboard",
    "categorySlug": "consoles",
    "images": [
      "/images/collections/lounge-living/consoles/sideboard.png",
      "/images/collections/lounge-living/consoles/sideboard-2.png",
      "/images/collections/lounge-living/consoles/sideboard-3.png",
      "/images/collections/lounge-living/consoles/sideboard-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/consoles/",
    "about": "Crafted using traditional joinery techniques, this piece is available in a selection of premium woods—Walnut, White Oak, Sapele, and Maple. Each finish is treated with an all-natural oil and wax blend, enhancing the wood’s natural beauty while providing a smooth, durable surface.",
    "dimensions": [
      "W: 182.2 cm | D: 45.72 cm | H: 71.12 cm",
      "W: 72 in | D: 18 in | H: 28 in"
    ]
  },
  {
    "id": "consoles-wooden-cabinet",
    "slug": "wooden-cabinet",
    "name": "Wooden Cabinet",
    "categorySlug": "consoles",
    "images": [
      "/images/collections/lounge-living/consoles/wooden-cabinet.png",
      "/images/collections/lounge-living/consoles/wooden-cabinet-2.png",
      "/images/collections/lounge-living/consoles/wooden-cabinet-3.png",
      "/images/collections/lounge-living/consoles/wooden-cabinet-4.png"
    ],
    "galleryFits": [
      "contain",
      "cover",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/consoles/",
    "about": "This sideboard brings a touch of sophisticated style to any setting—whether placed in the dining room, living room, hallway, or kitchen. Designed with a spacious interior, it offers ample storage to organize and display your belongings while keeping the space neat and clutter-free. Its versatile design complements every lifestyle, making it a perfect blend of elegance and practicality.",
    "dimensions": [
      "W: 120 cm | D: 40 cm | H: 90 cm",
      "W: 47.2 in | D: 15.7 in | H: 35.4 in"
    ]
  },
  {
    "id": "consoles-trilogy-buffet",
    "slug": "trilogy-buffet",
    "name": "Trilogy Buffet",
    "categorySlug": "consoles",
    "images": [
      "/images/collections/lounge-living/consoles/trilogy-buffet.png",
      "/images/collections/lounge-living/consoles/trilogy-buffet-2.png",
      "/images/collections/lounge-living/consoles/trilogy-buffet-3.png",
      "/images/collections/lounge-living/consoles/trilogy-buffet-4.png"
    ],
    "galleryFits": [
      "contain",
      "cover",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/consoles/",
    "about": "The cabinet is crafted from high-quality plywood and veneer, featuring an oak veneer option with a refined matte finish. Its sturdy base is made of black powder-coated metal, ensuring durability and a sleek contemporary look. The shelves are available in either transparent tempered glass or wood, allowing customization to suit your style and functional needs.",
    "dimensions": [
      "W: 180 cm | D: 50 cm | H: 75 cm",
      "W: 70.9 in | D: 19.7 in | H: 29.5 in"
    ]
  },
  {
    "id": "consoles-cube-desk",
    "slug": "cube-desk",
    "name": "Cube Desk",
    "categorySlug": "consoles",
    "images": [
      "/images/collections/lounge-living/consoles/cube-desk.png",
      "/images/collections/lounge-living/consoles/cube-desk-2.png",
      "/images/collections/lounge-living/consoles/cube-desk-3.png",
      "/images/collections/lounge-living/consoles/cube-desk-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/consoles/",
    "about": "The Cube Desk collection combines refined craftsmanship with modern functionality. Its asymmetric design features a tubular metal frame with integrated cable management and a desktop made from double MDF panels, finished in either Pelle Frau® leather or Canaletto walnut veneer with a central leather inlay. A rotating cube supports one side, offering two drawers, a filing drawer with lock, and open aluminium shelving. Matching CEO Cube Meeting Tables—available in round, rectangular, or oval forms—feature leather-upholstered surfaces and black-painted metal frames, with optional “President Area” detailing in contrasting leather. Hardware versions include concealed cable management systems with leather panels or sheet metal doors, ensuring seamless organization and elegant executive appeal.",
    "dimensions": [
      "W: 0 cm | D: 0 cm | H: 0 cm",
      "Seat height: 0 cm"
    ]
  },
  {
    "id": "consoles-fidelio",
    "slug": "fidelio",
    "name": "Fidelio",
    "categorySlug": "consoles",
    "images": [
      "/images/collections/lounge-living/consoles/fidelio.png",
      "/images/collections/lounge-living/consoles/fidelio-3.png",
      "/images/collections/lounge-living/consoles/fidelio-4.png"
    ],
    "galleryFits": [
      "contain",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/consoles/",
    "about": "This table features a solid ash base in a Moka or Wengé stain, supporting double triangular-section uprights. The steel mounting plates are finished in matte black, complemented by brushed steel spacers with a natural brass finish. Self-adhesive felt pads protect the floor. The top is available in polished Emperador or Calacatta Gold marble, treated with transparent polyester for enhanced durability and liquid resistance. Calacatta Gold marble is also offered in a semi-polished, water-repellent finish for a more natural look. The marble top rests on an MDF support panel with a matte black, scratch-resistant coating and reinforced with a technical mesh for strength. Alternatively, the top can be made in birch plywood upholstered with Saddle Extra leather upon request.",
    "dimensions": [
      "W: 175 cm | D: 45 cm | H: 75 cm",
      "W: 68.9 in | D: 17.7 in | H: 29.5 in"
    ]
  },
  {
    "id": "consoles-fidelio-low",
    "slug": "fidelio-low",
    "name": "Fidelio Low",
    "categorySlug": "consoles",
    "images": [
      "/images/collections/lounge-living/consoles/fidelio-low.png",
      "/images/collections/lounge-living/consoles/fidelio-low-2.png",
      "/images/collections/lounge-living/consoles/fidelio-low-3.png",
      "/images/collections/lounge-living/consoles/fidelio-low-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/consoles/",
    "about": "The Fidelio Low sideboard combines modern elegance with refined craftsmanship. Its solid ash and birch plywood frame ensures durability, while the top—available in Moka-stained ash or premium marble—adds a touch of sophistication. Leather-upholstered sides with optional contrasting stitching enhance its contemporary aesthetic, making it a statement piece for any refined living space.",
    "dimensions": [
      "W: 180 cm | D: 52 cm | H: 77 cm",
      "W: 70.9 in | D: 20.5 in | H: 30.3 in"
    ]
  },
  {
    "id": "consoles-trust-regular-desk",
    "slug": "trust-regular-desk",
    "name": "Trust Regular Desk",
    "categorySlug": "consoles",
    "images": [
      "/images/collections/lounge-living/consoles/trust-regular-desk.png",
      "/images/collections/lounge-living/consoles/trust-regular-desk-2.png",
      "/images/collections/lounge-living/consoles/trust-regular-desk-3.png",
      "/images/collections/lounge-living/consoles/trust-regular-desk-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/consoles/",
    "about": "The Trust Regular desks redefine the traditional workspace with fluid, inviting forms that promote openness and collaboration. Designed without sharp corners, their gently tapered edges ensure comfort and ergonomic support. Available in two versions—Trust Iconic, featuring a wavy, irregular profile for shared use, and Trust Regular, with a classic rectangular shape—each comes in three sizes. Both models also offer an asymmetric option, supported by a leg on one side and a cabinet on the other, blending functionality with contemporary design.",
    "dimensions": [
      "W: 0 cm | D: 0 cm | H: 0 cm",
      "Seat height: 0 cm"
    ]
  },
  {
    "id": "consoles-trust-small-desk",
    "slug": "trust-small-desk",
    "name": "Trust Small Desk",
    "categorySlug": "consoles",
    "images": [
      "/images/collections/lounge-living/consoles/trust-small-desk.png",
      "/images/collections/lounge-living/consoles/trust-small-desk-2.png",
      "/images/collections/lounge-living/consoles/trust-small-desk-3.png",
      "/images/collections/lounge-living/consoles/trust-small-desk-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "cover",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/consoles/",
    "about": "The Trust Small desk collection reimagines the traditional workspace with soft, flowing lines that promote openness and comfort. Available in two versions—Trust Iconic, with a wavy profile for collaborative use, and Trust Regular, with a refined rectangular form—each comes in multiple sizes, including asymmetric options combining a leg and storage cabinet. Finishes include Techno Wood and full or partial leather upholstery, with seamless craftsmanship that blends technology and artistry. Designed for versatility, Trust desks can be equipped with custom cable management, modesty panels, and integrated leather or wood workpads, making them ideal for both executive and home environments.",
    "dimensions": [
      "W: 145 cm | D: 68 cm | H: 74 cm",
      "W: 57.1 in | D: 26.8 in | H: 29.1 in"
    ]
  },
  {
    "id": "consoles-furnituno-sideboard",
    "slug": "furnituno-sideboard",
    "name": "Furnituno Sideboard",
    "categorySlug": "consoles",
    "images": [
      "/images/collections/lounge-living/consoles/furnituno-sideboard.png",
      "/images/collections/lounge-living/consoles/furnituno-sideboard-2.png",
      "/images/collections/lounge-living/consoles/furnituno-sideboard-3.png",
      "/images/collections/lounge-living/consoles/furnituno-sideboard-4.png"
    ],
    "galleryFits": [
      "contain",
      "cover",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/consoles/",
    "about": "This striking sideboard showcases a sculptural, modern design defined by sharp geometric lines and refined craftsmanship. Crafted from warm-toned wood, its asymmetrical front features angled panel detailing that creates depth and visual interest, while subtly highlighting the natural grain. Slim, tapered legs add a sense of lightness and contrast beautifully with the bold form of the cabinet. Both functional and artistic, this sideboard works effortlessly as a statement piece in contemporary living or dining spaces, offering elegant storage with a distinctly architectural presence.",
    "dimensions": [
      "W: 0 cm | D: 0 cm | H: 0 cm",
      "W: 0 in | D: 0 in | H: 0 in"
    ]
  },
  {
    "id": "consoles-american-solid-wood-shoe-cabinet",
    "slug": "american-solid-wood-shoe-cabinet",
    "name": "American Solid Wood Shoe Cabinet",
    "categorySlug": "consoles",
    "images": [
      "/images/collections/lounge-living/consoles/american-solid-wood-shoe-cabinet.png",
      "/images/collections/lounge-living/consoles/american-solid-wood-shoe-cabinet-2.png",
      "/images/collections/lounge-living/consoles/american-solid-wood-shoe-cabinet-3.png",
      "/images/collections/lounge-living/consoles/american-solid-wood-shoe-cabinet-4.png"
    ],
    "galleryFits": [
      "contain",
      "cover",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/consoles/",
    "dimensions": [
      "W: 149.9 cm | D: 39.9 cm | H: 89.9 cm"
    ]
  },
  {
    "id": "loungers-rico-divan",
    "slug": "rico-divan",
    "name": "Rico Divan",
    "categorySlug": "loungers",
    "images": [
      "/images/collections/lounge-living/loungers/rico-divan.png",
      "/images/collections/lounge-living/loungers/rico-divan-2.png",
      "/images/collections/lounge-living/loungers/rico-divan-3.png",
      "/images/collections/lounge-living/loungers/rico-divan-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/loungers/",
    "badge": "Bespoke",
    "about": "The Rico series welcomes curves and volumes into a classic design defined by soft lines and an embracing expression. The Divan is a piece of furniture all its own. It could pass as a daybed, bears a resemblance to a settee, and gives off chaise lounge vibes. Upholstered in a beautifully faded velvet, the soft yet hard-wearing fabric has an enticing, subtle sheen. The curvaceous nature of the series adds a modern union of comfort and elegance to any room and makes you feel drawn into its motherly embrace.",
    "dimensions": [
      "W: 203 cm | D: 84 cm | H: 76.5 cm",
      "W: 79.9 in | D: 33.1 in | H: 30.1 in"
    ],
    "featuredHome": true
  },
  {
    "id": "loungers-reece",
    "slug": "reece",
    "name": "Reece",
    "categorySlug": "loungers",
    "images": [
      "/images/collections/lounge-living/loungers/reece.png",
      "/images/collections/lounge-living/loungers/reece-2.png",
      "/images/collections/lounge-living/loungers/reece-3.png",
      "/images/collections/lounge-living/loungers/reece-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/loungers/",
    "dimensions": [
      "W: 75 in | D: 32 in | H: 30 in",
      "W: 190.5 cm | D: 81.3 cm | H: 76.2 cm"
    ]
  },
  {
    "id": "loungers-grid",
    "slug": "grid",
    "name": "Grid",
    "categorySlug": "loungers",
    "images": [
      "/images/collections/lounge-living/loungers/grid.png",
      "/images/collections/lounge-living/loungers/grid-2.png",
      "/images/collections/lounge-living/loungers/grid-3.png",
      "/images/collections/lounge-living/loungers/grid-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/loungers/",
    "dimensions": [
      "W: 187 cm | D: 71 cm | H: 92 cm",
      "W: 73.6 in | D: 28.0 in | H: 36.2 in",
      "Seat height: 45 cm"
    ]
  },
  {
    "id": "loungers-bon-ton",
    "slug": "bon-ton",
    "name": "Bon Ton",
    "categorySlug": "loungers",
    "images": [
      "/images/collections/lounge-living/loungers/bon-ton.png",
      "/images/collections/lounge-living/loungers/bon-ton-2.png",
      "/images/collections/lounge-living/loungers/bon-ton-3.png",
      "/images/collections/lounge-living/loungers/bon-ton-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/loungers/",
    "about": "This lounger features a finely contoured shell that embraces the seat, highlighted by a distinctive metal accent on the backrest. The harmonious balance between its rigid frame and soft cushioning creates a smooth, enveloping silhouette. It includes a pre-cover in memory foam for superior comfort and a final cover available in fabric or leather. The base is crafted in metal with elegantly rounded corners, enhancing its modern and refined appeal.",
    "dimensions": [
      "W: 160 cm | D: 90 cm | H: 86 cm",
      "W: 63.0 in | D: 35.4 in | H: 33.9 in",
      "Seat height: 45 cm"
    ]
  },
  {
    "id": "loungers-lilypad",
    "slug": "lilypad",
    "name": "Lilypad",
    "categorySlug": "loungers",
    "images": [
      "/images/collections/lounge-living/loungers/lilypad.png",
      "/images/collections/lounge-living/loungers/lilypad-2.png",
      "/images/collections/lounge-living/loungers/lilypad-3.png",
      "/images/collections/lounge-living/loungers/lilypad-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/loungers/",
    "dimensions": [
      "W: 152.4 cm | D: 83.8 cm | H: 73.7 cm",
      "W: 60 in | D: 33 in | H: 29 in",
      "Seat height: 0 cm"
    ]
  },
  {
    "id": "loungers-torres",
    "slug": "torres",
    "name": "Torres",
    "categorySlug": "loungers",
    "images": [
      "/images/collections/lounge-living/loungers/torres.png",
      "/images/collections/lounge-living/loungers/torres-2.png",
      "/images/collections/lounge-living/loungers/torres-3.png",
      "/images/collections/lounge-living/loungers/torres-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/loungers/",
    "about": "Designed for both exterior and interior use, this piece features a durable frame crafted from powder-coated steel with a refined blackened bronze finish, ensuring lasting strength and a sophisticated appearance in any setting.",
    "dimensions": [
      "W: 225 cm | D: 83 cm | H: 55 cm",
      "W: 88.6 in | D: 32.7 in | H: 21.7 in",
      "Seat height: 37.5 cm"
    ]
  },
  {
    "id": "loungers-epoq",
    "slug": "epoq",
    "name": "Epoq",
    "categorySlug": "loungers",
    "images": [
      "/images/collections/lounge-living/loungers/epoq.png",
      "/images/collections/lounge-living/loungers/epoq-2.png",
      "/images/collections/lounge-living/loungers/epoq-3.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/loungers/",
    "about": "Upholstered in leather or fabric. Seat cushion in feather duvet and Dacron on HR foam core 40 kg/m3. Padded back cushion and buttons in HR leather foam 36 kg/m3. Structure in solid beech, plywood and engineered composite wood. Cross-webbing elastic straps suspension. Base in solid wood with Taupe or Black stain finish. Also available in other dimensions, as an armchair and ottoman. Deco cushions available as an option",
    "dimensions": [
      "W: 160 cm | D: 72 cm | H: 36 cm",
      "W: 63.0 in | D: 28.3 in | H: 14.2 in",
      "Seat height: 38 cm"
    ]
  },
  {
    "id": "loungers-lepli",
    "slug": "lepli",
    "name": "Lepli",
    "categorySlug": "loungers",
    "images": [
      "/images/collections/lounge-living/loungers/lepli.png",
      "/images/collections/lounge-living/loungers/lepli-2.png",
      "/images/collections/lounge-living/loungers/lepli-3.png",
      "/images/collections/lounge-living/loungers/lepli-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/loungers/",
    "about": "In the version with storage compartment, the side shells are in moulded rigid polyurethane, the metal parts of the opening mechanism and the zips are in nickel-plated steel and zamak, and the lid is in birch plywood. The base is in poplar plywood with a scratch-resistant black lacquered MDF bottom. The seat is padded with polyurethane foam and polyester wadding (the model with storage compartment has polyurethane foam padding for the structure and lid).",
    "dimensions": [
      "W: 121 cm | D: 45 cm | H: 42 cm",
      "W: 47.6 in | D: 17.7 in | H: 16.5 in",
      "Seat height: 0 cm"
    ]
  },
  {
    "id": "loungers-brera",
    "slug": "brera",
    "name": "Brera",
    "categorySlug": "loungers",
    "images": [
      "/images/collections/lounge-living/loungers/brera.png",
      "/images/collections/lounge-living/loungers/brera-2.png",
      "/images/collections/lounge-living/loungers/brera-3.png",
      "/images/collections/lounge-living/loungers/brera-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/loungers/",
    "about": "This modern tufted upholstered leather bench combines sophistication, comfort, and craftsmanship in one elegant piece. Featuring clean lines and a minimalist design, it’s upholstered in premium-quality leather that adds a luxurious touch while ensuring durability and easy care. Expertly handcrafted with a sturdy wooden frame, this bench showcases a refined leather finish and contemporary appeal—perfect for enhancing any modern living space.",
    "dimensions": [
      "W: 146 cm | D: 43 cm | H: 43 cm",
      "W: 57.5 in | D: 16.9 in | H: 16.9 in",
      "Seat height: 0 cm"
    ]
  },
  {
    "id": "loungers-boborelax",
    "slug": "boborelax",
    "name": "Boborelax",
    "categorySlug": "loungers",
    "images": [
      "/images/collections/lounge-living/loungers/boborelax.png",
      "/images/collections/lounge-living/loungers/boborelax-2.png",
      "/images/collections/lounge-living/loungers/boborelax-3.png",
      "/images/collections/lounge-living/loungers/boborelax-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/loungers/",
    "dimensions": [
      "W: 135 cm | D: 65 cm | H: 76 cm",
      "W: 53.1 in | D: 25.6 in | H: 29.9 in",
      "Seat height: 0 cm"
    ]
  },
  {
    "id": "loungers-dormeuse",
    "slug": "dormeuse",
    "name": "Dormeuse",
    "categorySlug": "loungers",
    "images": [
      "/images/collections/lounge-living/loungers/dormeuse.png",
      "/images/collections/lounge-living/loungers/dormeuse-2.png",
      "/images/collections/lounge-living/loungers/dormeuse-3.png",
      "/images/collections/lounge-living/loungers/dormeuse-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/loungers/",
    "dimensions": [
      "W: 193 cm | D: 73 cm | H: 48 cm",
      "W: 76.0 in | D: 28.7 in | H: 18.9 in",
      "Seat height: 0 cm"
    ]
  },
  {
    "id": "loungers-fabric-chaise",
    "slug": "fabric-chaise",
    "name": "Fabric Chaise",
    "categorySlug": "loungers",
    "images": [
      "/images/collections/lounge-living/loungers/fabric-chaise.png",
      "/images/collections/lounge-living/loungers/fabric-chaise-2.png",
      "/images/collections/lounge-living/loungers/fabric-chaise-3.png",
      "/images/collections/lounge-living/loungers/fabric-chaise-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/loungers/",
    "about": "The Fabric Chaise Longue, originally designed by Joe Colombo in 1967 and reissued by Tacchini, remains a symbol of futuristic and flexible design. This modular seating system features cushions in six different sizes, allowing endless configurations inspired by the dynamic spirit of the 1960s. The collection includes an armchair, pouf, and chaise longue, all crafted with variable-density polyurethane foam padding and removable covers for comfort, adaptability, and timeless style.",
    "dimensions": [
      "W: 180 cm | D: 90 cm | H: 53 cm",
      "W: 70.9 in | D: 35.4 in | H: 20.9 in",
      "Seat height: 0 cm"
    ]
  },
  {
    "id": "loungers-adley-pouf",
    "slug": "adley-pouf",
    "name": "Adley Pouf",
    "categorySlug": "loungers",
    "images": [
      "/images/collections/lounge-living/loungers/adley-pouf.png",
      "/images/collections/lounge-living/loungers/adley-pouf-2.png",
      "/images/collections/lounge-living/loungers/adley-pouf-3.png",
      "/images/collections/lounge-living/loungers/adley-pouf-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/loungers/",
    "dimensions": [
      "W: 50.2 cm | D: 45.1 cm | H: 41.9 cm",
      "W: 19.75 in | D: 17.75 in | H: 16.5 in",
      "Seat height: 38 cm"
    ]
  },
  {
    "id": "loungers-bay-lounge-foster",
    "slug": "bay-lounge-foster",
    "name": "Bay Lounge Foster",
    "categorySlug": "loungers",
    "images": [
      "/images/collections/lounge-living/loungers/bay-lounge-foster.png",
      "/images/collections/lounge-living/loungers/bay-lounge-foster-2.png",
      "/images/collections/lounge-living/loungers/bay-lounge-foster-3.png",
      "/images/collections/lounge-living/loungers/bay-lounge-foster-4.png"
    ],
    "galleryFits": [
      "contain",
      "cover",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/loungers/",
    "about": "The BAY Lounge seating system is designed to enhance public spaces such as airports, universities, and healthcare facilities with versatile and elegant comfort. Its structure combines MDF, solid beech, and birch plywood for strength and durability. Fully padded on the seat and around the perimeter, each piece can be upholstered in Pelle Frau® leather or premium fabric, available in a wide range of colors, shapes, and sizes to suit diverse architectural and aesthetic needs.",
    "dimensions": [
      "W: 0 cm | D: 0 cm | H: 0 cm",
      "Seat height: 0 cm"
    ]
  },
  {
    "id": "puffy-smurf",
    "slug": "smurf",
    "name": "Smurf",
    "categorySlug": "puffy",
    "images": [
      "/images/collections/lounge-living/puffy/smurf.png",
      "/images/collections/lounge-living/puffy/smurf-2.png",
      "/images/collections/lounge-living/puffy/smurf-3.png",
      "/images/collections/lounge-living/puffy/smurf-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/puffy/",
    "dimensions": [
      "W: 50 cm | D: 48 cm | H: 50 cm",
      "W: 19.7 in | D: 18.9 in | H: 19.7 in",
      "Seat height: 0 cm"
    ]
  },
  {
    "id": "puffy-lepli-puffy",
    "slug": "lepli-puffy",
    "name": "Lepli",
    "categorySlug": "puffy",
    "images": [
      "/images/collections/lounge-living/puffy/lepli.png",
      "/images/collections/lounge-living/puffy/lepli-2.png",
      "/images/collections/lounge-living/puffy/lepli-3.png",
      "/images/collections/lounge-living/puffy/lepli-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/puffy/",
    "about": "In the version with storage compartment, the side shells are in moulded rigid polyurethane, the metal parts of the opening mechanism and the zips are in nickel-plated steel and zamak, and the lid is in birch plywood. The base is in poplar plywood with a scratch-resistant black lacquered MDF bottom. The seat is padded with polyurethane foam and polyester wadding (the model with storage compartment has polyurethane foam padding for the structure and lid).",
    "dimensions": [
      "W: 121 cm | D: 45 cm | H: 42 cm",
      "W: 47.6 in | D: 17.7 in | H: 16.5 in",
      "Seat height: 0 cm"
    ]
  },
  {
    "id": "puffy-duo-bench",
    "slug": "duo-bench",
    "name": "Duo Bench",
    "categorySlug": "puffy",
    "images": [
      "/images/collections/lounge-living/puffy/duo-bench.png",
      "/images/collections/lounge-living/puffy/duo-bench-2.png",
      "/images/collections/lounge-living/puffy/duo-bench-3.png",
      "/images/collections/lounge-living/puffy/duo-bench-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "cover",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/puffy/",
    "about": "The small DUO bench is a versatile and functional entryway bench with solid ash wood frame in a variety of finishes. The seat upholstery is made of leather or fabric. The DUO bench is a great fit for small spaces or bedrooms. Due to its versatility, the bench can be used as a decorative element, a seat for guests or a storage shelf.",
    "dimensions": [
      "W: 130 cm | D: 40 cm | H: 46 cm",
      "W: 51.2 in | D: 15.7 in | H: 18.1 in",
      "Seat height: 0 cm"
    ]
  },
  {
    "id": "puffy-alfa-makeup",
    "slug": "alfa-makeup",
    "name": "Alfa Makeup",
    "categorySlug": "puffy",
    "images": [
      "/images/collections/lounge-living/puffy/alfa-makeup.png",
      "/images/collections/lounge-living/puffy/alfa-makeup-2.png",
      "/images/collections/lounge-living/puffy/alfa-makeup-3.png",
      "/images/collections/lounge-living/puffy/alfa-makeup-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/puffy/",
    "dimensions": [
      "W: 50 cm | D: 56 cm | H: 50 cm",
      "W: 19.7 in | D: 22.0 in | H: 19.7 in",
      "Seat height: 0 cm"
    ]
  },
  {
    "id": "puffy-fox-lagom",
    "slug": "fox-lagom",
    "name": "Fox lagom",
    "categorySlug": "puffy",
    "images": [
      "/images/collections/lounge-living/puffy/fox-lagom.png",
      "/images/collections/lounge-living/puffy/fox-lagom-2.png",
      "/images/collections/lounge-living/puffy/fox-lagom-3.png",
      "/images/collections/lounge-living/puffy/fox-lagom-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "cover",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/puffy/",
    "about": "Fox Lagom is a high-performance 100% polyester fabric designed for modern upholstery applications. With a substantial weight of 518 gr/m², it offers a rich, durable texture and exceptional resistance to wear and tear. The fabric demonstrates outstanding tensile and tear strength (Warp/Weft: 500/500 N and 40/40 N respectively), ensuring long-lasting performance even in high-traffic environments.",
    "dimensions": [
      "W: 78 cm | D: 78 cm | H: 40 cm",
      "W: 30.7 in | D: 30.7 in | H: 15.7 in",
      "Seat height: 0 cm"
    ]
  },
  {
    "id": "puffy-ruru",
    "slug": "ruru",
    "name": "Ruru",
    "categorySlug": "puffy",
    "images": [
      "/images/collections/lounge-living/puffy/ruru.png",
      "/images/collections/lounge-living/puffy/ruru-2.png",
      "/images/collections/lounge-living/puffy/ruru-3.png",
      "/images/collections/lounge-living/puffy/ruru-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/puffy/",
    "dimensions": [
      "W: 61 cm | D: 48 cm | H: 44 cm",
      "W: 24.0 in | D: 18.9 in | H: 17.3 in",
      "Seat height: 0 cm"
    ]
  },
  {
    "id": "puffy-tandt",
    "slug": "tandt",
    "name": "T&T",
    "categorySlug": "puffy",
    "images": [
      "/images/collections/lounge-living/puffy/tandt.png",
      "/images/collections/lounge-living/puffy/tandt-2.png",
      "/images/collections/lounge-living/puffy/tandt-3.png",
      "/images/collections/lounge-living/puffy/tandt-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/puffy/",
    "dimensions": [
      "W: 42.5 cm | D: 42.5 cm | H: 42.5 cm",
      "W: 16.7 in | D: 16.7 in | H: 16.7 in",
      "Seat height: 0 cm"
    ]
  },
  {
    "id": "puffy-gaof",
    "slug": "gaof",
    "name": "Gaof",
    "categorySlug": "puffy",
    "images": [
      "/images/collections/lounge-living/puffy/gaof.png",
      "/images/collections/lounge-living/puffy/gaof-2.png",
      "/images/collections/lounge-living/puffy/gaof-3.png",
      "/images/collections/lounge-living/puffy/gaof-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/puffy/",
    "about": "This versatile wooden stool is the perfect match for your dressing table, combining functionality with elegant design. Measuring 42x47.5 cm, it is sturdy, durable, and resistant to deformation. The multi-purpose design allows it to serve as a footstool, coffee table, side table, or extra seat for guests — ideal for use in the bedroom, living room, entryway, office, or dormitory. Its compact structure makes it perfect for small spaces, enhancing home décor with a blend of comfort and style. Built with lasting strength, this vanity stool ensures years of dependable use and timeless appeal.",
    "dimensions": [
      "W: 42 cm | D: 47.5 cm",
      "W: 16.5 in | D: 18.7 in",
      "Seat height: 47.5 cm | 18.7 in"
    ]
  },
  {
    "id": "puffy-adriana-hoyos",
    "slug": "adriana-hoyos",
    "name": "Adriana Hoyos",
    "categorySlug": "puffy",
    "images": [
      "/images/collections/lounge-living/puffy/adriana-hoyos.png",
      "/images/collections/lounge-living/puffy/adriana-hoyos-2.png",
      "/images/collections/lounge-living/puffy/adriana-hoyos-3.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/puffy/",
    "dimensions": [
      "W: 50.8 cm | D: 45.7 cm | H: 40.6 cm",
      "W: 20 in | D: 18 in | H: 16 in",
      "Seat height: 0 cm"
    ]
  },
  {
    "id": "puffy-delfin",
    "slug": "delfin",
    "name": "Delfin",
    "categorySlug": "puffy",
    "images": [
      "/images/collections/lounge-living/puffy/delfin.png",
      "/images/collections/lounge-living/puffy/delfin-2.png",
      "/images/collections/lounge-living/puffy/delfin-3.png",
      "/images/collections/lounge-living/puffy/delfin-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/puffy/",
    "about": "This shoe bench offers a pleasant seating experience with its 15 cm thick breathable padded cushion made of soft, highly elastic foam. Designed for both comfort and aesthetics, it features clean lines, a delicate wood texture, and a silky smooth surface that enhances your home décor. The intelligent armrest design not only adds a refreshing touch but also ensures safety for children and the elderly. Crafted from high-strength rubber wood, this sturdy bench is built to last and promises years of enjoyment. Compact and versatile, it can easily be moved and used in various spaces — as a vanity chair in the bedroom, a stool in the living room, or wherever you need extra seating.",
    "dimensions": [
      "W: 67 cm | D: 43 cm | H: 53 cm",
      "W: 26.4 in | D: 16.9 in | H: 20.9 in",
      "Seat height: 53 cm"
    ]
  },
  {
    "id": "puffy-mio",
    "slug": "mio",
    "name": "Mio",
    "categorySlug": "puffy",
    "images": [
      "/images/collections/lounge-living/puffy/mio.png",
      "/images/collections/lounge-living/puffy/mio-2.png",
      "/images/collections/lounge-living/puffy/mio-3.png",
      "/images/collections/lounge-living/puffy/mio-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/puffy/",
    "about": "Mio Side Tables are crafted with precision and elegance, available in oak or brushed oak finishes. Their minimalist design and refined texture make them a versatile and stylish addition to any living space, seamlessly blending with both modern and classic interiors.",
    "dimensions": [
      "W: 45.0 cm | D: 45.0 cm | H: 55.11 cm",
      "W: 17.7 in | D: 17.7 in | H: 17.7 in",
      "Seat height: 38 cm"
    ]
  },
  {
    "id": "puffy-steve",
    "slug": "steve",
    "name": "Steve",
    "categorySlug": "puffy",
    "images": [
      "/images/collections/lounge-living/puffy/steve.png",
      "/images/collections/lounge-living/puffy/steve-2.png",
      "/images/collections/lounge-living/puffy/steve-3.png",
      "/images/collections/lounge-living/puffy/steve-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/puffy/",
    "dimensions": [
      "W: 75.5 cm | D: 75.5 cm | H: 45 cm",
      "W: 29.7 in | D: 29.7 in | H: 17.7 in",
      "Seat height: 0 cm"
    ]
  },
  {
    "id": "puffy-tenere",
    "slug": "tenere",
    "name": "Tenere",
    "categorySlug": "puffy",
    "images": [
      "/images/collections/lounge-living/puffy/tenere.png",
      "/images/collections/lounge-living/puffy/tenere-2.png",
      "/images/collections/lounge-living/puffy/tenere-3.png",
      "/images/collections/lounge-living/puffy/tenere-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/puffy/",
    "about": "Tenere is a low-lying ottoman with a wooden frame and soft, rounded upholstered cushions.‎ Available in French oak, an ultra-matte finish or a high-gloss finish, and with your preferred covering from our collection of fabrics and leathers.‎ The wooden structure, carved to resemble a scoop, cradles the plush base cushion, making it seemingly levitate above the ground, further enhancing the impression of soft comfort.‎",
    "dimensions": [
      "W: 90 cm | D: 85 cm | H: 39 cm",
      "W: 35.4 in | D: 33.5 in | H: 15.4 in",
      "Seat height: 0 cm"
    ]
  },
  {
    "id": "puffy-adley",
    "slug": "adley",
    "name": "Adley",
    "categorySlug": "puffy",
    "images": [
      "/images/collections/lounge-living/puffy/adley.png",
      "/images/collections/lounge-living/puffy/adley-2.png",
      "/images/collections/lounge-living/puffy/adley-3.png",
      "/images/collections/lounge-living/puffy/adley-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/puffy/",
    "dimensions": [
      "W: 50 cm | D: 45 cm | H: 42 cm",
      "W: 19.7 in | D: 17.7 in | H: 16.5 in",
      "Seat height: 0 cm"
    ]
  },
  {
    "id": "puffy-wam",
    "slug": "wam",
    "name": "Wam",
    "categorySlug": "puffy",
    "images": [
      "/images/collections/lounge-living/puffy/wam.png",
      "/images/collections/lounge-living/puffy/wam-2.png",
      "/images/collections/lounge-living/puffy/wam-3.png",
      "/images/collections/lounge-living/puffy/wam-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/puffy/",
    "about": "An elegant upholstered pouf featuring a sturdy metal frame, available in either a brushed bronze or matte black finish. Its refined design combines comfort with contemporary style, making it a versatile piece that complements both modern and classic interiors. Perfect as an extra seat, footrest, or accent piece in any living space.",
    "dimensions": [
      "W: 66 cm | D: 46 cm | H: 46 cm",
      "W: 26.0 in | D: 18.1 in | H: 18.1 in",
      "Seat height: 0 cm"
    ]
  },
  {
    "id": "puffy-ray",
    "slug": "ray",
    "name": "Ray",
    "categorySlug": "puffy",
    "images": [
      "/images/collections/lounge-living/puffy/ray.png",
      "/images/collections/lounge-living/puffy/ray-2.png",
      "/images/collections/lounge-living/puffy/ray-3.png",
      "/images/collections/lounge-living/puffy/ray-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/puffy/",
    "badge": "Bespoke",
    "about": "A modern rectangular pouf designed to bring elegance and functionality to any space. Perfect for the living room, hallway, or bedroom, it features a sleek silhouette crafted from premium wood or metal. Available in luxurious leather or soft fabric finishes, this high-end pouf offers both comfort and sophistication, making it a refined addition to contemporary interiors.",
    "dimensions": [
      "W: 40 cm | D: 42 cm | H: 42 cm",
      "W: 15.7 in | D: 16.5 in | H: 16.5 in",
      "Seat height: 38 cm"
    ],
    "featuredHome": true
  },
  {
    "id": "puffy-rollins",
    "slug": "rollins",
    "name": "Rollins",
    "categorySlug": "puffy",
    "images": [
      "/images/collections/lounge-living/puffy/rollins.png",
      "/images/collections/lounge-living/puffy/rollins-2.png",
      "/images/collections/lounge-living/puffy/rollins-3.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/puffy/",
    "about": "The Rollins Pouf is a modern rectangular accent piece designed for sophistication and versatility. Ideal for the living room, hallway, or bedroom, it blends style and comfort effortlessly. Crafted from high-quality wood or metal, and available in premium leather or soft fabric finishes, this high-end pouf adds a touch of elegance to any contemporary space.",
    "dimensions": [
      "W: 46 cm | D: 57 cm | H: 46 cm",
      "W: 18.1 in | D: 22.4 in | H: 18.1 in",
      "Seat height: 38 cm"
    ]
  },
  {
    "id": "puffy-squash",
    "slug": "squash",
    "name": "Squash",
    "categorySlug": "puffy",
    "images": [
      "/images/collections/lounge-living/puffy/squash.png",
      "/images/collections/lounge-living/puffy/squash-2.png",
      "/images/collections/lounge-living/puffy/squash-3.png",
      "/images/collections/lounge-living/puffy/squash-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "cover",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/puffy/",
    "about": "The Squash Pouf is the perfect companion to the armchair from the same collection, offering both comfort and style. Built with a durable birch plywood frame, it features lightly padded legs with polyurethane foam for a soft touch. The removable cushion, padded with polyurethane foam and polyester wadding, ensures lasting comfort and can be fully upholstered in premium leather or elegant fabric to suit your interior.",
    "dimensions": [
      "W: 72 cm | D: 63 cm | H: 40.5 cm",
      "W: 28.3 in | D: 24.8 in | H: 15.9 in",
      "Seat height: 0 cm"
    ]
  },
  {
    "id": "recliners-norflok",
    "slug": "norflok",
    "name": "Norflok",
    "categorySlug": "recliners",
    "images": [
      "/images/collections/lounge-living/recliners/norflok.png",
      "/images/collections/lounge-living/recliners/norflok-2.jpg",
      "/images/collections/lounge-living/recliners/norflok-3.png",
      "/images/collections/lounge-living/recliners/norflok-4.png"
    ],
    "galleryFits": [
      "contain",
      "cover",
      "contain",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/recliners/",
    "about": "Discover endless relaxation with the Norfolk modular electric reclining lounge. With its curvilinear armrests, supportive backrests, electric headrests, electric footrests and luxurious buttery-soft New Georgia leather, Norfolk will exceed your expectations. For customised comfort, add storage consoles, wireless charging plates and retractable drink holders. Available in a range of quality leathers and colours.",
    "dimensions": [
      "Width: 220 cm (86.6 inches) Depth: 80 cm (31.5 inches) Height: 90 cm (35.4 inches)",
      "Seat Height: 38 cm (15 inches)"
    ]
  },
  {
    "id": "recliners-jaeger",
    "slug": "jaeger",
    "name": "Jaeger",
    "categorySlug": "recliners",
    "images": [
      "/images/collections/lounge-living/recliners/jaeger.png",
      "/images/collections/lounge-living/recliners/jaeger-2.png",
      "/images/collections/lounge-living/recliners/jaeger-3.png",
      "/images/collections/lounge-living/recliners/jaeger-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/recliners/",
    "about": "The Jaeger Sofa redefines relaxation with its oversized, deep, and spacious seating designed for ultimate comfort. Featuring a unique cuddler section made for two, it’s perfect for cozy moments or shared lounging. The advanced zero-gravity recliner mechanism elevates your legs above heart level, promoting circulation, reducing joint pressure, and delivering exceptional lumbar support. Power footrest and headrest controls are discreetly hidden on the side for a clean, minimal look. Built with no-sag sinuous springs, high-density foam, and a soft duvet wrap of 30% feather and 70% polyester fiber, the Jaeger offers luxurious support from seat to headrest. An optional console adds convenience with electric-powered drink holders, wireless charging, USB and Type-C ports, and hidden storage. Upholstered in a plush Summer bouclé-style fabric available in a wide range of trendy colors, the Jaeger Sofa blends modern design, comfort, and functionality effortlessly.",
    "dimensions": [
      "W: 337 cm | D: 146 cm | H: 78 cm",
      "W: 132.7 in | D: 57.5 in | H: 30.7 in",
      "Seat height: 0 cm"
    ]
  },
  {
    "id": "recliners-antigua",
    "slug": "antigua",
    "name": "Antigua",
    "categorySlug": "recliners",
    "images": [
      "/images/collections/lounge-living/recliners/antigua.png",
      "/images/collections/lounge-living/recliners/antigua-2.png",
      "/images/collections/lounge-living/recliners/antigua-3.png",
      "/images/collections/lounge-living/recliners/antigua-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/recliners/",
    "about": "The Antigua Recliner Lounge combines timeless design with modern functionality, offering effortless relaxation at the touch of a button. Its sleek, mid-century-inspired silhouette features clean lines, tapered timber legs, and refined detailing, making it a stylish addition to any contemporary living space. For added convenience, the optional storage console provides smart organization with space for drinks, charging ports, and everyday essentials. Blending elegance, comfort, and practicality, the Antigua invites you to recline in style and unwind with ease.",
    "dimensions": [
      "W: 200 cm | D: 101 cm | H: 80 cm",
      "W: 78.7 in | D: 39.8 in | H: 31.5 in",
      "Seat height: 0 cm"
    ]
  },
  {
    "id": "recliners-atoms-2-5",
    "slug": "atoms-2-5",
    "name": "Atoms 2.5",
    "categorySlug": "recliners",
    "images": [
      "/images/collections/lounge-living/recliners/atoms-2-5.png",
      "/images/collections/lounge-living/recliners/atoms-2-5-2.png",
      "/images/collections/lounge-living/recliners/atoms-2-5-3.png",
      "/images/collections/lounge-living/recliners/atoms-2-5-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/recliners/",
    "about": "The Atmos Lounge redefines comfort and innovation, combining luxury design with advanced technology. Featuring seamless Bluetooth connectivity, it lets you stream music or TV audio with one-touch control and adjustable bass for a personalized sound experience. Integrated wireless charging drink holders, USB and Type-C ports add unmatched convenience. As a zero-gravity powered recliner, it elevates your legs above heart level for superior relaxation and lumbar support, complemented by adjustable headrests for perfect positioning. Hand-sewn comfort quilt padding and meticulous tufting provide a plush, refined finish. Available in multiple configurations and premium fabric options, Atmos brings tech-enhanced luxury to your living space.",
    "dimensions": [
      "W: 228 cm | D: 94 cm | H: 97 cm",
      "W: 89.8 in | D: 37.0 in | H: 38.2 in",
      "Seat height: 0 cm"
    ]
  },
  {
    "id": "recliners-atoms-3",
    "slug": "atoms-3",
    "name": "Atoms 3",
    "categorySlug": "recliners",
    "images": [
      "/images/collections/lounge-living/recliners/atoms-3.png",
      "/images/collections/lounge-living/recliners/atoms-3-2.png",
      "/images/collections/lounge-living/recliners/atoms-3-3.png",
      "/images/collections/lounge-living/recliners/atoms-3-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/recliners/",
    "about": "The Atmos Lounge combines cutting-edge technology with luxurious comfort to create the ultimate relaxation experience. Featuring a smart console with seamless Bluetooth connectivity, it allows effortless control of your audio—stream, skip, adjust volume, or fine-tune the bass with a single touch. Innovative wireless charging drink holders double as functional cup holders, while built-in USB and Type-C ports keep your devices powered. Designed as a zero-gravity powered recliner, it elevates your legs above heart level for weightless comfort and enhanced lumbar support, with powered telescopic headrests for precise positioning. Hand-sewn comfort quilt padding and detailed tufting add a refined, plush finish. Available in multiple configurations and premium fabric options, Atmos redefines modern lounging with tech-driven luxury and style.",
    "dimensions": [
      "W: 224 cm | D: 97 cm | H: 94 cm",
      "W: 88.2 in | D: 38.2 in | H: 37.0 in",
      "Seat height: 0 cm"
    ]
  },
  {
    "id": "recliners-barbuda",
    "slug": "barbuda",
    "name": "Barbuda",
    "categorySlug": "recliners",
    "images": [
      "/images/collections/lounge-living/recliners/barbuda.png",
      "/images/collections/lounge-living/recliners/barbuda-2.png",
      "/images/collections/lounge-living/recliners/barbuda-3.png",
      "/images/collections/lounge-living/recliners/barbuda-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/recliners/",
    "dimensions": [
      "W: 200 cm | D: 101 cm | H: 80 cm",
      "W: 78.7 in | D: 39.8 in | H: 31.5 in",
      "Seat height: 0 cm"
    ]
  },
  {
    "id": "recliners-barbuda-3",
    "slug": "barbuda-3",
    "name": "Barbuda 3",
    "categorySlug": "recliners",
    "images": [
      "/images/collections/lounge-living/recliners/barbuda-3-1.png",
      "/images/collections/lounge-living/recliners/barbuda-3-2.png",
      "/images/collections/lounge-living/recliners/barbuda-3-3.png",
      "/images/collections/lounge-living/recliners/barbuda-3-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/recliners/",
    "dimensions": [
      "W: 281 cm | D: 162 cm | H: 80 cm",
      "W: 110.6 in | D: 63.8 in | H: 31.5 in",
      "Seat height: 0 cm"
    ]
  },
  {
    "id": "recliners-brody",
    "slug": "brody",
    "name": "Brody",
    "categorySlug": "recliners",
    "images": [
      "/images/collections/lounge-living/recliners/brody.png",
      "/images/collections/lounge-living/recliners/brody-2.png",
      "/images/collections/lounge-living/recliners/brody-3.png",
      "/images/collections/lounge-living/recliners/brody-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/recliners/",
    "dimensions": [
      "W: 234-260 cm | D: 97 cm | H: 97 cm",
      "W: 92.1–102.4 in | D: 38.2 in | H: 38.2 in",
      "Seat height: 0 cm"
    ]
  },
  {
    "id": "recliners-huntah",
    "slug": "huntah",
    "name": "Huntah",
    "categorySlug": "recliners",
    "images": [
      "/images/collections/lounge-living/recliners/huntah.png",
      "/images/collections/lounge-living/recliners/huntah-2.png",
      "/images/collections/lounge-living/recliners/huntah-3.png",
      "/images/collections/lounge-living/recliners/huntah-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/recliners/",
    "about": "The Huntah Powered Recliner offers a modern interpretation of the classic recliner, combining timeless style with advanced comfort. Its clean, box-like silhouette is complemented by wide tapered arms and ultra-soft cushions, all upholstered in 100% premium leather. Featuring zero-gravity reclining and adjustable headrests, Huntah delivers superior relaxation and ergonomic support. Concealed side controls operate the recliners and include Type-C and USB charging ports for added convenience. The optional add-on console enhances functionality with a wireless charging pad, storage compartment, and retractable drink holders. Completed with elegant grey-wash timber legs, Huntah perfectly balances sophistication, comfort, and modern innovation.",
    "dimensions": [
      "W: 107 cm | D: 109 cm | H: 71 cm",
      "W: 42.1 in | D: 42.9 in | H: 28.0 in",
      "Seat height: 0 cm"
    ]
  },
  {
    "id": "recliners-huntah-2-5",
    "slug": "huntah-2-5",
    "name": "Huntah 2.5",
    "categorySlug": "recliners",
    "images": [
      "/images/collections/lounge-living/recliners/huntah-2-5.png",
      "/images/collections/lounge-living/recliners/huntah-2-5-2.png",
      "/images/collections/lounge-living/recliners/huntah-2-5-3.png",
      "/images/collections/lounge-living/recliners/huntah-2-5-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/recliners/",
    "dimensions": [
      "W: 229 cm | D: 109 cm | H: 71 cm",
      "W: 90.2 in | D: 42.9 in | H: 28.0 in",
      "Seat height: 0 cm"
    ]
  },
  {
    "id": "recliners-loki",
    "slug": "loki",
    "name": "Loki",
    "categorySlug": "recliners",
    "images": [
      "/images/collections/lounge-living/recliners/loki.png",
      "/images/collections/lounge-living/recliners/loki-2.png",
      "/images/collections/lounge-living/recliners/loki-3.png",
      "/images/collections/lounge-living/recliners/loki-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/recliners/",
    "about": "The Loki Zero-Gravity Recliner combines innovative comfort with sleek modern design, offering a weightless relaxation experience by elevating your legs above heart level—ideal for improving circulation and relieving joint or back pain. The powered telescopic headrest allows precise adjustments for personalized support, while the spring suspension ensures long-lasting comfort and resilience. Designed with a space-saving mechanism, Loki requires minimal clearance from the wall and maintains a clean, elegant look with hidden control buttons. Safety and convenience are built in, featuring a child-lock function, USB and Type-C charging ports, and a quick-reset home button. An optional console with retractable drink holders and storage, finished in matching ash timber, complements its ash timber legs. Upholstered in soft Friday fabric and available in various colors and finishes, Loki delivers exceptional comfort, style, and practicality for the modern home.",
    "dimensions": [
      "W: 227 cm | D: 95 cm | H: 88 cm",
      "W: 89.4 in | D: 37.4 in | H: 34.6 in",
      "Seat height: 0 cm"
    ]
  },
  {
    "id": "recliners-love-seat",
    "slug": "love-seat",
    "name": "Love Seat",
    "categorySlug": "recliners",
    "images": [
      "/images/collections/lounge-living/recliners/love-seat.png",
      "/images/collections/lounge-living/recliners/love-seat-2.png",
      "/images/collections/lounge-living/recliners/love-seat-3.png",
      "/images/collections/lounge-living/recliners/love-seat-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/recliners/",
    "about": "The Cooper Loveseat with Console combines luxury, comfort, and wellness in one beautifully crafted design. Made from solid hardwood, plywood, and laminated veneer lumber, it features semi-aniline top grain leather in a rich camel finish, with matching PVC vinyl on the exterior panels—ensuring that every surface you touch is genuine leather. This loveseat offers triple power functionality with zero-gravity recline, power headrest, and power lumbar support for a truly customized seating experience. The zero-gravity mechanism promotes better circulation, relieves pressure on the spine, and supports proper posture by aligning the body in a natural, weightless position. Designed for both elegance and ergonomic excellence, the Cooper loveseat brings style, durability, and advanced comfort to your living space.",
    "dimensions": [
      "W: 79 cm | D: 41 cm | H: 41 cm",
      "W: 31.1 in | D: 16.1 in | H: 16.1 in",
      "Seat height: 0 cm"
    ]
  },
  {
    "id": "recliners-mako-4-5",
    "slug": "mako-4-5",
    "name": "Mako 4.5",
    "categorySlug": "recliners",
    "images": [
      "/images/collections/lounge-living/recliners/mako-4-5.png",
      "/images/collections/lounge-living/recliners/mako-4-5-2.png",
      "/images/collections/lounge-living/recliners/mako-4-5-3.png",
      "/images/collections/lounge-living/recliners/mako-4-5-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/recliners/",
    "about": "The Mako 4.5 Lounge brings Italian-inspired sophistication and modern comfort to your living space. Its sleek, low-back design exudes contemporary elegance, while hidden electric recliners and adjustable headrests provide ultimate relaxation without compromising style. Available in a variety of configurations, fabrics, and colors, the Mako lounge allows you to customize your seating experience to perfectly suit your home and lifestyle.",
    "dimensions": [
      "W: 311 cm | D: 111 cm | H: 78 cm",
      "W: 122.4 in | D: 43.7 in | H: 30.7 in",
      "Seat height: 0 cm"
    ]
  },
  {
    "id": "recliners-otis",
    "slug": "otis",
    "name": "Otis",
    "categorySlug": "recliners",
    "images": [
      "/images/collections/lounge-living/recliners/otis.png",
      "/images/collections/lounge-living/recliners/otis-2.png",
      "/images/collections/lounge-living/recliners/otis-3.png",
      "/images/collections/lounge-living/recliners/otis-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/recliners/",
    "about": "The Otis Electric Reclining Lounge is designed for pure, sink-in comfort with plush pillow-soft arm cushions and premium foams supported by durable springs. Upholstered in buttery-soft 100% “Oslo” leather and available in a wide range of colors, it combines luxury with lasting quality. The electric-powered recliner ensures effortless relaxation, while optional features such as an electric headrest and a storage console with integrated cup holders add convenience and functionality, making Otis the perfect blend of comfort and contemporary style.",
    "dimensions": [
      "W: 203 cm | D: 103 cm | H: 102 cm",
      "W: 79.9 in | D: 40.6 in | H: 40.2 in",
      "Seat height: 0 cm"
    ]
  },
  {
    "id": "recliners-otis-3",
    "slug": "otis-3",
    "name": "Otis 3",
    "categorySlug": "recliners",
    "images": [
      "/images/collections/lounge-living/recliners/otis-3.png",
      "/images/collections/lounge-living/recliners/otis-3-2.png",
      "/images/collections/lounge-living/recliners/otis-3-3.png",
      "/images/collections/lounge-living/recliners/otis-3-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/recliners/",
    "about": "The Otis Electric Reclining Lounge offers luxurious, sink-in comfort with its pillow-soft arm cushions, premium foams, and durable spring support. Designed for effortless relaxation, it features an electric-powered recliner with optional upgrades, including a powered headrest and a convenient storage console with cup holders. Upholstered in buttery-soft 100% “Oslo” leather and available in a wide range of colors, Otis combines modern style, exceptional comfort, and refined craftsmanship to elevate any living space.",
    "dimensions": [
      "W: 226 cm | D: 103 cm | H: 102 cm",
      "W: 89.0 in | D: 40.6 in | H: 40.2 in",
      "Seat height: 0 cm"
    ]
  },
  {
    "id": "recliners-suffolk",
    "slug": "suffolk",
    "name": "Suffolk",
    "categorySlug": "recliners",
    "images": [
      "/images/collections/lounge-living/recliners/suffolk.png",
      "/images/collections/lounge-living/recliners/suffolk-2.png",
      "/images/collections/lounge-living/recliners/suffolk-3.png",
      "/images/collections/lounge-living/recliners/suffolk-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/recliners/",
    "dimensions": [
      "W: 318 cm | D: 351 cm | H: 77 cm",
      "W: 125.2 in | D: 138.2 in | H: 30.3 in",
      "Seat height: 0 cm"
    ]
  },
  {
    "id": "recliners-torie-2-5",
    "slug": "torie-2-5",
    "name": "Torie 2.5",
    "categorySlug": "recliners",
    "images": [
      "/images/collections/lounge-living/recliners/torie-2-5.png",
      "/images/collections/lounge-living/recliners/torie-2-5-2.png",
      "/images/collections/lounge-living/recliners/torie-2-5-3.png",
      "/images/collections/lounge-living/recliners/torie-2-5-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/recliners/",
    "about": "The Torie Zero-Gravity Recliner combines advanced comfort with sleek, modern design. Its zero-gravity mechanism elevates your legs above heart level, promoting better circulation and reducing pressure on joints and the lower back for unmatched relaxation. The powered telescopic headrest allows precise adjustment for personalized support, while the spring suspension ensures lasting comfort and shape retention. Designed to save space, Torie folds in on itself, requiring minimal clearance from the wall. Discreet controls with a child-lock feature, USB and Type-C charging ports, and a convenient home-reset button enhance ease of use. An optional console with retractable drink holders and storage, finished in ash timber to complement the legs, adds functionality and style. Upholstered in high-performance leather and available in a variety of colors, Torie offers luxury, practicality, and effortless comfort in one refined design.",
    "dimensions": [
      "W: 233 cm | D: 95 cm | H: 88 cm",
      "W: 91.7 in | D: 37.4 in | H: 34.6 in",
      "Seat height: 0 cm"
    ]
  },
  {
    "id": "recliners-warren",
    "slug": "warren",
    "name": "Warren",
    "categorySlug": "recliners",
    "images": [
      "/images/collections/lounge-living/recliners/warren.png",
      "/images/collections/lounge-living/recliners/warren-2.png",
      "/images/collections/lounge-living/recliners/warren-3.png",
      "/images/collections/lounge-living/recliners/warren-4.png"
    ],
    "galleryFits": [
      "contain",
      "cover",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/recliners/",
    "about": "Transform your living room into a luxurious and modern sanctuary with the Warren 3 Seat Sofa. With its smooth operating dual-motor electric reclining seats, this modern sofa is available in both fabric and leather, relaxation and comfort are just a touch away. Elevate your space and unwind in style with the electric recliner sofa!",
    "dimensions": [
      "W: 267/291 cm | D: 113 cm | H: 76 cm",
      "W: 105.1 / 114.6 in | D: 44.5 in | H: 29.9 in",
      "Seat height: 43 cm"
    ]
  },
  {
    "id": "recliners-horizon",
    "slug": "horizon",
    "name": "Horizon",
    "categorySlug": "recliners",
    "images": [
      "/images/collections/lounge-living/recliners/horizon.png",
      "/images/collections/lounge-living/recliners/horizon-2.png",
      "/images/collections/lounge-living/recliners/horizon-3.png",
      "/images/collections/lounge-living/recliners/horizon-4.png"
    ],
    "galleryFits": [
      "contain",
      "cover",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/recliners/",
    "dimensions": [
      "W: 259 cm | D: 99-153 cm | H: 99 cm",
      "W: 102.0 in | D: 39.0–60.2 in | H: 39.0 in",
      "Seat height: 46 cm"
    ]
  },
  {
    "id": "recliners-montana",
    "slug": "montana",
    "name": "Montana",
    "categorySlug": "recliners",
    "images": [
      "/images/collections/lounge-living/recliners/montana.png",
      "/images/collections/lounge-living/recliners/montana-2.png",
      "/images/collections/lounge-living/recliners/montana-3.png",
      "/images/collections/lounge-living/recliners/montana-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/recliners/",
    "dimensions": [
      "W: 228 cm | D: 104-159 cm | H: 76-104 cm",
      "W: 89.8 in | D: 40.9–62.6 in | H: 29.9–40.9 in",
      "Seat height: 47 cm"
    ]
  },
  {
    "id": "recliners-allegra",
    "slug": "allegra",
    "name": "Allegra",
    "categorySlug": "recliners",
    "images": [
      "/images/collections/lounge-living/recliners/allegra.png",
      "/images/collections/lounge-living/recliners/allegra-2.png",
      "/images/collections/lounge-living/recliners/allegra-3.png",
      "/images/collections/lounge-living/recliners/allegra-4.png"
    ],
    "galleryFits": [
      "contain",
      "cover",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/recliners/",
    "dimensions": [
      "W: 295 cm | D: 107-159 cm | H: 76-102 cm",
      "W: 116.1 in | D: 42.1–62.6 in | H: 29.9–40.2 in",
      "Seat height: 43 cm"
    ]
  },
  {
    "id": "recliners-baskt",
    "slug": "baskt",
    "name": "Baskt",
    "categorySlug": "recliners",
    "images": [
      "/images/collections/lounge-living/recliners/baskt.png",
      "/images/collections/lounge-living/recliners/baskt-2.png",
      "/images/collections/lounge-living/recliners/baskt-3.png",
      "/images/collections/lounge-living/recliners/baskt-4.png"
    ],
    "galleryFits": [
      "contain",
      "cover",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/recliners/",
    "about": "The 57 Sofa is a timeless piece designed by Finn Juhl in 1957, reflecting his signature sculptural aesthetics. This sofa features elegantly curved armrests and a unique floating backrest design, offering a balance between comfort and artistic expression. The sofa’s construction ensures ergonomic support while maintaining a light and airy appearance. Perfect for contemporary and modern interiors, it is a statement piece that embodies Scandinavian craftsmanship.",
    "dimensions": [
      "W: 234 cm | D: 83 cm | H: 86 cm",
      "Seat height: 38 cm"
    ]
  },
  {
    "id": "recliners-boston",
    "slug": "boston",
    "name": "Boston",
    "categorySlug": "recliners",
    "images": [
      "/images/collections/lounge-living/recliners/boston.png",
      "/images/collections/lounge-living/recliners/boston-2.png",
      "/images/collections/lounge-living/recliners/boston-3.png",
      "/images/collections/lounge-living/recliners/boston-4.png"
    ],
    "galleryFits": [
      "contain",
      "cover",
      "cover",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/recliners/",
    "dimensions": [
      "W: 212 cm | D: 108 cm | H: 75 cm",
      "W: 83.5 in | D: 42.5 in | H: 29.5 in",
      "Seat height: 46 cm"
    ]
  },
  {
    "id": "recliners-bova",
    "slug": "bova",
    "name": "Bova",
    "categorySlug": "recliners",
    "images": [
      "/images/collections/lounge-living/recliners/bova.png",
      "/images/collections/lounge-living/recliners/bova-2.png",
      "/images/collections/lounge-living/recliners/bova-3.png",
      "/images/collections/lounge-living/recliners/bova-4.png"
    ],
    "galleryFits": [
      "contain",
      "cover",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/recliners/",
    "about": "Experience the ultimate in style and comfort with the Bova 3 Seat Recliner Sofa. Featuring dual-motor electric reclining seats, relaxation and comfort are just a button away. Personalize your sofa with a wide selection of leather and fabric options to match your home decor. Elevate your living space and embrace total relaxation with this luxurious electric recliner sofa.",
    "dimensions": [
      "W: 293 cm | D: 112-168 cm | H: 43 cm",
      "W: 115.4 in | D: 44.1–66.1 in | H: 16.9 in",
      "Seat height: 0 cm"
    ]
  },
  {
    "id": "recliners-cody",
    "slug": "cody",
    "name": "Cody",
    "categorySlug": "recliners",
    "images": [
      "/images/collections/lounge-living/recliners/cody.png",
      "/images/collections/lounge-living/recliners/cody-2.png",
      "/images/collections/lounge-living/recliners/cody-3.png",
      "/images/collections/lounge-living/recliners/cody-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/recliners/",
    "about": "Cody Combo 3 Sofa offers amazing comfort, adjustable headrests, and modern aesthetics. Upholstered in fabric or leather, the recliner sofa with chaise rests on stylish metal legs and provides a contemporary and luxurious look.",
    "dimensions": [
      "W: 261 cm | D: 109-154 cm | H: 77-100 cm",
      "W: 102.8 in | D: 42.9–60.6 in | H: 30.3–39.4 in",
      "Seat height: 46 cm"
    ]
  },
  {
    "id": "recliners-cocoon",
    "slug": "cocoon",
    "name": "Cocoon",
    "categorySlug": "recliners",
    "images": [
      "/images/collections/lounge-living/recliners/cocoon.png",
      "/images/collections/lounge-living/recliners/cocoon-2.png",
      "/images/collections/lounge-living/recliners/cocoon-3.png",
      "/images/collections/lounge-living/recliners/cocoon-4.png"
    ],
    "galleryFits": [
      "contain",
      "cover",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/recliners/",
    "dimensions": [
      "W: 303 cm | D: 114-165 cm | H: 75-101 cm",
      "W: 119.3 in | D: 44.9–65.0 in | H: 29.5–39.8 in",
      "Seat height: 43 cm"
    ]
  },
  {
    "id": "recliners-pollock",
    "slug": "pollock",
    "name": "Pollock",
    "categorySlug": "recliners",
    "images": [
      "/images/collections/lounge-living/recliners/pollock.png",
      "/images/collections/lounge-living/recliners/pollock-2.png",
      "/images/collections/lounge-living/recliners/pollock-3.png",
      "/images/collections/lounge-living/recliners/pollock-4.png"
    ],
    "galleryFits": [
      "contain",
      "cover",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/recliners/",
    "about": "The Pollock Slim Sofa is the pinnacle of modern and timeless design. Crafted with both comfort and style in mind, this recliner lounge is available in both leather and fabric. Featuring the latest features, the Pollock Slim model is also versatile with the option to combine modules and create a custom-sized designer sofa for your home. Transform your space with this luxurious and functional piece.",
    "dimensions": [
      "W: 204 cm | D: 166 cm | H: 97 cm",
      "W: 80.3 in | D: 65.4 in | H: 38.2 in",
      "Seat height: 42 cm"
    ]
  },
  {
    "id": "recliners-come-together",
    "slug": "come-together",
    "name": "Come Together",
    "categorySlug": "recliners",
    "images": [
      "/images/collections/lounge-living/recliners/come-together.png",
      "/images/collections/lounge-living/recliners/come-together-2.png",
      "/images/collections/lounge-living/recliners/come-together-3.png",
      "/images/collections/lounge-living/recliners/come-together-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/recliners/",
    "about": "The sofa combines solid elegance with refined detailing, featuring an optional leather strip with decorative pins for a bold look or a lighter version without it. Subtle stitching enhances the armrests, while legs are available in black anodized aluminum or burnished/ruthenium-finished steel. The versatile **Come Together** accessories connect seamlessly to the seating, offering shelves, hidden storage, and cable management—perfect for reading, dining, or relaxing in a beautifully organized space.",
    "dimensions": [
      "W: 344 cm | D: 166 cm | H: 76 cm",
      "W: 135.4 in | D: 65.4 in | H: 29.9 in",
      "Seat height: 42 cm"
    ]
  },
  {
    "id": "recliners-wagon-corner",
    "slug": "wagon-corner",
    "name": "Wagon Corner",
    "categorySlug": "recliners",
    "images": [
      "/images/collections/lounge-living/recliners/wagon-corner.png",
      "/images/collections/lounge-living/recliners/wagon-corner-2.png",
      "/images/collections/lounge-living/recliners/wagon-corner-3.png",
      "/images/collections/lounge-living/recliners/wagon-corner-4.png"
    ],
    "galleryFits": [
      "contain",
      "cover",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/recliners/",
    "dimensions": [
      "W: 0 cm | D: 0 cm | H: 0 cm",
      "Seat height: 0 cm"
    ]
  },
  {
    "id": "recliners-kler",
    "slug": "kler",
    "name": "KLER",
    "categorySlug": "recliners",
    "images": [
      "/images/collections/lounge-living/recliners/kler.png",
      "/images/collections/lounge-living/recliners/kler-2.png",
      "/images/collections/lounge-living/recliners/kler-3.png",
      "/images/collections/lounge-living/recliners/kler-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/recliners/",
    "dimensions": [
      "W: 221 cm | D: 157 cm | H: 103 cm",
      "Seat height: 99 cm"
    ]
  },
  {
    "id": "recliners-mari",
    "slug": "mari",
    "name": "Mari",
    "categorySlug": "recliners",
    "images": [
      "/images/collections/lounge-living/recliners/mari.png",
      "/images/collections/lounge-living/recliners/mari-2.png",
      "/images/collections/lounge-living/recliners/mari-3.png",
      "/images/collections/lounge-living/recliners/mari-4.png"
    ],
    "galleryFits": [
      "contain",
      "cover",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/recliners/",
    "dimensions": [
      "W: 200 cm | D: 97 cm | H: 110 cm",
      "W: 78.74 in | D: 38.19 in | H: 43.31 in",
      "Seat height: 0 cm"
    ]
  },
  {
    "id": "armchairs-laguna",
    "slug": "laguna",
    "name": "Laguna",
    "categorySlug": "armchairs",
    "images": [
      "/images/collections/tables-chairs/armchairs/laguna.png",
      "/images/collections/tables-chairs/armchairs/laguna-2.jpg",
      "/images/collections/tables-chairs/armchairs/laguna-3.jpg",
      "/images/collections/tables-chairs/armchairs/laguna-4.jpg"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/armchairs/",
    "about": "This armchair exudes modern sophistication with its sleek walnut frame and wide, curved backrest that seamlessly blends into the armrests. The dark gray velvet upholstery adds a luxurious touch, making it a perfect statement piece for contemporary living rooms or offices. Crafted with a sturdy walnut frame, this armchair is upholstered in plush, dark gray velvet, offering a soft and sumptuous seating experience. The cushioned seat and supportive, wraparound backrest ensure maximum comfort, ideal for relaxation or extended use.",
    "dimensions": [
      "W: 65 cm | D: 58 cm | H: 80 cm",
      "Seat height: 45 cm"
    ]
  },
  {
    "id": "armchairs-walrus",
    "slug": "walrus",
    "name": "Walrus",
    "categorySlug": "armchairs",
    "images": [
      "/images/collections/tables-chairs/armchairs/walrus.png",
      "/images/collections/tables-chairs/armchairs/walrus-2.jpg",
      "/images/collections/tables-chairs/armchairs/walrus-3.jpg",
      "/images/collections/tables-chairs/armchairs/walrus-4.jpg"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/armchairs/",
    "about": "This armchair showcases mid-century modern charm with its light wood frame and clean, angular lines. The wide, angled backrest and integrated armrests create a welcoming silhouette, while the light gray upholstery adds a contemporary touch, making it ideal for stylish living rooms or offices. Crafted with a sturdy light wood frame, likely teak or oak, this armchair features a cushioned seat and backrest upholstered in soft, light gray fabric. The plush padding ensures a comfortable seating experience, perfect for lounging or working for extended periods.",
    "dimensions": [
      "W: 68 cm | D: 60 cm | H: 78 cm",
      "Seat height: 44 cm"
    ]
  },
  {
    "id": "armchairs-scarlett",
    "slug": "scarlett",
    "name": "Scarlett",
    "categorySlug": "armchairs",
    "images": [
      "/images/collections/tables-chairs/armchairs/scarlett.png",
      "/images/collections/tables-chairs/armchairs/scarlett-2.jpg",
      "/images/collections/tables-chairs/armchairs/scarlett-3.jpg",
      "/images/collections/tables-chairs/armchairs/scarlett-4.jpg"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/armchairs/",
    "about": "This chair embodies modern simplicity with its sleek, dark metal frame and minimalist design. The straight backrest and lack of armrests create a clean, streamlined silhouette, while the dark gray upholstery adds a touch of sophistication, making it ideal for contemporary dining rooms or offices. Crafted with a sturdy steel frame, this chair features a cushioned seat and backrest upholstered in soft, dark gray fabric. The padding provides a comfortable seating experience, blending functionality with a modern aesthetic for everyday use.",
    "dimensions": [
      "W: 50 cm | D: 52 cm | H: 82 cm",
      "Seat height: 46 cm"
    ]
  },
  {
    "id": "armchairs-leibal",
    "slug": "leibal",
    "name": "Leibal",
    "categorySlug": "armchairs",
    "images": [
      "/images/collections/tables-chairs/armchairs/leibal.png",
      "/images/collections/tables-chairs/armchairs/leibal-2.png",
      "/images/collections/tables-chairs/armchairs/leibal-3.png",
      "/images/collections/tables-chairs/armchairs/leibal-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/armchairs/",
    "dimensions": [
      "W: 71.3 cm | D: 66.9 cm | H: 90.6 cm",
      "W: 28.1 in | D: 26.3 in | H: 35.7 in",
      "Seat height: 30 cm"
    ]
  },
  {
    "id": "armchairs-da-la-espada",
    "slug": "da-la-espada",
    "name": "Da La Espada",
    "categorySlug": "armchairs",
    "images": [
      "/images/collections/tables-chairs/armchairs/da-la-espada.png",
      "/images/collections/tables-chairs/armchairs/da-la-espada-2.png",
      "/images/collections/tables-chairs/armchairs/da-la-espada-3.png",
      "/images/collections/tables-chairs/armchairs/da-la-espada-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/armchairs/",
    "dimensions": [
      "W: 82.0 cm | D: 85.1 cm | H: 123.7 cm",
      "W: 32.3 in | D: 33.5 in | H: 48.7 in",
      "Seat height: 38.9 cm"
    ]
  },
  {
    "id": "armchairs-cradle",
    "slug": "cradle",
    "name": "Cradle",
    "categorySlug": "armchairs",
    "images": [
      "/images/collections/tables-chairs/armchairs/cradle.png",
      "/images/collections/tables-chairs/armchairs/cradle-2.png",
      "/images/collections/tables-chairs/armchairs/cradle-3.png",
      "/images/collections/tables-chairs/armchairs/cradle-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/armchairs/",
    "dimensions": [
      "W: 81.3 cm | D: 91.4 cm | H: 81.3 cm",
      "W: 32 in | D: 36 in | H: 32 in",
      "Seat height: 0 cm"
    ]
  },
  {
    "id": "armchairs-chassis",
    "slug": "chassis",
    "name": "Chassis",
    "categorySlug": "armchairs",
    "images": [
      "/images/collections/tables-chairs/armchairs/chassis.png",
      "/images/collections/tables-chairs/armchairs/chassis-2.png",
      "/images/collections/tables-chairs/armchairs/chassis-3.png",
      "/images/collections/tables-chairs/armchairs/chassis-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/armchairs/",
    "about": "Characterized by a solid Black Ash wood frame and a luxurious seat upholstered in striking bright yellow fabric, this armchair embodies a blend of iconic design and meticulous craftsmanship. The slender armrests and meticulously arranged cut-outs enhance its airy sophistication, elevating its timeless allure. Available in various wood options and customizable with fabric or leather upholstery, this piece exemplifies versatility and elegance, effortlessly enhancing any space.",
    "dimensions": [
      "W: 75 cm | D: 70 cm | H: 71 cm",
      "W: 29.5 in | D: 27.6 in | H: 28.0 in",
      "Seat height: 0 cm"
    ]
  },
  {
    "id": "armchairs-clark",
    "slug": "clark",
    "name": "Clark",
    "categorySlug": "armchairs",
    "images": [
      "/images/collections/tables-chairs/armchairs/clark.png",
      "/images/collections/tables-chairs/armchairs/clark-2.png",
      "/images/collections/tables-chairs/armchairs/clark-3.png",
      "/images/collections/tables-chairs/armchairs/clark-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/armchairs/",
    "about": "The Clark armchair stands out with its bold, geometric upholstered sections that instantly capture attention. Designed to be a focal point in any living room, it combines unique shapes and rich textures with refined details like polished brass accents. Irregular wooden armrests add an artistic touch, giving the Clark its unmistakable character and sophisticated presence.",
    "dimensions": [
      "W: 92 cm | D: 79 cm | H: 94 cm",
      "W: 36.22 in | D: 31.10 in | H: 37.01 in",
      "Seat height: 42 cm"
    ]
  },
  {
    "id": "armchairs-jay-lounge",
    "slug": "jay-lounge",
    "name": "Jay Lounge",
    "categorySlug": "armchairs",
    "images": [
      "/images/collections/tables-chairs/armchairs/jay-lounge.png",
      "/images/collections/tables-chairs/armchairs/jay-lounge-2.png",
      "/images/collections/tables-chairs/armchairs/jay-lounge-3.png",
      "/images/collections/tables-chairs/armchairs/jay-lounge-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/armchairs/",
    "about": "The Jay Lounge pouf is the perfect companion to the Jay Lounge armchair, featuring a clean, sculptural form set on a fixed base. Upholstered in premium leather with elegant tone-on-tone stitching, it offers both refined style and exceptional comfort.",
    "dimensions": [
      "W: 0 cm | D: 0 cm | H: 0 cm",
      "W: 0 in | D: 0 in | H: 0 in",
      "Seat height: 0 cm"
    ]
  },
  {
    "id": "armchairs-eden-rock",
    "slug": "eden-rock",
    "name": "Eden Rock",
    "categorySlug": "armchairs",
    "images": [
      "/images/collections/tables-chairs/armchairs/eden-rock.png",
      "/images/collections/tables-chairs/armchairs/eden-rock-2.png",
      "/images/collections/tables-chairs/armchairs/eden-rock-3.png",
      "/images/collections/tables-chairs/armchairs/eden-rock-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/armchairs/",
    "badge": "Signature",
    "about": "Upholstered in fabric. Seat cushion in foam 25AR/40E and batting. Back and armrest cushions in foam 23E/25AR and batting. Structure in solid pine wood and poplar plywood. Cross-webbing in elastic straps suspension. Base in solid cherry wood with stain finish.",
    "dimensions": [
      "W: 76 cm | D: 82 cm | H: 79 cm",
      "W: 29.9 in | D: 32.3 in | H: 31.1 in",
      "Seat height: 0 cm"
    ],
    "featuredHome": true
  },
  {
    "id": "armchairs-artemis",
    "slug": "artemis",
    "name": "Artemis",
    "categorySlug": "armchairs",
    "images": [
      "/images/collections/tables-chairs/armchairs/artemis.png",
      "/images/collections/tables-chairs/armchairs/artemis-2.png",
      "/images/collections/tables-chairs/armchairs/artemis-3.png",
      "/images/collections/tables-chairs/armchairs/artemis-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/armchairs/",
    "about": "Artemis offers an elegance designed with a timeless aesthetic understanding and finely crafted in details. Adding a sophisticated touch to living spaces with its elegant lines and carefully selected materials, this armchair blends perfectly with both classic and modern decorations. Its soft fabric and ergonomic structure offer a comfortable sitting experience, while its finely crafted details bring this special design to the forefront. Artemis Armchair is the perfect choice to create elegance and warmth in your living spaces.",
    "dimensions": [
      "W: 74 cm | D: 82 cm | H: 98 cm",
      "W: 29.1 in | D: 32.3 in | H: 38.6 in",
      "Seat height: 0 cm"
    ]
  },
  {
    "id": "armchairs-bolster-profile-chair",
    "slug": "bolster-profile-chair",
    "name": "Bolster Profile Chair",
    "categorySlug": "armchairs",
    "images": [
      "/images/collections/tables-chairs/armchairs/bolster-profile-chair.png",
      "/images/collections/tables-chairs/armchairs/bolster-profile-chair-2.png",
      "/images/collections/tables-chairs/armchairs/bolster-profile-chair-3.png",
      "/images/collections/tables-chairs/armchairs/bolster-profile-chair-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/armchairs/",
    "dimensions": [
      "W: 0 cm | D: 0 cm | H: 0 cm",
      "W: 0 in | D: 0 in | H: 0 in",
      "Seat height: 0 cm"
    ]
  },
  {
    "id": "armchairs-2019",
    "slug": "2019",
    "name": "2019",
    "categorySlug": "armchairs",
    "images": [
      "/images/collections/tables-chairs/armchairs/2019.png",
      "/images/collections/tables-chairs/armchairs/2019-2.png",
      "/images/collections/tables-chairs/armchairs/2019-3.png",
      "/images/collections/tables-chairs/armchairs/2019-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/armchairs/",
    "dimensions": [
      "W: 97 cm | D: 108 cm | H: 98 cm",
      "W: 38.2 in | D: 42.5 in | H: 38.6 in",
      "Seat height: 45 cm"
    ]
  },
  {
    "id": "armchairs-ahus-b30",
    "slug": "ahus-b30",
    "name": "ÅHUS B30",
    "categorySlug": "armchairs",
    "images": [
      "/images/collections/tables-chairs/armchairs/ahus-b30.png",
      "/images/collections/tables-chairs/armchairs/ahus-b30-2.png",
      "/images/collections/tables-chairs/armchairs/ahus-b30-3.png",
      "/images/collections/tables-chairs/armchairs/ahus-b30-4.png"
    ],
    "galleryFits": [
      "contain",
      "cover",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/armchairs/",
    "badge": "Bespoke",
    "dimensions": [
      "83 cm | D: 80 cm | H: 72 cm",
      "W: 32.7 in | D: 31.5 in | H: 28.3 in",
      "Seat height: 40 cm"
    ],
    "freshPick": true
  },
  {
    "id": "armchairs-azores-armless-lounge",
    "slug": "azores-armless-lounge",
    "name": "Azores Armless Lounge",
    "categorySlug": "armchairs",
    "images": [
      "/images/collections/tables-chairs/armchairs/azores-armless-lounge.png",
      "/images/collections/tables-chairs/armchairs/azores-armless-lounge-2.png",
      "/images/collections/tables-chairs/armchairs/azores-armless-lounge-3.png",
      "/images/collections/tables-chairs/armchairs/azores-armless-lounge-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/armchairs/",
    "dimensions": [
      "W: 161.5 cm | D: 118 cm | H: 77.5 cm",
      "W: 63.6 in | D: 46.5 in | H: 30.5 in",
      "Seat height: 42 cm"
    ]
  },
  {
    "id": "armchairs-baxter-greta-chair",
    "slug": "baxter-greta-chair",
    "name": "Baxter Greta Chair",
    "categorySlug": "armchairs",
    "images": [
      "/images/collections/tables-chairs/armchairs/baxter-greta-chair.png",
      "/images/collections/tables-chairs/armchairs/baxter-greta-chair-2.png",
      "/images/collections/tables-chairs/armchairs/baxter-greta-chair-3.png",
      "/images/collections/tables-chairs/armchairs/baxter-greta-chair-4.png"
    ],
    "galleryFits": [
      "contain",
      "cover",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/armchairs/",
    "badge": "Bespoke",
    "about": "The Greta Chair showcases a bold, artistic character with refined leather upholstery featuring hand-silkscreened prints inspired by 1950s textile archives. These unique patterns bring fabric-like texture and creative flair to the leather surface. Its structure is crafted from a multilayered beech frame veneered in ash with a wenge stain and shellac finish, while the edging can be customized with a matte lacquer material of choice. Comfort is ensured through differentiated-density polyurethane foam padding wrapped in soft acrylic fiber. Stylish, expressive, and meticulously crafted, the Greta Chair is a standout piece for any refined interior.",
    "dimensions": [
      "W: 80 cm | D: 43 cm | H: 74 cm",
      "W: 31.5 in | D: 16.9 in | H: 29.1 in",
      "Seat height: 43 cm"
    ],
    "freshPick": true
  },
  {
    "id": "armchairs-boboli",
    "slug": "boboli",
    "name": "Boboli",
    "categorySlug": "armchairs",
    "images": [
      "/images/collections/tables-chairs/armchairs/boboli.png",
      "/images/collections/tables-chairs/armchairs/boboli-2.png",
      "/images/collections/tables-chairs/armchairs/boboli-3.png",
      "/images/collections/tables-chairs/armchairs/boboli-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/armchairs/",
    "about": "The Boboli armchair brings an iconic presence to any living space, whether paired with a sofa for conversation or placed beside a coffee table for relaxed reading. Its wooden frame is wrapped in stretched natural leather, creating a refined structure that embraces the soft, wraparound seat and back cushions. Elegant, comfortable, and timeless, Boboli blends craftsmanship and character in every detail.",
    "dimensions": [
      "W: 72 cm | D: 86 cm | H: 75 cm",
      "W: 28.3 in | D: 33.9 in | H: 29.5 in",
      "Seat height: 38 cm"
    ]
  },
  {
    "id": "armchairs-boborelax-lounge",
    "slug": "boborelax-lounge",
    "name": "Boborelax Lounge",
    "categorySlug": "armchairs",
    "images": [
      "/images/collections/tables-chairs/armchairs/boborelax-lounge.png",
      "/images/collections/tables-chairs/armchairs/boborelax-lounge-2.png",
      "/images/collections/tables-chairs/armchairs/boborelax-lounge-3.png",
      "/images/collections/tables-chairs/armchairs/boborelax-lounge-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/armchairs/",
    "dimensions": [
      "W: 135 cm | D: 65 cm | H: 76 cm",
      "W: 53.1 in | D: 25.6 in | H: 29.9 in",
      "Seat height: 0 cm"
    ]
  },
  {
    "id": "armchairs-bold-lounge-chair",
    "slug": "bold-lounge-chair",
    "name": "Bold Lounge Chair",
    "categorySlug": "armchairs",
    "images": [
      "/images/collections/tables-chairs/armchairs/bold-lounge-chair.png",
      "/images/collections/tables-chairs/armchairs/bold-lounge-chair-2.png",
      "/images/collections/tables-chairs/armchairs/bold-lounge-chair-3.png",
      "/images/collections/tables-chairs/armchairs/bold-lounge-chair-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "cover",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/armchairs/",
    "dimensions": [
      "W: 103 cm | D: 90 cm | H: 74 cm",
      "W: 40.6 in | D: 35.4 in | H: 29.1 in",
      "Seat height: 40 cm"
    ]
  },
  {
    "id": "armchairs-evelyn",
    "slug": "evelyn",
    "name": "Evelyn",
    "categorySlug": "armchairs",
    "images": [
      "/images/collections/tables-chairs/armchairs/evelyn.png",
      "/images/collections/tables-chairs/armchairs/evelyn-2.png",
      "/images/collections/tables-chairs/armchairs/evelyn-3.png",
      "/images/collections/tables-chairs/armchairs/evelyn-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/armchairs/",
    "dimensions": [
      "W: 100 cm | D: 81 cm | H: 84 cm",
      "W: 39.37 in | D: 31.89 in | H: 33.07 in",
      "Seat height: 42 cm"
    ]
  },
  {
    "id": "armchairs-five-to-nine-daybed",
    "slug": "five-to-nine-daybed",
    "name": "Five to Nine Daybed",
    "categorySlug": "armchairs",
    "images": [
      "/images/collections/tables-chairs/armchairs/five-to-nine-daybed.png",
      "/images/collections/tables-chairs/armchairs/five-to-nine-daybed-2.png",
      "/images/collections/tables-chairs/armchairs/five-to-nine-daybed-3.png",
      "/images/collections/tables-chairs/armchairs/five-to-nine-daybed-4.png"
    ],
    "galleryFits": [
      "contain",
      "cover",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/armchairs/",
    "dimensions": [
      "W: 200 cm | D: 79.5 cm | H: 68 cm",
      "W: 78.7 in | D: 31.3 in | H: 26.8 in",
      "Seat height: 40.5 cm"
    ]
  },
  {
    "id": "armchairs-fort-lounge-chair",
    "slug": "fort-lounge-chair",
    "name": "Fort Lounge Chair",
    "categorySlug": "armchairs",
    "images": [
      "/images/collections/tables-chairs/armchairs/fort-lounge-chair.png",
      "/images/collections/tables-chairs/armchairs/fort-lounge-chair-2.png",
      "/images/collections/tables-chairs/armchairs/fort-lounge-chair-3.png",
      "/images/collections/tables-chairs/armchairs/fort-lounge-chair-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/armchairs/",
    "about": "FORT is a low-slung lounge chair with a wide and thick cushioned seat and backrest that together provide ample support.‎ The chair is buttressed by a wooden structure with curved partitions that bears reference to a fortified structure.‎ Available in French oak, and with your preferred covering from our collection of fabrics and leathers.‎ Exuding a sense of laidback comfort and security, the piece’s voluptuous lines appear destructured, natural and shaped by impulse.‎",
    "dimensions": [
      "W: 85 cm | D: 90 cm | H: 68 cm",
      "W: 33.5 in | D: 35.4 in | H: 26.8 in",
      "Seat height: 0 cm"
    ]
  },
  {
    "id": "armchairs-harrison",
    "slug": "harrison",
    "name": "Harrison",
    "categorySlug": "armchairs",
    "images": [
      "/images/collections/tables-chairs/armchairs/harrison.png",
      "/images/collections/tables-chairs/armchairs/harrison-2.png",
      "/images/collections/tables-chairs/armchairs/harrison-3.png",
      "/images/collections/tables-chairs/armchairs/harrison-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/armchairs/",
    "dimensions": [
      "W: 96 cm | D: 109 cm | H: 86 cm",
      "W: 37.80 in | D: 42.91 in | H: 33.86 in",
      "Seat height: 42 cm"
    ]
  },
  {
    "id": "armchairs-hubba",
    "slug": "hubba",
    "name": "Hubba",
    "categorySlug": "armchairs",
    "images": [
      "/images/collections/tables-chairs/armchairs/hubba.png",
      "/images/collections/tables-chairs/armchairs/hubba-2.png",
      "/images/collections/tables-chairs/armchairs/hubba-3.png",
      "/images/collections/tables-chairs/armchairs/hubba-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/armchairs/",
    "about": "The Hubba armchair combines modern comfort with a clean, contemporary look. Upholstered in soft fabric and supported by a sturdy metal frame, it features a seat made with multi-density polyurethane foam for balanced support and durability, layered with OSF25, OSF35, and 30C foam plus a 200 g resin for added softness. The backrest is equally well-crafted, using multi-density foam (21M, OSF35, and 40PH) to ensure ergonomic comfort. Designed for everyday use, the Hubba offers a refined, inviting seating experience with premium cushioning throughout.",
    "dimensions": [
      "W: 84 cm | D: 98 cm | H: 74 cm",
      "W: 33.1 in | D: 38.6 in | H: 29.1 in",
      "Seat height: 0 cm"
    ]
  },
  {
    "id": "armchairs-jade-senior",
    "slug": "jade-senior",
    "name": "Jade Senior",
    "categorySlug": "armchairs",
    "images": [
      "/images/collections/tables-chairs/armchairs/jade-senior.png",
      "/images/collections/tables-chairs/armchairs/jade-senior-2.png",
      "/images/collections/tables-chairs/armchairs/jade-senior-3.png",
      "/images/collections/tables-chairs/armchairs/jade-senior-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/armchairs/",
    "about": "The Jade Senior Armchair, paired with its matching pouffe, offers exceptional comfort and refined style. Soft cushioning and a gently curved headrest create an inviting space for complete relaxation, while elegant bunching details and gracefully curved legs enhance its visual appeal. Built with durable SS 304 legs finished in PVD, it blends strength with sophistication. Customizable in over 250 colors and sizes, with six leather styles and options for brass or copper-coated PVD legs or a walnut veneer finish, the Jade Senior adds timeless elegance and personalized luxury to any interior.",
    "dimensions": [
      "W: 97.8 cm | D: 92.7 cm | H: 109.5 cm",
      "W: 38.5 in | D: 36.5 in | H: 43 in",
      "Seat height: 48.5 cm"
    ]
  },
  {
    "id": "armchairs-joy",
    "slug": "joy",
    "name": "Joy",
    "categorySlug": "armchairs",
    "images": [
      "/images/collections/tables-chairs/armchairs/joy.png",
      "/images/collections/tables-chairs/armchairs/joy-2.png",
      "/images/collections/tables-chairs/armchairs/joy-3.png",
      "/images/collections/tables-chairs/armchairs/joy-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/armchairs/",
    "dimensions": [
      "W: 84 cm | D: 99 cm | H: 99 cm",
      "W: 33 in | D: 39 in | H: 39 in",
      "Seat height: 51 cm"
    ]
  },
  {
    "id": "armchairs-litho",
    "slug": "litho",
    "name": "Litho",
    "categorySlug": "armchairs",
    "images": [
      "/images/collections/tables-chairs/armchairs/litho.png",
      "/images/collections/tables-chairs/armchairs/litho-2.png",
      "/images/collections/tables-chairs/armchairs/litho-3.png",
      "/images/collections/tables-chairs/armchairs/litho-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/armchairs/",
    "dimensions": [
      "W: 80 cm | D: 65 cm | H: 70 cm",
      "W: 31.5 in | D: 25.6 in | H: 27.6 in",
      "Seat height: 0 cm"
    ]
  },
  {
    "id": "armchairs-litho-slipper",
    "slug": "litho-slipper",
    "name": "Litho Slipper",
    "categorySlug": "armchairs",
    "images": [
      "/images/collections/tables-chairs/armchairs/litho-slipper.png",
      "/images/collections/tables-chairs/armchairs/litho-slipper-2.png",
      "/images/collections/tables-chairs/armchairs/litho-slipper-3.png",
      "/images/collections/tables-chairs/armchairs/litho-slipper-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/armchairs/",
    "dimensions": [
      "W: 63 cm | D: 53 cm | H: 80 cm",
      "W: 24.8 in | D: 20.9 in | H: 31.5 in",
      "Seat height: 49 cm"
    ]
  },
  {
    "id": "armchairs-little-petra-high",
    "slug": "little-petra-high",
    "name": "Little Petra High",
    "categorySlug": "armchairs",
    "images": [
      "/images/collections/tables-chairs/armchairs/little-petra-high.png",
      "/images/collections/tables-chairs/armchairs/little-petra-high-2.png",
      "/images/collections/tables-chairs/armchairs/little-petra-high-3.png",
      "/images/collections/tables-chairs/armchairs/little-petra-high-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/armchairs/",
    "about": "Petra is a lounge chair designed for exceptional comfort, featuring a high, winged backrest that offers both support and a sense of enclosure. Its soft, inviting form makes it ideal for relaxing, reading, or unwinding in style. Perfect for modern interiors, Petra combines elegance with an effortlessly cozy seating experience.",
    "dimensions": [
      "W: 80 cm | D: 91 cm | H: 99 cm",
      "W: 32 in | D: 36 in | H: 39 in",
      "Seat height: 40 cm"
    ]
  },
  {
    "id": "armchairs-lucky",
    "slug": "lucky",
    "name": "Lucky",
    "categorySlug": "armchairs",
    "images": [
      "/images/collections/tables-chairs/armchairs/lucky.png",
      "/images/collections/tables-chairs/armchairs/lucky-2.png",
      "/images/collections/tables-chairs/armchairs/lucky-3.png",
      "/images/collections/tables-chairs/armchairs/lucky-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/armchairs/",
    "dimensions": [
      "W: 80 cm | D: 72 cm | H: 67 cm",
      "W: 31.5 in | D: 28.3 in | H: 26.4 in",
      "Seat height: 40 cm"
    ]
  },
  {
    "id": "armchairs-mela-lounge",
    "slug": "mela-lounge",
    "name": "Mela Lounge",
    "categorySlug": "armchairs",
    "images": [
      "/images/collections/tables-chairs/armchairs/mela-lounge.png",
      "/images/collections/tables-chairs/armchairs/mela-lounge-2.png",
      "/images/collections/tables-chairs/armchairs/mela-lounge-3.png",
      "/images/collections/tables-chairs/armchairs/mela-lounge-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/armchairs/",
    "about": "The Mela Lounge features gracefully curved upholstered forms that offer both refined aesthetics and inviting comfort. Designed like a soft, enveloping shell, Mela adapts ergonomically to the user through variations in height and width. Its generously padded seat and back are harmoniously connected—the backrest gently follows the contour of the seat, creating a cozy, supportive embrace. Stylish and soothing, the Mela Lounge is crafted for relaxed, comfortable seating in any contemporary space.",
    "dimensions": [
      "W: 180 cm | D: 84 cm | H: 80 cm",
      "W: 70.9 in | D: 33.1 in | H: 31.5 in",
      "Seat height: 42 cm"
    ]
  },
  {
    "id": "armchairs-monoslipper",
    "slug": "monoslipper",
    "name": "MonoSlipper",
    "categorySlug": "armchairs",
    "images": [
      "/images/collections/tables-chairs/armchairs/monoslipper.png",
      "/images/collections/tables-chairs/armchairs/monoslipper-2.png",
      "/images/collections/tables-chairs/armchairs/monoslipper-3.png",
      "/images/collections/tables-chairs/armchairs/monoslipper-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/armchairs/",
    "about": "The Mono Occasional Chair features clean lines and a minimalist silhouette, offering a refined, modern presence in any space. Its balanced proportions and sleek metal frame create a quiet yet stylish statement, while the cushioned seat ensures lasting comfort. Crafted with care and designed to blend effortlessly into lounges, living rooms, or workspaces, Mono embodies timeless simplicity and contemporary elegance.",
    "dimensions": [
      "W: 94.0 cm | D: 71.1 cm | H: 73.7 cm",
      "W: 37 in | D: 28 in | H: 29 in",
      "Seat height: 40.6 cm"
    ]
  },
  {
    "id": "armchairs-nora",
    "slug": "nora",
    "name": "Nora",
    "categorySlug": "armchairs",
    "images": [
      "/images/collections/tables-chairs/armchairs/nora.png",
      "/images/collections/tables-chairs/armchairs/nora-2.png",
      "/images/collections/tables-chairs/armchairs/nora-3.png",
      "/images/collections/tables-chairs/armchairs/nora-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/armchairs/",
    "about": "The Nora Chair brings modern elegance to any dining space with its refined combination of black oak wood and smooth faux leather upholstery. Designed with careful attention to detail, it offers a sleek, contemporary look while ensuring exceptional comfort for long meals or gatherings. Versatile enough for the dining room, kitchen, or as an accent chair in other indoor areas, the Nora chair balances style and function beautifully, making it a standout addition to any interior.",
    "dimensions": [
      "W: 60.6 cm | D: 53.3 cm | H: 81.2 cm",
      "W: 23.9 in | D: 21.0 in | H: 32.0 in",
      "Seat height: 45.7 cm"
    ]
  },
  {
    "id": "armchairs-octane",
    "slug": "octane",
    "name": "Octane",
    "categorySlug": "armchairs",
    "images": [
      "/images/collections/tables-chairs/armchairs/octane.png",
      "/images/collections/tables-chairs/armchairs/octane-2.png",
      "/images/collections/tables-chairs/armchairs/octane-3.png",
      "/images/collections/tables-chairs/armchairs/octane-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/armchairs/",
    "dimensions": [
      "W: 53 cm | D: 53 cm | H: 43 cm",
      "W: 21.5 in | D: 21.5 in | H: 17.75 in",
      "Seat height: 0 cm"
    ]
  },
  {
    "id": "armchairs-obris",
    "slug": "obris",
    "name": "Obris",
    "categorySlug": "armchairs",
    "images": [
      "/images/collections/tables-chairs/armchairs/obris.png",
      "/images/collections/tables-chairs/armchairs/obris-2.png",
      "/images/collections/tables-chairs/armchairs/obris-3.png",
      "/images/collections/tables-chairs/armchairs/obris-4.png"
    ],
    "galleryFits": [
      "contain",
      "cover",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/armchairs/",
    "dimensions": [
      "W: 86 cm | D: 77 cm | H: 69 cm",
      "W: 33.9 in | D: 30.3 in | H: 27.2 in",
      "Seat height: 0 cm"
    ]
  },
  {
    "id": "armchairs-orr",
    "slug": "orr",
    "name": "ORR",
    "categorySlug": "armchairs",
    "images": [
      "/images/collections/tables-chairs/armchairs/orr.png",
      "/images/collections/tables-chairs/armchairs/orr-2.png",
      "/images/collections/tables-chairs/armchairs/orr-3.png",
      "/images/collections/tables-chairs/armchairs/orr-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/armchairs/",
    "dimensions": [
      "W: 107 cm | D: 87 cm | H: 70.5 cm",
      "W: 42.1 in | D: 34.3 in | H: 27.8 in",
      "Seat height: 0 cm"
    ]
  },
  {
    "id": "armchairs-strophe",
    "slug": "strophe",
    "name": "Strophe",
    "categorySlug": "armchairs",
    "images": [
      "/images/collections/tables-chairs/armchairs/strophe.png",
      "/images/collections/tables-chairs/armchairs/strophe-2.png",
      "/images/collections/tables-chairs/armchairs/strophe-3.png",
      "/images/collections/tables-chairs/armchairs/strophe-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/armchairs/",
    "about": "The Strophe Armchair combines refined craftsmanship with exceptional comfort. Fully upholstered in fabric, it features a seat and back made from multi-density polyurethane foam and polyester fiber for balanced support and softness. The armrests, crossbar, and base are crafted from solid ash with a Reglisse stain, adding warmth and elegance. A metal inner structure and elastic cross-webbing suspension ensure durability and long-lasting comfort. Thoughtfully designed and beautifully detailed, the Strophe armchair offers a sophisticated seating experience for any interior.",
    "dimensions": [
      "W: 70 cm | D: 84 cm | H: 75 cm",
      "W: 27.6 in | D: 33.1 in | H: 29.5 in",
      "Seat height: 0 cm"
    ]
  },
  {
    "id": "armchairs-oze-daybed",
    "slug": "oze-daybed",
    "name": "Oze Daybed",
    "categorySlug": "armchairs",
    "images": [
      "/images/collections/tables-chairs/armchairs/oze-daybed.png",
      "/images/collections/tables-chairs/armchairs/oze-daybed-2.png",
      "/images/collections/tables-chairs/armchairs/oze-daybed-3.png",
      "/images/collections/tables-chairs/armchairs/oze-daybed-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/armchairs/",
    "about": "The Oze Daybed combines refined comfort with natural elegance. Its base can be upholstered in your choice of Kern, Denali, or COM fabrics, allowing for complete personalization. A brushed elm side table adds a warm, organic touch while providing practical convenience. Thoughtfully designed and beautifully crafted, the Oze Daybed brings relaxed sophistication to any living space.",
    "dimensions": [
      "W: 185 cm | D: 178 cm | H: 77 cm",
      "W: 72.8 in | D: 70.1 in | H: 30.3 in",
      "Seat height: 38 cm"
    ]
  },
  {
    "id": "armchairs-suzenne-lounge-chair",
    "slug": "suzenne-lounge-chair",
    "name": "Suzenne Lounge Chair",
    "categorySlug": "armchairs",
    "images": [
      "/images/collections/tables-chairs/armchairs/suzenne-lounge-chair.png",
      "/images/collections/tables-chairs/armchairs/suzenne-lounge-chair-2.png",
      "/images/collections/tables-chairs/armchairs/suzenne-lounge-chair-3.png",
      "/images/collections/tables-chairs/armchairs/suzenne-lounge-chair-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/armchairs/",
    "dimensions": [
      "W: 85 cm | D: 78 cm | H: 82 cm",
      "W: 33.5 in | D: 30.7 in | H: 32.3 in",
      "Seat height: 43 cm"
    ]
  },
  {
    "id": "armchairs-times-lounge",
    "slug": "times-lounge",
    "name": "Times Lounge",
    "categorySlug": "armchairs",
    "images": [
      "/images/collections/tables-chairs/armchairs/times-lounge.png",
      "/images/collections/tables-chairs/armchairs/times-lounge-2.png",
      "/images/collections/tables-chairs/armchairs/times-lounge-3.png",
      "/images/collections/tables-chairs/armchairs/times-lounge-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/armchairs/",
    "about": "The Times Lounge pouf features a solid ash frame defined by two circular side supports connected with oval-section crossbars that mirror the design of the matching armchair. Offered in moka or wenge finishes, it includes a firm leather band as the base surface, topped with a padded cover in polyurethane foam and polyester wadding. Upholstery options include leather or fabric, and the upper padded cover is fully removable for added convenience.",
    "dimensions": [
      "W: 85 cm | D: 83 cm | H: 77 cm",
      "W: 33.5 in | D: 32.7 in | H: 30.3 in",
      "Seat height: 44 cm"
    ]
  },
  {
    "id": "armchairs-vanno-line",
    "slug": "vanno-line",
    "name": "Vanno Line",
    "categorySlug": "armchairs",
    "images": [
      "/images/collections/tables-chairs/armchairs/vanno-line.png",
      "/images/collections/tables-chairs/armchairs/vanno-line-2.png",
      "/images/collections/tables-chairs/armchairs/vanno-line-3.png",
      "/images/collections/tables-chairs/armchairs/vanno-line-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/armchairs/",
    "dimensions": [
      "W: 78.74 cm | D: 68.58 cm | H: 73.66 cm",
      "W: 31 in | D: 27 in | H: 29 in",
      "Seat height: 43.18 cm"
    ]
  },
  {
    "id": "armchairs-whisky-chair",
    "slug": "whisky-chair",
    "name": "Whisky Chair",
    "categorySlug": "armchairs",
    "images": [
      "/images/collections/tables-chairs/armchairs/whisky-chair.png",
      "/images/collections/tables-chairs/armchairs/whisky-chair-2.png",
      "/images/collections/tables-chairs/armchairs/whisky-chair-3.png",
      "/images/collections/tables-chairs/armchairs/whisky-chair-4.png"
    ],
    "galleryFits": [
      "contain",
      "cover",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/armchairs/",
    "about": "The Whisky Chair is a distinctive and luxurious piece, handcrafted in rich walnut and finished with meticulous hand-applied upholstery. Designed with character and charm, it now includes a unique mouth-blown whisky glass, making it the perfect companion for slow moments, refined tastes, and relaxed indulgence.",
    "dimensions": [
      "W: 79 cm | D: 85 cm | H: 95 cm",
      "W: 31.1 in | D: 33.5 in | H: 37.4 in",
      "Seat height: 35.5 cm"
    ]
  },
  {
    "id": "armchairs-archibald-gran-comfort-ottoman",
    "slug": "archibald-gran-comfort-ottoman",
    "name": "Archibald Gran Comfort Ottoman",
    "categorySlug": "armchairs",
    "images": [
      "/images/collections/tables-chairs/armchairs/archibald-gran-comfort-ottoman.png",
      "/images/collections/tables-chairs/armchairs/archibald-gran-comfort-ottoman-2.png",
      "/images/collections/tables-chairs/armchairs/archibald-gran-comfort-ottoman-3.png",
      "/images/collections/tables-chairs/armchairs/archibald-gran-comfort-ottoman-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/armchairs/",
    "about": "The Archibald Gran Comfort armchair combines refined craftsmanship with exceptional support. Its base features four steel feet linked by an outer frame in a rich ruthenium finish, while the seat is crafted from beech and the backrest from steel with elastic belt support and a flexible upper section for added comfort. Scratch-resistant black paint enhances durability. The seating system uses elastic belts and two ergonomically shaped polyurethane cushions, each wrapped in a plush goose-down quilt and secured with Velcro for a perfectly tailored fit. The result is a luxurious, enveloping armchair designed for deep, lasting comfort.",
    "dimensions": [
      "W: 90 cm | D: 104 cm | H: 77 cm",
      "W: 35.4 in | D: 40.9 in | H: 30.3 in",
      "Seat height: 41 cm"
    ]
  },
  {
    "id": "armchairs-ginger-ale",
    "slug": "ginger-ale",
    "name": "Ginger Ale",
    "categorySlug": "armchairs",
    "images": [
      "/images/collections/tables-chairs/armchairs/ginger-ale.png",
      "/images/collections/tables-chairs/armchairs/ginger-ale-2.png",
      "/images/collections/tables-chairs/armchairs/ginger-ale-3.png",
      "/images/collections/tables-chairs/armchairs/ginger-ale-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/armchairs/",
    "about": "The Ginger Ale armchair pairs modern elegance with practical comfort. Its painted steel column base is available in either a fixed or swivel version, complete with a shock absorber and an automatic return mechanism for smooth, effortless movement. The chair can be fully upholstered for a seamless, refined look or styled with a soft upholstered interior and a painted outer shell for a striking contrast. Ideal for both home and commercial spaces, it offers durability, comfort, and contemporary appeal.",
    "dimensions": [
      "W: 53 cm | D: 62 cm | H: 79 cm",
      "Seat height: 44.5 cm"
    ]
  },
  {
    "id": "armchairs-oxford",
    "slug": "oxford",
    "name": "Oxford",
    "categorySlug": "armchairs",
    "images": [
      "/images/collections/tables-chairs/armchairs/oxford.png",
      "/images/collections/tables-chairs/armchairs/oxford-2.png",
      "/images/collections/tables-chairs/armchairs/oxford-3.png",
      "/images/collections/tables-chairs/armchairs/oxford-4.png"
    ],
    "galleryFits": [
      "contain",
      "cover",
      "cover",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/armchairs/",
    "about": "The Oxford chair collection blends executive comfort with refined craftsmanship. Rotating and height-adjustable via gas springs, the President and Executive models feature a reclining backrest with intermediate lockable positions and a smooth 360° swivel. They come with a five-spoke base in medium-walnut American sweet gum or aluminium, either black-powder-coated or polished. The seasoned beechwood structure is fully upholstered in leather, enhanced with elegant capitonné detailing on the inner backrest. The Visitor version offers the same timeless look with a stable four-legged wooden base, making the Oxford series a sophisticated choice for offices, meeting rooms, and executive spaces.",
    "dimensions": [
      "W: 76 cm | D: 73 cm | H: 116 cm",
      "W: 29.9 in | D: 28.7 in | H: 45.7 in",
      "Seat height: 38 cm"
    ]
  },
  {
    "id": "armchairs-kome-chair",
    "slug": "kome-chair",
    "name": "Kome chair",
    "categorySlug": "armchairs",
    "images": [
      "/images/collections/tables-chairs/armchairs/kome-chair.png",
      "/images/collections/tables-chairs/armchairs/kome-chair-2.png",
      "/images/collections/tables-chairs/armchairs/kome-chair-3.png",
      "/images/collections/tables-chairs/armchairs/kome-chair-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/armchairs/",
    "about": "This sculptural Kome chair blends soft, enveloping comfort with refined modern character. Fully upholstered in a textured, plush fabric, its generously rounded seat, backrest, and armrests create a cozy, cocoon-like presence that invites deep relaxation. The flowing, seamless form is elegantly contrasted by subtle solid wood detailing on the side, adding warmth and a touch of craftsmanship. With its bold yet comforting silhouette, this chair functions as both a statement piece and a sanctuary—perfect for contemporary living rooms, lounges, or reading corners.",
    "dimensions": [
      "W: 0 cm | D: 0 cm | H: 0 cm",
      "W: 0 in | D: 0 in | H: 0 in"
    ]
  },
  {
    "id": "armchairs-quatro-chair",
    "slug": "quatro-chair",
    "name": "Quatro chair",
    "categorySlug": "armchairs",
    "images": [
      "/images/collections/tables-chairs/armchairs/quatro-chair.png",
      "/images/collections/tables-chairs/armchairs/quatro-chair-2.png",
      "/images/collections/tables-chairs/armchairs/quatro-chair-3.png",
      "/images/collections/tables-chairs/armchairs/quatro-chair-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/armchairs/",
    "dimensions": [
      "W: 83 cm | D: 85 cm | H: 80 cm",
      "W: 32.68 in | D: 33.46 in | H: 31.50 in",
      "Seat height: 0 cm"
    ]
  },
  {
    "id": "armchairs-era",
    "slug": "era",
    "name": "ERA",
    "categorySlug": "armchairs",
    "images": [
      "/images/collections/tables-chairs/armchairs/era.png",
      "/images/collections/tables-chairs/armchairs/era-2.png",
      "/images/collections/tables-chairs/armchairs/era-3.png",
      "/images/collections/tables-chairs/armchairs/era-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/armchairs/",
    "dimensions": [
      "W: 80 cm | D: 85 cm | H: 80 cm",
      "W: 31.50 in | D: 33.46 in | H: 31.50 in",
      "Seat height: 0 cm"
    ]
  },
  {
    "id": "book-shelves-celta",
    "slug": "celta",
    "name": "Celta",
    "categorySlug": "book-shelves",
    "images": [
      "/images/collections/lounge-living/book-shelves/celta.png",
      "/images/collections/lounge-living/book-shelves/celta-2.png",
      "/images/collections/lounge-living/book-shelves/celta-3.png",
      "/images/collections/lounge-living/book-shelves/celta-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/book-shelves/",
    "dimensions": [
      "W: 150 cm | D: 35 cm | H: 176 cm",
      "W: 59.1 in | D: 13.8 in | H: 69.3 in",
      "Seat height: 0 cm"
    ]
  },
  {
    "id": "book-shelves-eden-rock-book-shelves",
    "slug": "eden-rock-book-shelves",
    "name": "EDEN Rock",
    "categorySlug": "book-shelves",
    "images": [
      "/images/collections/lounge-living/book-shelves/eden-rock.png",
      "/images/collections/lounge-living/book-shelves/eden-rock-2.png",
      "/images/collections/lounge-living/book-shelves/eden-rock-3.png",
      "/images/collections/lounge-living/book-shelves/eden-rock-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/book-shelves/",
    "about": "The piece features a top and structure made of medium-density fiberboard veneered in stained cherry wood, complemented by solid stained cherry wood doors and legs. Inside, it includes two adjustable shelves made of veneered MDF with a vinyl finish for durability and easy maintenance. Brass or silver brushed handles, accents, and leg tips add a refined touch, while integrated warm white LED lighting enhances both functionality and ambiance. Elegant and practical, this design blends classic craftsmanship with contemporary sophistication.",
    "dimensions": [
      "W: 220 cm | D: 58 cm | H: 77 cm",
      "W: 86.6 in | D: 22.8 in | H: 30.3 in"
    ]
  },
  {
    "id": "book-shelves-legend",
    "slug": "legend",
    "name": "Legend",
    "categorySlug": "book-shelves",
    "images": [
      "/images/collections/lounge-living/book-shelves/legend.png",
      "/images/collections/lounge-living/book-shelves/legend-2.png",
      "/images/collections/lounge-living/book-shelves/legend-3.png",
      "/images/collections/lounge-living/book-shelves/legend-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/book-shelves/",
    "about": "Legend bookcase is entirely made from solid wood assembly and in a pure eco-design logic, each piece is unique and retains the natural characteristics of the tree from which it comes.",
    "dimensions": [
      "W: 195 cm | D: 40 cm | H: 212 cm",
      "W: 76.8 in | D: 15.7 in | H: 83.5 in"
    ]
  },
  {
    "id": "book-shelves-monceau",
    "slug": "monceau",
    "name": "Monceau",
    "categorySlug": "book-shelves",
    "images": [
      "/images/collections/lounge-living/book-shelves/monceau.png",
      "/images/collections/lounge-living/book-shelves/monceau-2.png",
      "/images/collections/lounge-living/book-shelves/monceau-3.png",
      "/images/collections/lounge-living/book-shelves/monceau-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/book-shelves/",
    "about": "The interior layout features a mirror and a hidden drawer, combining elegance with functionality. The structure and drawer fronts are crafted from solid cherry wood, while the sides and doors are veneered in cherry and sycamore on a reconstituted wood base, edged with solid cherry. The shelves are made of sycamore veneer with solid sycamore edging, and the back panel and drawer bottoms are also sycamore-veneered on reconstituted wood. The drawer boxes and runners are built from solid wood for durability. A stitched leather trim adds a touch of sophistication, and multiple finish options are available to suit different styles and interiors.",
    "dimensions": [
      "W: 80 cm | D: 40 cm | H: 135 cm",
      "W: 31.5 in | D: 15.7 in | H: 53.1 in"
    ]
  },
  {
    "id": "book-shelves-omega-bookcase",
    "slug": "omega-bookcase",
    "name": "Omega Bookcase",
    "categorySlug": "book-shelves",
    "images": [
      "/images/collections/lounge-living/book-shelves/omega-bookcase.png",
      "/images/collections/lounge-living/book-shelves/omega-bookcase-2.png",
      "/images/collections/lounge-living/book-shelves/omega-bookcase-3.png",
      "/images/collections/lounge-living/book-shelves/omega-bookcase-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/book-shelves/",
    "about": "This open circular bookcase combines striking design with refined functionality. Set on a satin-finish steel base, it features a plywood structure finished in matte lacquer, available in grey or ebony. The 12 mm-thick clear tempered glass shelves create a floating effect, giving the piece an airy and modern aesthetic. Without a back panel, it allows full visibility from all angles. Integrated LED lighting with adjustable intensity surrounds the structure, highlighting displayed objects and adding a sophisticated ambient glow.",
    "dimensions": [
      "W: 200 cm | D: 40 cm | H: 203 cm",
      "W: 78.7 in | D: 15.7 in | H: 79.9 in"
    ]
  },
  {
    "id": "book-shelves-pixl",
    "slug": "pixl",
    "name": "Pixl",
    "categorySlug": "book-shelves",
    "images": [
      "/images/collections/lounge-living/book-shelves/pixl.png",
      "/images/collections/lounge-living/book-shelves/pixl-2.png",
      "/images/collections/lounge-living/book-shelves/pixl-3.png",
      "/images/collections/lounge-living/book-shelves/pixl-4.png"
    ],
    "galleryFits": [
      "contain",
      "cover",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/book-shelves/",
    "about": "The façade of this bookcase is composed of 28 modules with varying depths, allowing books and objects to be hidden or revealed as desired. Its dynamic design creates a striking play of light and shadow, giving the piece a sculptural presence that captivates from every angle. Both functional and artistic, it serves as a statement centerpiece in any contemporary interior.",
    "dimensions": [
      "W: 120 cm | D: 29.5 cm | H: 218 cm",
      "W: 47.2 in | D: 11.6 in | H: 85.8 in"
    ]
  },
  {
    "id": "book-shelves-rio-ipanema",
    "slug": "rio-ipanema",
    "name": "Rio Ipanema",
    "categorySlug": "book-shelves",
    "images": [
      "/images/collections/lounge-living/book-shelves/rio-ipanema.png",
      "/images/collections/lounge-living/book-shelves/rio-ipanema-2.png",
      "/images/collections/lounge-living/book-shelves/rio-ipanema-3.png",
      "/images/collections/lounge-living/book-shelves/rio-ipanema-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/book-shelves/",
    "dimensions": [
      "W: 190 cm | D: 40 cm | H: 210 cm",
      "W: 74.8 in | D: 15.7 in | H: 82.7 in"
    ]
  },
  {
    "id": "book-shelves-spike",
    "slug": "spike",
    "name": "Spike",
    "categorySlug": "book-shelves",
    "images": [
      "/images/collections/lounge-living/book-shelves/spike.png",
      "/images/collections/lounge-living/book-shelves/spike-2.png",
      "/images/collections/lounge-living/book-shelves/spike-3.png",
      "/images/collections/lounge-living/book-shelves/spike-4.png"
    ],
    "galleryFits": [
      "contain",
      "cover",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/book-shelves/",
    "dimensions": [
      "W: 0 cm | D: 0 cm | H: 0 cm"
    ]
  },
  {
    "id": "book-shelves-flap-bookcase",
    "slug": "flap-bookcase",
    "name": "Flap Bookcase",
    "categorySlug": "book-shelves",
    "images": [
      "/images/collections/lounge-living/book-shelves/flap-bookcase.png",
      "/images/collections/lounge-living/book-shelves/flap-bookcase-2.png",
      "/images/collections/lounge-living/book-shelves/flap-bookcase-3.png",
      "/images/collections/lounge-living/book-shelves/flap-bookcase-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/book-shelves/",
    "about": "This distinctive bookcase features five rows of rotating vertical vanes crafted from solid stained oak, allowing each flap to open or close independently for customizable compositions — from symmetrical arrangements to more dynamic, artistic displays. The shelves are made of MDF, while the vertical panels and back are finished in elegant satin lacquer, available in two colors. Combining precision craftsmanship with creative flexibility, this piece functions as both a functional storage unit and a striking sculptural element in any modern interior.",
    "dimensions": [
      "W: 150 cm | D: 39 cm | H: 220 cm",
      "W: 59.1 in | D: 15.4 in | H: 86.6 in"
    ]
  },
  {
    "id": "book-shelves-golson",
    "slug": "golson",
    "name": "Golson",
    "categorySlug": "book-shelves",
    "images": [
      "/images/collections/lounge-living/book-shelves/golson.png",
      "/images/collections/lounge-living/book-shelves/golson-2.png",
      "/images/collections/lounge-living/book-shelves/golson-3.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/book-shelves/",
    "about": "This BOLD Wood and Brass Shelving Unit is a statement piece that seamlessly blends luxury and artistry. Its polished brass frame gracefully supports four matte walnut wooden shelves, creating a captivating circular silhouette that stands out in any interior. Combining retro charm with modern sophistication, this shelving unit embodies elegance and functionality, making it perfect for contemporary spaces that value both design and distinction.",
    "dimensions": [
      "W: 211 cm | D: 45 cm | H: 238 cm",
      "W: 83.1 in | D: 17.7 in | H: 93.7 in"
    ]
  },
  {
    "id": "book-shelves-lloyd",
    "slug": "lloyd",
    "name": "Lloyd",
    "categorySlug": "book-shelves",
    "images": [
      "/images/collections/lounge-living/book-shelves/lloyd.png",
      "/images/collections/lounge-living/book-shelves/lloyd-2.png",
      "/images/collections/lounge-living/book-shelves/lloyd-3.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/book-shelves/",
    "about": "The Lloyd bookcase is a refined and functional piece of furniture, characterised by horizontal elements in HPL laminate with oak veneer in a matt lead finish. It features vertical leather uprights and sliding grilles made of solid oak, with high-quality cabinet-making details. The oak rods are carved and glued by hand. Available in two versions, wall-mounted or centrepiece, with fixed grilles on the sides and steel feet, some painted matt gunmetal and others matt black lacquered. The back side of the wall-mounted model is closed by a matt black lacquered MDF panel, optionally covered in leather.",
    "dimensions": [
      "W: 280 cm | D: 42.5 cm | H: 166 cm",
      "W: 110.2 in | D: 16.7 in | H: 65.4 in"
    ]
  },
  {
    "id": "book-shelves-albero",
    "slug": "albero",
    "name": "Albero",
    "categorySlug": "book-shelves",
    "images": [
      "/images/collections/lounge-living/book-shelves/albero.png",
      "/images/collections/lounge-living/book-shelves/albero-2.png",
      "/images/collections/lounge-living/book-shelves/albero-3.png",
      "/images/collections/lounge-living/book-shelves/albero-4.png"
    ],
    "galleryFits": [
      "contain",
      "cover",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/book-shelves/",
    "badge": "Bespoke",
    "dimensions": [
      "W: 83 cm | H: 328 cm",
      "W: 32.7 in | H: 129.1 in"
    ],
    "freshPick": true
  },
  {
    "id": "dining-tami",
    "slug": "tami",
    "name": "Tami",
    "categorySlug": "dining",
    "images": [
      "/images/collections/tables-chairs/dining/tami.png",
      "/images/collections/tables-chairs/dining/tami-2.jpg",
      "/images/collections/tables-chairs/dining/tami-3.jpg",
      "/images/collections/tables-chairs/dining/tami-4.jpg"
    ],
    "galleryFits": [
      "contain",
      "cover",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/dining/",
    "badge": "Signature",
    "dimensions": [
      "H: 75 cm | L: 280 cm | D: 120 cm"
    ],
    "featuredHome": true
  },
  {
    "id": "dining-litho-dining",
    "slug": "litho-dining",
    "name": "Litho",
    "categorySlug": "dining",
    "images": [
      "/images/collections/tables-chairs/dining/litho.png",
      "/images/collections/tables-chairs/dining/litho-2.jpg",
      "/images/collections/tables-chairs/dining/litho-3.jpg",
      "/images/collections/tables-chairs/dining/litho-4.jpg"
    ],
    "galleryFits": [
      "contain",
      "cover",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/dining/",
    "dimensions": [
      "H: 74cm | L: 240cm | D: 105cm"
    ]
  },
  {
    "id": "dining-nin",
    "slug": "nin",
    "name": "Nin",
    "categorySlug": "dining",
    "images": [
      "/images/collections/tables-chairs/dining/nin.png",
      "/images/collections/tables-chairs/dining/nin-2.jpg",
      "/images/collections/tables-chairs/dining/nin-3.jpg",
      "/images/collections/tables-chairs/dining/nin-4.jpg"
    ],
    "galleryFits": [
      "contain",
      "cover",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/dining/",
    "about": "The NIN Round Dining Table from Monologue London's Delcourt Collection, designed by Christophe Delcourt, showcases a modern, sculptural aesthetic. Its round tabletop and wave-like wooden base with cutouts create a dynamic, artistic look in Oak, Brushed Oak, or Walnut finishes.",
    "dimensions": [
      "H: 73cm | L: 350cm | D: 120cm"
    ]
  },
  {
    "id": "dining-pearl",
    "slug": "pearl",
    "name": "Pearl",
    "categorySlug": "dining",
    "images": [
      "/images/collections/tables-chairs/dining/pearl.png",
      "/images/collections/tables-chairs/dining/pearl-2.jpg",
      "/images/collections/tables-chairs/dining/pearl-3.jpg",
      "/images/collections/tables-chairs/dining/pearl-4.jpg"
    ],
    "galleryFits": [
      "contain",
      "cover",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/dining/",
    "about": "Each piece is hand-made and carved in one single piece of Travertine without assembly. The stone is carefully selected to ensure the “fold” effect."
  },
  {
    "id": "dining-romanso",
    "slug": "romanso",
    "name": "Romanso",
    "categorySlug": "dining",
    "images": [
      "/images/collections/tables-chairs/dining/romanso.png"
    ],
    "galleryFits": [
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/dining/"
  },
  {
    "id": "dining-asymmetric",
    "slug": "asymmetric",
    "name": "Asymmetric",
    "categorySlug": "dining",
    "images": [
      "/images/collections/tables-chairs/dining/asymmetric.png",
      "/images/collections/tables-chairs/dining/asymmetric-2.png",
      "/images/collections/tables-chairs/dining/asymmetric-3.png",
      "/images/collections/tables-chairs/dining/asymmetric-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/dining/",
    "dimensions": [
      "W: 79.8 cm | D: 179.8 cm | H: 74.9 cm",
      "W: 31.4 in | D: 70.8 in | H: 29.5 in",
      "Seat height: 38 cm"
    ]
  },
  {
    "id": "dining-grid-coffee-table",
    "slug": "grid-coffee-table",
    "name": "Grid Coffee Table",
    "categorySlug": "dining",
    "images": [
      "/images/collections/tables-chairs/dining/grid-coffee-table.png",
      "/images/collections/tables-chairs/dining/grid-coffee-table-2.png",
      "/images/collections/tables-chairs/dining/grid-coffee-table-3.png",
      "/images/collections/tables-chairs/dining/grid-coffee-table-4.png"
    ],
    "galleryFits": [
      "contain",
      "cover",
      "contain",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/dining/",
    "dimensions": [
      "W: 120 cm | H: 35 cm",
      "W: 47.2 in | H: 13.8 in"
    ]
  },
  {
    "id": "dining-lakri",
    "slug": "lakri",
    "name": "Lakri",
    "categorySlug": "dining",
    "images": [
      "/images/collections/tables-chairs/dining/lakri.png",
      "/images/collections/tables-chairs/dining/lakri-2.png",
      "/images/collections/tables-chairs/dining/lakri-3.png",
      "/images/collections/tables-chairs/dining/lakri-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/dining/",
    "about": "The LAKRI table combines a soft round or oval tabletop with a striking, angular leg design.‎ The legs bend sharply and meet in a dynamic shape that narrows toward the center and widens again toward the floor, providing both stability and open space.‎ This sculptural base enhances the visual appeal while allowing room for movement around the table.‎ The table can transform from circular to oval, offering flexibility in size and layout.‎ Its elegant form makes it a perfect centerpiece for gatherings and conversations, adding both function and beauty to any space.",
    "dimensions": [
      "D: 160cm | H: 70 cm",
      "D: 63.0 in | H: 27.6 in"
    ]
  },
  {
    "id": "dining-mesa-dua",
    "slug": "mesa-dua",
    "name": "Mesa Dua",
    "categorySlug": "dining",
    "images": [
      "/images/collections/tables-chairs/dining/mesa-dua.png",
      "/images/collections/tables-chairs/dining/mesa-dua-2.png",
      "/images/collections/tables-chairs/dining/mesa-dua-3.png",
      "/images/collections/tables-chairs/dining/mesa-dua-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/dining/",
    "about": "The rectangular Mesa Due table features a column‑based pedestal clad with tone‑on‑tone stitching or in leather with contrasting stitching. The pedestal structure is made of steel, internally stabilised thanks to a special internal counter‑weighting system, and it has a shaped plastic tip at the end to protect the floor. The table top is available in marble in various finishes.",
    "dimensions": [
      "W: 260 cm | D: 110 cm | H: 75 cm",
      "W: 102.4 in | D: 43.3 in | H: 29.5 in"
    ]
  },
  {
    "id": "dining-mewoma",
    "slug": "mewoma",
    "name": "Mewoma",
    "categorySlug": "dining",
    "images": [
      "/images/collections/tables-chairs/dining/mewoma.png",
      "/images/collections/tables-chairs/dining/mewoma-2.png",
      "/images/collections/tables-chairs/dining/mewoma-3.png",
      "/images/collections/tables-chairs/dining/mewoma-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/dining/",
    "about": "The Mewoma Dining Table is a striking fusion of marble, metal, and wood, designed with a sculptural and contemporary presence. Featuring a precision laser-cut metal base and a sturdy wooden support, it is topped with your choice of a marble or wooden surface. Available in a range of finishes and shapes—including round, cushion, or square—the tabletop can be customized from three marble options or two wood types. For larger versions up to three meters, the table is supported by one or two legs, combining elegance, versatility, and craftsmanship in perfect harmony.",
    "dimensions": [
      "W: 280 cm | D: 110 cm | H: 74 cm",
      "W: 110.2 in | D: 43.3 in | H: 29.1 in"
    ]
  },
  {
    "id": "dining-nabucco",
    "slug": "nabucco",
    "name": "Nabucco",
    "categorySlug": "dining",
    "images": [
      "/images/collections/tables-chairs/dining/nabucco.png",
      "/images/collections/tables-chairs/dining/nabucco-2.png",
      "/images/collections/tables-chairs/dining/nabucco-3.png",
      "/images/collections/tables-chairs/dining/nabucco-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/dining/",
    "about": "The Nabucco table blends elegance and craftsmanship. Its solid ash wood legs, in wenge or moka finishes, support a wood or marble top. The wooden version features a subtly rounded trim, while the marble option—Calacatta gold or Emperador—offers glossy or semi-glossy finishes. Available in three sizes, including a square version, Nabucco’s refined edges enhance any space, making it a timeless statement of Italian design and artisanal excellence.",
    "dimensions": [
      "W: 180 cm | D: 95 cm | H: 75 cm",
      "W: 70.9 in | D: 37.4 in | H: 29.5 in"
    ]
  },
  {
    "id": "dining-pivot",
    "slug": "pivot",
    "name": "Pivot",
    "categorySlug": "dining",
    "images": [
      "/images/collections/tables-chairs/dining/pivot.png",
      "/images/collections/tables-chairs/dining/pivot-2.png",
      "/images/collections/tables-chairs/dining/pivot-3.png",
      "/images/collections/tables-chairs/dining/pivot-4.png"
    ],
    "galleryFits": [
      "contain",
      "cover",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/dining/",
    "about": "Artisan products are all processed, assembled, and protected by hand. Artisan uses solid wood from renewable resources in production, only environmentally-friendly materials for treatment, natural oils and wax that emphasize the luxurious and organic beauty of wood texture and that enable it to \"breathe\" naturally. These practices emphasize the natural color diversity of the wood, while avoiding the use of harmful chemical substances.",
    "dimensions": [
      "D: 120 cm | H: 76 cm",
      "D: 47.2 cm | H: 29.9 cm"
    ]
  },
  {
    "id": "dining-bolero-ravel",
    "slug": "bolero-ravel",
    "name": "Bolero Ravel",
    "categorySlug": "dining",
    "images": [
      "/images/collections/tables-chairs/dining/bolero-ravel.png",
      "/images/collections/tables-chairs/dining/bolero-ravel-2.png",
      "/images/collections/tables-chairs/dining/bolero-ravel-3.png",
      "/images/collections/tables-chairs/dining/bolero-ravel-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/dining/",
    "about": "The Bolero Ravel table features a self-supporting trestle base with three uprights characterized by a triangular section profile. The legs can be made of wood in various finishes. The anchoring plates and spacers are made of black-painted steel. The marble top, available in various glossy and semi-glossy finishes, is crafted from a single barrel-shaped slab with tapered edges. The glossy finish is treated with a polyester varnish that ensures greater surface resistance and prevents liquid absorption; the semi-glossy finish is treated with a water-repellent oil for a more natural appearance. The underside of the marble top is reinforced with a technical mesh to ensure durability.",
    "dimensions": [
      "W: 292 cm | D: 122 cm | H: 75 cm",
      "W: 115.0 in | D: 48.0 in | H: 29.5 in"
    ]
  },
  {
    "id": "dining-gordon",
    "slug": "gordon",
    "name": "Gordon",
    "categorySlug": "dining",
    "images": [
      "/images/collections/tables-chairs/dining/gordon.png",
      "/images/collections/tables-chairs/dining/gordon-2.png",
      "/images/collections/tables-chairs/dining/gordon-3.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/dining/",
    "dimensions": [
      "W: 150 cm | D: 150 cm | H: 75 cm",
      "W: 59.1 in | D: 59.1 in | H: 29.5 in"
    ]
  },
  {
    "id": "dining-jane",
    "slug": "jane",
    "name": "Jane",
    "categorySlug": "dining",
    "images": [
      "/images/collections/tables-chairs/dining/jane.png",
      "/images/collections/tables-chairs/dining/jane-2.png"
    ],
    "galleryFits": [
      "contain",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/dining/",
    "about": "The Jane table has a top in precious marble with a glossy or semi-gloss finish. The underside of the tabletop is reinforced by a technical mesh that ensures its strength and stability. The supporting structure consists of three columns, each made of three elements: a mounting plate to the top, a central wooden body, a terminal plate. The supports have a core of solid beech wood enclosed in four high‑density MDF panels, shaped and veneered in ash.",
    "dimensions": [
      "W: 262 cm | D: 140 cm | H: 73 cm",
      "W: 103.1 in | D: 55.1 in | H: 28.7 in"
    ]
  },
  {
    "id": "dining-jobs-meeting-table",
    "slug": "jobs-meeting-table",
    "name": "Jobs Meeting Table",
    "categorySlug": "dining",
    "images": [
      "/images/collections/tables-chairs/dining/jobs-meeting-table.png",
      "/images/collections/tables-chairs/dining/jobs-meeting-table-2.png",
      "/images/collections/tables-chairs/dining/jobs-meeting-table-3.png",
      "/images/collections/tables-chairs/dining/jobs-meeting-table-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/dining/",
    "about": "The Jobs Meeting Table features a satin-finished steel structure painted in lead grey with the distinctive “T” section and adjustable plastic feet. The tabletop consists of two overlapping MDF panels: the lower one is painted in textured, scratch-resistant black, while the upper one is upholstered in leather. The central part of the tabletop, which allows for cable management, can be either leather or veneered in matte oak.",
    "dimensions": [
      "W: 339 cm | D: 150 cm | H: 74 cm",
      "W: 133.5 in | D: 59.1 in | H: 29.1 in"
    ]
  },
  {
    "id": "dining-kirk",
    "slug": "kirk",
    "name": "Kirk",
    "categorySlug": "dining",
    "images": [
      "/images/collections/tables-chairs/dining/kirk.png",
      "/images/collections/tables-chairs/dining/kirk-2.png",
      "/images/collections/tables-chairs/dining/kirk-3.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/dining/",
    "about": "The retro-chic design from the Moryson Sideboard was the pure inspiration that brings the 60’s design legacy reborn in this new concept. With six drawers finely accentuated with stylish handlers that seem to give us the illusion of a safe box, this sideboard is the best choice for all mid-century admirers.",
    "dimensions": [
      "W: 190 cm | D: 54 cm | H: 90 cm",
      "W: 74.8 in | D: 21.3 in | H: 35.4 in"
    ]
  },
  {
    "id": "chairs-ray-chairs",
    "slug": "ray-chairs",
    "name": "Ray",
    "categorySlug": "chairs",
    "images": [
      "/images/collections/tables-chairs/chairs/ray.png",
      "/images/collections/tables-chairs/chairs/ray-2.jpg",
      "/images/collections/tables-chairs/chairs/ray-3.jpg",
      "/images/collections/tables-chairs/chairs/ray-4.jpg"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/chairs/",
    "about": "This chair epitomizes modern elegance with its sleek walnut frame and wraparound backrest that seamlessly integrates with the armrests. The deep navy velvet upholstery adds a luxurious touch, making it a standout piece for contemporary dining rooms, offices, or living spaces. Crafted with a sturdy walnut frame, this chair is upholstered in plush, deep navy velvet, offering a soft and luxurious seating experience. The cushioned seat and supportive, curved backrest ensure comfort for extended use, blending style with functionality.",
    "dimensions": [
      "W: 60 cm | D: 55 cm | H: 82 cm",
      "Seat height: 46 cm"
    ]
  },
  {
    "id": "chairs-collinet",
    "slug": "collinet",
    "name": "Collinet",
    "categorySlug": "chairs",
    "images": [
      "/images/collections/tables-chairs/chairs/collinet.png",
      "/images/collections/tables-chairs/chairs/collinet-2.jpg",
      "/images/collections/tables-chairs/chairs/collinet-3.jpg",
      "/images/collections/tables-chairs/chairs/collinet-4.jpg"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/chairs/",
    "about": "This chair combines transitional elegance with modern simplicity, featuring a high, straight backrest and gracefully curved armrests. The dark wood frame contrasts beautifully with the light beige upholstery, making it a versatile piece for formal dining rooms, offices, or sophisticated living spaces. Crafted with a solid dark wood frame, likely walnut or ebony, this chair is upholstered in soft, light beige fabric, providing a comfortable and refined seating experience. The cushioned seat and supportive backrest ensure lasting comfort for extended use.",
    "dimensions": [
      "W: 62 cm | D: 56 cm | H: 90 cm",
      "Seat height: 48 cm"
    ]
  },
  {
    "id": "chairs-elanta",
    "slug": "elanta",
    "name": "Elanta",
    "categorySlug": "chairs",
    "images": [
      "/images/collections/tables-chairs/chairs/elanta.png",
      "/images/collections/tables-chairs/chairs/elanta-2.jpg",
      "/images/collections/tables-chairs/chairs/elanta-3.jpg",
      "/images/collections/tables-chairs/chairs/elanta-4.jpg"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/chairs/",
    "about": "This chair showcases a modern, minimalist aesthetic with its light wood frame and smooth, curved backrest that seamlessly integrates with the armrests. The clean lines and neutral tones make it a versatile piece, ideal for contemporary dining rooms, offices, or living spaces. Crafted with a sturdy oak frame, this chair is upholstered in soft, light gray fabric—likely suede or a similar material—offering a comfortable and inviting seating experience. The cushioned seat and supportive backrest ensure lasting comfort for extended use.",
    "dimensions": [
      "W: 60 cm | D: 54 cm | H: 80 cm",
      "Seat height: 46 cm"
    ]
  },
  {
    "id": "chairs-berlin",
    "slug": "berlin",
    "name": "Berlin",
    "categorySlug": "chairs",
    "images": [
      "/images/collections/tables-chairs/chairs/berlin.png",
      "/images/collections/tables-chairs/chairs/berlin-2.jpg",
      "/images/collections/tables-chairs/chairs/berlin-3.jpg",
      "/images/collections/tables-chairs/chairs/berlin-4.jpg"
    ],
    "galleryFits": [
      "contain",
      "cover",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/chairs/",
    "badge": "Bespoke",
    "dimensions": [
      "W: 58 cm | D: 52 cm | H: 82 cm",
      "Seat height: 47 cm"
    ],
    "freshPick": true
  },
  {
    "id": "chairs-circle",
    "slug": "circle",
    "name": "Circle",
    "categorySlug": "chairs",
    "images": [
      "/images/collections/tables-chairs/chairs/circle.png",
      "/images/collections/tables-chairs/chairs/circle-2.jpg",
      "/images/collections/tables-chairs/chairs/circle-3.jpg",
      "/images/collections/tables-chairs/chairs/circle-4.jpg"
    ],
    "galleryFits": [
      "contain",
      "cover",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/chairs/",
    "dimensions": [
      "W: 55 cm | D: 50 cm | H: 78 cm",
      "Seat height: 46 cm"
    ]
  },
  {
    "id": "chairs-arches",
    "slug": "arches",
    "name": "Arches",
    "categorySlug": "chairs",
    "images": [
      "/images/collections/tables-chairs/chairs/arches.png",
      "/images/collections/tables-chairs/chairs/arches-2.jpg",
      "/images/collections/tables-chairs/chairs/arches-3.jpg",
      "/images/collections/tables-chairs/chairs/arches-4.jpg"
    ],
    "galleryFits": [
      "contain",
      "cover",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/chairs/",
    "dimensions": [
      "W: 60 cm | D: 55 cm | H: 80 cm",
      "Seat height: 45 cm"
    ]
  },
  {
    "id": "chairs-46-chair",
    "slug": "46-chair",
    "name": "46 Chair",
    "categorySlug": "chairs",
    "images": [
      "/images/collections/tables-chairs/chairs/46-chair.png",
      "/images/collections/tables-chairs/chairs/46-chair-2.jpg",
      "/images/collections/tables-chairs/chairs/46-chair-3.jpg",
      "/images/collections/tables-chairs/chairs/46-chair-4.jpg"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/chairs/",
    "about": "This iconic 46 Armchair embodies Danish Modern design, crafted by Finn Juhl in 1946. Its sleek, minimalist silhouette features a slightly angled backrest and armrests, blending functionality with elegance. The chair’s timeless style suits dining rooms, offices, or lounges.",
    "dimensions": [
      "W: 62 cm | D: 53 cm | H: 82 cm",
      "Seat height: 44 cm"
    ]
  },
  {
    "id": "chairs-stig",
    "slug": "stig",
    "name": "Stig",
    "categorySlug": "chairs",
    "images": [
      "/images/collections/tables-chairs/chairs/stig.png",
      "/images/collections/tables-chairs/chairs/stig-2.png",
      "/images/collections/tables-chairs/chairs/stig-3.png",
      "/images/collections/tables-chairs/chairs/stig-4.png"
    ],
    "galleryFits": [
      "contain",
      "cover",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/chairs/",
    "dimensions": [
      "W: 195 cm | D: 80 cm | H: 98 cm",
      "Seat height: 44 cm"
    ]
  },
  {
    "id": "chairs-artisan-lounge",
    "slug": "artisan-lounge",
    "name": "Artisan Lounge",
    "categorySlug": "chairs",
    "images": [
      "/images/collections/tables-chairs/chairs/artisan-lounge.png",
      "/images/collections/tables-chairs/chairs/artisan-lounge-2.png",
      "/images/collections/tables-chairs/chairs/artisan-lounge-3.png",
      "/images/collections/tables-chairs/chairs/artisan-lounge-4.png"
    ],
    "galleryFits": [
      "contain",
      "cover",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/chairs/",
    "dimensions": [
      "W: 60 cm | D: 74 cm | H: 70 cm",
      "W: 23.62 in | D: 29.13 in | H: 27.59 in",
      "Seat height: 39 cm"
    ]
  },
  {
    "id": "chairs-fin",
    "slug": "fin",
    "name": "Fin",
    "categorySlug": "chairs",
    "images": [
      "/images/collections/tables-chairs/chairs/fin.png",
      "/images/collections/tables-chairs/chairs/fin-2.png",
      "/images/collections/tables-chairs/chairs/fin-3.png",
      "/images/collections/tables-chairs/chairs/fin-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/chairs/",
    "about": "The refined craftsmanship of the Fin Chair, a testament to the unparalleled skill and attention to detail exhibited by Artisan's craftsmen. This exceptional piece is available in a variety of timbers and finishes, ensuring a personalised touch that aligns with your aesthetic.",
    "dimensions": [
      "W: 46 cm | D: 56 cm | H: 80 cm",
      "W: 18.1 in | D: 22.0 in | H: 31.5 in",
      "Seat height: 45 cm"
    ]
  },
  {
    "id": "chairs-nila",
    "slug": "nila",
    "name": "Nila",
    "categorySlug": "chairs",
    "images": [
      "/images/collections/tables-chairs/chairs/nila.png",
      "/images/collections/tables-chairs/chairs/nila-2.png",
      "/images/collections/tables-chairs/chairs/nila-3.png",
      "/images/collections/tables-chairs/chairs/nila-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/chairs/",
    "dimensions": [
      "W: 58 cm | D: 53 cm | H: 78 cm",
      "W: 22.8 in | D: 20.9 in | H: 30.7 in",
      "Seat height: 47 cm"
    ]
  },
  {
    "id": "chairs-tesa",
    "slug": "tesa",
    "name": "Tesa",
    "categorySlug": "chairs",
    "images": [
      "/images/collections/tables-chairs/chairs/tesa.png",
      "/images/collections/tables-chairs/chairs/tesa-2.png",
      "/images/collections/tables-chairs/chairs/tesa-3.png",
      "/images/collections/tables-chairs/chairs/tesa-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/chairs/",
    "about": "The TESA chair blends exceptional craftsmanship with modern European design, offering comfort, versatility, and elegance for both residential and commercial interiors. Handcrafted in solid wood—available in oak, walnut, elm, cherry, maple, or ash—it features a calm, refined silhouette with rounded edges and a wide, stable base. With multiple finish options in natural oils or soaps, and a variety of seat choices including wooden slats, upholstered fabric or leather, stretched leather, and linen, the TESA chair adapts beautifully to a wide range of styles and spaces.",
    "dimensions": [
      "W: 54 cm | D: 57 cm | H: 73 cm",
      "W: 21.3 in | D: 22.4 in | H: 28.7 in",
      "Seat height: 45 cm"
    ]
  },
  {
    "id": "chairs-artisan-ging",
    "slug": "artisan-ging",
    "name": "Artisan Ging",
    "categorySlug": "chairs",
    "images": [
      "/images/collections/tables-chairs/chairs/artisan-ging.png",
      "/images/collections/tables-chairs/chairs/artisan-ging-2.png",
      "/images/collections/tables-chairs/chairs/artisan-ging-3.png",
      "/images/collections/tables-chairs/chairs/artisan-ging-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/chairs/",
    "about": "With a low, sweeping backrest and generous seat, the Ging chair merges simplicity with substance. Its precise geometry is softened by the natural warmth of timber, while the subtle curvature provides ergonomic support. Designed for everyday use, Ging works effortlessly in both casual dining settings and refined residential interiors. Explore its versatility further with a choice of solid wood in a range of species, and upholstery options in leather or fabric, allowing you to curate the perfect seating solution for your space.",
    "dimensions": [
      "W: 53 cm | D: 53 cm | H: 78 cm",
      "W: 20.08 in | D: 20.08 in | H: 30.70 in",
      "Seat height: 45 cm"
    ]
  },
  {
    "id": "chairs-isadora",
    "slug": "isadora",
    "name": "Isadora",
    "categorySlug": "chairs",
    "images": [
      "/images/collections/tables-chairs/chairs/isadora.png",
      "/images/collections/tables-chairs/chairs/isadora-2.png",
      "/images/collections/tables-chairs/chairs/isadora-3.png",
      "/images/collections/tables-chairs/chairs/isadora-4.png"
    ],
    "galleryFits": [
      "contain",
      "cover",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/chairs/",
    "about": "The Isadora chair has a solid ash wood frame with a triangular section profile, available in different finishes. The frame is made of beech plywood and the padding is made of polyurethane foam. The upholstery is in raw-cut Saddle Extra leather, finished with dye and protective wax, highlighted by contrasting or tone-on-tone stitching. The Isadora chair is also available in a large version.",
    "dimensions": [
      "W: 49 cm | D: 57 cm | H: 81 cm",
      "W: 19.3 in | D: 22.4 in | H: 31.9 in",
      "Seat height: 41 cm"
    ]
  },
  {
    "id": "chairs-molly",
    "slug": "molly",
    "name": "Molly",
    "categorySlug": "chairs",
    "images": [
      "/images/collections/tables-chairs/chairs/molly.png",
      "/images/collections/tables-chairs/chairs/molly-2.png",
      "/images/collections/tables-chairs/chairs/molly-3.png",
      "/images/collections/tables-chairs/chairs/molly-4.png"
    ],
    "galleryFits": [
      "contain",
      "cover",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/chairs/",
    "about": "The Molly Chair is a designer lounge chair crafted from solid wood and upholstered in your choice of fabric or leather, offering both durability and refined comfort. Available in elegant Grey or Brick Red, it brings a stylish, modern touch to any living space. The chair is securely packaged in a carton with a wooden frame to ensure safe delivery and protection.",
    "dimensions": [
      "W: 59 cm | D: 59 cm | H: 77 cm",
      "W: 23.2 in | D: 23.2 in | H: 30.3 in",
      "Seat height: 47 cm"
    ]
  },
  {
    "id": "chairs-petra",
    "slug": "petra",
    "name": "Petra",
    "categorySlug": "chairs",
    "images": [
      "/images/collections/tables-chairs/chairs/petra.png",
      "/images/collections/tables-chairs/chairs/petra-2.png",
      "/images/collections/tables-chairs/chairs/petra-3.png",
      "/images/collections/tables-chairs/chairs/petra-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/chairs/",
    "dimensions": [
      "W: 53 cm | D: 59 cm | H: 84 cm",
      "W: 20.9 in | D: 23.2 in | H: 33.1 in",
      "Seat height: 47 cm"
    ]
  },
  {
    "id": "bar-chair-banqueta-pedrita",
    "slug": "banqueta-pedrita",
    "name": "Banqueta Pedrita",
    "categorySlug": "bar-chair",
    "images": [
      "/images/collections/tables-chairs/bar-chairs/banqueta-pedrita.png",
      "/images/collections/tables-chairs/bar-chairs/banqueta-pedrita-2.png",
      "/images/collections/tables-chairs/bar-chairs/banqueta-pedrita-3.png",
      "/images/collections/tables-chairs/bar-chairs/banqueta-pedrita-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/bar-chair/",
    "about": "The BANQUETA PEDRITA is crafted from premium solid wood and features a gently curved backrest reminiscent of a delicate bow, offering both ergonomic comfort and refined visual appeal. Its vintage-inspired silhouette blends seamlessly with contemporary and Scandinavian-style interiors, making it an ideal choice for chic cafés, elegant bars, or cozy modern kitchens. Finished in smooth, natural wood that highlights its durability and craftsmanship, this stool provides long-lasting reliability in high-use environments. Its sturdy yet lightweight frame ensures excellent stability while maintaining a clean, stylish look.",
    "dimensions": [
      "W: 40 cm | D: 43 cm | H: 80 cm",
      "W: 15.7 in | D: 16.9 in | H: 31.5 in",
      "Seat height: 65 cm"
    ]
  },
  {
    "id": "bar-chair-duda",
    "slug": "duda",
    "name": "Duda",
    "categorySlug": "bar-chair",
    "images": [
      "/images/collections/tables-chairs/bar-chairs/duda.png",
      "/images/collections/tables-chairs/bar-chairs/duda-2.png",
      "/images/collections/tables-chairs/bar-chairs/duda-3.png",
      "/images/collections/tables-chairs/bar-chairs/duda-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/bar-chair/",
    "dimensions": [
      "W: 49.7 cm | D: 47.9 cm | H: 97.7 cm",
      "W: 19.57 in | D: 18.86 in | H: 38.46 in",
      "Seat height: 76.6 cm"
    ]
  },
  {
    "id": "bar-chair-0419",
    "slug": "0419",
    "name": "0419",
    "categorySlug": "bar-chair",
    "images": [
      "/images/collections/tables-chairs/bar-chairs/0419.png",
      "/images/collections/tables-chairs/bar-chairs/0419-2.png",
      "/images/collections/tables-chairs/bar-chairs/0419-3.png",
      "/images/collections/tables-chairs/bar-chairs/0419-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/bar-chair/",
    "about": "The 0419 showcases bold, sculptural elegance with its clean lines and gracefully curved backrest, making it both a striking statement piece and a comfortable retreat. Crafted from solid ash wood, it highlights natural grain patterns that add warmth and texture to any room. Available in four finishes—from natural ash to smoky black and rich walnut tones—it adapts seamlessly to a variety of design styles while maintaining its refined, modern appeal.",
    "dimensions": [
      "W: 57 cm | D: 53.5 cm | H: 93 cm",
      "W: 22.4 in | D: 21.1 in | H: 36.6 in",
      "Seat height: 0 cm"
    ]
  },
  {
    "id": "bar-chair-panna-counter-stool",
    "slug": "panna-counter-stool",
    "name": "Panna Counter Stool",
    "categorySlug": "bar-chair",
    "images": [
      "/images/collections/tables-chairs/bar-chairs/panna-counter-stool.png",
      "/images/collections/tables-chairs/bar-chairs/panna-counter-stool-2.png",
      "/images/collections/tables-chairs/bar-chairs/panna-counter-stool-3.png",
      "/images/collections/tables-chairs/bar-chairs/panna-counter-stool-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/bar-chair/",
    "about": "The 57 Sofa is a timeless piece designed by Finn Juhl in 1957, reflecting his signature sculptural aesthetics. This sofa features elegantly curved armrests and a unique floating backrest design, offering a balance between comfort and artistic expression. The sofa’s construction ensures ergonomic support while maintaining a light and airy appearance. Perfect for contemporary and modern interiors, it is a statement piece that embodies Scandinavian craftsmanship.",
    "dimensions": [
      "W: 234 cm | D: 83 cm | H: 86 cm",
      "Seat height: 38 cm"
    ]
  },
  {
    "id": "bar-chair-water",
    "slug": "water",
    "name": "Water",
    "categorySlug": "bar-chair",
    "images": [
      "/images/collections/tables-chairs/bar-chairs/water.png",
      "/images/collections/tables-chairs/bar-chairs/water-2.png",
      "/images/collections/tables-chairs/bar-chairs/water-3.png",
      "/images/collections/tables-chairs/bar-chairs/water-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/bar-chair/",
    "dimensions": [
      "W: 55 cm | D: 57 cm | H: 107 cm",
      "W: 21.65 in | D: 22.44 in | H: 42.13 in",
      "Seat height: 85 cm"
    ]
  },
  {
    "id": "bar-chair-wooden",
    "slug": "wooden",
    "name": "Wooden",
    "categorySlug": "bar-chair",
    "images": [
      "/images/collections/tables-chairs/bar-chairs/wooden.png",
      "/images/collections/tables-chairs/bar-chairs/wooden-2.png",
      "/images/collections/tables-chairs/bar-chairs/wooden-3.png",
      "/images/collections/tables-chairs/bar-chairs/wooden-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/bar-chair/",
    "about": "The Hatton Wooden Bar Stool in walnut brings a chic, contemporary touch to your breakfast bar, counter, or kitchen island. Its smooth saddle seat, tapered legs, and built-in footrest offer both comfort and style, making it perfect for everyday family meals or relaxed evenings with friends. Available in a variety of colors and sizes, the Hatton stool pairs beautifully with pendant lighting or your favorite bar table, creating an inviting and well-styled dining or lounge experience.",
    "dimensions": [
      "W: 121.9 cm | D: 88.9 cm | H: 182.9 cm",
      "W: 48 in | D: 35 in | H: 72 in",
      "Seat height: 72 cm"
    ]
  },
  {
    "id": "bar-chair-mela",
    "slug": "mela",
    "name": "Mela",
    "categorySlug": "bar-chair",
    "images": [
      "/images/collections/tables-chairs/bar-chairs/mela.png",
      "/images/collections/tables-chairs/bar-chairs/mela-2.png",
      "/images/collections/tables-chairs/bar-chairs/mela-3.png",
      "/images/collections/tables-chairs/bar-chairs/mela-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "cover",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/bar-chair/",
    "about": "Varieties of upholstered seating furniture of perfectly curved lines provide inviting comfort and refined aesthetics. Like a comfortable soft shell, Mela envelops a space of relaxing sitting, ergonomically suited to the purpose and the user needs, thanks to proportional variations in height and width. The dominant seat and backrest volumes are upholstered and soft-filled, connected by a practical complementary interplay: the backrest follows and outlines the edge of the seat, adheres to it, creating a pleasing soft membrane. The compact and visually elegant solid wood structures complete the picture, encompassing and connecting the seat and the backrest, providing a sense of safety and beauty.",
    "dimensions": [
      "W: 55 cm | D: 53 cm | H: 98 cm",
      "W: 21.66 in | D: 20.87 in | H: 38.58 in",
      "Seat height: 65 cm"
    ]
  },
  {
    "id": "bar-chair-neva",
    "slug": "neva",
    "name": "Neva",
    "categorySlug": "bar-chair",
    "images": [
      "/images/collections/tables-chairs/bar-chairs/neva.png",
      "/images/collections/tables-chairs/bar-chairs/neva-2.png",
      "/images/collections/tables-chairs/bar-chairs/neva-3.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/bar-chair/",
    "dimensions": [
      "W: 39 cm | D: 40 cm | H: 65 cm",
      "W: 15.35 in | D: 15.75 in | H: 25.59 in",
      "Seat height: 65 cm"
    ]
  },
  {
    "id": "bar-chair-henry-gas-lift",
    "slug": "henry-gas-lift",
    "name": "Henry Gas Lift",
    "categorySlug": "bar-chair",
    "images": [
      "/images/collections/tables-chairs/bar-chairs/henry-gas-lift.png",
      "/images/collections/tables-chairs/bar-chairs/henry-gas-lift-2.png",
      "/images/collections/tables-chairs/bar-chairs/henry-gas-lift-3.png",
      "/images/collections/tables-chairs/bar-chairs/henry-gas-lift-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/bar-chair/",
    "about": "The Henry Gas-Lift Barstool features elegant piping in black eco leather, with the option to match or contrast the piping to your chosen upholstery for a personalized look. Designed for convenience, the stool arrives in three easy-to-assemble parts, with all necessary tools included. Combining style, comfort, and practicality, the Henry Barstool is a sleek addition to any modern kitchen or bar area.",
    "dimensions": [
      "W: 50 cm | D: 57 cm | H: 87.5 cm",
      "W: 19.7 in | D: 22.4 in | H: 34.4 in",
      "Seat height: 57 cm"
    ]
  },
  {
    "id": "bar-chair-jean-marie-massaud",
    "slug": "jean-marie-massaud",
    "name": "Jean Marie Massaud",
    "categorySlug": "bar-chair",
    "images": [
      "/images/collections/tables-chairs/bar-chairs/jean-marie-massaud.png",
      "/images/collections/tables-chairs/bar-chairs/jean-marie-massaud-2.png",
      "/images/collections/tables-chairs/bar-chairs/jean-marie-massaud-3.png",
      "/images/collections/tables-chairs/bar-chairs/jean-marie-massaud-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/bar-chair/",
    "about": "The backrest frame of the Jean Marie Stools is made from moulded rigid polyurethane. The internal padding is in soft moulded polyurethane and polyester wadding. The seat frame is made from birch plywood with padding in polyurethane foam and polyester wadding. It is supported by an apron which connects it to the base.",
    "dimensions": [
      "W: 51 cm | D: 52 cm | H: 89 cm",
      "W: 20.1 in | D: 20.5 in | H: 35.0 in",
      "Seat height: 67 cm"
    ]
  },
  {
    "id": "bar-chair-jean-marie-massaud-steel",
    "slug": "jean-marie-massaud-steel",
    "name": "Jean Marie Massaud Steel",
    "categorySlug": "bar-chair",
    "images": [
      "/images/collections/tables-chairs/bar-chairs/jean-marie-massaud-steel.png",
      "/images/collections/tables-chairs/bar-chairs/jean-marie-massaud-steel-2.png",
      "/images/collections/tables-chairs/bar-chairs/jean-marie-massaud-steel-3.png",
      "/images/collections/tables-chairs/bar-chairs/jean-marie-massaud-steel-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/bar-chair/",
    "about": "The backrest frame of the Archibald Stools is made from moulded rigid polyurethane. The internal padding is in soft moulded polyurethane and polyester wadding. The seat frame is made from birch plywood with padding in polyurethane foam and polyester wadding. It is supported by an apron which connects it to the base.",
    "dimensions": [
      "W: 51 cm | D: 52 cm | H: 89 cm",
      "W: 20.1 in | D: 20.5 in | H: 35.0 in",
      "Seat height: 67 cm"
    ]
  },
  {
    "id": "bar-chair-montera",
    "slug": "montera",
    "name": "Montera",
    "categorySlug": "bar-chair",
    "images": [
      "/images/collections/tables-chairs/bar-chairs/montera.png",
      "/images/collections/tables-chairs/bar-chairs/montera-2.png"
    ],
    "galleryFits": [
      "contain",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/bar-chair/",
    "badge": "Bespoke",
    "about": "The Montera column stool has a shell in rigid polyurethane obtained by molding and padding in expanded polyurethane. The stool allows 360° rotation and height adjustment, which is achieved by a gas spring operated by a chromed steel lever under the seat. The base, in chromed steel, is composed of a cross support plate, column, footrest, and circular plate. The cross plate, equipped with black nylon spacers, attaches the shell to the base. The footrest is a tubular member featuring a diamond‑pattern knurling.",
    "dimensions": [
      "W: 50 cm | D: 51 cm | H: 111 cm",
      "W: 19.7 in | D: 20.1 in | H: 43.7 in",
      "Seat height: 86 cm"
    ],
    "freshPick": true
  },
  {
    "id": "bar-chair-fidelio-drinks-cabinet",
    "slug": "fidelio-drinks-cabinet",
    "name": "Fidelio Drinks Cabinet",
    "categorySlug": "bar-chair",
    "images": [
      "/images/collections/tables-chairs/bar-chairs/fidelio-drinks-cabinet.png",
      "/images/collections/tables-chairs/bar-chairs/fidelio-drinks-cabinet-2.png",
      "/images/collections/tables-chairs/bar-chairs/fidelio-drinks-cabinet-3.png",
      "/images/collections/tables-chairs/bar-chairs/fidelio-drinks-cabinet-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "cover",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/bar-chair/",
    "about": "This collection of versatile storage units—available as low cabinets, high cabinets, and a drinks cabinet—combines minimalist design with luxurious materials. Its signature vertical line divides the doors, while a moka-stained solid ash base creates a sense of visual lightness. The exterior is wrapped in Cuoio Saddle or Cuoio Saddle Extra leather, contrasted beautifully by the bright natural maple interior. Tops come in moka-finished ash or glossy/semi-glossy Emperador or Calacatta Gold marble. Interiors feature adjustable shelves, soft-close drawers, and optional bar accessories such as bottle trays, glass shelves, and leather-lined compartments, complete with bronzed mirrors and automatic LED lighting. Elegant stitching and refined craftsmanship give each piece a distinct yet timeless personality.",
    "dimensions": [
      "W: 0 cm | D: 0 cm | H: 0 cm",
      "W: 0 in | D: 0 in | H: 0 in"
    ]
  },
  {
    "id": "bar-chair-isidoro-drinks-cabinet",
    "slug": "isidoro-drinks-cabinet",
    "name": "Isidoro Drinks Cabinet",
    "categorySlug": "bar-chair",
    "images": [
      "/images/collections/tables-chairs/bar-chairs/isidoro-drinks-cabinet.png",
      "/images/collections/tables-chairs/bar-chairs/isidoro-drinks-cabinet-2.png"
    ],
    "galleryFits": [
      "contain",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/bar-chair/",
    "about": "The Isidoro mobile bar has a structure in poplar plywood. The external covering is in leather, while a printed fabric elegantly decorates the inner walls. Shelves and drawers are in poplar plywood veneered with Canaletto walnut. The feet are made of plastic: the fixed part has tips, while the opening part rests on swivel castors. A pair of snap locks with combination ensures the perfect closure of the cabinet.",
    "dimensions": [
      "W: 71 cm | D: 51 cm | H: 117 cm",
      "W: 28.0 in | D: 20.1 in | H: 46.1 in"
    ]
  },
  {
    "id": "bar-chair-wooden-cabinet-bar-chair",
    "slug": "wooden-cabinet-bar-chair",
    "name": "Wooden Cabinet",
    "categorySlug": "bar-chair",
    "images": [
      "/images/collections/tables-chairs/bar-chairs/wooden-cabinet.png",
      "/images/collections/tables-chairs/bar-chairs/wooden-cabinet-2.png",
      "/images/collections/tables-chairs/bar-chairs/wooden-cabinet-3.png",
      "/images/collections/tables-chairs/bar-chairs/wooden-cabinet-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/bar-chair/",
    "about": "This striking wooden cabinet is a bold fusion of art and craftsmanship, designed to function as both storage and a statement piece. The front façade features an intricately layered, contour-inspired pattern that flows across the surface in rich tones of natural wood, deep red, and dark accents, creating dramatic depth and movement. Each carved line adds a sculptural quality, making the cabinet visually dynamic from every angle. Set within a clean, minimal frame and elevated on sturdy legs, it balances expressive design with practical storage, perfect for contemporary interiors that celebrate artistic detail and individuality.",
    "dimensions": [
      "W: 0 cm | D: 0 cm | H: 0 cm",
      "W: 0 in | D: 0 in | H: 0 in"
    ]
  },
  {
    "id": "coffee-tables-track",
    "slug": "track",
    "name": "Track",
    "categorySlug": "coffee-tables",
    "images": [
      "/images/collections/tables-chairs/coffee-tables/track.png",
      "/images/collections/tables-chairs/coffee-tables/track-2.png",
      "/images/collections/tables-chairs/coffee-tables/track-3.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/coffee-tables/",
    "badge": "Signature",
    "about": "This cocktail table features a richly textured design highlighted by a thick veneer with diagonal grooves that enhance the natural beauty of the material. It comes paired with two satellite tables, offering both style and versatility. Crafted in stained or lacquered oak with multiple stain options available, the set is complemented by a Daquacryl base featuring a striking mirror finish. Perfect as a functional centerpiece with a refined, contemporary aesthetic.",
    "dimensions": [
      "W: 120 cm | D: 120 cm | H: 30 cm",
      "W: 47.2 in | D: 47.2 in | H: 11.8 in"
    ],
    "featuredHome": true
  },
  {
    "id": "coffee-tables-ore",
    "slug": "ore",
    "name": "Ore",
    "categorySlug": "coffee-tables",
    "images": [
      "/images/collections/tables-chairs/coffee-tables/ore.png",
      "/images/collections/tables-chairs/coffee-tables/ore-2.png",
      "/images/collections/tables-chairs/coffee-tables/ore-3.png",
      "/images/collections/tables-chairs/coffee-tables/ore-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/coffee-tables/",
    "dimensions": [
      "W: 50 cm | D: 50 cm | H: 48 cm",
      "W: 19.7 in | D: 19.7 in | H: 18.9 in"
    ]
  },
  {
    "id": "coffee-tables-quintet",
    "slug": "quintet",
    "name": "Quintet",
    "categorySlug": "coffee-tables",
    "images": [
      "/images/collections/tables-chairs/coffee-tables/quintet.png",
      "/images/collections/tables-chairs/coffee-tables/quintet-2.png",
      "/images/collections/tables-chairs/coffee-tables/quintet-3.png",
      "/images/collections/tables-chairs/coffee-tables/quintet-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/coffee-tables/",
    "about": "The Quintet collection is defined by its distinctive five-sided tabletop, offered in a range of dimensions and finishes that bring a subtle vintage charm to any interior. This cocktail table features an irregular pentagon top available in multiple finish options, paired with a sleek steel base in a black lacquer finish. Stylish and adaptable, it adds a unique geometric touch to both modern and classic spaces.",
    "dimensions": [
      "W: 119 cm | D: 84 cm | H: 38.5 cm",
      "W: 46.9 in | D: 33.1 in | H: 15.2 in"
    ]
  },
  {
    "id": "coffee-tables-forte",
    "slug": "forte",
    "name": "Forte",
    "categorySlug": "coffee-tables",
    "images": [
      "/images/collections/tables-chairs/coffee-tables/forte.png",
      "/images/collections/tables-chairs/coffee-tables/forte-2.png",
      "/images/collections/tables-chairs/coffee-tables/forte-3.png",
      "/images/collections/tables-chairs/coffee-tables/forte-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/coffee-tables/",
    "dimensions": [
      "W: 60 cm | D: 60 cm | H: 44 cm",
      "W: 23.6 in | D: 23.6 in | H: 17.3 in"
    ]
  },
  {
    "id": "coffee-tables-melody",
    "slug": "melody",
    "name": "Melody",
    "categorySlug": "coffee-tables",
    "images": [
      "/images/collections/tables-chairs/coffee-tables/melody.png",
      "/images/collections/tables-chairs/coffee-tables/melody-2.png",
      "/images/collections/tables-chairs/coffee-tables/melody-3.png",
      "/images/collections/tables-chairs/coffee-tables/melody-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/coffee-tables/",
    "dimensions": [
      "W: 106 cm | D: 105 cm | H: 31 cm",
      "W: 41.7 in | D: 41.3 in | H: 12.2 in"
    ]
  },
  {
    "id": "coffee-tables-sinya",
    "slug": "sinya",
    "name": "Sinya",
    "categorySlug": "coffee-tables",
    "images": [
      "/images/collections/tables-chairs/coffee-tables/sinya.png",
      "/images/collections/tables-chairs/coffee-tables/sinya-2.png",
      "/images/collections/tables-chairs/coffee-tables/sinya-3.png",
      "/images/collections/tables-chairs/coffee-tables/sinya-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/coffee-tables/",
    "about": "Sinya Coffee Tables is a collection of two different coffee tables. One of the tables is made up of three separate tabletops joined together, while the other has two tabletops joined together into one graphically characteristic sculptural object. The three-top table has two of its separate tops carved in different carving patterns, while the third top is contrastingly smooth. Together they create a novel triptych of sorts. The name Sinya comes from Bosnian “Sinija,” which symbolizes old, very low and round dining tables, where families gathered around a meal while sitting on the floor. They form a gathering place for snacks, drinks and small talk. The tables are offered in a choice of oak, walnut, and stained maple finishes.",
    "dimensions": [
      "W: 105 cm | D: 100 cm | H: 26 cm",
      "W: 41.3 in | D: 39.4 in | H: 10.2 in"
    ]
  },
  {
    "id": "coffee-tables-palette",
    "slug": "palette",
    "name": "Palette",
    "categorySlug": "coffee-tables",
    "images": [
      "/images/collections/tables-chairs/coffee-tables/palette.png",
      "/images/collections/tables-chairs/coffee-tables/palette-2.png",
      "/images/collections/tables-chairs/coffee-tables/palette-3.png",
      "/images/collections/tables-chairs/coffee-tables/palette-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/coffee-tables/",
    "about": "Palette is a collection of multi-tiered tables designed with playful contrasts in shape, size, color, and material. Each piece layers elements in a sculptural yet functional composition, making it a striking focal point in any room. This Palette lounge table is available in two distinct variants, allowing you to choose the style that best complements your space and aesthetic.",
    "dimensions": [
      "W: 67.8 cm | D: 115.2 cm | H: 47 cm",
      "W: 26.7 in | D: 45.4 in | H: 18.5 in"
    ]
  },
  {
    "id": "coffee-tables-nicola",
    "slug": "nicola",
    "name": "Nicola",
    "categorySlug": "coffee-tables",
    "images": [
      "/images/collections/tables-chairs/coffee-tables/nicola.png",
      "/images/collections/tables-chairs/coffee-tables/nicola-2.png",
      "/images/collections/tables-chairs/coffee-tables/nicola-3.png",
      "/images/collections/tables-chairs/coffee-tables/nicola-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/coffee-tables/",
    "about": "This table features bold geometric contrasts created by the interplay of three distinct elements. A sturdy cross-shaped base grounds the design, while a slim stem supports the thin circular top, giving the impression of a delicate leaf emerging from strong roots. The base and stem are crafted from DeLabré iron, and the top is offered in a selection of refined metals and signature De Castelli finishes. The result is a striking piece that blends strength, elegance, and artistic craftsmanship.",
    "dimensions": [
      "D: 35 cm | H: 55 cm",
      "D: 13.8 in | H: 21.7 in"
    ]
  },
  {
    "id": "coffee-tables-nenuphar",
    "slug": "nenuphar",
    "name": "Nenuphar",
    "categorySlug": "coffee-tables",
    "images": [
      "/images/collections/tables-chairs/coffee-tables/nenuphar.png",
      "/images/collections/tables-chairs/coffee-tables/nenuphar-2.png",
      "/images/collections/tables-chairs/coffee-tables/nenuphar-3.png",
      "/images/collections/tables-chairs/coffee-tables/nenuphar-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/coffee-tables/",
    "about": "The Nenuphar collection features simple, round forms that create a sculptural, three-dimensional landscape in front of your sofa. One leg of the tripod base meets the surface of the marble top, emphasizing its beautifully beveled edge. This pedestal table is available with a Carrara white or Alpine grey marble top, supported by a tripod steel structure lacquered in grey or black, offering an elegant and contemporary accent to any space.",
    "dimensions": [
      "D: 65 cm | H: 0 cm",
      "D: 25.6 in | H: 0 in"
    ]
  },
  {
    "id": "coffee-tables-povison",
    "slug": "povison",
    "name": "Povison",
    "categorySlug": "coffee-tables",
    "images": [
      "/images/collections/tables-chairs/coffee-tables/povison.png",
      "/images/collections/tables-chairs/coffee-tables/povison-2.png",
      "/images/collections/tables-chairs/coffee-tables/povison-3.png",
      "/images/collections/tables-chairs/coffee-tables/povison-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/coffee-tables/",
    "about": "The Povison collection features simple, round forms that create a sculptural, three-dimensional landscape in front of your sofa. One leg of the tripod base meets the surface of the marble top, emphasizing its beautifully beveled edge. This pedestal table is available with a Carrara white or Alpine grey marble top, supported by a tripod steel structure lacquered in grey or black, offering an elegant and contemporary accent to any space.",
    "dimensions": [
      "W: 51 cm | H: 51 cm",
      "W: 20.1 in | H: 20.1 in"
    ]
  },
  {
    "id": "coffee-tables-ritz",
    "slug": "ritz",
    "name": "Ritz",
    "categorySlug": "coffee-tables",
    "images": [
      "/images/collections/tables-chairs/coffee-tables/ritz.png",
      "/images/collections/tables-chairs/coffee-tables/ritz-2.png",
      "/images/collections/tables-chairs/coffee-tables/ritz-3.png",
      "/images/collections/tables-chairs/coffee-tables/ritz-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/coffee-tables/",
    "dimensions": [
      "D: 35 cm | H: 51 cm",
      "D: 13.8 in | H: 20.1 in"
    ]
  },
  {
    "id": "coffee-tables-paris-paname",
    "slug": "paris-paname",
    "name": "PARIS PANAME",
    "categorySlug": "coffee-tables",
    "images": [
      "/images/collections/tables-chairs/coffee-tables/paris-paname.png",
      "/images/collections/tables-chairs/coffee-tables/paris-paname-2.png",
      "/images/collections/tables-chairs/coffee-tables/paris-paname-3.png",
      "/images/collections/tables-chairs/coffee-tables/paris-paname-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/coffee-tables/",
    "about": "The Paris Paname magazine rack showcases refined craftsmanship with an MDF top finished in high-gloss lacquer, available in a wide range of colors. Its structure combines brushed brass with vintage cowhide leather in a deep-colored aniline finish, creating a striking blend of luxury and modernity.",
    "dimensions": [
      "W: 48 cm | D: 39 cm | H: 43 cm",
      "W: 18.9 in | D: 15.4 in | H: 16.9 in"
    ]
  },
  {
    "id": "coffee-tables-strophe-coffee-tables",
    "slug": "strophe-coffee-tables",
    "name": "Strophe",
    "categorySlug": "coffee-tables",
    "images": [
      "/images/collections/tables-chairs/coffee-tables/strophe.png",
      "/images/collections/tables-chairs/coffee-tables/strophe-2.png",
      "/images/collections/tables-chairs/coffee-tables/strophe-3.png",
      "/images/collections/tables-chairs/coffee-tables/strophe-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/coffee-tables/",
    "about": "Upholstered in fabric. Seat in multi-density polyurethane foam PH40-PF40M-Olmosoft 35-40EM kg/m³ and polyester fiber. Back in multi-density polyurethane foam 75SR-PH40-Olmosoft 35-30C-30E kg/m³ and polyester fiber. Armrests and crossbar in solid ash with Reglisse stain. Seat and back structure in metal. Cross-webbing elastic strap suspension. Base in solid ash with Reglisse stain.",
    "dimensions": [
      "W: 50 cm | D: 50 cm | H: 50 cm",
      "W: 19.7 in | D: 19.7 in | H: 19.7 in"
    ]
  },
  {
    "id": "coffee-tables-ora",
    "slug": "ora",
    "name": "ORA",
    "categorySlug": "coffee-tables",
    "images": [
      "/images/collections/tables-chairs/coffee-tables/ora.png",
      "/images/collections/tables-chairs/coffee-tables/ora-2.png",
      "/images/collections/tables-chairs/coffee-tables/ora-3.png",
      "/images/collections/tables-chairs/coffee-tables/ora-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/coffee-tables/",
    "dimensions": [
      "W: 140 cm | D: 79 cm | H: 35 cm",
      "W: 55.1 in | D: 31.1 in | H: 13.7 in"
    ]
  },
  {
    "id": "coffee-tables-ibo",
    "slug": "ibo",
    "name": "IBO",
    "categorySlug": "coffee-tables",
    "images": [
      "/images/collections/tables-chairs/coffee-tables/ibo.png",
      "/images/collections/tables-chairs/coffee-tables/ibo-2.png",
      "/images/collections/tables-chairs/coffee-tables/ibo-3.png",
      "/images/collections/tables-chairs/coffee-tables/ibo-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/coffee-tables/",
    "about": "The IBO Coffee Table combines modern simplicity with artistic form, making it a striking centerpiece for contemporary living spaces. Defined by clean lines and a balanced silhouette, it blends functionality with refined style. Whether crafted in wood, metal, or mixed materials depending on the chosen finish, the IBO table offers a versatile design that complements a wide range of interior aesthetics. Its thoughtful proportions and elegant presence make it both a practical surface and a sculptural accent in any room.",
    "dimensions": [
      "W: 220 cm | D: 115 cm | H: 35 cm",
      "W: 86.6 in | D: 45.3 in | H: 13.8 in"
    ]
  },
  {
    "id": "coffee-tables-marlon",
    "slug": "marlon",
    "name": "Marlon",
    "categorySlug": "coffee-tables",
    "images": [
      "/images/collections/tables-chairs/coffee-tables/marlon.png",
      "/images/collections/tables-chairs/coffee-tables/marlon-2.png"
    ],
    "galleryFits": [
      "contain",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/coffee-tables/",
    "dimensions": [
      "W: 139 cm | D: 139 cm | H: 75 cm",
      "W: 54.7 in | D: 54.7 in | H: 29.5 in"
    ]
  },
  {
    "id": "coffee-tables-duo-low",
    "slug": "duo-low",
    "name": "Duo Low",
    "categorySlug": "coffee-tables",
    "images": [
      "/images/collections/tables-chairs/coffee-tables/duo-low.png",
      "/images/collections/tables-chairs/coffee-tables/duo-low-2.png",
      "/images/collections/tables-chairs/coffee-tables/duo-low-3.png",
      "/images/collections/tables-chairs/coffee-tables/duo-low-4.png"
    ],
    "galleryFits": [
      "contain",
      "cover",
      "contain",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/coffee-tables/",
    "about": "DUO low tables are rectangular, square and round coffee tables available in different sizes. The leg frame and top frame is solid ash wood, available in multiple finishes. The top can be of poplar plywood veneered ash in the same finish chosen for the frame, marble or back-painted glass. Upon request, the low table is available with an all-marble top with a rounded edge for an even more premium finish. The DUO low table offers a roomy tabletop and is therefore ideal to be placed in the living room, in front of or beside a sofa or armchair.",
    "dimensions": [
      "W: 120 cm | D: 36 cm | H: 36 cm",
      "W: 120 cm | D: 36 cm | H: 36 cm"
    ]
  },
  {
    "id": "coffee-tables-bottle",
    "slug": "bottle",
    "name": "Bottle",
    "categorySlug": "coffee-tables",
    "images": [
      "/images/collections/tables-chairs/coffee-tables/bottle.png",
      "/images/collections/tables-chairs/coffee-tables/bottle-2.png",
      "/images/collections/tables-chairs/coffee-tables/bottle-3.png",
      "/images/collections/tables-chairs/coffee-tables/bottle-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/coffee-tables/",
    "about": "This distinctive bottle side stand is a sculptural accent piece that blends craftsmanship with contemporary design. Inspired by totem-like forms, it features a layered cylindrical base combining warm wood tones with finely spaced vertical detailing, creating depth and texture. The slim, round tabletop appears to float above the base, adding a sense of lightness and balance. Perfect as a side table, drink stand, or decorative pedestal, this piece works beautifully in modern living spaces, lounges, or beside seating, offering both visual intrigue and functional elegance.",
    "dimensions": [
      "W: 40 cm | D: 40 cm | H: 62 cm",
      "W: 15.7 in | D: 15.7 in | H: 24.4 in"
    ]
  },
  {
    "id": "coffee-tables-mokka",
    "slug": "mokka",
    "name": "Mokka",
    "categorySlug": "coffee-tables",
    "images": [
      "/images/collections/tables-chairs/coffee-tables/mokka.png",
      "/images/collections/tables-chairs/coffee-tables/mokka-2.png",
      "/images/collections/tables-chairs/coffee-tables/mokka-3.png"
    ],
    "galleryFits": [
      "contain",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/coffee-tables/",
    "badge": "Bespoke",
    "dimensions": [
      "W: 50 cm | D: 50 cm | H: 47 cm",
      "W: 19.69 in | D: 19.69 in | H: 18.50 in"
    ],
    "freshPick": true
  },
  {
    "id": "coffee-tables-astral",
    "slug": "astral",
    "name": "Astral",
    "categorySlug": "coffee-tables",
    "images": [
      "/images/collections/tables-chairs/coffee-tables/astral.png",
      "/images/collections/tables-chairs/coffee-tables/astral-2.png",
      "/images/collections/tables-chairs/coffee-tables/astral-3.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/coffee-tables/",
    "about": "W: 23.62 / 18.50 in | D: 19.69 / 16.54 in | H: 23.62 / 20.87 in",
    "dimensions": [
      "W: 60/47 cm | D: 50/42 cm | H: 60/53 cm"
    ]
  },
  {
    "id": "coffee-tables-torino",
    "slug": "torino",
    "name": "Torino",
    "categorySlug": "coffee-tables",
    "images": [
      "/images/collections/tables-chairs/coffee-tables/torino.png",
      "/images/collections/tables-chairs/coffee-tables/torino-2.png",
      "/images/collections/tables-chairs/coffee-tables/torino-3.png"
    ],
    "galleryFits": [
      "contain",
      "cover",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/coffee-tables/",
    "about": "The Torino Side Table, with its compact size and flowing lines, serves as an elegant complement to your seating area. Presenting the natural texture of wood in a modern form, it creates both a practical work surface and an aesthetically balanced element.",
    "dimensions": [
      "W: 47 cm | D: 47 cm | H: 50 cm",
      "W: 18.50 in | D: 18.50 in | H: 19.69 in"
    ]
  },
  {
    "id": "rocking-chairs-khali",
    "slug": "khali",
    "name": "Khali",
    "categorySlug": "rocking-chairs",
    "images": [
      "/images/collections/tables-chairs/rocking-chairs/khali.png",
      "/images/collections/tables-chairs/rocking-chairs/khali-2.png",
      "/images/collections/tables-chairs/rocking-chairs/khali-3.png",
      "/images/collections/tables-chairs/rocking-chairs/khali-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/rocking-chairs/",
    "about": "The Khali Lounge Chair perfectly balances modern and rustic design, making it a timeless classic. Featuring a beautifully stained wooden frame and a padded back and seat for superior comfort, it’s available in both rocking and static versions to suit your preference. Upholstered in soft chenille fabric, the chair also includes a bolster cushion, adding an extra touch of elegance and coziness to any living space.",
    "dimensions": [
      "W: 67 cm | D: 90 cm | H: 84 cm",
      "W: 26.4 in | D: 35.4 in | H: 33.1 in",
      "Seat height: 48 cm"
    ]
  },
  {
    "id": "rocking-chairs-moebius",
    "slug": "moebius",
    "name": "Moebius",
    "categorySlug": "rocking-chairs",
    "images": [
      "/images/collections/tables-chairs/rocking-chairs/moebius.png",
      "/images/collections/tables-chairs/rocking-chairs/moebius-2.png",
      "/images/collections/tables-chairs/rocking-chairs/moebius-3.png",
      "/images/collections/tables-chairs/rocking-chairs/moebius-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/rocking-chairs/",
    "about": "Whether you have a book in your hand, a child in your arms, or a pain in your back, there's no more relaxing place to sit than in a rocking chair. With a classic dark brown hue from walnut wood, every curve, contour, angle, and dimension was generated by its precise study, research, and profound contribution to comfort. Every joint was tested for strength and longevity, and every surface was finished to delight the hand and eye.",
    "dimensions": [
      "W: 64.5 cm | D: 90 cm | H: 98 cm",
      "W: 25.4 in | D: 35.4 in | H: 38.6 in",
      "Seat height: 45 cm"
    ]
  },
  {
    "id": "rocking-chairs-martha",
    "slug": "martha",
    "name": "Martha",
    "categorySlug": "rocking-chairs",
    "images": [
      "/images/collections/tables-chairs/rocking-chairs/martha.png",
      "/images/collections/tables-chairs/rocking-chairs/martha-2.png",
      "/images/collections/tables-chairs/rocking-chairs/martha-3.png",
      "/images/collections/tables-chairs/rocking-chairs/martha-4.png"
    ],
    "galleryFits": [
      "contain",
      "cover",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/rocking-chairs/",
    "about": "The design of the Martha rocking chair arises from the meeting of the two principal elements of the shell, both made of rigid polyurethane obtained by molding. The seat and armrests form part of a single, sinuous, open line, with both ends inclined outward. The curved and slightly padded backrest appears to float in the air; in reality it is attached to the shell by a concealed system. A triangular‑section wood trestle supports the whole. A slight tilt of the seat toward the back promotes optimal comfort and accentuates the dynamic design of the chair. The rocking base is made of solid ash wood. The play of colors and material contrasts helps emphasize Martha’s fluid and light line.",
    "dimensions": [
      "W: 77 cm | D: 79 cm | H: 75 cm",
      "W: 30.3 in | D: 31.1 in | H: 29.5 in",
      "Seat height: 39 cm"
    ]
  },
  {
    "id": "beds-dallas",
    "slug": "dallas",
    "name": "Dallas",
    "categorySlug": "beds",
    "images": [
      "/images/collections/bedroom/beds/dallas.png",
      "/images/collections/bedroom/beds/dallas-2.png",
      "/images/collections/bedroom/beds/dallas-3.png",
      "/images/collections/bedroom/beds/dallas-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/beds/",
    "about": "The Dallas bed features a sturdy wooden frame padded with polyurethane foam and supported by wooden slat springs for lasting comfort. Its polyurethane upholstery is covered in a soft nylon light-velvet fabric, and the feet and headboard base come in wengé stain, black chrome, or sanded bronze finishes. The fabric cover is fully removable, and an optional decorative stitch is available when upholstered in leather. The design also offers practical storage solutions, with both standard and double-lift storage units available.",
    "dimensions": [
      "W: 232 cm | D: 68 cm | H: 106 cm",
      "W: 91.3 in | D: 26.8 in | H: 41.7 in",
      "Seat height: 34 cm"
    ]
  },
  {
    "id": "beds-nara",
    "slug": "nara",
    "name": "Nara",
    "categorySlug": "beds",
    "images": [
      "/images/collections/bedroom/beds/nara.png",
      "/images/collections/bedroom/beds/nara-2.png",
      "/images/collections/bedroom/beds/nara-3.png",
      "/images/collections/bedroom/beds/nara-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/beds/",
    "badge": "Signature",
    "about": "The Nara bed features a robust wooden frame padded with polyurethane foam and supported by metal-framed wooden slat springs for comfort and durability. Its upholstery consists of polyurethane foam covered in a soft nylon light-velvet lining. The bed stands on oval-section metal feet in a bronze finish with elegant beechwood caps. For the headboard, you can choose between front leather belts with a back balancing bar in bronze or two removable cushions secured with a metal bar and Velcro. This thoughtful blend of materials and details creates a refined, contemporary aesthetic.",
    "dimensions": [
      "W: 178 cm | D: 225 cm | H: 108 cm",
      "W: 70 in | D: 88.5 in | H: 42.5 in",
      "Seat height: 34 cm"
    ],
    "featuredHome": true
  },
  {
    "id": "beds-sophie",
    "slug": "sophie",
    "name": "Sophie",
    "categorySlug": "beds",
    "images": [
      "/images/collections/bedroom/beds/sophie.png",
      "/images/collections/bedroom/beds/sophie-2.png",
      "/images/collections/bedroom/beds/sophie-3.png",
      "/images/collections/bedroom/beds/sophie-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/beds/",
    "about": "The SOPHIE bed features a wooden frame with polyurethane foam upholstery and wooden slat springs for reliable comfort and support. Its polyurethane padding is covered in a soft nylon light-velvet fabric, while the feet or bedframe are available in wengé stain, black chrome, or a sanded bronze finish. The fabric cover is fully removable, and an optional decorative stitch can be added when upholstered in leather. Storage and double-lifting storage options are available on request. The headboard can be customized with plain upholstery, a central seam, or button detailing according to the customer’s preference.",
    "dimensions": [
      "W: 229 cm | D: 192 cm | H: 107 cm",
      "W: 90.2 in | D: 75.6 in | H: 42.1 in",
      "Seat height: 35 cm"
    ]
  },
  {
    "id": "beds-carlton",
    "slug": "carlton",
    "name": "Carlton",
    "categorySlug": "beds",
    "images": [
      "/images/collections/bedroom/beds/carlton.png",
      "/images/collections/bedroom/beds/carlton-2.png",
      "/images/collections/bedroom/beds/carlton-3.png",
      "/images/collections/bedroom/beds/carlton-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/beds/",
    "about": "This bed features a solid wood frame paired with a plywood headboard in matching veneer, with upholstery on the front for added comfort. Available in black walnut, white oak, or ash with a wide range of finish options, it can be customized further with fabric or leather upholstery. The platform base is made from black-stained MDF and includes ventilation holes for better air circulation. When using leather, each piece is carefully arranged to highlight the natural variations in color and grain. Designed for durability, comfort, and timeless aesthetics, this bed offers long-lasting quality and an elegant presence in any bedroom.",
    "dimensions": [
      "W: 167 cm | D: 215.5 cm | H: 121.5 cm",
      "W: 65.7 in | D: 84.8 in | H: 47.8 in",
      "Seat height: 0 cm"
    ]
  },
  {
    "id": "beds-suite",
    "slug": "suite",
    "name": "Suite",
    "categorySlug": "beds",
    "images": [
      "/images/collections/bedroom/beds/suite.png",
      "/images/collections/bedroom/beds/suite-2.png",
      "/images/collections/bedroom/beds/suite-3.png",
      "/images/collections/bedroom/beds/suite-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/beds/",
    "about": "The Suite Bed brings refined elegance and exceptional comfort together in one timeless design. Crafted with a sturdy wooden frame and a beautifully upholstered headboard, it pairs soft, inviting textures with clean, modern lines. Its generous proportions create a luxurious focal point in the bedroom, while the high-quality materials ensure long-lasting durability. Blending sophistication with everyday comfort, the Suite Bed provides a serene and stylish foundation for restful nights and relaxed mornings.",
    "dimensions": [
      "W: 63.2 in | D: 90 in | H: 50.5 in",
      "W: 160.5 cm | D: 228.6 cm | H: 128.3 cm",
      "Seat height: 30 cm"
    ]
  },
  {
    "id": "beds-track-beds",
    "slug": "track-beds",
    "name": "Track",
    "categorySlug": "beds",
    "images": [
      "/images/collections/bedroom/beds/track.png",
      "/images/collections/bedroom/beds/track-2.png",
      "/images/collections/bedroom/beds/track-3.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/beds/",
    "about": "The Track Bed showcases the same refined aesthetic as the collection, highlighted by thick oak veneer with diagonal grooves that bring out the natural beauty of the wood. Its soft, supportive headboard blends carved oak elements with PU leather for a striking yet comfortable design. Crafted with a solid oak and CARB2-certified MDF frame upholstered in PU leather, the 160x200 cm bed features a 115 cm headboard composed of striated oak veneer panels accented with leather details. The result is a modern, tactile, and sophisticated centerpiece for any bedroom.",
    "dimensions": [
      "W: 240 cm | D: 200 cm | H: 115 cm",
      "W: 94.5 in | D: 78.7 in | H: 45.3 in",
      "Seat height: 0 cm"
    ]
  },
  {
    "id": "beds-leonardo",
    "slug": "leonardo",
    "name": "Leonardo",
    "categorySlug": "beds",
    "images": [
      "/images/collections/bedroom/beds/leonardo.png",
      "/images/collections/bedroom/beds/leonardo-2.png",
      "/images/collections/bedroom/beds/leonardo-3.png",
      "/images/collections/bedroom/beds/leonardo-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/beds/",
    "about": "Leonardo is a luxurious tufted velvet bed that brings bold elegance and modern sophistication to the bedroom. Featuring a striking arc-column silhouette and rich olive-green upholstery, it offers a dramatic focal point complemented by integrated LED lighting for an elevated ambiance. Built with a 100% eco-friendly solid wood frame and high-density foam for lasting comfort and support, the bed can be fully customized in size, color, and finish. Available with leather cover options as well, the Leonardo bed blends premium materials with refined craftsmanship to create a statement piece tailored to your style.",
    "dimensions": [
      "W: 150 cm | D: 120 cm | H: 50 cm",
      "W: 59.1 in | D: 47.2 in | H: 19.7 in",
      "Seat height: 0 cm"
    ]
  },
  {
    "id": "beds-bubble",
    "slug": "bubble",
    "name": "Bubble",
    "categorySlug": "beds",
    "images": [
      "/images/collections/bedroom/beds/bubble.png",
      "/images/collections/bedroom/beds/bubble-2.png",
      "/images/collections/bedroom/beds/bubble-3.png",
      "/images/collections/bedroom/beds/bubble-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/beds/",
    "about": "Resembling a soft, airy cloud, this enveloping bed features generous curves inspired by the iconic Bubble sofas and armchairs. Designed for ultimate comfort, it invites you into a deeply restful and cozy sleep experience. Fully upholstered in fabric, the headboard is crafted with bi-density polyurethane foam (35–23 kg/m³) for plush support, while the bed frame uses 35 kg/m³ foam for added comfort and structure. Its internal frame combines solid fir wood, pine plywood, and particle board for durability, resting on a solid beech base finished in a rich Wenge stain.",
    "dimensions": [
      "W: 202 cm | D: 266 cm | H: 90 cm",
      "W: 79.5 in | D: 104.7 in | H: 35.4 in",
      "Seat height: 0 cm"
    ]
  },
  {
    "id": "beds-grand-hotel",
    "slug": "grand-hotel",
    "name": "Grand Hotel",
    "categorySlug": "beds",
    "images": [
      "/images/collections/bedroom/beds/grand-hotel.png",
      "/images/collections/bedroom/beds/grand-hotel-2.png",
      "/images/collections/bedroom/beds/grand-hotel-3.png",
      "/images/collections/bedroom/beds/grand-hotel-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/beds/",
    "dimensions": [
      "W: 153 cm | D: 213 cm | H: 130 cm",
      "W: 60.2 in | D: 83.9 in | H: 51.2 in",
      "Seat height: 0 cm"
    ]
  },
  {
    "id": "beds-aurore",
    "slug": "aurore",
    "name": "Aurore",
    "categorySlug": "beds",
    "images": [
      "/images/collections/bedroom/beds/aurore.png",
      "/images/collections/bedroom/beds/aurore-2.png",
      "/images/collections/bedroom/beds/aurore-3.png",
      "/images/collections/bedroom/beds/aurore-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/beds/",
    "about": "The AURORE bed features a wooden frame with polyurethane foam upholstery and wooden slat springs for comfort and support. Its polyurethane padding is wrapped in a soft nylon light-velvet fabric, with the option to choose feet or a bedframe in wengé stain, black chrome, or sanded bronze. The fabric cover is fully removable, and an optional decorative stitch can be added when upholstered in leather. For added functionality, both standard and double-lift storage units are available on request.",
    "dimensions": [
      "W: 234 cm | D: 188 cm | H: 96 cm",
      "W: 92.1 in | D: 74.0 in | H: 37.8 in",
      "Seat height: 34 cm"
    ]
  },
  {
    "id": "beds-baxter-couch",
    "slug": "baxter-couch",
    "name": "Baxter Couch",
    "categorySlug": "beds",
    "images": [
      "/images/collections/bedroom/beds/baxter-couch.png",
      "/images/collections/bedroom/beds/baxter-couch-2.png",
      "/images/collections/bedroom/beds/baxter-couch-3.png",
      "/images/collections/bedroom/beds/baxter-couch-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/beds/",
    "dimensions": [
      "W: 370 cm | D: 234 cm | H: 130 cm",
      "W: 145.7 in | D: 92.1 in | H: 51.2 in",
      "Seat height: 0 cm"
    ]
  },
  {
    "id": "beds-baxter-so-soft",
    "slug": "baxter-so-soft",
    "name": "Baxter So Soft",
    "categorySlug": "beds",
    "images": [
      "/images/collections/bedroom/beds/baxter-so-soft.png",
      "/images/collections/bedroom/beds/baxter-so-soft-2.png",
      "/images/collections/bedroom/beds/baxter-so-soft-3.png",
      "/images/collections/bedroom/beds/baxter-so-soft-4.png"
    ],
    "galleryFits": [
      "contain",
      "cover",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/beds/",
    "badge": "Bespoke",
    "about": "The SO SOFT bed by Baxter is a luxurious upholstered leather double bed that embodies comfort and refined elegance. Its soft, sculptural lines and premium leather upholstery create an inviting, cloud-like presence in the bedroom. Crafted with Baxter’s signature attention to detail, SO SOFT blends contemporary design with exceptional craftsmanship, offering a bed that is as visually striking as it is deeply comfortable.",
    "dimensions": [
      "W: 261 cm | D: 260 cm | H: 93 cm",
      "W: 102.8 in | D: 102.4 in | H: 36.6 in",
      "Seat height: 43 cm"
    ],
    "freshPick": true
  },
  {
    "id": "beds-blissfully-ever-after",
    "slug": "blissfully-ever-after",
    "name": "Blissfully Ever After",
    "categorySlug": "beds",
    "images": [
      "/images/collections/bedroom/beds/blissfully-ever-after.png",
      "/images/collections/bedroom/beds/blissfully-ever-after-2.png",
      "/images/collections/bedroom/beds/blissfully-ever-after-3.png",
      "/images/collections/bedroom/beds/blissfully-ever-after-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/beds/",
    "about": "Indulge in refined luxury with BLISSFULLY EVER AFTER, a bed collection crafted for those who appreciate elegance, comfort, and customization. Available in a wide range of colors and six sumptuous leather options, each bed can be tailored with your choice of brass or copper-coated PVD legs, or a sophisticated walnut wood veneer base. The gracefully curved headboard, detailed with leather tassels, combines sculptural beauty with ergonomic comfort. High-density foam ensures long-lasting support, while artisanal buttoned indentations add a timeless, handcrafted touch. Designed to elevate any bedroom, this collection blends impeccable craftsmanship with modern sophistication, transforming your space into a true sanctuary of style and serenity.",
    "dimensions": [
      "W: 208.3 cm | D: 158.8 cm | H: 134.6 cm",
      "W: 82 in | D: 62.5 in | H: 53 in",
      "Seat height: 30.5 cm"
    ]
  },
  {
    "id": "beds-grand-nepoleon",
    "slug": "grand-nepoleon",
    "name": "Grand Nepoleon",
    "categorySlug": "beds",
    "images": [
      "/images/collections/bedroom/beds/grand-nepoleon.png",
      "/images/collections/bedroom/beds/grand-nepoleon-2.png",
      "/images/collections/bedroom/beds/grand-nepoleon-3.png",
      "/images/collections/bedroom/beds/grand-nepoleon-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/beds/",
    "about": "Experience the epitome of opulence with our GRAND NEPOLEON bed collection, offering a rich spectrum of colours, shades, and six distinct styles of sumptuous leather. Elevate your sanctuary with bespoke customisation options, including the choice of brass or copper-coated PVD legs for the bed's base, or indulge in the exquisite walnut wood veneer finish, adding an extra layer of sophistication to your haven. GRAND NEPOLEON, where luxury meets innovation. The elegantly curved rectangular headboard extends gracefully on both sides, accentuated by a meticulously designed brass strip at its core, encased in luxuriously gathered leather. The bed exudes an aura of grandeur and lavishness, promising a sanctuary of unrivalled comfort and style. Embark on a journey of unparalleled refinement with GRAND NEPOLEON, where every detail is meticulously crafted to redefine opulence in the most exquisite manner possible.",
    "dimensions": [
      "W: 204.5 cm | D: 162.6 cm | H: 129.5 cm",
      "W: 80.5 in | D: 64 in | H: 51 in",
      "Seat height: 27.9 cm"
    ]
  },
  {
    "id": "beds-lola-darling",
    "slug": "lola-darling",
    "name": "Lola Darling",
    "categorySlug": "beds",
    "images": [
      "/images/collections/bedroom/beds/lola-darling.png",
      "/images/collections/bedroom/beds/lola-darling-2.png",
      "/images/collections/bedroom/beds/lola-darling-3.png",
      "/images/collections/bedroom/beds/lola-darling-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/beds/",
    "about": "The Lola Darling bed features a beautifully crafted headboard made from solid beech and birch plywood, with shaped side elements formed from moulded polyurethane foam. Soft polyurethane padding and polyester wadding enhance its inviting, curved silhouette. The bed can be fully upholstered in leather or fitted with a removable fabric cover on the headboard front, both options highlighting its gentle, enveloping design. Cylindrical aluminium feet complete the look, available in black lacquer or wrapped in matching leather for a cohesive, elegant finish.",
    "dimensions": [
      "W: 229 cm | D: 219 cm | H: 113 cm",
      "W: 90.2 in | D: 86.2 in | H: 44.5 in",
      "Seat height: 31.5 cm"
    ]
  },
  {
    "id": "beds-marty",
    "slug": "marty",
    "name": "Marty",
    "categorySlug": "beds",
    "images": [
      "/images/collections/bedroom/beds/marty.png",
      "/images/collections/bedroom/beds/marty-2.png",
      "/images/collections/bedroom/beds/marty-3.png",
      "/images/collections/bedroom/beds/marty-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "cover",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/beds/",
    "about": "Marty is a double bed also available in the container version.‎ The padded headboard, generous and soft like the back of a sofa, reminds us that the bedroom is no longer just a room for sleeping, but a space to be lived all day long between a book, a computer or a cup of coffee: working tools and relaxing companions to be stored in the special side tray that becomes a comfortable support surface.‎",
    "dimensions": [
      "W: 226 cm | D: 246 cm | H: 98 cm",
      "W: 88.9 in | D: 96.9 in | H: 38.6 in",
      "Seat height: 30 cm"
    ]
  },
  {
    "id": "beds-milky-way",
    "slug": "milky-way",
    "name": "Milky Way",
    "categorySlug": "beds",
    "images": [
      "/images/collections/bedroom/beds/milky-way.png",
      "/images/collections/bedroom/beds/milky-way-2.png",
      "/images/collections/bedroom/beds/milky-way-3.png",
      "/images/collections/bedroom/beds/milky-way-4.png"
    ],
    "galleryFits": [
      "contain",
      "cover",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/beds/",
    "about": "This bed blends classical craftsmanship with a clean, modern design and is available in multiple sizes with three headboard options: High Back, Medium Back, and Low Back. Fully customizable in both size and color, it belongs to the Encased Series and features a smart DIY system that allows you to adjust the mattress platform to suit mattress thicknesses from 8 to 16 inches. A practical storage option is also available. Shown here is the Queen-size model with a Medium headboard.",
    "dimensions": [
      "W: 0 cm | D: 0 cm | H: 0 cm",
      "W: 0 in | D: 0 in | H: 0 in",
      "Seat height: 0 cm"
    ]
  },
  {
    "id": "beds-paresse",
    "slug": "paresse",
    "name": "PARESSE",
    "categorySlug": "beds",
    "images": [
      "/images/collections/bedroom/beds/paresse.png",
      "/images/collections/bedroom/beds/paresse-2.png",
      "/images/collections/bedroom/beds/paresse-3.png",
      "/images/collections/bedroom/beds/paresse-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/beds/",
    "about": "Upholstered in Ricochet fabric (56% acrylic, 15% polyester, 12% viscose, 11% cotton, 6% linen). Headboard in tri-density polyurethane foam 21-23-25 kg/m3. Bed frame in bi-density polyurethane foam 21-25 kg/m3. Solid fir and pine plywood structure. Base in solid beech with wenge stain varnish, support bars with adjustable feet for box spring.",
    "dimensions": [
      "W: 220 cm | D: 252 cm | H: 105 cm",
      "W: 86.6 in | D: 99.2 in | H: 41.3 in",
      "Seat height: 0 cm"
    ]
  },
  {
    "id": "beds-tender",
    "slug": "tender",
    "name": "Tender",
    "categorySlug": "beds",
    "images": [
      "/images/collections/bedroom/beds/tender.png",
      "/images/collections/bedroom/beds/tender-2.png",
      "/images/collections/bedroom/beds/tender-3.png",
      "/images/collections/bedroom/beds/tender-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/beds/",
    "dimensions": [
      "W: 200 cm | D: 225 cm | H: 104 cm",
      "W: 78.7 in | D: 88.6 in | H: 40.9 in",
      "Seat height: 0 cm"
    ]
  },
  {
    "id": "beds-walnut-grove",
    "slug": "walnut-grove",
    "name": "Walnut Grove",
    "categorySlug": "beds",
    "images": [
      "/images/collections/bedroom/beds/walnut-grove.png",
      "/images/collections/bedroom/beds/walnut-grove-2.png",
      "/images/collections/bedroom/beds/walnut-grove-3.png",
      "/images/collections/bedroom/beds/walnut-grove-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/beds/",
    "about": "Framed in symmetry, the Walnut Grove Bed pairs solid wood craftsmanship across headboard and platform façade in an uninterrupted perimeter of organic elegance. Make this design truly your own by choosing from a range of fine fabrics to integrate seamlessly with your bedroom vibe. The wooden legs with contrasting metal rings enhance its aesthetic appeal.",
    "dimensions": [
      "W: 217.5 cm | D: 187.5 cm | H: 105 cm",
      "W: 85.6 in | D: 73.8 in | H: 41.3 in",
      "Seat height: 0 cm"
    ]
  },
  {
    "id": "beds-archibald",
    "slug": "archibald",
    "name": "Archibald",
    "categorySlug": "beds",
    "images": [
      "/images/collections/bedroom/beds/archibald.png",
      "/images/collections/bedroom/beds/archibald-2.png",
      "/images/collections/bedroom/beds/archibald-3.png",
      "/images/collections/bedroom/beds/archibald-4.png"
    ],
    "galleryFits": [
      "contain",
      "cover",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/beds/",
    "about": "The Archibald bed offers a perfect blend of comfort and style, available in a variety of sizes with customizable feet in different heights, either painted black or upholstered in leather. Fully covered in luxurious leather, the backrest can also be finished in Poltrona Frau Jacquard canvas, making it ideal for wall positioning. Designed to accommodate a range of bed bases—whether fixed, manual, or electric—and various mattress sizes, this versatile bed provides both elegance and practicality for any bedroom.",
    "dimensions": [
      "W: 0 cm | D: 0 cm | H: 0 cm",
      "Seat height: 0 cm"
    ]
  },
  {
    "id": "beds-barlow",
    "slug": "barlow",
    "name": "Barlow",
    "categorySlug": "beds",
    "images": [
      "/images/collections/bedroom/beds/barlow.png",
      "/images/collections/bedroom/beds/barlow-2.png",
      "/images/collections/bedroom/beds/barlow-3.png",
      "/images/collections/bedroom/beds/barlow-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "cover",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/beds/",
    "dimensions": [
      "W: 225 cm | D: 221 cm | H: 130 cm",
      "W: 88.6 in | D: 87.0 in | H: 51.2 in",
      "Seat height: 0 cm"
    ]
  },
  {
    "id": "beds-volare",
    "slug": "volare",
    "name": "Volare",
    "categorySlug": "beds",
    "images": [
      "/images/collections/bedroom/beds/volare.png",
      "/images/collections/bedroom/beds/volare-2.png",
      "/images/collections/bedroom/beds/volare-3.png",
      "/images/collections/bedroom/beds/volare-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/beds/",
    "dimensions": [
      "W: 218 cm | D: 234 cm | H: 210 cm",
      "W: 85.8 in | D: 92.1 in | H: 82.7 in",
      "Seat height: 0 cm"
    ]
  },
  {
    "id": "beds-volare-due",
    "slug": "volare-due",
    "name": "Volare Due",
    "categorySlug": "beds",
    "images": [
      "/images/collections/bedroom/beds/volare-due.png",
      "/images/collections/bedroom/beds/volare-due-2.png",
      "/images/collections/bedroom/beds/volare-due-3.png",
      "/images/collections/bedroom/beds/volare-due-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "cover",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/beds/",
    "about": "The Volare Due bed features a striking triangular profile crafted from solid ash wood with a rich moka finish. Its tulipwood frame is fully upholstered in Cuoio Saddle Extra or leather, matching the refined look of the headboard. The headboard itself is built from solid beech with birch plywood crossbars and hardboard infill panels for stability. Connected to the frame by metal spacers and plates in a gunmetal grey finish, it adds depth and sophistication to the design. Structural elements such as the central crossbar, leg, corner plates, and cable brackets are made from black-painted steel, ensuring strength and durability. The result is a beautifully crafted bed that combines premium materials, precision detailing, and timeless elegance.",
    "dimensions": [
      "W: 229 cm | D: 236 cm | H: 127 cm",
      "W: 90.2 in | D: 92.9 in | H: 50.0 in",
      "Seat height: 0 cm"
    ]
  },
  {
    "id": "beds-mamy-blue",
    "slug": "mamy-blue",
    "name": "Mamy Blue",
    "categorySlug": "beds",
    "images": [
      "/images/collections/bedroom/beds/mamy-blue.png",
      "/images/collections/bedroom/beds/mamy-blue-2.png",
      "/images/collections/bedroom/beds/mamy-blue-3.png",
      "/images/collections/bedroom/beds/mamy-blue-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/beds/",
    "about": "The central part of Mamy Blue Bed’s headboard is made of solid beech and poplar and birch plywood while the sides are in moulded polyurethane foam. The feet, in ash with a wenge or moka stain, counterbalance the majesty of the bed, lifting it from the ground and lightening its visual impact. Bed frame in spruce blockboard and MDF with footboard in poplar plywood. The upholstery is in Cuoio Saddle Extra leather, combined with leather for the inside of the headboard. The combination of the various materials is enhanced by the impeccable visible contrast stitching.",
    "dimensions": [
      "W: 223 cm | D: 224 cm | H: 126 cm",
      "W: 87.8 in | D: 88.2 in | H: 49.6 in",
      "Seat height: 0 cm"
    ]
  },
  {
    "id": "beds-capella",
    "slug": "capella",
    "name": "Capella",
    "categorySlug": "beds",
    "images": [
      "/images/collections/bedroom/beds/capella.png",
      "/images/collections/bedroom/beds/capella-2.png",
      "/images/collections/bedroom/beds/capella-3.png",
      "/images/collections/bedroom/beds/capella-4.png"
    ],
    "galleryFits": [
      "contain",
      "cover",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/beds/",
    "dimensions": [
      "W: 257 cm | D: 230 cm | H: 115 cm",
      "W: 101.2 in | D: 90.6 in | H: 45.3 in",
      "Seat height: 0 cm"
    ]
  },
  {
    "id": "beds-bretagne",
    "slug": "bretagne",
    "name": "Bretagne",
    "categorySlug": "beds",
    "images": [
      "/images/collections/bedroom/beds/bretagne.png",
      "/images/collections/bedroom/beds/bretagne-2.png",
      "/images/collections/bedroom/beds/bretagne-3.png",
      "/images/collections/bedroom/beds/bretagne-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/beds/",
    "dimensions": [
      "W: 235 cm | D: 225 cm | H: 98 cm",
      "W: 92.5 in | D: 88.6 in | H: 38.6 in",
      "Seat height: 0 cm"
    ]
  },
  {
    "id": "beds-scott",
    "slug": "scott",
    "name": "Scott",
    "categorySlug": "beds",
    "images": [
      "/images/collections/bedroom/beds/scott.png",
      "/images/collections/bedroom/beds/scott-2.png",
      "/images/collections/bedroom/beds/scott-3.png",
      "/images/collections/bedroom/beds/scott-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/beds/",
    "dimensions": [
      "W: 228 cm | D: 212 cm | H: 134 cm",
      "W: 89.76 in | D: 83.47 in | H: 52.76 in",
      "Seat height: 0 cm"
    ]
  },
  {
    "id": "beds-ziggy-baldacchino",
    "slug": "ziggy-baldacchino",
    "name": "Ziggy Baldacchino",
    "categorySlug": "beds",
    "images": [
      "/images/collections/bedroom/beds/ziggy-baldacchino.png",
      "/images/collections/bedroom/beds/ziggy-baldacchino-2.png",
      "/images/collections/bedroom/beds/ziggy-baldacchino-3.png",
      "/images/collections/bedroom/beds/ziggy-baldacchino-4.png"
    ],
    "galleryFits": [
      "contain",
      "cover",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/beds/",
    "about": "The Ziggy Baldacchini Bed is a modern extension of the Ziggy bed, featuring a linear frame and light end-feet in Canaletta walnut and ash-stained finishes. The wooden bed base can be customized with fabric or leather finishes. The bed is perfect for modern bedroom designs and can be combined with any night table.",
    "dimensions": [
      "W: 200.9 cm | D: 221.0 cm | H: 210.0 cm",
      "W: 79.1 in | D: 87.0 in | H: 82.7 in",
      "Seat height: 0 cm"
    ]
  },
  {
    "id": "beds-resim",
    "slug": "resim",
    "name": "Resim",
    "categorySlug": "beds",
    "images": [
      "/images/collections/bedroom/beds/resim.png",
      "/images/collections/bedroom/beds/resim-2.png",
      "/images/collections/bedroom/beds/resim-3.png",
      "/images/collections/bedroom/beds/resim-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/beds/",
    "dimensions": [
      "W: 220 cm | D: 220 cm | H: 122 cm",
      "Seat height: 0 cm"
    ]
  },
  {
    "id": "beds-neo-grande",
    "slug": "neo-grande",
    "name": "Neo Grande",
    "categorySlug": "beds",
    "images": [
      "/images/collections/bedroom/beds/neo-grande.png",
      "/images/collections/bedroom/beds/neo-grande-2.png",
      "/images/collections/bedroom/beds/neo-grande-3.png",
      "/images/collections/bedroom/beds/neo-grande-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "cover",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/beds/",
    "dimensions": [
      "W: 241/221 cm | D: 235 cm | H: 40 cm",
      "W: 94.88 / 87.01 in | D: 92.52 in | H: 15.75 in",
      "Seat height: 0 cm"
    ]
  },
  {
    "id": "beds-live-edge",
    "slug": "live-edge",
    "name": "Live Edge",
    "categorySlug": "beds",
    "images": [
      "/images/collections/bedroom/beds/live-edge.png",
      "/images/collections/bedroom/beds/live-edge-2.png",
      "/images/collections/bedroom/beds/live-edge-3.png",
      "/images/collections/bedroom/beds/live-edge-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/beds/",
    "dimensions": [
      "W: 0 cm | D: 0 cm | H: 0 cm",
      "Seat height: 0 cm"
    ]
  },
  {
    "id": "beds-meridian-sanctuary",
    "slug": "meridian-sanctuary",
    "name": "Meridian Sanctuary",
    "categorySlug": "beds",
    "images": [
      "/images/collections/bedroom/beds/meridian-sanctuary.png",
      "/images/collections/bedroom/beds/meridian-sanctuary-2.png",
      "/images/collections/bedroom/beds/meridian-sanctuary-3.png",
      "/images/collections/bedroom/beds/meridian-sanctuary-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/beds/",
    "dimensions": [
      "W: 182.9 cm | D: 198.1 cm | H: 61 cm",
      "W: 72 in | D: 78 in | H: 24 in",
      "Seat height: 0 cm"
    ]
  },
  {
    "id": "kids-cilek-loof-large-bunk-bed",
    "slug": "cilek-loof-large-bunk-bed",
    "name": "Cilek Loof Large Bunk Bed",
    "categorySlug": "kids",
    "images": [
      "/images/collections/bedroom/kids/cilek-loof-large-bunk-bed.png",
      "/images/collections/bedroom/kids/cilek-loof-large-bunk-bed-2.png",
      "/images/collections/bedroom/kids/cilek-loof-large-bunk-bed-3.png",
      "/images/collections/bedroom/kids/cilek-loof-large-bunk-bed-4.png"
    ],
    "galleryFits": [
      "cover",
      "cover",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/kids/",
    "badge": "Bespoke",
    "dimensions": [
      "W: 137 cm | D: 209.5 cm | H: 160.5 cm",
      "W: 53.9 in | D: 82.5 in | H: 63.2 in"
    ],
    "freshPick": true
  },
  {
    "id": "kids-gte-carbed",
    "slug": "gte-carbed",
    "name": "GTE Carbed",
    "categorySlug": "kids",
    "images": [
      "/images/collections/bedroom/kids/gte-carbed.png",
      "/images/collections/bedroom/kids/gte-carbed-2.png",
      "/images/collections/bedroom/kids/gte-carbed-3.png",
      "/images/collections/bedroom/kids/gte-carbed-4.png"
    ],
    "galleryFits": [
      "contain",
      "cover",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/kids/",
    "about": "GTE Car Bed, which has the appearance of a real sports car with its interior and exterior design, offers a great option for the children's room with its blue color. It enriches your children's imagination with its realistic unlocking sound, star rims, and led illuminated design. Thanks to the durable material used in its production, the GTE Car Bed, which is very safe, can be used for many years.",
    "dimensions": [
      "W: 127 cm | D: 220 cm | H: 80 cm",
      "W: 50.0 in | D: 86.6 in | H: 31.5 in"
    ]
  },
  {
    "id": "kids-loof-baby-convertible",
    "slug": "loof-baby-convertible",
    "name": "Loof Baby Convertible",
    "categorySlug": "kids",
    "images": [
      "/images/collections/bedroom/kids/loof-baby-convertible.png",
      "/images/collections/bedroom/kids/loof-baby-convertible-2.png",
      "/images/collections/bedroom/kids/loof-baby-convertible-3.png",
      "/images/collections/bedroom/kids/loof-baby-convertible-4.png"
    ],
    "galleryFits": [
      "cover",
      "cover",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/kids/",
    "about": "The Baby Loof Convertible Crib allows your baby to use the same bed from infancy through childhood. It starts at 80x130 cm for the 0-3 years infant period and can extend up to 80x180 cm for the 3-10 years childhood period. The crib has a weight capacity of 80 kg and is compatible with 80x177 cm mattresses and 80x130 cm sleep sets. Functional features include telescopic side rails, a two-part detachable box, and the wheeled parent’s side crib. The drawers feature a self-closing rail system, ensuring they open and close silently while also providing safety against accidents and pinching.",
    "dimensions": [
      "W: 185 cm | D: 87 cm | H: 108 cm",
      "W: 72.8 in | D: 34.3 in | H: 42.5 in"
    ]
  },
  {
    "id": "sofa-cum-bed-limone-sofa-bed",
    "slug": "limone-sofa-bed",
    "name": "Limone Sofa Bed",
    "categorySlug": "sofa-cum-bed",
    "images": [
      "/images/collections/bedroom/sofa-cum-bed/limone-sofa-bed.png",
      "/images/collections/bedroom/sofa-cum-bed/limone-sofa-bed-2.png",
      "/images/collections/bedroom/sofa-cum-bed/limone-sofa-bed-3.png",
      "/images/collections/bedroom/sofa-cum-bed/limone-sofa-bed-4.png",
      "/images/collections/bedroom/sofa-cum-bed/limone-sofa-bed-5.png",
      "/images/collections/bedroom/sofa-cum-bed/limone-sofa-bed-6.png",
      "/images/collections/bedroom/sofa-cum-bed/limone-sofa-bed-7.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "cover",
      "cover",
      "contain",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/sofa-cum-bed/",
    "about": "The Limone Sofa Bed from Places of Style combines contemporary design with exceptional functionality. Built on a sturdy solid wood frame, it offers both durability and comfort with its premium upholstery and supportive structure. The sleeping surface unfolds effortlessly in just a few steps, while removable seat and back cushions add convenience and ease of maintenance. Designed for everyday use as well as for accommodating guests, the Limone sofa bed is a stylish and practical addition to any modern living space.",
    "dimensions": [
      "W: 178 cm | D: 93 cm | H: 82 cm",
      "W: 70.1 in | D: 36.6 in | H: 32.3 in",
      "Seat height: 48 cm"
    ]
  },
  {
    "id": "bench-t904",
    "slug": "t904",
    "name": "T904",
    "categorySlug": "bench",
    "images": [
      "/images/collections/bedroom/benches/t904.png",
      "/images/collections/bedroom/benches/t904-2.png",
      "/images/collections/bedroom/benches/t904-3.png",
      "/images/collections/bedroom/benches/t904-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/bench/",
    "about": "The structure of the T904 bench is designed with great precision in black painted steel tubing. The seat, composed of a poplar plywood table with ash veneer in a teak stain, is very simple and can be completed according to taste with three cushions placed on the wooden surface. The cushions are padded in polyurethane foam and dacron.",
    "dimensions": [
      "W: 180 cm | D: 45 cm | H: 40 cm",
      "W: 70.9 in | D: 17.7 in | H: 15.7 in",
      "Seat height: 0 cm"
    ]
  },
  {
    "id": "bench-ardent-bench",
    "slug": "ardent-bench",
    "name": "Ardent Bench",
    "categorySlug": "bench",
    "images": [
      "/images/collections/bedroom/benches/ardent-bench.png",
      "/images/collections/bedroom/benches/ardent-bench-2.png",
      "/images/collections/bedroom/benches/ardent-bench-3.png",
      "/images/collections/bedroom/benches/ardent-bench-4.png"
    ],
    "galleryFits": [
      "contain",
      "cover",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/bench/",
    "badge": "Bespoke",
    "about": "The 57 Sofa is a timeless piece designed by Finn Juhl in 1957, reflecting his signature sculptural aesthetics. This sofa features elegantly curved armrests and a unique floating backrest design, offering a balance between comfort and artistic expression. The sofa’s construction ensures ergonomic support while maintaining a light and airy appearance. Perfect for contemporary and modern interiors, it is a statement piece that embodies Scandinavian craftsmanship.",
    "dimensions": [
      "W: 234 cm | D: 83 cm | H: 86 cm",
      "Seat height: 38 cm"
    ],
    "freshPick": true
  },
  {
    "id": "bench-brown-teak",
    "slug": "brown-teak",
    "name": "Brown Teak",
    "categorySlug": "bench",
    "images": [
      "/images/collections/bedroom/benches/brown-teak.png",
      "/images/collections/bedroom/benches/brown-teak-2.png",
      "/images/collections/bedroom/benches/brown-teak-3.png",
      "/images/collections/bedroom/benches/brown-teak-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/bench/",
    "dimensions": [
      "W: 100 cm | D: 40 cm | H: 45 cm",
      "W: 39.4 in | D: 15.7 in | H: 17.7 in",
      "Seat height: 0 cm"
    ]
  },
  {
    "id": "bench-gaudi",
    "slug": "gaudi",
    "name": "Gaudi",
    "categorySlug": "bench",
    "images": [
      "/images/collections/bedroom/benches/gaudi.png",
      "/images/collections/bedroom/benches/gaudi-2.png",
      "/images/collections/bedroom/benches/gaudi-3.png",
      "/images/collections/bedroom/benches/gaudi-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/bench/",
    "about": "The Gaudì bench is an ideal furnishing accessory to be placed at the foot of the bed. This bench combines contemporary aesthetics and practical functionality, offering a touch of style and versatility to the bedroom environment. Its design features clean, refined lines that elegantly adapt to a wide range of furnishing styles. The Gaudi bench offers a comfortable and cosy seat that can be used for various purposes. It is perfect for sitting comfortably while wearing shoes, and can be an elegant decorative element in the bedroom, providing extra storage space for pillows, blankets or other accessories.",
    "dimensions": [
      "W: 155 cm | D: 52 cm | H: 43 cm",
      "W: 61.0 in | D: 20.5 in | H: 16.9 in",
      "Seat height: 0 cm"
    ]
  },
  {
    "id": "bench-niles",
    "slug": "niles",
    "name": "Niles",
    "categorySlug": "bench",
    "images": [
      "/images/collections/bedroom/benches/niles.png",
      "/images/collections/bedroom/benches/niles-2.png",
      "/images/collections/bedroom/benches/niles-3.png",
      "/images/collections/bedroom/benches/niles-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/bench/",
    "about": "Elevate your space with this chic and modern upholstered bench. It features a minimalist wooden frame and a textured, light-colored fabric seat with unique cylindrical armrests. The clean lines and natural wood finish provide a warm and inviting feel, while the padded seat offers comfortable seating. This versatile bench is perfect for adding a touch of contemporary elegance to the end of a bed, an entryway, or as an accent piece in a living room, blending seamlessly with both modern and transitional decor.",
    "dimensions": [
      "W: 58 in | D: 18 in | H: 21 in",
      "W: 147.3 cm | D: 45.7 cm | H: 53.3 cm",
      "Seat height: 0 cm"
    ]
  },
  {
    "id": "bench-tangali",
    "slug": "tangali",
    "name": "Tangali",
    "categorySlug": "bench",
    "images": [
      "/images/collections/bedroom/benches/tangali.png",
      "/images/collections/bedroom/benches/tangali-2.png",
      "/images/collections/bedroom/benches/tangali-3.png",
      "/images/collections/bedroom/benches/tangali-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/bench/",
    "about": "Each Tangāli bench is meticulously handcrafted, with its contours shaped entirely by hand to highlight the artistry and natural beauty of the material. Versatile in function, it can be used as a comfortable seat or an elegant side table. Named after the cool monsoon breeze of Bangalore, “Tangāli” captures the spirit of calm and craftsmanship, reflecting the serene essence of the region where it was created.",
    "dimensions": [
      "W: 180 cm | D: 43.5 cm | H: 41 cm",
      "W: 70.9 in | D: 17.1 in | H: 16.1 in",
      "Seat height: 0 cm"
    ]
  },
  {
    "id": "bench-velvet-bench",
    "slug": "velvet-bench",
    "name": "Velvet Bench",
    "categorySlug": "bench",
    "images": [
      "/images/collections/bedroom/benches/velvet-bench.png",
      "/images/collections/bedroom/benches/velvet-bench-2.png",
      "/images/collections/bedroom/benches/velvet-bench-3.png",
      "/images/collections/bedroom/benches/velvet-bench-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/bench/",
    "about": "This modern glam bench features a luxurious design with a sleek golden metal X-leg base that adds a touch of sophistication to any space. Versatile in function, it serves perfectly as seating in a reading nook, a shoe bench in the foyer, extra seating by the window, or even as an ottoman, coffee table, or bedroom accent. Crafted with a durable iron frame and a plush foam-padded velvet cushion, it offers both lasting comfort and timeless elegance for multiple room settings.",
    "dimensions": [
      "W: 109.2 cm | D: 43.2 cm | H: 45.7 cm",
      "W: 43 in | D: 17 in | H: 18 in",
      "Seat height: 0 cm"
    ]
  },
  {
    "id": "bench-fly-air",
    "slug": "fly-air",
    "name": "Fly Air",
    "categorySlug": "bench",
    "images": [
      "/images/collections/bedroom/benches/fly-air.png",
      "/images/collections/bedroom/benches/fly-air-2.png",
      "/images/collections/bedroom/benches/fly-air-3.png",
      "/images/collections/bedroom/benches/fly-air-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/bench/",
    "about": "Composed of a steel bar supported by painted die-cast aluminium legs, the structure of the Fly_Air airport seat is extremely solid and designed to last. The seat, side table and armrest elements are mounted directly on the structure. The FLY_AIR airport seating system is available in wood, polyurethane and leather, and in a version entirely upholstered in leather. The basic model can also be customised with side tables and armrests in different positions.",
    "dimensions": [
      "W: 0 cm | D: 0 cm | H: 0 cm",
      "Seat height: 0 cm"
    ]
  },
  {
    "id": "lamps-be-patient-floor-lamp",
    "slug": "be-patient-floor-lamp",
    "name": "Be Patient Floor Lamp",
    "categorySlug": "lamps",
    "images": [
      "/images/collections/bedroom/lamps/be-patient-floor-lamp.png",
      "/images/collections/bedroom/lamps/be-patient-floor-lamp-2.png",
      "/images/collections/bedroom/lamps/be-patient-floor-lamp-3.png",
      "/images/collections/bedroom/lamps/be-patient-floor-lamp-4.png"
    ],
    "galleryFits": [
      "contain",
      "cover",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/lamps/",
    "dimensions": [
      "W: 33 cm | D: 35 cm | H: 183 cm",
      "W: 13 in | D: 13.75 in | H: 72 in"
    ]
  },
  {
    "id": "lamps-cusp-floor-lamp",
    "slug": "cusp-floor-lamp",
    "name": "Cusp Floor Lamp",
    "categorySlug": "lamps",
    "images": [
      "/images/collections/bedroom/lamps/cusp-floor-lamp.png",
      "/images/collections/bedroom/lamps/cusp-floor-lamp-2.png",
      "/images/collections/bedroom/lamps/cusp-floor-lamp-3.png",
      "/images/collections/bedroom/lamps/cusp-floor-lamp-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/lamps/",
    "about": "The Cusp Floor Lamp is the perfect addition to any space, blending timeless style with modern functionality. Crafted from high-quality marble and mild steel, it embodies durability and sophistication. The striking red and white finish makes it a versatile piece that complements both festive décor and everyday interiors. Whether placed in a living room, study, or hallway, the Cusp Floor Lamp adds a refined touch of elegance. With dimensions of 7.0 inches in width, 11.0 inches in length, and 57.8 inches in height, it fits beautifully in both compact and spacious settings.",
    "dimensions": [
      "W: 27.9 cm | D: 17.8 cm | H: 146.8 cm",
      "W: 11 in | D: 7 in | H: 57.80 in"
    ]
  },
  {
    "id": "lamps-david-floor-lamp",
    "slug": "david-floor-lamp",
    "name": "David Floor Lamp",
    "categorySlug": "lamps",
    "images": [
      "/images/collections/bedroom/lamps/david-floor-lamp.png",
      "/images/collections/bedroom/lamps/david-floor-lamp-2.png",
      "/images/collections/bedroom/lamps/david-floor-lamp-3.png",
      "/images/collections/bedroom/lamps/david-floor-lamp-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/lamps/",
    "dimensions": [
      "W: 40 cm | D: 40 cm | H: 149 cm",
      "W: 15.7 in | D: 15.7 in | H: 58.7 in"
    ]
  },
  {
    "id": "lamps-kilmt-floor-lamp",
    "slug": "kilmt-floor-lamp",
    "name": "Kilmt Floor Lamp",
    "categorySlug": "lamps",
    "images": [
      "/images/collections/bedroom/lamps/kilmt-floor-lamp.png",
      "/images/collections/bedroom/lamps/kilmt-floor-lamp-2.png",
      "/images/collections/bedroom/lamps/kilmt-floor-lamp-3.png",
      "/images/collections/bedroom/lamps/kilmt-floor-lamp-4.png"
    ],
    "galleryFits": [
      "contain",
      "cover",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/lamps/",
    "dimensions": [
      "W: 53 cm | D: 53 cm | H: 153 cm",
      "W: 20.9 in | D: 20.9 in | H: 60.2 in"
    ]
  },
  {
    "id": "lamps-lao-floor-lamp",
    "slug": "lao-floor-lamp",
    "name": "Lao Floor Lamp",
    "categorySlug": "lamps",
    "images": [
      "/images/collections/bedroom/lamps/lao-floor-lamp.png",
      "/images/collections/bedroom/lamps/lao-floor-lamp-2.png",
      "/images/collections/bedroom/lamps/lao-floor-lamp-3.png",
      "/images/collections/bedroom/lamps/lao-floor-lamp-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "contain",
      "contain"
    ],
    "sourceUrl": "https://furnitunoindia.com/lamps/",
    "about": "The 57 Sofa is a timeless piece designed by Finn Juhl in 1957, reflecting his signature sculptural aesthetics. This sofa features elegantly curved armrests and a unique floating backrest design, offering a balance between comfort and artistic expression. The sofa’s construction ensures ergonomic support while maintaining a light and airy appearance. Perfect for contemporary and modern interiors, it is a statement piece that embodies Scandinavian craftsmanship.",
    "dimensions": [
      "W: 234 cm | D: 83 cm | H: 86 cm",
      "Seat height: 38 cm"
    ]
  },
  {
    "id": "lamps-modern-wood-spindle-lamp",
    "slug": "modern-wood-spindle-lamp",
    "name": "Modern Wood Spindle Lamp",
    "categorySlug": "lamps",
    "images": [
      "/images/collections/bedroom/lamps/modern-wood-spindle-lamp.png",
      "/images/collections/bedroom/lamps/modern-wood-spindle-lamp-2.png",
      "/images/collections/bedroom/lamps/modern-wood-spindle-lamp-3.png",
      "/images/collections/bedroom/lamps/modern-wood-spindle-lamp-4.png"
    ],
    "galleryFits": [
      "contain",
      "cover",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/lamps/",
    "dimensions": [
      "D: 39.4 cm | H: 92.7 cm",
      "D: 15.5 in | H: 36.5 in"
    ]
  },
  {
    "id": "lamps-olive-table-lamp",
    "slug": "olive-table-lamp",
    "name": "Olive Table Lamp",
    "categorySlug": "lamps",
    "images": [
      "/images/collections/bedroom/lamps/olive-table-lamp.png",
      "/images/collections/bedroom/lamps/olive-table-lamp-2.png",
      "/images/collections/bedroom/lamps/olive-table-lamp-3.png",
      "/images/collections/bedroom/lamps/olive-table-lamp-4.png"
    ],
    "galleryFits": [
      "contain",
      "cover",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/lamps/",
    "about": "Light up your home with the stylish Olive table lamp. Made from mango wood, crafted into a dome-shape this lamp will add contemporary flair to any space. The engraved stripe design has been hand-carved in India to create a unique look. Topped with a lined, open weave lampshade that allows light to filter through.",
    "dimensions": [
      "D: 35 cm | H: 45 cm",
      "D: 13.8 in | H: 17.7 in"
    ]
  },
  {
    "id": "lamps-pleated-drawer-floor-lamp",
    "slug": "pleated-drawer-floor-lamp",
    "name": "Pleated Drawer Floor Lamp",
    "categorySlug": "lamps",
    "images": [
      "/images/collections/bedroom/lamps/pleated-drawer-floor-lamp.png",
      "/images/collections/bedroom/lamps/pleated-drawer-floor-lamp-2.png",
      "/images/collections/bedroom/lamps/pleated-drawer-floor-lamp-3.png",
      "/images/collections/bedroom/lamps/pleated-drawer-floor-lamp-4.png"
    ],
    "galleryFits": [
      "contain",
      "cover",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/lamps/",
    "dimensions": [
      "D: 38 cm | H: 160 cm",
      "D: 15.0 in | H: 63.0 in"
    ]
  },
  {
    "id": "lamps-rhea-floor-lamp",
    "slug": "rhea-floor-lamp",
    "name": "Rhea Floor Lamp",
    "categorySlug": "lamps",
    "images": [
      "/images/collections/bedroom/lamps/rhea-floor-lamp.png",
      "/images/collections/bedroom/lamps/rhea-floor-lamp-2.png",
      "/images/collections/bedroom/lamps/rhea-floor-lamp-3.png",
      "/images/collections/bedroom/lamps/rhea-floor-lamp-4.png"
    ],
    "galleryFits": [
      "contain",
      "contain",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/lamps/",
    "dimensions": [
      "W: 47 cm | D: 47 cm | H: 141 cm",
      "W: 18.5 in | D: 18.5 in | H: 55.5 in"
    ]
  },
  {
    "id": "lamps-silva-giant-floor-lamp",
    "slug": "silva-giant-floor-lamp",
    "name": "Silva Giant Floor Lamp",
    "categorySlug": "lamps",
    "images": [
      "/images/collections/bedroom/lamps/silva-giant-floor-lamp.png",
      "/images/collections/bedroom/lamps/silva-giant-floor-lamp-2.png",
      "/images/collections/bedroom/lamps/silva-giant-floor-lamp-3.png",
      "/images/collections/bedroom/lamps/silva-giant-floor-lamp-4.png"
    ],
    "galleryFits": [
      "contain",
      "cover",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/lamps/",
    "about": "The Silva Giant Floor Lamp adds a striking presence to any large space. A larger version of our signature Silva table lamp, this piece exudes sophistication and simplicity. Perfect for showcasing your unique style in any room. It's a perfect choice for large spaces that need a touch of elegance. The Silva Giant Floor Lamp offers a refined atmosphere with its sleek design and functional features, making it a great choice for those looking to add a touch of sophistication and simplicity to their home decor.",
    "dimensions": [
      "W: 40 cm | D: 90 cm | H: 180 cm",
      "W: 15.7 in | D: 35.4 in | H: 70.9 in"
    ]
  },
  {
    "id": "lamps-solid-wood-coffee-floor-lamp",
    "slug": "solid-wood-coffee-floor-lamp",
    "name": "Solid Wood Coffee Floor Lamp",
    "categorySlug": "lamps",
    "images": [
      "/images/collections/bedroom/lamps/solid-wood-coffee-floor-lamp.png",
      "/images/collections/bedroom/lamps/solid-wood-coffee-floor-lamp-2.png",
      "/images/collections/bedroom/lamps/solid-wood-coffee-floor-lamp-3.png",
      "/images/collections/bedroom/lamps/solid-wood-coffee-floor-lamp-4.png"
    ],
    "galleryFits": [
      "contain",
      "cover",
      "cover",
      "cover"
    ],
    "sourceUrl": "https://furnitunoindia.com/lamps/",
    "about": "This modern and stylish Solid Wood Coffee Table Storage Floor Lamp offers both storage and lighting in one. Its solid wood construction makes it stable and durable, while its floor lamp provides an ambient light source. Its table storage ensures you can store whatever you need in an organized fashion.",
    "dimensions": [
      "D: 63 cm | H: 168 cm",
      "D: 24.8 in | H: 66.1 in"
    ]
  }
];

export const COLLECTION_PRODUCTS: ProductItem[] = RAW_SEEDS.map(buildProduct);
