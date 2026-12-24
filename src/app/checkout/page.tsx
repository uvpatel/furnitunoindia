import type { Metadata } from "next";
import { BRAND } from "@/lib/furnituno-data";
import { CheckoutForm } from "@/components/sites/furnituno/checkout/checkout-form";
import { DecorativeBackground } from "@/components/ui/decorative-background";

export const metadata: Metadata = {
  title: "Quote & Inquiry Request | Furnituno India",
  description:
    "Share your project details to receive custom pricing, material guidance, and pan-India delivery timelines from Furnituno India.",
};

export default function CheckoutPage() {
  return (
    <div className="bp-container relative isolate py-10 md:py-16 space-y-8 md:space-y-10">
      <DecorativeBackground variant="corner-bleed-tl" />
      <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#292624]/8 dark:border-white/10 pb-6 md:pb-8">
        <div className="space-y-2.5 max-w-2xl">
          <h1
            id="checkout-page-heading"
            className="font-heading text-[36px] sm:text-[42px] md:text-[52px] font-normal leading-[1.06] tracking-[-0.025em] text-[#292624] dark:text-[#f4efe8]"
          >
            Quote &amp; Inquiry Request
          </h1>
          <p className="text-[14.5px] md:text-[15px] leading-[1.55] text-[#81766C] dark:text-[#a89f95]">
            Share your project details to receive custom pricing, material
            guidance, and pan-India delivery timelines.
          </p>
        </div>
        <div className="hidden sm:flex flex-col items-end text-right shrink-0">
          <span className="font-label text-[11px] uppercase tracking-[0.14em] text-[#A58B64] dark:text-[#c6ab83] font-medium">
            Bespoke Studio
          </span>
          <span className="font-label text-[13px] text-[#81766C] dark:text-[#a89f95] mt-0.5">
            {BRAND.fullName}
          </span>
        </div>
      </header>

      <CheckoutForm />
    </div>
  );
}
