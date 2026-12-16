import type {
  BlogArticle,
  CategoryMeta,
  FaqItem,
  HeroSlide,
  ProductItem,
  ProjectItem,
  RoomHotspot,
  ServicePillar,
  TestimonialItem,
} from "@/types/furnituno";
import { COLLECTION_PRODUCTS } from "./furnituno-products";

export const BRAND = {
  name: "FURNITUNO",
  fullName: "Furnituno India",
  parentBrand: "Maruti Furniture",
  parentFounded: 1981,
  founded: 2020,
  founder: "ID Harsh Kharadi",
  tagline: "Luxury at Your Fingertips",
  closingHeading: "Let’s Create Something Exceptional!",
  phone: "+91 94090 40767",
  phoneHref: "tel:+919409040767",
  email: "info@furnitunoindia.com",
  emailHref: "mailto:info@furnitunoindia.com",
  address: "Anand, Gujarat, India - 388001",
  catalogueUrl: "https://furnitunoindia.com/",
  copyright: "© 2026. All Rights Reserved.",
  socials: [
    { name: "Instagram", href: "https://instagram.com" },
    { name: "Facebook", href: "https://facebook.com" },
    { name: "Pinterest", href: "https://pinterest.com" },
    { name: "YouTube", href: "https://youtube.com" },
  ],
};

export const HERO_ASSETS = {
  pendants: "/sites/beetlepro/images/yQQP9C0OItZkU1PyrA1ebCez-8a7dda2601.webp",
  chair: "/sites/beetlepro/images/WtV6bChwdsRtUjODOTzTlvUw-35a3081966.png",
  aboutRoom: "/sites/beetlepro/images/4vaFOHNEvkJ0URxSAVefuWad-32d0493066.jpg",
  promoSofas: "/sites/beetlepro/images/DByytBdgCUgE8vHDNztr9Dbw-3194016c9f.jpg",
  promoDining: "/sites/beetlepro/images/pCsPtjey54WCexRjteTVxoZT-4312c17dc7.jpg",
  atelierLeft: "/sites/beetlepro/images/2oerIqAJZTw2nFu7DZ4ZO3nD-b95d19a6be.jpg",
  atelierRight: "/sites/beetlepro/images/YbUoxqyfee86Bdez8x9XJQwq-9ad2d161fe.jpg",
  livingScene: "/sites/beetlepro/images/ejBTa1nrwlRZNlot9APQJopb-a85083bf5f.jpg",
  modalImage: "/sites/beetlepro/images/I32qw5iOXfBm3zBdQ8gH651x-c1323520b8.jpg",
  workshopHero: "/sites/beetlepro/images/asV8uM18vWuJXVp2TJxDHdTZ-2c797d9c36.jpg",
  storyHands: "/sites/beetlepro/images/FvLsDgErmbPz2Xr7YJP0Nc2H-bf07ee7082.jpg",
  maker1: "/sites/beetlepro/images/2HvxQJAxpiLhrjo25SHxqovs-8f97743e90.jpg",
  maker2: "/sites/beetlepro/images/koLZxDLwlrktP0TFVGP4IkFP-47e4ab8a33.jpg",
  maker3: "/sites/beetlepro/images/tLmsJYvqOLVkPtfBb9aHRAny-d14784326a.jpg",
  showroom: "/sites/beetlepro/images/2BEYZsxf7LWAI5oqRvISbyvR-aed607ffb3.jpg",
};

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "modern-family-house",
    image: "/images/hero/slide-3-trend.webp",
    alt: "Curved white architectural living room featuring cream and deep teal sculptural sofas around an olive tree and minimalist coffee tables",
    title: "Modern Family House",
    objectPosition: "50% 56%",
    captionTone: "dark",
    hasArchitecturalLightWall: true,
  },
  {
    id: "bubble-sanctuary",
    image: "/images/hero/slide-2-bedroom.jpg",
    alt: "Sunlit architectural bedroom with tufted cream bouclé bed and travertine side bench",
    title: "Bubble Sanctuary",
    subtitle: "Bedroom Suite",
    objectPosition: "50% 62%",
    captionTone: "dark",
  },
  {
    id: "cavalli-pavilion",
    image: "/images/hero/slide-1-living.jpg",
    alt: "Indoor-outdoor architectural pavilion with modular patterned and solid lounge seating",
    title: "Cavalli Pavilion",
    subtitle: "Modular Living",
    objectPosition: "50% 55%",
    captionTone: "light",
  },
  {
    id: "atelier-gathering",
    image: "/images/hero/slide-4-lounge.jpg",
    alt: "Classic paneled dining room with solid timber table, sculptural leather chairs, and pendant lights",
    title: "Atelier Gathering",
    subtitle: "Dining & Sideboard",
    objectPosition: "50% 54%",
    captionTone: "light",
  },
];

