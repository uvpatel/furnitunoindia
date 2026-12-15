"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { BRAND } from "@/lib/furnituno-data";
import { LoadingSpinner } from "@/components/animations/loading-spinner";
import { useStore } from "@/components/sites/furnituno/store-provider";

export default function CheckoutPage() {
  const router = useRouter();
  const { bag, submitInquiryOrder } = useStore();
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("Ahmedabad / Anand");
  const [deliveryMethod, setDeliveryMethod] = useState("Doorstep delivery across India");
  const [submitting, setSubmitting] = useState(false);

  const canSubmit = Boolean(email.trim() && name.trim() && phone.trim());

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit || submitting) return;
    setSubmitting(true);
    submitInquiryOrder({
      customerName: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      city: city.trim(),
      deliveryMethod,
    });
    router.push("/orders");
  };

  return (
    <div className="bp-container py-12 md:py-16 space-y-10">
      <div className="flex items-center justify-between">
        <h1 className="font-heading text-[40px] md:text-[52px] font-normal leading-[1.08] tracking-[-0.025em] text-[#151311]">
          Quote &amp; Inquiry Request
        </h1>
        <span className="font-label text-[13px] text-[#6f6962] hidden sm:inline">
          {BRAND.fullName}
        </span>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-8 space-y-8">
          <div className="space-y-4">
            <h2 className="font-heading text-[22px] font-normal text-[#151311]">
              <span className="font-label text-[13px] font-medium text-[var(--color-brand-terracotta)] mr-2">01</span> Contact
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="brand-input h-12 w-full rounded-[12px] bg-[#f4f2ef] px-4 text-[14px] text-[#151311] placeholder:text-[#6f6962] focus:bg-white"
              />
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Phone / WhatsApp (+91 ...)"
                className="brand-input h-12 w-full rounded-[12px] bg-[#f4f2ef] px-4 text-[14px] text-[#151311] placeholder:text-[#6f6962] focus:bg-white"
              />
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="font-heading text-[22px] font-normal text-[#151311]">
              <span className="font-label text-[13px] font-medium text-[var(--color-brand-terracotta)] mr-2">02</span> Project &amp; Location
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Full name"
                className="brand-input h-12 w-full rounded-[12px] bg-[#f4f2ef] px-4 text-[14px] text-[#151311] placeholder:text-[#6f6962] focus:bg-white"
              />
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="City / Project location"
                className="brand-input h-12 w-full rounded-[12px] bg-[#f4f2ef] px-4 text-[14px] text-[#151311] placeholder:text-[#6f6962] focus:bg-white"
              />
            </div>
          </div>

          <div className="space-y-3">
            <h2 className="font-heading text-[22px] font-normal text-[#151311]">
              <span className="font-label text-[13px] font-medium text-[var(--color-brand-terracotta)] mr-2">03</span> Coordination Preference
            </h2>
            {[
              {
                title: "Doorstep delivery across India",
                desc: "Coordinated manufacturing, imports, and doorstep delivery",
              },
              {
                title: "Turnkey project coordination",
                desc: "Concept-to-completion management for homes, hotels & offices",
              },
              {
                title: "Anand studio consultation",
                desc: BRAND.address,
              },
            ].map((opt) => {
              const selected = deliveryMethod === opt.title;
              return (
                <label
                  key={opt.title}
                  className={`flex items-start gap-3 rounded-[16px] border p-4 cursor-pointer transition-colors duration-250 ${
                    selected
                      ? "border-[var(--color-brand-terracotta)] bg-[#f4f2ef]/50"
                      : "border-black/12 hover:border-[var(--color-brand-sage)]"
                  }`}
                >
                  <input
                    type="radio"
                    name="deliveryMethod"
                    checked={selected}
                    onChange={() => setDeliveryMethod(opt.title)}
                    className="mt-1 accent-[var(--color-brand-terracotta)]"
                  />
                  <div>
                    <p className="text-[14px] font-medium text-[#151311]">{opt.title}</p>
                    <p className="text-[13px] text-[#6f6962]">{opt.desc}</p>
                  </div>
                </label>
              );
            })}
          </div>

          <button
            type="submit"
            disabled={!canSubmit || submitting}
            className={`h-12 w-full rounded-full text-[15px] font-medium inline-flex items-center justify-center gap-2 ${
              canSubmit && !submitting
                ? "brand-button cursor-pointer"
                : "bg-[#eeeae5] text-[#6f6962] cursor-not-allowed"
            }`}
          >
            {submitting ? (
              <>
                <LoadingSpinner size="sm" light />
                <span>Submitting inquiry</span>
              </>
            ) : canSubmit ? (
              "Submit bespoke inquiry"
            ) : (
              "Complete your details to continue"
            )}
          </button>
        </div>

        <aside className="lg:col-span-4 rounded-[20px] bg-[#f4f2ef] p-6 space-y-5">
          <p className="text-[14px] font-medium text-[#151311]">Selected furniture</p>
          {bag.length === 0 ? (
            <div className="rounded-xl bg-white/70 p-6 text-center text-[13px] text-[#6f6962]">
              No pieces added yet.{" "}
              <Link href="/collections" className="underline text-[#151311] brand-link">
                Explore collections
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {bag.map((item) => (
                <div key={`${item.slug}-${item.finish}`} className="flex items-center gap-3">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-12 h-12 rounded-lg bg-white object-contain p-1 shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-[13px] font-medium text-[#151311] truncate">
                      {item.quantity} × {item.name}
                    </p>
                    <p className="text-[12px] text-[#6f6962]">{item.finish}</p>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="border-t border-black/10 pt-4 space-y-2 text-[13px] text-[#6f6962]">
            <p>
              Questions? Call <a href={BRAND.phoneHref} className="text-[#151311] underline brand-link">{BRAND.phone}</a> or email{" "}
              <a href={BRAND.emailHref} className="text-[#151311] underline brand-link">{BRAND.email}</a>.
            </p>
          </div>
        </aside>
      </form>
    </div>
  );
}
