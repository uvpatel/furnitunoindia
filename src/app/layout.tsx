import type { Metadata } from "next";
import { Space_Grotesk, Inter, Manrope } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-heading",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-label",
  display: "swap",
});

import { StoreProvider } from "@/components/sites/furnituno/store-provider";
import { MotionProvider } from "@/components/animations/motion-provider";
import { InitialLoader } from "@/components/animations/initial-loader";
import { LenisProvider } from "@/components/sites/furnituno/lenis-provider";
import { SiteHeader } from "@/components/sites/furnituno/header";
import { SiteFooter } from "@/components/sites/furnituno/footer";
import { BagDrawer } from "@/components/sites/furnituno/bag-drawer";
import { PromoModal } from "@/components/sites/furnituno/promo-modal";

export const metadata: Metadata = {
  title: "Furnituno India — Bespoke Design Studio",
  description:
    "Bespoke Indian craftsmanship, international furniture sourcing, interior styling, and turnkey coordination for homes, hotels, and commercial spaces.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${manrope.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-[#151311] font-body">
        <MotionProvider>
          <StoreProvider>
            <InitialLoader />
            <LenisProvider />
             <SiteHeader variant="standard" />
            <main className="flex-1">{children}</main>
            <SiteFooter />
            <BagDrawer />
            <PromoModal />
          </StoreProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