const IMG = {
  sofaStudio: "/sites/beetlepro/images/RbE1IQKrJL4DIDx98CJnRi8e-01732ab6e9.webp",
  sofaHover: "/sites/beetlepro/images/VQyl5G8CPl0TK9KyqwmJPkdB-9298d58eb7.jpg",
  armchairStudio: "/sites/beetlepro/images/s7007jkufQE1JAdr1yg7QFUS-c6460cf414.webp",
  armchairHover: "/sites/beetlepro/images/33AIzad7WEjzdhlzZWrbwpmh-6a97205802.jpg",
  sideTableStudio: "/sites/beetlepro/images/vgJEeXn9AjjJpx2X2Bff1AGW-92a8d06c4b.webp",
  sideTableHover: "/sites/beetlepro/images/lhm5LndPPwpUCTq1nJtHoB5B-1e820b396c.jpg",
  sculptedTableStudio: "/sites/beetlepro/images/qHfIPs8Q0k50SXYiQGgfjYAn-aabb927e3b.webp",
  sculptedTableHover: "/sites/beetlepro/images/71ARylfGcBRZ65GypPKYaxSF-202ef5da9e.jpg",
  diningStudio: "/sites/beetlepro/images/fH0mkXFEqsfxU0KzmLC1kTEq-419330a74b.webp",
  diningHover: "/sites/beetlepro/images/S3EMDBo1XDhKPAK8UgQIOpvy-ac077286ef.jpg",
  chairStudio: "/sites/beetlepro/images/dfrESt5Oe24AG1OA6sworQbs-cef455350a.webp",
  chairHover: "/sites/beetlepro/images/zljm6UMyZupKEdHlW4AgCPGC-5143db2164.jpg",
  stoolStudio: "/sites/beetlepro/images/xxlBq8gmiVuc9JEpE0rdZSEw-c742f77972.webp",
  stoolHover: "/sites/beetlepro/images/xdCyI5hefi6CsbbM1M4jLV5f-6c7c5c1968.jpg",
  bedStudio: "/sites/beetlepro/images/I9cPBKVwGQPgYNxBIIUzwhoX-7cada0b3fe.webp",
  bedHover: "/sites/beetlepro/images/V6RVMuc9NIPjVGisAKHP7Tvh-816803c50c.jpg",
  nightstandStudio: "/sites/beetlepro/images/641NhQa9ioly1P8QYuPa6RJo-d63dd536a0.webp",
  nightstandHover: "/sites/beetlepro/images/qEh08xH99ZETzJTDeEPxZohW-3632bcdff8.jpg",
  poufStudio: "/sites/beetlepro/images/XEt8BsP9UQUkeuDYXSlBJ24T-858e1512f9.webp",
  poufHover: "/sites/beetlepro/images/cslQLnV37wMnhkjfOv26YDsR-70d7a12e03.jpg",
  pendantStudio: "/sites/beetlepro/images/A31T7ZIasmBySuRrUsNCyf4o-6d89f16f5c.webp",
  pendantHover: "/sites/beetlepro/images/EEqDK1JyOsqxrZqygm8AXueB-ce3de41fc2.jpg",
  chandelierStudio: "/sites/beetlepro/images/SZsEzzkYdgul8G5BT2cdVN0C-616007114a.webp",
  chandelierHover: "/sites/beetlepro/images/CFqzYqMBFDk1QxEY8eWkUfc9-19f68eb91a.jpg",
  trioLampStudio: "/sites/beetlepro/images/TLPuvEOLk3iG3N58RS7HXqXW-47d0883fd1.webp",
  trioLampHover: "/sites/beetlepro/images/RDl0LXdaBWhahuCOSq8MilGd-cd23994720.jpg",
  consoleStudio: "/sites/beetlepro/images/BnoXo6oJHM4frU8EfBuyWLQo-c190ede57e.webp",
  consoleHover: "/sites/beetlepro/images/z7flClWSSUVTqyFubw6V2EAk-322dbbf706.jpg",
  cabinetStudio: "/sites/beetlepro/images/qVgbGQVHue85NlG1sXCjbjhB-fc783c9272.webp",
  cabinetHover: "/sites/beetlepro/images/tTd70LJc2jr76Jv8PsffsvJz-fdd97f5a5c.jpg",
  shelfStudio: "/sites/beetlepro/images/ZyBxZyvKEEzrC6IV0zB0GNPh-75615e9b8b.webp",
  shelfHover: "/sites/beetlepro/images/9VEhqLzYLaGiFt6SLpQeyL5d-43f201fe07.jpg",
  vaseStudio: "/sites/beetlepro/images/EesCHFPlFipCqiyZeRu3VCmE-1b22978cdd.webp",
  vaseHover: "/sites/beetlepro/images/MENTieYLJVj9C3HjgZpWddlT-7437d8238f.jpg",
  bowlStudio: "/sites/beetlepro/images/kopkYw0zeaowlekGOdeAJo8j-30a011dcc9.webp",
  bowlHover: "/sites/beetlepro/images/muxfRZCNwTklmfJBQzsYi2N7-719868373f.jpg",
  printStudio: "/sites/beetlepro/images/hs6nPXxE0NCeLLRvrWknsroB-c9442f3172.webp",
  printHover: "/sites/beetlepro/images/eNYnyIkRfaJTrRciqDc50HM5-0cb94c97b1.jpg",
  standStudio: "/sites/beetlepro/images/CMGPSz0Em0Bu3dne0gsO1Ruy-526e1474a6.webp",
  standHover: "/sites/beetlepro/images/4gitJ14R9RPFv36MfV3H00A-e78c28c34e.jpg",
  catLiving: "/sites/beetlepro/images/92kTF0osgBh0Z2hY7Rd83oSm-b0d4fab51f.jpg",
  catDining: "/sites/beetlepro/images/ZcIXTt6UsGiJWTQz6Qb15Qhk-d3a28f03b5.jpg",
  catBedroom: "/sites/beetlepro/images/Snz07ll3bfZOHYIJt0onaOTS-50f900e534.jpg",
  catLighting: "/sites/beetlepro/images/UHh0JvzgqRiuTGLRa2RLAP54-9299c64eee.jpg",
  catStorage: "/sites/beetlepro/images/NaYCCC7QpbXTH8aOC8Q9icMb-2c75a3a8fe.jpg",
  catDecor: "/sites/beetlepro/images/gsrisxZ49YJlZV8eRjJpGr14-43b70cefa2.jpg",
};

