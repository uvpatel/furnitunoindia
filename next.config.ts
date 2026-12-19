import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1600, 1920],
    imageSizes: [48, 64, 96, 128, 256, 384],
    qualities: [70, 75, 80, 85],
    minimumCacheTTL: 2678400, // 31 days for optimized image variants
    maximumDiskCacheSize: 500_000_000, // 500 MB LRU disk cache
    maximumResponseBody: 15_000_000, // 15 MB source guard
    localPatterns: [
      {
        pathname: "/images/**",
        search: "",
      },
      {
        pathname: "/home/**",
        search: "",
      },
      {
        pathname: "/collections/**",
        search: "",
      },
      {
        pathname: "/sites/**",
        search: "",
      },
    ],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        port: "",
        pathname: "/photo-**",
      },
    ],
  },

  async headers() {
    return [
      {
        // Local mutable photography directories: 1-day browser cache, 7-day CDN cache, 30-day SWR
        source: "/:dir(images|collections)/:path*",
        headers: [
          {
            key: "Cache-Control",
            value:
              "public, max-age=86400, s-maxage=604800, stale-while-revalidate=2592000",
          },
        ],
      },
      {
        // Content-hashed immutable project thumbnails (e.g., hero.<hash>.webp)
        source: "/images/projects/:slug/thumbs/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        // Content-hashed static images and fonts in /sites/beetlepro
        source: "/sites/beetlepro/:folder(images|fonts)/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
