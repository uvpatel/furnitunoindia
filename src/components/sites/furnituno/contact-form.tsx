"use client";

import React, { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowRightIcon,
  BespokeIcon,
  CheckIcon,
  CloseIcon,
  InteriorIcon,
  PaperclipIcon,
  SourcingIcon,
  TurnkeyIcon,
  UploadIcon,
} from "@/components/icons";
import {
  DURATION,
  EASE_OUT,
  SPRING_TACTILE,
  createStaggerContainerVariants,
  createStaggerItemVariants,
} from "@/components/animations/motion-tokens";
import { LoadingSpinner } from "@/components/animations/loading-spinner";

type FormErrors = {
  name?: string;
  email?: string;
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const SERVICE_OPTIONS = [
  {
    value: "Bespoke Furniture & Design Studio",
    shortLabel: "Bespoke Furniture",
    hint: "Made-to-order pieces crafted to your space",
    Icon: BespokeIcon,
  },
  {
    value: "International Sourcing",
    shortLabel: "International Sourcing",
    hint: "Curated imports from Italy, Turkey, Bali & more",
    Icon: SourcingIcon,
  },
  {
    value: "Interior Design & Styling Services",
    shortLabel: "Interior & Styling",
    hint: "Cohesive spatial styling and material curation",
    Icon: InteriorIcon,
  },
  {
    value: "Turnkey Solutions & Co-ordination",
    shortLabel: "Turnkey Solutions",
    hint: "End-to-end execution from concept to handover",
    Icon: TurnkeyIcon,
  },
] as const;

const TIMEFRAME_PRESETS = [
  "1–2 months",
  "2–3 months",
  "3–6 months",
  "Flexible",
] as const;

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function ContactInquiryForm() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const reduceMotion = useReducedMotion();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState<string>(SERVICE_OPTIONS[0].value);
  const [budget, setBudget] = useState("");
  const [timeframe, setTimeframe] = useState("");
  const [selectedFile, setSelectedFile] = useState<{
    name: string;
    size: number;
  } | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<{ name?: boolean; email?: boolean }>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const containerVariants = createStaggerContainerVariants(
    reduceMotion,
    0.045,
    0.04
  );
  const itemVariants = createStaggerItemVariants(reduceMotion, 12);

  const validateField = (
    field: "name" | "email",
    value: string
  ): string | undefined => {
    const trimmed = value.trim();
    if (field === "name") {
      if (!trimmed) return "Please enter your name.";
      if (trimmed.length < 2) return "Name must be at least 2 characters.";
      return undefined;
    }
    if (!trimmed) return "Please enter your email address.";
    if (!EMAIL_PATTERN.test(trimmed)) return "Please enter a valid email address.";
    return undefined;
  };

  const nameValid = name.trim().length >= 2 && !errors.name;
  const emailValid = EMAIL_PATTERN.test(email.trim()) && !errors.email;

  const handleNameChange = (value: string) => {
    setName(value);
    if (touched.name || errors.name) {
      setErrors((prev) => ({ ...prev, name: validateField("name", value) }));
    }
  };

  const handleEmailChange = (value: string) => {
    setEmail(value);
    if (touched.email || errors.email) {
      setErrors((prev) => ({ ...prev, email: validateField("email", value) }));
    }
  };

  const handleBlur = (field: "name" | "email") => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const value = field === "name" ? name : email;
    setErrors((prev) => ({ ...prev, [field]: validateField(field, value) }));
  };

  const applyFile = (file: File | undefined) => {
    if (!file) {
      setSelectedFile(null);
      return;
    }
    setSelectedFile({ name: file.name, size: file.size });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    applyFile(e.target.files?.[0]);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragActive(false);
    applyFile(e.dataTransfer.files?.[0]);
  };

  const clearFile = () => {
    setSelectedFile(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    const nameError = validateField("name", name);
    const emailError = validateField("email", email);
    setTouched({ name: true, email: true });

    if (nameError || emailError) {
      setErrors({ name: nameError, email: emailError });
      return;
    }

    setErrors({});
    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 380);
  };

  const resetForm = () => {
    setSubmitted(false);
    setName("");
    setEmail("");
    setBudget("");
    setTimeframe("");
    setErrors({});
    setTouched({});
    clearFile();
  };

  const inputBaseClass =
    "brand-input h-12 w-full rounded-[12px] bg-[#f4f2ef] px-4 text-[14px] text-[#151311] placeholder:text-[#6f6962]/80 hover:bg-[#efece7] focus:bg-white";

  return (
    <AnimatePresence mode="wait">
      {submitted ? (
        <motion.div
          key="inquiry-success"
          initial={
            reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.985, y: 10 }
          }
          animate={
            reduceMotion ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }
          }
          exit={{ opacity: 0 }}
          transition={{ duration: DURATION.ui, ease: EASE_OUT }}
          role="status"
          aria-live="polite"
          className="rounded-[20px] border border-black/8 bg-[#f4f2ef] p-7 sm:p-9 space-y-6"
        >
          <div className="flex items-start justify-between gap-4">
            <motion.div
              initial={reduceMotion ? false : { scale: 0.75, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={SPRING_TACTILE}
              className="flex size-12 items-center justify-center rounded-full bg-[var(--color-brand-terracotta)] text-white shadow-[0_6px_18px_rgba(165,98,71,0.28)]"
            >
              <CheckIcon className="size-5" />
            </motion.div>

            <span className="font-label text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--color-brand-terracotta)] rounded-full bg-white px-3 py-1 border border-black/6">
              Inquiry Received
            </span>
          </div>

          <div className="space-y-2.5">
            <h3 className="font-heading text-[24px] sm:text-[26px] font-medium tracking-[-0.02em] text-[#151311]">
              Thank you{name.trim() ? `, ${name.trim().split(" ")[0]}` : ""} for
              reaching out
            </h3>
            <p className="font-body text-[15px] leading-[1.65] text-[#6f6962]">
              We have received your inquiry for{" "}
              <strong className="font-medium text-[#151311]">{service}</strong>.
              Our studio team will connect with you shortly to guide you towards
              the best solutions for your space.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 rounded-[14px] bg-white/85 border border-black/6 p-4">
            <div>
              <p className="font-label text-[11px] uppercase tracking-[0.1em] text-[#6f6962]">
                Email
              </p>
              <p className="truncate font-body text-[13.5px] font-medium text-[#151311] mt-0.5">
                {email}
              </p>
            </div>
            <div>
              <p className="font-label text-[11px] uppercase tracking-[0.1em] text-[#6f6962]">
                Budget
              </p>
              <p className="truncate font-body text-[13.5px] font-medium text-[#151311] mt-0.5">
                {budget.trim() || "To be discussed"}
              </p>
            </div>
            <div>
              <p className="font-label text-[11px] uppercase tracking-[0.1em] text-[#6f6962]">
                Timeframe
              </p>
              <p className="truncate font-body text-[13.5px] font-medium text-[#151311] mt-0.5">
                {timeframe.trim() || "Flexible"}
              </p>
            </div>
          </div>

          <motion.button
            type="button"
            whileTap={reduceMotion ? undefined : { scale: 0.985 }}
            onClick={resetForm}
            className="brand-button h-11 rounded-full px-6 text-[14px] font-medium cursor-pointer"
          >
            Send another inquiry
          </motion.button>
        </motion.div>
      ) : (
        <motion.div
          key="inquiry-form-wrap"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: DURATION.fast, ease: EASE_OUT }}
        >
          <motion.form
            noValidate
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            onSubmit={handleSubmit}
            className="space-y-6"
          >
            {/* Step 1: Service & Space Type Interactive Selector */}
            <motion.div variants={itemVariants} className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span
                  id="inq-service-label"
                  className="text-[13px] font-medium tracking-[0.005em] text-[#151311]"
                >
                  Service &amp; Space Type
                </span>
                <span className="font-label text-[11px] uppercase tracking-[0.12em] text-[#6f6962]">
                  Select one
                </span>
              </div>

              <div
                role="radiogroup"
                aria-labelledby="inq-service-label"
                className="grid grid-cols-1 sm:grid-cols-2 gap-2.5"
              >
                {SERVICE_OPTIONS.map((option) => {
                  const isSelected = service === option.value;
                  const Icon = option.Icon;

                  return (
                    <button
                      key={option.value}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      onClick={() => setService(option.value)}
                      className={`group relative flex items-start gap-3 rounded-[14px] p-3.5 text-left transition-colors duration-200 cursor-pointer border ${
                        isSelected
                          ? "border-[var(--color-brand-terracotta)]/45 text-[#151311]"
                          : "border-black/8 bg-[#f4f2ef]/55 text-[#151311] hover:bg-[#f4f2ef] hover:border-black/15"
                      }`}
                    >
                      {isSelected && (
                        <motion.span
                          layoutId="contact-service-active"
                          transition={
                            reduceMotion
                              ? { duration: 0.12 }
                              : { type: "spring", stiffness: 380, damping: 32 }
                          }
                          aria-hidden="true"
                          className="absolute inset-0 rounded-[13px] bg-[#f4f2ef] ring-1 ring-[var(--color-brand-terracotta)]/35 shadow-[0_4px_14px_rgba(165,98,71,0.08)]"
                        />
                      )}

                      <span
                        className={`relative z-10 flex size-9 shrink-0 items-center justify-center rounded-[10px] transition-colors duration-200 ${
                          isSelected
                            ? "bg-[var(--color-brand-terracotta)] text-white"
                            : "bg-white text-[var(--color-brand-terracotta)] group-hover:bg-white"
                        }`}
                      >
                        <Icon className="size-4" />
                      </span>

                      <span className="relative z-10 min-w-0 flex-1 space-y-0.5">
                        <span className="block text-[13.5px] font-medium leading-[1.3] text-[#151311]">
                          {option.shortLabel}
                        </span>
                        <span className="block text-[12px] leading-[1.4] text-[#6f6962]">
                          {option.hint}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </motion.div>

            {/* Step 2: Name + E-Mail */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-1 sm:grid-cols-2 gap-5"
            >
              <div className="space-y-1.5">
                <label
                  className="text-[13px] font-medium tracking-[0.005em] text-[#151311] flex items-center justify-between"
                  htmlFor="inq-name"
                >
                  <span>
                    Name{" "}
                    <span className="text-[var(--color-brand-terracotta)]">
                      *
                    </span>
                  </span>
                  <AnimatePresence>
                    {nameValid && (
                      <motion.span
                        initial={{ opacity: 0, scale: 0.7 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.7 }}
                        transition={{ duration: DURATION.fast }}
                        className="inline-flex items-center gap-1 text-[11.5px] font-medium text-[#3e7b57]"
                      >
                        <CheckIcon className="size-3" />
                      </motion.span>
                    )}
                  </AnimatePresence>
                </label>
                <input
                  id="inq-name"
                  type="text"
                  required
                  autoComplete="name"
                  value={name}
                  onChange={(e) => handleNameChange(e.target.value)}
                  onBlur={() => handleBlur("name")}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "inq-name-error" : undefined}
                  placeholder="Your full name"
                  className={`${inputBaseClass} ${
                    errors.name ? "border-[var(--bp-coral)] bg-white" : ""
                  }`}
                />
                <AnimatePresence initial={false}>
                  {errors.name && (
                    <motion.p
                      id="inq-name-error"
                      role="alert"
                      initial={
                        reduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }
                      }
                      animate={
                        reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }
                      }
                      exit={{ opacity: 0 }}
                      transition={{ duration: DURATION.fast, ease: EASE_OUT }}
                      className="text-[12.5px] text-[var(--bp-coral)] pt-0.5"
                    >
                      {errors.name}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>

              <div className="space-y-1.5">
                <label
                  className="text-[13px] font-medium tracking-[0.005em] text-[#151311] flex items-center justify-between"
                  htmlFor="inq-email"
                >
                  <span>
                    E-Mail{" "}
                    <span className="text-[var(--color-brand-terracotta)]">
                      *
                    </span>
                  </span>
                  <AnimatePresence>
                    {emailValid && (
                      <motion.span
                        initial={{ opacity: 0, scale: 0.7 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.7 }}
                        transition={{ duration: DURATION.fast }}
                        className="inline-flex items-center gap-1 text-[11.5px] font-medium text-[#3e7b57]"
                      >
                        <CheckIcon className="size-3" />
                      </motion.span>
                    )}
                  </AnimatePresence>
                </label>
                <input
                  id="inq-email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => handleEmailChange(e.target.value)}
                  onBlur={() => handleBlur("email")}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={
                    errors.email ? "inq-email-error" : undefined
                  }
                  placeholder="you@example.com"
                  className={`${inputBaseClass} ${
                    errors.email ? "border-[var(--bp-coral)] bg-white" : ""
                  }`}
                />
                <AnimatePresence initial={false}>
                  {errors.email && (
                    <motion.p
                      id="inq-email-error"
                      role="alert"
                      initial={
                        reduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }
                      }
                      animate={
                        reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }
                      }
                      exit={{ opacity: 0 }}
                      transition={{ duration: DURATION.fast, ease: EASE_OUT }}
                      className="text-[12.5px] text-[var(--bp-coral)] pt-0.5"
                    >
                      {errors.email}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>

            {/* Step 3: Budget + Timeframe */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-1 sm:grid-cols-2 gap-5"
            >
              <div className="space-y-1.5">
                <label
                  className="text-[13px] font-medium tracking-[0.005em] text-[#151311] block"
                  htmlFor="inq-budget"
                >
                  Construction Budget
                </label>
                <input
                  id="inq-budget"
                  type="text"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  placeholder="Approximate project budget"
                  className={inputBaseClass}
                />
              </div>

              <div className="space-y-1.5">
                <label
                  className="text-[13px] font-medium tracking-[0.005em] text-[#151311] block"
                  htmlFor="inq-timeframe"
                >
                  Completion Timeframe
                </label>
                <input
                  id="inq-timeframe"
                  type="text"
                  value={timeframe}
                  onChange={(e) => setTimeframe(e.target.value)}
                  placeholder="e.g. 2–3 months"
                  className={inputBaseClass}
                />
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {TIMEFRAME_PRESETS.map((preset) => {
                    const active = timeframe === preset;
                    return (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setTimeframe(active ? "" : preset)}
                        className={`rounded-full px-2.5 py-1 text-[11.5px] font-medium transition-colors duration-150 cursor-pointer border ${
                          active
                            ? "border-[var(--color-brand-terracotta)] bg-[var(--color-brand-terracotta)] text-white"
                            : "border-black/8 bg-[#f4f2ef]/75 text-[#6f6962] hover:bg-[#ece6de] hover:text-[#151311]"
                        }`}
                      >
                        {preset}
                      </button>
                    );
                  })}
                </div>
              </div>
            </motion.div>

            {/* Step 4: Image Uploads */}
            <motion.div variants={itemVariants} className="space-y-2">
              <label
                className="text-[13px] font-medium tracking-[0.005em] text-[#151311] block"
                htmlFor="inq-file"
              >
                Image Uploads
              </label>

              <motion.div
                animate={
                  reduceMotion ? undefined : { scale: dragActive ? 1.01 : 1 }
                }
                transition={{ duration: DURATION.fast, ease: EASE_OUT }}
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragActive(true);
                }}
                onDragLeave={() => setDragActive(false)}
                onDrop={handleDrop}
                className={`group rounded-[16px] border border-dashed p-4 sm:p-5 transition-colors duration-200 ${
                  dragActive
                    ? "border-[var(--color-brand-terracotta)] bg-[#f4f2ef]"
                    : "border-black/15 bg-[#f4f2ef]/55 hover:border-black/25 hover:bg-[#f4f2ef]"
                }`}
              >
                <input
                  ref={fileInputRef}
                  id="inq-file"
                  type="file"
                  accept="image/*,.pdf"
                  onChange={handleFileChange}
                  className="hidden"
                />

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3.5">
                  <div className="flex items-start sm:items-center gap-3">
                    <span
                      className={`flex size-10 shrink-0 items-center justify-center rounded-full bg-white text-[var(--color-brand-terracotta)] shadow-[0_1px_4px_rgba(21,19,17,0.06)] transition-transform duration-300 ${
                        dragActive
                          ? "-translate-y-0.5 scale-105"
                          : "group-hover:-translate-y-0.5"
                      }`}
                    >
                      <UploadIcon className="size-4" />
                    </span>
                    <div className="space-y-0.5">
                      <p className="text-[13.5px] font-medium text-[#151311]">
                        Architectural plans or reference photos
                      </p>
                      <p className="text-[12.5px] text-[#6f6962]">
                        If you have architectural plans or photos, please upload
                        them here.
                      </p>
                    </div>
                  </div>

                  <motion.button
                    type="button"
                    whileTap={reduceMotion ? undefined : { scale: 0.97 }}
                    onClick={() => fileInputRef.current?.click()}
                    className="brand-button-secondary h-9 rounded-full bg-white/90 px-4 text-[13px] font-medium shrink-0 self-start sm:self-auto cursor-pointer"
                  >
                    Choose File
                  </motion.button>
                </div>

                <AnimatePresence initial={false}>
                  {selectedFile && (
                    <motion.div
                      initial={
                        reduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }
                      }
                      animate={
                        reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }
                      }
                      exit={
                        reduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }
                      }
                      transition={SPRING_TACTILE}
                      className="mt-3.5 flex items-center justify-between gap-3 rounded-[10px] bg-white px-3.5 py-2.5 text-[13px] border border-black/8"
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <PaperclipIcon className="size-3.5 text-[var(--color-brand-terracotta)] shrink-0" />
                        <span className="truncate font-medium text-[#151311]">
                          {selectedFile.name}
                        </span>
                        <span className="text-[12px] text-[#6f6962] shrink-0">
                          ({formatFileSize(selectedFile.size)})
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={clearFile}
                        aria-label="Delete uploaded file"
                        className="inline-flex items-center gap-1 text-[12px] text-[#6f6962] hover:text-[var(--bp-coral)] transition-colors shrink-0 cursor-pointer"
                      >
                        <CloseIcon className="size-3" />
                        <span>Remove</span>
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </motion.div>

            {/* Submit */}
            <motion.div
              variants={itemVariants}
              className="pt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-t border-black/8"
            >
              <p className="text-[12.5px] text-[#6f6962]">
                Required fields are marked with{" "}
                <span className="text-[var(--color-brand-terracotta)]">*</span>
              </p>

              <motion.button
                type="submit"
                disabled={submitting}
                whileTap={reduceMotion ? undefined : { scale: 0.985 }}
                className="brand-button group h-12 rounded-full px-8 text-[14px] font-medium inline-flex items-center justify-center gap-2.5 cursor-pointer disabled:opacity-70 w-full sm:w-auto"
              >
                {submitting ? (
                  <>
                    <LoadingSpinner size="sm" light />
                    <span>Sending Inquiry</span>
                  </>
                ) : (
                  <>
                    <span>Send Inquiry</span>
                    <ArrowRightIcon className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
                  </>
                )}
              </motion.button>
            </motion.div>
          </motion.form>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