export const SERVICES: ServicePillar[] = [
  {
    id: "bespoke",
    title: "BESPOKE FURNITURE & DESIGN STUDIO",
    description:
      "At Furnituno, we specialize in crafting exclusive, made-to-order furniture that blends luxury with functionality. Our design studio ensures every piece reflects your unique vision with superior craftsmanship.",
    icon: "bespoke",
  },
  {
    id: "sourcing",
    title: "INTERNATIONAL SOURCING",
    description:
      "Bringing the world’s finest furniture to your doorstep, we source premium designs from Italy, Turkey, Bali, Vietnam, and China—curating unparalleled quality and style.",
    icon: "sourcing",
  },
  {
    id: "interior",
    title: "INTERIOR DESIGN & STYLING SERVICES",
    description:
      "We create thoughtfully designed interiors that balance aesthetics and functionality, turning spaces into elegant, personalized experiences tailored to your lifestyle.",
    icon: "interior",
  },
  {
    id: "turnkey",
    title: "TURNKEY SOLUTIONS & CO-ORDINATION",
    description:
      "From concept to completion, our expert team manages everything seamlessly—ensuring a hassle-free transformation of your space with precision, quality, and efficiency.",
    icon: "turnkey",
  },
];

export const CATEGORIES: CategoryMeta[] = [
  {
    slug: "sofa",
    route: "/sofa",
    name: "Sofa",
    tagline: "Elegant Comfort",
    description:
      "From sleek straight designs to spacious modular arrangements, our bespoke sofas are crafted for luxury and comfort.",
    image: "/collections/2-1024x683.png",
    group: "Lounge & Living",
    featuredOnHome: true,
  },
  {
    slug: "dining",
    route: "/dining",
    name: "Dining",
    tagline: "Sophisticated Gatherings",
    description:
      "Elevate your dining experience with our exquisite tables, blending timeless craftsmanship with modern elegance.",
    image: "/collections/Monologue-London-2024-Nube-Lito-Tavolo2_4d9baaa1-b6b2-4d1f-82db-36e0f55df2f0-1024x683.png",
    group: "Tables & Chairs",
    featuredOnHome: true,
  },
  {
    slug: "beds",
    route: "/beds",
    name: "Beds",
    tagline: "Luxury & Relaxation",
    description:
      "Experience luxury and comfort with our bespoke beds, crafted for restful sleep and elegant aesthetics.",
    image: "/collections/pixelcut-export-82-1024x683.png",
    group: "Bedroom Furniture",
    featuredOnHome: true,
  },
  {
    slug: "armchairs",
    route: "/armchairs",
    name: "Armchairs",
    tagline: "Style & Comfort",
    description:
      "A perfect blend of style and comfort, our armchairs are designed to elevate any space with their luxurious aesthetics.",
    image: "/collections/Chassis-Black-Ash-Solid-Wood-Armchair-and-Orange-Fabric-Upholstery-1024x683.png",
    group: "Tables & Chairs",
    featuredOnHome: true,
  },
  {
    slug: "coffee-tables",
    route: "/coffee-tables",
    name: "Coffee Tables",
    tagline: "Living Centerpieces",
    description:
      "Designed to be the centerpiece of any living space, our coffee tables combine elegance and functionality.",
    image: "/collections/Monologue-London-2024-Zanat-Sinya-Coffee-Table-Sebastian-Herkner-01-600x400.png",
    group: "Tables & Chairs",
    featuredOnHome: true,
  },
  {
    slug: "consoles",
    route: "/consoles",
    name: "Consoles",
    tagline: "Timeless Design",
    description:
      "A perfect blend of style and function, our consoles add sophistication to any space with their timeless design.",
    image: "/collections/03-2-600x400.png",
    group: "Lounge & Living",
    featuredOnHome: true,
  },
  {
    slug: "chairs",
    route: "/chairs",
    name: "Chairs",
    tagline: "Refined Dining Seating",
    description:
      "Designed for comfort, our dining chairs perfectly complement any table, offering a refined touch to your dining experience.",
    image: "/collections/Monologue-London-2022-House-of-Finn-Juhl-46-Armstol-Light-Oak-Cognac-Leather-v13.0000-1024x683.png",
    group: "Tables & Chairs",
  },
  {
    slug: "loungers",
    route: "/loungers",
    name: "Loungers",
    tagline: "Ultimate Relaxation",
    description:
      "Unwind in style with our bespoke loungers, designed for ultimate relaxation and timeless elegance.",
    image: "/collections/6-1024x683.png",
    group: "Lounge & Living",
  },
  {
    slug: "puffy",
    route: "/puffy",
    name: "Ottoman & Puffy",
    tagline: "Soft & Versatile",
    description:
      "Soft, stylish, and versatile—our puffy seating adds a touch of elegance while offering comfort for any space.",
    image: "/collections/smurf-small-dekupe-kapak-1-768x512.png",
    group: "Lounge & Living",
  },
  {
    slug: "rocking-chairs",
    route: "/rocking-chairs",
    name: "Rocking Chairs",
    tagline: "Soothing Craft",
    description:
      "Blending timeless comfort with modern craftsmanship, our rocking chairs provide a soothing and stylish addition to any space.",
    image: "/collections/ロッキングチェア-1024x683.png",
    group: "Tables & Chairs",
  },
  {
    slug: "recliners",
    route: "/recliners",
    name: "Recliners",
    tagline: "Custom Comfort",
    description: "Tailored reclining seating crafted for residential lounges and private media rooms.",
    image: "/collections/1-600x400.png",
    group: "Lounge & Living",
  },
  {
    slug: "book-shelves",
    route: "/book-shelves",
    name: "Book Shelves",
    tagline: "Architectural Storage",
    description:
      "From minimal open frames to grand closed cabinets, our bespoke bookshelves are crafted for elegance and organization.",
    image: "/collections/Legend_8-768x512.png",
    group: "Lounge & Living",
  },
  {
    slug: "bar-chair",
    route: "/bar-chair",
    name: "Bar Chair",
    tagline: "Hospitality & Counter",
    description:
      "Elevate your kitchen island or bar area with stylish, ergonomic seating crafted for comfort and sophistication.",
    image: "/collections/Banqueta_pedrita_1-1024x683.png",
    group: "Tables & Chairs",
  },
  {
    slug: "kids",
    route: "/kids",
    name: "Kids",
    tagline: "Thoughtful Youth Spaces",
    description:
      "From playful themes to practical storage beds, our kids’ beds are designed for sweet dreams and smart living.",
    image: "/collections/20.30.1408.00_1_6d516688-09af-448b-900a-e52ed379573c_1080x-600x540.png",
    group: "Bedroom Furniture",
  },
  {
    slug: "sofa-cum-bed",
    route: "/sofa-cum-bed",
    name: "Sofa Cum Bed",
    tagline: "Dual-Purpose Living",
    description: "Convertible lounge seating crafted for modern apartments and guest rooms.",
    image: "/collections/Sofa_Bed_2-768x512.png",
    group: "Bedroom Furniture",
  },
  {
    slug: "bench",
    route: "/bench",
    name: "Bench",
    tagline: "Entry & Dining Seating",
    description:
      "Versatile and stylish, our benches add a touch of functionality and finesse to your bedroom or entryway.",
    image: "/collections/Navy_velvet-1024x683.png",
    group: "Bedroom Furniture",
  },
  {
    slug: "lamps",
    route: "/lamps",
    name: "Lamps",
    tagline: "Ambient Lighting",
    description:
      "From minimalist silhouettes to grand statement pieces, our bespoke lamps are crafted to illuminate your space with elegance and warmth.",
    image: "/collections/RheaFloorLampBlackWhiteSquare_1570x-768x768.png",
    group: "Bedroom Furniture",
  },
];

