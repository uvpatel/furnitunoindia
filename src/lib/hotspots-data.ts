export type HotspotCardSide = "left" | "right" | "top" | "bottom";

export interface RoomHotspotSpec {
  id: string;
  number: string;
  productSlug: string;
  descriptor: string;
  xPct: number;
  yPct: number;
  cardSide: HotspotCardSide;
}

export interface RoomSceneSpec {
  id: string;
  label: string;
  imageSrc: string;
  imageAlt: string;
  width: number;
  height: number;
  hotspots: readonly RoomHotspotSpec[];
}

export const ROOM_HOTSPOT_SCENES: readonly RoomSceneSpec[] = [
  {
    id: "hall-living",
    label: "Sunlit Hall",
    imageSrc: "/home/hall.png",
    imageAlt:
      "Sunlit living hall featuring the white Khali rocking chair, green Como sofa, solid wood Legend bookshelf, and dark geometric Track coffee table",
    width: 1600,
    height: 900,
    hotspots: [
      {
        id: "hall-khali-chair",
        number: "01",
        productSlug: "khali",
        descriptor: "White Chair",
        xPct: 18,
        yPct: 71,
        cardSide: "top",
      },
      {
        id: "hall-como-sofa",
        number: "02",
        productSlug: "como",
        descriptor: "Sofa",
        xPct: 33,
        yPct: 59,
        cardSide: "top",
      },
      {
        id: "hall-legend-bookshelf",
        number: "03",
        productSlug: "legend",
        descriptor: "Bookshelf",
        xPct: 66,
        yPct: 41,
        cardSide: "left",
      },
      {
        id: "hall-track-table",
        number: "04",
        productSlug: "track",
        descriptor: "Coffee Table",
        xPct: 53,
        yPct: 69,
        cardSide: "bottom",
      },
    ],
  },
  {
    id: "bedroom-lounge",
    label: "Bedroom Lounge",
    imageSrc: "/home/bedroom.png",
    imageAlt:
      "Warm wood-paneled bedroom suite featuring the upholstered Dallas bed, Gaudi bench, Grid bedroom lounger, and Cusp terracotta floor lamp",
    width: 2000,
    height: 1125,
    hotspots: [
      {
        id: "bedroom-dallas-bed",
        number: "01",
        productSlug: "dallas",
        descriptor: "Bed",
        xPct: 28,
        yPct: 56,
        cardSide: "right",
      },
      {
        id: "bedroom-gaudi-bench",
        number: "02",
        productSlug: "gaudi",
        descriptor: "Bench",
        xPct: 47,
        yPct: 73,
        cardSide: "top",
      },
      {
        id: "bedroom-grid-lounge",
        number: "03",
        productSlug: "grid",
        descriptor: "Bedroom Lounge",
        xPct: 78,
        yPct: 56,
        cardSide: "left",
      },
      {
        id: "bedroom-cusp-lamp",
        number: "04",
        productSlug: "cusp-floor-lamp",
        descriptor: "Lamp",
        xPct: 91.5,
        yPct: 35,
        cardSide: "left",
      },
    ],
  },
  {
    id: "dining-hall",
    label: "Dining Hall",
    imageSrc: "/home/dininghall.png",
    imageAlt:
      "Architectural timber-paneled dining hall featuring the Litho sculpted dining table, Berlin two-tone dining chairs, and Quintet coffee table in the lounge beyond",
    width: 2720,
    height: 1530,
    hotspots: [
      {
        id: "dining-berlin-chair",
        number: "01",
        productSlug: "berlin",
        descriptor: "Chair",
        xPct: 22,
        yPct: 65,
        cardSide: "top",
      },
      {
        id: "dining-litho-table",
        number: "02",
        productSlug: "litho-dining",
        descriptor: "Dining Table",
        xPct: 41,
        yPct: 54,
        cardSide: "top",
      },
      {
        id: "dining-quintet-table",
        number: "03",
        productSlug: "quintet",
        descriptor: "Coffee Table",
        xPct: 82,
        yPct: 54,
        cardSide: "left",
      },
    ],
  },
];
