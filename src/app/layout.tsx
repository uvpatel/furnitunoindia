import { Suspense } from "react";
import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter, Manrope } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-label",
  display: "swap",
});

import { StoreProvider } from "@/components/sites/furnituno/store-provider";
import { MotionProvider } from "@/components/animations/motion-provider";
import { GlobalTypographyProvider } from "@/components/animations/GlobalTypographyProvider";
import { InitialLoader } from "@/components/animations/initial-loader";
import { LenisProvider } from "@/components/sites/furnituno/lenis-provider";
import { NavigationScrollManager } from "@/components/navigation/navigation-scroll-manager";
import { SiteHeader } from "@/components/sites/furnituno/header";
import { SiteFooter } from "@/components/sites/furnituno/footer";
import { BagDrawer } from "@/components/sites/furnituno/bag-drawer";
import { PromoModal } from "@/components/sites/furnituno/promo-modal";
import {
  THEME_INIT_SCRIPT,
  ThemeProvider,
} from "@/components/theme/theme-provider";

export const metadata: Metadata = {
  title: "Furnituno India — Bespoke Design Studio",
  description:
    "Bespoke Indian craftsmanship, international furniture sourcing, interior styling, and turnkey coordination for homes, hotels, and commercial spaces.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${inter.variable} ${manrope.variable} h-full antialiased`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-[var(--bp-bg)] text-[var(--bp-ink)] font-body">
        <ThemeProvider>
          <MotionProvider>
            <StoreProvider>
              <InitialLoader />
              <LenisProvider />
              <Suspense fallback={null}>
                <NavigationScrollManager />
              </Suspense>
              <SiteHeader variant="standard" />
              <GlobalTypographyProvider>
                <main className="flex-1">{children}</main>
                <SiteFooter />
              </GlobalTypographyProvider>
              <BagDrawer />
              <PromoModal />
            </StoreProvider>
          </MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