export const PRODUCTS: ProductItem[] = COLLECTION_PRODUCTS;

export const ROOM_HOTSPOTS: RoomHotspot[] = [
  {
    id: "hs-lamps",
    productSlug: "rhea-floor-lamp",
    title: "Rhea Floor Lamp",
    category: "Lamps",
    xPct: 22,
    yPct: 33,
    cardPosition: "below",
  },
  {
    id: "hs-decor",
    productSlug: "celta",
    title: "Celta",
    category: "Book Shelves",
    xPct: 44,
    yPct: 33,
    cardPosition: "below",
  },
  {
    id: "hs-sofa",
    productSlug: "the-57-sofa",
    title: "The 57 Sofa",
    category: "Sofa",
    xPct: 38,
    yPct: 67,
    cardPosition: "below",
  },
  {
    id: "hs-coffee",
    productSlug: "track",
    title: "Track",
    category: "Coffee Tables",
    xPct: 70,
    yPct: 56,
    cardPosition: "left",
  },
  {
    id: "hs-console",
    productSlug: "arya",
    title: "Arya",
    category: "Consoles",
    xPct: 70,
    yPct: 75,
    cardPosition: "left",
  },
  {
    id: "hs-armchair",
    productSlug: "eden-rock",
    title: "Eden Rock",
    category: "Armchairs",
    xPct: 84,
    yPct: 72,
    cardPosition: "left",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: "kavisha-panorama",
    title: "Kavisha Panorama",
    location: "Shela, Ahmedabad",
    scope: "Residential bespoke furniture & styling",
    category: "Residential",
    tagline: "Modern living with a warm touch",
    materials: ["Teak Veneer", "Terracotta Bouclé", "Brushed Brass"],
    deliverables: ["Modular Lounge Seating", "Custom Joinery", "Turnkey Styling"],
    timeline: "14 weeks",
    image: IMG.catLiving,
    featuredOnHome: true,
  },
  {
    slug: "courtyard-villa",
    title: "Courtyard Villa",
    location: "Ahmedabad",
    scope: "Turnkey villa furniture & international sourcing",
    category: "Commercial",
    tagline: "Elegance in every corner",
    materials: ["Travertine Stone", "Smoked Oak", "Linen Weave"],
    deliverables: ["Italian Lounge Sourcing", "Custom Dining Suite", "Lighting Curation"],
    timeline: "18 weeks",
    image: HERO_ASSETS.showroom,
    featuredOnHome: true,
  },
  {
    slug: "adx-residence",
    title: "ADX Residence",
    location: "VVN, Anand",
    scope: "Custom residential interiors & living collection",
    category: "Residential",
    tagline: "Modern. Serene. Timeless.",
    materials: ["Natural Ash", "Ivory Cotton", "Matte Bronze"],
    deliverables: ["Fluted Sideboard", "Living Room Suite", "Artisanal Accents"],
    timeline: "12 weeks",
    image: HERO_ASSETS.atelierLeft,
    featuredOnHome: true,
  },
  {
    slug: "applewoods-villa",
    title: "Applewoods Villa",
    location: "Shela, Ahmedabad",
    scope: "Bespoke living, dining & bedroom furniture",
    category: "Residential",
    tagline: "Where comfort meets style",
    materials: ["European Oak", "Warm Bouclé", "Hand-Rubbed Oil"],
    deliverables: ["Round Pedestal Dining", "Upholstered Chairs", "Pendant Styling"],
    timeline: "16 weeks",
    image: IMG.catDining,
    featuredOnHome: true,
  },
  {
    slug: "k-j-residency",
    title: "K. J. Residency",
    location: "Paldi, Ahmedabad",
    scope: "Custom-made furniture & space coordination",
    category: "Residential",
    tagline: "Classic charm, modern comfort",
    materials: ["Walnut Timber", "Belgian Linen", "Saddle Leather"],
    deliverables: ["Bespoke Bedframes", "Nightstands", "Turnkey Coordination"],
    timeline: "10 weeks",
    image: IMG.catBedroom,
    featuredOnHome: true,
  },
  {
    slug: "hedonfit-studio",
    title: "Hedonfit Studio",
    location: "Bopal - Ambli, Ahmedabad",
    scope: "Commercial & studio furniture solutions",
    category: "Studio",
    tagline: "Minimal designs, maximum impact",
    materials: ["Ebonized Ash", "Solid Teak", "Matte Steel"],
    deliverables: ["Studio Worktables", "Sculpted Seating", "Acoustic Paneling"],
    timeline: "9 weeks",
    image: IMG.catStorage,
    featuredOnHome: true,
  },
  {
    slug: "top-urban-design-projects",
    title: "Top Urban Design Projects",
    location: "Ahmedabad",
    scope: "Architectural collaboration & custom pieces",
    category: "Commercial",
    tagline: "Bold ideas. Beautiful spaces.",
    materials: ["Deep Velvet", "Rust Wool", "Charcoal Timber"],
    deliverables: ["Architectural Lounge", "Bespoke Sofas", "Gallery Framing"],
    timeline: "11 weeks",
    image: HERO_ASSETS.promoSofas,
  },
  {
    slug: "adx-villa",
    title: "ADX Villa",
    location: "VVN, Anand",
    scope: "Complete residential furniture curation",
    category: "Residential",
    tagline: "Timeless gathering spaces crafted to order",
    materials: ["Solid Walnut", "Ivory Bouclé", "Honed Marble"],
    deliverables: ["Full Villa Package", "Dining & Lounge", "Bespoke Joinery"],
    timeline: "20 weeks",
    image: HERO_ASSETS.promoDining,
  },
  {
    slug: "the-open-shut-house",
    title: "The Open-Shut House",
    location: "A. V. Road, Anand",
    scope: "Bespoke woodwork & curated seating",
    category: "Residential",
    tagline: "A perfect blend of openness & privacy",
    materials: ["Burma Teak", "Woven Cane", "Raw Cotton"],
    deliverables: ["Custom Bed & Joinery", "Timber Shutters", "Bedroom Styling"],
    timeline: "15 weeks",
    image: HERO_ASSETS.aboutRoom,
  },
  {
    slug: "tc-boutique",
    title: "TC Boutique",
    location: "Applewoods Villa",
    scope: "Boutique interior styling & custom fixtures",
    category: "Commercial",
    tagline: "Boutique interiors for modern living",
    materials: ["Terracotta Velvet", "Sage Plaster", "Brushed Brass"],
    deliverables: ["Statement Armchair", "Display Fixtures", "Boutique Lighting"],
    timeline: "8 weeks",
    image: IMG.catLighting,
  },
  {
    slug: "vinyas-exhibition-2025",
    title: "Vinyas Exhibition 2025",
    location: "Anand",
    scope: "Exhibition showcase & signature designs",
    category: "Custom",
    tagline: "Designs that define tomorrow",
    materials: ["Floating Oak", "Ceramic Vessels", "Limestone"],
    deliverables: ["Exhibition Plinths", "Modular Shelving", "Signature Pieces"],
    timeline: "6 weeks",
    image: IMG.catDecor,
  },
  {
    slug: "aarambh",
    title: "Aarambh",
    location: "Anand",
    scope: "Custom furniture & turnkey execution",
    category: "Custom",
    tagline: "Bespoke forms rooted in artisanal craft",
    materials: ["Reclaimed Teak", "Natural Linen", "Hand-Forged Iron"],
    deliverables: ["Made-to-Order Pieces", "Material Curation", "On-Site Execution"],
    timeline: "12 weeks",
    image: HERO_ASSETS.atelierRight,
  },
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: "the-art-of-mixing-patterns",
    date: "July 1, 2023",
    category: "Ideas & Advice",
    title: "The Art of Mixing Patterns: A Guide to Perfectly Layered Interiors",
    excerpt:
      "Balance scale, texture, and palette when pairing upholstery, cushions, and wood grain across living spaces.",
    image: "/sites/beetlepro/images/o0IgMC3SDzRcgicmoO0S2OMs-88e3ab8e20.jpg",
    readTime: "5 min read",
    paragraphs: [
      {
        body: "Layering patterns and natural textures brings warmth and visual depth to custom interiors without overwhelming the architecture of a room.",
      },
      {
        heading: "Start with a unified base",
        body: "Anchor the room with a calm neutral sofa or solid wood dining table, then introduce subtle weaves, bouclé cushions, and accent armchairs in complementary tones.",
      },
    ],
  },
  {
    slug: "from-drab-to-fab",
    date: "July 14, 2023",
    category: "Inspiration",
    title: "From Drab to Fab: Transforming Your Home with a Fresh Coat of Paint",
    excerpt:
      "How warm wall tones frame bespoke furniture, timber finishes, and statement lighting.",
    image: "/sites/beetlepro/images/623AQx5oRWQF95GDjtS4gnI1-ae8591c2bb.jpg",
    readTime: "4 min read",
    paragraphs: [
      {
        body: "Wall color sets the stage for every piece of furniture in the room—helping warm timber tones and sculptural silhouettes stand out naturally.",
      },
    ],
  },
  {
    slug: "small-space-big-style",
    date: "July 15, 2023",
    category: "Ideas & Advice",
    title: "Small Space, Big Style: Maximizing Design in Cozy Apartments",
    excerpt:
      "Tailored proportions, dual-purpose silhouettes, and open sightlines for contemporary urban apartments.",
    image: "/sites/beetlepro/images/HOW0dVaKytiLXWMa2ABE7xDH-386b3f65ca.jpg",
    readTime: "4 min read",
    paragraphs: [
      {
        body: "Made-to-order dimensions allow every sofa, console, and dining table to fit compact rooms cleanly while keeping pathways effortless.",
      },
    ],
  },
  {
    slug: "the-power-of-lighting",
    date: "July 18, 2023",
    category: "Inspiration",
    title: "The Power of Lighting: Illuminating Your Space for Style and Function",
    excerpt:
      "Pairing ambient pendants, accent lamps, and natural daylight to highlight materials and craftsmanship.",
    image: "/sites/beetlepro/images/4UuR2Rt492iWCiPFRAlowVW8-dc6f19804e.jpg",
    readTime: "5 min read",
    paragraphs: [
      {
        body: "Thoughtful layered lighting brings out the tactile grain of timber, stone, and woven upholstery from morning through evening.",
      },
    ],
  },
  {
    slug: "luxury-living-on-a-budget",
    date: "August 1, 2023",
    category: "Houses",
    title: "Luxury Living: Creating a High-End Look on a Budget",
    excerpt:
      "Prioritizing statement anchor pieces and tailored finishes that align design vision with project budgets.",
    image: IMG.catLiving,
    readTime: "5 min read",
    paragraphs: [
      {
        body: "Investing in durable centerpiece sofas, dining tables, and timeless finishes helps spaces feel elevated without compromising quality.",
      },
    ],
  },
  {
    slug: "psychology-of-color",
    date: "August 5, 2023",
    category: "Interiors",
    title: "The Psychology of Color: How Hues Impact Mood in Interior Design",
    excerpt:
      "Choosing calming earth tones, warm timbers, and rich upholstery hues for residential and hospitality interiors.",
    image: IMG.catBedroom,
    readTime: "5 min read",
    paragraphs: [
      {
        body: "Color shapes how a room feels—calm warm neutrals encourage rest in bedrooms, while richer tones invite conversation in dining spaces.",
      },
    ],
  },
  {
    slug: "vintage-vibes-modern-interiors",
    date: "August 8, 2023",
    category: "Interiors",
    title: "Vintage Vibes: Incorporating Retro Elements into Modern Interiors",
    excerpt:
      "Blending heritage artisanal details with crisp contemporary silhouettes.",
    image: IMG.catStorage,
    readTime: "4 min read",
    paragraphs: [
      {
        body: "Classic cane work, turned solid wood, and sculptural curves pair seamlessly with modern architectural lines.",
      },
    ],
  },
  {
    slug: "sustainable-style",
    date: "August 10, 2023",
    category: "Interiors",
    title: "Sustainable Style: Eco-Friendly Interior Design Ideas",
    excerpt:
      "Building heirloom-grade pieces crafted for longevity and mindful material sourcing.",
    image: HERO_ASSETS.storyHands,
    readTime: "5 min read",
    paragraphs: [
      {
        body: "Furniture built from enduring materials and timeless craftsmanship stays in daily use for years instead of being replaced.",
      },
    ],
  },
  {
    slug: "timeless-interior-design-trends",
    date: "November 2, 2023",
    category: "Decoration",
    title: "10 Timeless Interior Design Trends That Are Still Popular Today",
    excerpt:
      "Enduring principles of proportion, natural materials, and bespoke craftsmanship.",
    image: IMG.catDining,
    readTime: "6 min read",
    paragraphs: [
      {
        body: "Honest materials, balanced proportions, and tailored comfort remain the foundation of timeless interiors across decades.",
      },
    ],
  },
  {
    slug: "living-room-furniture-trends-2026",
    date: "September 18, 2026",
    category: "Blog",
    title: "5 Living Room Furniture Trends Taking Over 2026",
    excerpt:
      "Curved modular seating, tactile bouclé upholstery, and warm bespoke woodwork defining contemporary living rooms.",
    image: HERO_ASSETS.atelierLeft,
    readTime: "5 min read",
    paragraphs: [
      {
        body: "Modern living rooms favor welcoming curves, customizable modular sofas, and layered natural textures tailored to everyday living.",
      },
    ],
  },
  {
    slug: "select-the-right-sofa",
    date: "September 25, 2026",
    category: "Blog",
    title: "How to Select the Right Sofa Based on Your Height and Living Style",
    excerpt:
      "Matching seat depth, back height, and arm profile to the way your household relaxes and entertains.",
    image: IMG.sofaHover,
    readTime: "5 min read",
    paragraphs: [
      {
        body: "Because our sofas are made to order, seat depth, cushion firmness, and overall length can be tailored around how you actually sit and live.",
      },
    ],
  },
  {
    slug: "choose-right-sofa-fabric",
    date: "October 4, 2026",
    category: "Blog",
    title: "How to Choose the Right Sofa Fabric and Softness for Your Lifestyle",
    excerpt:
      "Practical guidance on upholstery weaves, softness, and durability for homes and hospitality spaces.",
    image: HERO_ASSETS.atelierRight,
    readTime: "5 min read",
    paragraphs: [
      {
        body: "Selecting the right weave and cushion softness ensures your bespoke sofa ages gracefully with daily residential or commercial use.",
      },
    ],
  },
];

