"use client";

import React, { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { DURATION, EASE_OUT } from "@/components/animations/motion-tokens";
import { LoadingSpinner } from "@/components/animations/loading-spinner";
import { ArrowRightIcon } from "./icons";

export function ContactInquiryForm() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const reduceMotion = useReducedMotion();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState("Bespoke Furniture & Design Studio");
  const [budget, setBudget] = useState("");
  const [timeframe, setTimeframe] = useState("");
  const [fileName, setFileName] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    setFileName(file ? file.name : null);
  };

  const clearFile = () => {
    setFileName(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || submitting) return;
    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 320);
  };

  return (
    <AnimatePresence mode="wait">
      {submitted ? (
        <motion.div
          key="inquiry-success"
          initial={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.98, y: 8 }}
          animate={reduceMotion ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: DURATION.ui, ease: EASE_OUT }}
          className="rounded-[20px] bg-[#f4f2ef] p-8 md:p-10 space-y-4"
        >
          <h3 className="font-heading text-[26px] font-normal text-[#151311]">
            Thank you for reaching out
          </h3>
          <p className="text-[15px] leading-[1.6] text-[#6f6962]">
            We have received your inquiry for <strong>{service}</strong>. Our studio team will connect with you shortly to guide you towards the best solutions for your space.
          </p>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setName("");
              setEmail("");
              setBudget("");
              setTimeframe("");
              clearFile();
            }}
            className="brand-button h-11 rounded-full px-6 text-[14px] font-medium cursor-pointer"
          >
            Send another inquiry
          </button>
        </motion.div>
      ) : (
        <motion.form
          key="inquiry-form"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: DURATION.fast, ease: EASE_OUT }}
          onSubmit={handleSubmit}
          className="space-y-5"
        >
      <div className="space-y-1.5">
        <label className="text-[13px] font-medium text-[#151311] block" htmlFor="inq-name">
          Name
        </label>
        <input
          id="inq-name"
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your full name"
          className="brand-input h-12 w-full rounded-[12px] bg-[#f4f2ef] px-4 text-[14px] text-[#151311] placeholder:text-[#6f6962] focus:bg-white"
        />
      </div>

      <div className="space-y-1.5">
        <label className="text-[13px] font-medium text-[#151311] block" htmlFor="inq-email">
          E-Mail
        </label>
        <input
          id="inq-email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          className="brand-input h-12 w-full rounded-[12px] bg-[#f4f2ef] px-4 text-[14px] text-[#151311] placeholder:text-[#6f6962] focus:bg-white"
        />
      </div>

      <div className="space-y-1.5">
        <label className="text-[13px] font-medium text-[#151311] block" htmlFor="inq-service">
          Service &amp; Space Type
        </label>
        <select
          id="inq-service"
          value={service}
          onChange={(e) => setService(e.target.value)}
          className="brand-input h-12 w-full rounded-[12px] bg-[#f4f2ef] px-4 text-[14px] text-[#151311] focus:bg-white"
        >
          <option value="Bespoke Furniture & Design Studio">
            Bespoke Furniture &amp; Design Studio
          </option>
          <option value="International Sourcing">International Sourcing</option>
          <option value="Interior Design & Styling Services">
            Interior Design &amp; Styling Services
          </option>
          <option value="Turnkey Solutions & Co-ordination">
            Turnkey Solutions &amp; Co-ordination
          </option>
        </select>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label className="text-[13px] font-medium text-[#151311] block" htmlFor="inq-budget">
            Construction Budget
          </label>
          <input
            id="inq-budget"
            type="text"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            placeholder="Approximate project budget"
            className="brand-input h-12 w-full rounded-[12px] bg-[#f4f2ef] px-4 text-[14px] text-[#151311] placeholder:text-[#6f6962] focus:bg-white"
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-[13px] font-medium text-[#151311] block" htmlFor="inq-timeframe">
            Completion Timeframe
          </label>
          <input
            id="inq-timeframe"
            type="text"
            value={timeframe}
            onChange={(e) => setTimeframe(e.target.value)}
            placeholder="e.g. 2–3 months"
            className="brand-input h-12 w-full rounded-[12px] bg-[#f4f2ef] px-4 text-[14px] text-[#151311] placeholder:text-[#6f6962] focus:bg-white"
          />
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-[13px] font-medium text-[#151311] block" htmlFor="inq-file">
          Image Uploads
        </label>
        <p className="text-[13px] text-[#6f6962]">
          If you have architectural plans or photos, please upload them here.
        </p>
        <div className="flex flex-wrap items-center gap-3 pt-1">
          <input
            ref={fileInputRef}
            id="inq-file"
            type="file"
            accept="image/*,.pdf"
            onChange={handleFileChange}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="brand-button-secondary h-10 rounded-full bg-transparent px-5 text-[13px] font-medium cursor-pointer"
          >
            Choose File
          </button>
          {fileName && (
            <div className="flex items-center gap-2 text-[13px] text-[#151311]">
              <span className="truncate max-w-[200px]">{fileName}</span>
              <button
                type="button"
                onClick={clearFile}
                className="text-[#6f6962] underline underline-offset-2 brand-link cursor-pointer"
              >
                Delete uploaded file
              </button>
            </div>
          )}
        </div>
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="brand-button group h-12 rounded-full px-7 text-[14px] font-medium inline-flex items-center gap-2 cursor-pointer disabled:opacity-70"
      >
        {submitting ? (
          <>
            <LoadingSpinner size="sm" light />
            <span>Sending Inquiry</span>
          </>
        ) : (
          <>
            <span>Send Inquiry</span>
            <ArrowRightIcon className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </>
        )}
      </button>
    </motion.form>
      )}
    </AnimatePresence>
  );
}