export const FAQS: FaqItem[] = [
  {
    number: "01",
    question: "What furniture and design services do you offer?",
    answer:
      "We specialize in bespoke furniture, luxury imports, interior design, and turnkey solutions. Whether you need a statement piece or a full space transformation, we craft elegance tailored to your vision.",
    group: "Services",
  },
  {
    number: "02",
    question: "Can you customize furniture to match my style?",
    answer:
      "Absolutely! We offer fully customizable furniture, allowing you to select materials, finishes, and dimensions to create a one-of-a-kind masterpiece.",
    group: "Customization",
  },
  {
    number: "03",
    question: "What are your pricing and budget flexibility?",
    answer:
      "Our pricing is based on premium craftsmanship and exclusive materials. We work with clients to align designs with their budgets without compromising on quality.",
    group: "Pricing",
  },
  {
    number: "04",
    question: "What happens if I don’t like the design?",
    answer:
      "Your satisfaction is our priority! We refine and adjust designs based on your feedback to ensure the final outcome exceeds expectations.",
    group: "Customization",
  },
  {
    number: "05",
    question: "Do you provide international sourcing and delivery?",
    answer:
      "Absolutely! We source the finest furniture from Italy, Turkey, Bali, Vietnam, and China, bringing global trends straight to your space, ensuring seamless doorstep delivery across India.",
    group: "Sourcing & Delivery",
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    quote:
      "Furnituno has been an essential partner in bringing our design visions to life. Their seamless blend of global aesthetics and Indian craftsmanship makes them our go-to for bespoke luxury furniture. Every piece reflects precision, quality, and attention to detail — perfectly tailored to each project. Working with the Furnituno team has been a professional and effortless experience, and we highly recommend them for anyone seeking furniture that defines elegance and timeless design.",
    author: "Ar. Manthan Ganatra",
    role: "All about Space",
  },
  {
    quote:
      "Working with Furnituno has been a truly enriching experience. As an architect, I have always believed that spaces speak through the details, and Furnituno’s commitment to precision, craftsmanship, and design integrity reflects that philosophy perfectly. Their ability to blend global design sensibilities with Indian artistry results in furniture that not only complements but elevates architectural spaces. What sets Furnituno apart is their passion for exploring new possibilities, their openness to collaboration, and their dedication to delivering excellence — something I deeply value in every project.",
    author: "Kamal Patel",
    role: "principal architect | KPA Design Studio",
  },
];

export const WHY_US_BENEFITS = [
  {
    title: "Global Expertise at Your Doorstep",
    description:
      "We import furniture from around the globe, including Italy, Turkey, China, Bali, and Vietnam, offering you the best in quality and price. Each piece is carefully curated to suit diverse tastes.",
  },
  {
    title: "100% Made-in-India Craftsmanship",
    description:
      "Proudly crafted by top manufacturers, our Indian-made furniture exemplifies superior artistry and durability.",
  },
  {
    title: "15 Years of Bespoke Excellence",
    description:
      "With over 15 years of expertise, we specialize in home, hotel, and corporate furniture, along with bespoke furniture design and manufacturing.",
  },
  {
    title: "Comprehensive Solutions",
    description:
      "Furnituno is your one-stop destination for furniture, furnishings, and décor, tailored to transform any space effortlessly.",
  },
  {
    title: "Legacy Meets Innovation",
    description:
      "As a second-generation business with a new name, we blend rich heritage with contemporary trends, delivering timeless elegance to every client.",
  },
];

export const ABOUT_PARTNERS = [
  "Italy Partner Workshops",
  "Turkey Craft Studios",
  "Bali Artisans",
  "Vietnam Timber Houses",
  "Maruti Furniture (Est. 1981)",
];

export function getProductBySlug(slug: string): ProductItem | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getProductsByCategory(categorySlug: string): ProductItem[] {
  return PRODUCTS.filter((p) => p.categorySlug === categorySlug);
}

export function getCategoryBySlug(slug: string): CategoryMeta | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}

export function getArticleBySlug(slug: string): BlogArticle | undefined {
  return BLOG_ARTICLES.find((a) => a.slug === slug);
}
