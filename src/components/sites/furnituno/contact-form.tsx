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
  EASE_EDITORIAL,
  EASE_OUT,
  SPRING_TACTILE,
  createStaggerContainerVariants,
  createStaggerItemVariants,
} from "@/components/animations/motion-tokens";
import { LoadingSpinner } from "@/components/animations/loading-spinner";

type InquiryMode = "project" | "visit";

type FormErrors = {
  name?: string;
  email?: string;
};

type UploadedFileItem = {
  name: string;
  size: number;
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const MODE_OPTIONS: ReadonlyArray<{
  id: InquiryMode;
  label: string;
  eyebrow: string;
}> = [
  { id: "project", label: "Project Brief", eyebrow: "01" },
  { id: "visit", label: "Studio Visit", eyebrow: "02" },
];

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

const BUDGET_PRESETS = [
  "Below ₹5L",
  "₹5–15L",
  "₹15–35L",
  "₹35L+",
  "Flexible",
] as const;

const TIMEFRAME_PRESETS = [
  "1–2 months",
  "2–3 months",
  "3–6 months",
  "Flexible",
] as const;

const VISIT_SLOTS = [
  "Morning · 10:30 – 13:00",
  "Afternoon · 14:00 – 16:30",
  "Late Afternoon · 16:30 – 19:00",
] as const;

const MAX_FILES = 5;
const MAX_FILE_BYTES = 10 * 1024 * 1024;
const ACCEPTED_MIME_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "application/pdf",
]);

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function ContactInquiryForm() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const reduceMotion = useReducedMotion();

  const [mode, setMode] = useState<InquiryMode>("project");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState<string>(SERVICE_OPTIONS[0].value);
  const [budget, setBudget] = useState("");
  const [timeframe, setTimeframe] = useState("");
  const [visitDate, setVisitDate] = useState("");
  const [visitSlot, setVisitSlot] = useState<string>(VISIT_SLOTS[0]);
  const [notes, setNotes] = useState("");
  const [files, setFiles] = useState<UploadedFileItem[]>([]);
  const [fileNotice, setFileNotice] = useState<string | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<{ name?: boolean; email?: boolean }>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const shuttleSpring = reduceMotion
    ? { duration: 0.12 }
    : { type: "spring" as const, stiffness: 360, damping: 32 };

  const containerVariants = createStaggerContainerVariants(
    reduceMotion,
    0.04,
    0.02
  );
  const itemVariants = createStaggerItemVariants(reduceMotion, 10);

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

  const addFiles = (incoming: FileList | null) => {
    if (!incoming || incoming.length === 0) return;

    let skippedMessage: string | null = null;
    const validCandidates: UploadedFileItem[] = [];

    Array.from(incoming).forEach((file) => {
      const isAllowedType =
        ACCEPTED_MIME_TYPES.has(file.type) ||
        /\.(jpe?g|png|webp|pdf)$/i.test(file.name);

      if (!isAllowedType) {
        skippedMessage = "Only JPG, PNG, WEBP, or PDF files are accepted.";
        return;
      }

      if (file.size > MAX_FILE_BYTES) {
        skippedMessage = "Each file must be 10 MB or smaller.";
        return;
      }

      validCandidates.push({ name: file.name, size: file.size });
    });

    setFiles((prev) => {
      const merged = [...prev];
      for (const candidate of validCandidates) {
        if (merged.length >= MAX_FILES) {
          skippedMessage = `Maximum ${MAX_FILES} reference files allowed.`;
          break;
        }
        const duplicate = merged.some(
          (item) => item.name === candidate.name && item.size === candidate.size
        );
        if (!duplicate) {
          merged.push(candidate);
        }
      }
      return merged;
    });

    setFileNotice(skippedMessage);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    addFiles(e.target.files);
    e.target.value = "";
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragActive(false);
    addFiles(e.dataTransfer.files);
  };

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
    setFileNotice(null);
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
    }, 360);
  };

  const resetForm = () => {
    setSubmitted(false);
    setName("");
    setEmail("");
    setPhone("");
    setBudget("");
    setTimeframe("");
    setVisitDate("");
    setVisitSlot(VISIT_SLOTS[0]);
    setNotes("");
    setFiles([]);
    setFileNotice(null);
    setErrors({});
    setTouched({});
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const inputBaseClass =
    "brand-input h-12 w-full rounded-[12px] bg-white dark:bg-[#24201c] px-4 font-body text-[14.5px] text-[#151311] dark:text-[#f4efe8] placeholder:text-[#6f6962]/70 dark:placeholder:text-[#a89f95]/75 border border-black/[0.08] dark:border-white/10 hover:border-black/20 dark:hover:border-white/20";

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
          className="rounded-[20px] border border-black/8 dark:border-white/10 bg-white dark:bg-[#24201c] p-7 sm:p-9 space-y-6"
        >
          <div className="flex items-start justify-between gap-4">
            <motion.div
              initial={reduceMotion ? false : { scale: 0.75, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={SPRING_TACTILE}
              className="flex size-12 items-center justify-center rounded-full bg-[var(--color-brand-terracotta)] text-white shadow-[0_8px_22px_rgba(165,98,71,0.26)]"
            >
              <CheckIcon className="size-5" />
            </motion.div>

            <span className="font-label text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--color-brand-terracotta)] rounded-full bg-[#f4f2ef] dark:bg-[#1d1a17] px-3.5 py-1.5">
              {mode === "visit" ? "Visit Requested" : "Inquiry Received"}
            </span>
          </div>

          <div className="space-y-2.5">
            <h3 className="font-heading text-[26px] sm:text-[30px] font-normal leading-[1.15] tracking-[-0.025em] text-[#151311] dark:text-[#f4efe8]">
              Thank you{name.trim() ? `, ${name.trim().split(" ")[0]}` : ""} for
              reaching out.
            </h3>
            <p className="font-body text-[15px] leading-[1.68] text-[#6f6962] dark:text-[#a89f95]">
              {mode === "visit" ? (
                <>
                  We have noted your studio visit request for{" "}
                  <strong className="font-medium text-[#151311] dark:text-[#f4efe8]">
                    {service}
                  </strong>
                  . Our Anand atelier team will confirm your appointment shortly.
                </>
              ) : (
                <>
                  We have received your project brief for{" "}
                  <strong className="font-medium text-[#151311] dark:text-[#f4efe8]">
                    {service}
                  </strong>
                  . Our studio team will connect within 24 hours with tailored
                  guidance.
                </>
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 rounded-[16px] bg-[#f4f2ef] dark:bg-[#1d1a17] border border-black/[0.06] dark:border-white/[0.08] p-4">
            <div>
              <p className="font-label text-[11px] uppercase tracking-[0.12em] text-[#6f6962] dark:text-[#a89f95]">
                Email
              </p>
              <p className="truncate font-body text-[14px] font-medium text-[#151311] dark:text-[#f4efe8] mt-0.5">
                {email}
              </p>
            </div>
            <div>
              <p className="font-label text-[11px] uppercase tracking-[0.12em] text-[#6f6962] dark:text-[#a89f95]">
                {mode === "visit" ? "Preferred Date" : "Budget"}
              </p>
              <p className="truncate font-body text-[14px] font-medium text-[#151311] dark:text-[#f4efe8] mt-0.5">
                {mode === "visit"
                  ? visitDate || "Flexible"
                  : budget.trim() || "To be discussed"}
              </p>
            </div>
            <div>
              <p className="font-label text-[11px] uppercase tracking-[0.12em] text-[#6f6962] dark:text-[#a89f95]">
                {mode === "visit" ? "Session" : "Timeframe"}
              </p>
              <p className="truncate font-body text-[14px] font-medium text-[#151311] dark:text-[#f4efe8] mt-0.5">
                {mode === "visit" ? visitSlot : timeframe.trim() || "Flexible"}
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
          className="space-y-7"
        >
          {/* Mode Shuttle Bar */}
          <div
            role="tablist"
            aria-label="Inquiry mode"
            className="inline-flex w-full sm:w-auto rounded-full border border-black/[0.08] dark:border-white/10 bg-white dark:bg-[#24201c] p-1"
          >
            {MODE_OPTIONS.map((tab) => {
              const active = mode === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setMode(tab.id)}
                  className={`relative flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-[13px] font-medium transition-colors duration-200 cursor-pointer ${
                    active ? "text-white" : "text-[#6f6962] dark:text-[#a89f95] hover:text-[#151311] dark:hover:text-[#f4efe8]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="contact-intent-shuttle"
                      transition={shuttleSpring}
                      aria-hidden="true"
                      className="absolute inset-0 rounded-full bg-[#2e2824] dark:bg-[var(--color-brand-terracotta)]"
                    />
                  )}
                  <span
                    className={`relative z-10 font-label text-[10.5px] tracking-[0.12em] ${
                      active ? "text-[#939E80] dark:text-white/85" : "text-[#6f6962]/75 dark:text-[#a89f95]/75"
                    }`}
                  >
                    {tab.eyebrow}
                  </span>
                  <span className="relative z-10 font-body">{tab.label}</span>
                </button>
              );
            })}
          </div>

          <motion.form
            noValidate
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            onSubmit={handleSubmit}
            className="space-y-7"
          >
            {/* Step 1: Service Selector with Shuttle Highlight */}
            <motion.div variants={itemVariants} className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span
                  id="inq-service-label"
                  className="font-label text-[11.5px] font-medium uppercase tracking-[0.14em] text-[#151311] dark:text-[#f4efe8]"
                >
                  Service &amp; Space Type
                </span>
                <span className="font-label text-[11px] uppercase tracking-[0.12em] text-[#6f6962] dark:text-[#a89f95]">
                  Select one
                </span>
              </div>

              <div
                role="radiogroup"
                aria-labelledby="inq-service-label"
                className="grid grid-cols-1 sm:grid-cols-2 gap-3"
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
                      className={`group relative flex items-start gap-3.5 rounded-[16px] p-4 text-left transition-colors duration-200 cursor-pointer border ${
                        isSelected
                          ? "border-transparent text-[#151311] dark:text-[#f4efe8]"
                          : "border-black/[0.08] dark:border-white/10 bg-white/60 dark:bg-[#24201c]/65 text-[#151311] dark:text-[#f4efe8] hover:bg-white dark:hover:bg-[#24201c] hover:border-black/15 dark:hover:border-white/20"
                      }`}
                    >
                      {isSelected && (
                        <motion.span
                          layoutId="contact-service-shuttle"
                          transition={shuttleSpring}
                          aria-hidden="true"
                          className="absolute inset-0 rounded-[15px] bg-white dark:bg-[#24201c] ring-1 ring-[var(--color-brand-terracotta)]/45 shadow-[0_8px_24px_rgba(21,19,17,0.06)] dark:shadow-[0_8px_24px_rgba(0,0,0,0.35)]"
                        />
                      )}

                      <span
                        className={`relative z-10 flex size-10 shrink-0 items-center justify-center rounded-[12px] transition-colors duration-200 ${
                          isSelected
                            ? "bg-[var(--color-brand-terracotta)] text-white"
                            : "bg-[#f4f2ef] dark:bg-[#1d1a17] text-[var(--color-brand-terracotta)] group-hover:bg-[#ece6de] dark:group-hover:bg-[#2d2823]"
                        }`}
                      >
                        <Icon className="size-[18px]" />
                      </span>

                      <span className="relative z-10 min-w-0 flex-1 space-y-1">
                        <span className="block font-heading text-[15px] font-medium leading-[1.25] tracking-[-0.01em] text-[#151311] dark:text-[#f4efe8]">
                          {option.shortLabel}
                        </span>
                        <span className="block font-body text-[12.5px] leading-[1.45] text-[#6f6962] dark:text-[#a89f95]">
                          {option.hint}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </motion.div>

            {/* Step 2: Name + E-Mail + Optional Phone */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              <div className="space-y-1.5">
                <label
                  className="font-label text-[11.5px] font-medium uppercase tracking-[0.12em] text-[#151311] dark:text-[#f4efe8] flex items-center justify-between"
                  htmlFor="inq-name"
                >
                  <span>
                    Full Name{" "}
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
                        className="inline-flex items-center gap-1 text-[11px] font-medium text-[#3e7b57] normal-case tracking-normal"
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
                    errors.name ? "border-[var(--bp-coral)]" : ""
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
                  className="font-label text-[11.5px] font-medium uppercase tracking-[0.12em] text-[#151311] dark:text-[#f4efe8] flex items-center justify-between"
                  htmlFor="inq-email"
                >
                  <span>
                    Email Address{" "}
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
                        className="inline-flex items-center gap-1 text-[11px] font-medium text-[#3e7b57] normal-case tracking-normal"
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
                    errors.email ? "border-[var(--bp-coral)]" : ""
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

            {/* Step 3: Mode-specific scope details */}
            <AnimatePresence mode="wait" initial={false}>
              {mode === "project" ? (
                <motion.div
                  key="scope-project"
                  initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                  transition={{ duration: DURATION.ui, ease: EASE_EDITORIAL }}
                  className="grid grid-cols-1 sm:grid-cols-2 gap-5"
                >
                  <div className="space-y-2">
                    <label
                      className="font-label text-[11.5px] font-medium uppercase tracking-[0.12em] text-[#151311] dark:text-[#f4efe8] block"
                      htmlFor="inq-budget"
                    >
                      Project Budget
                    </label>
                    <input
                      id="inq-budget"
                      type="text"
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      placeholder="Approximate budget or pick below"
                      className={inputBaseClass}
                    />
                    <div className="flex flex-wrap gap-1.5 pt-0.5">
                      {BUDGET_PRESETS.map((preset) => {
                        const active = budget === preset;
                        return (
                          <button
                            key={preset}
                            type="button"
                            onClick={() => setBudget(active ? "" : preset)}
                            className={`relative rounded-full px-3 py-1 text-[11.5px] font-medium transition-colors duration-150 cursor-pointer border ${
                              active
                                ? "border-transparent text-white"
                                : "border-black/[0.08] dark:border-white/10 bg-white/75 dark:bg-[#24201c] text-[#6f6962] dark:text-[#a89f95] hover:bg-white dark:hover:bg-[#2d2823] hover:text-[#151311] dark:hover:text-[#f4efe8]"
                            }`}
                          >
                            {active && (
                              <motion.span
                                layoutId="contact-budget-shuttle"
                                transition={shuttleSpring}
                                aria-hidden="true"
                                className="absolute inset-0 rounded-full bg-[var(--color-brand-terracotta)]"
                              />
                            )}
                            <span className="relative z-10">{preset}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label
                      className="font-label text-[11.5px] font-medium uppercase tracking-[0.12em] text-[#151311] dark:text-[#f4efe8] block"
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
                    <div className="flex flex-wrap gap-1.5 pt-0.5">
                      {TIMEFRAME_PRESETS.map((preset) => {
                        const active = timeframe === preset;
                        return (
                          <button
                            key={preset}
                            type="button"
                            onClick={() => setTimeframe(active ? "" : preset)}
                            className={`relative rounded-full px-3 py-1 text-[11.5px] font-medium transition-colors duration-150 cursor-pointer border ${
                              active
                                ? "border-transparent text-white"
                                : "border-black/[0.08] dark:border-white/10 bg-white/75 dark:bg-[#24201c] text-[#6f6962] dark:text-[#a89f95] hover:bg-white dark:hover:bg-[#2d2823] hover:text-[#151311] dark:hover:text-[#f4efe8]"
                            }`}
                          >
                            {active && (
                              <motion.span
                                layoutId="contact-timeframe-shuttle"
                                transition={shuttleSpring}
                                aria-hidden="true"
                                className="absolute inset-0 rounded-full bg-[var(--color-brand-terracotta)]"
                              />
                            )}
                            <span className="relative z-10">{preset}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="scope-visit"
                  initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                  transition={{ duration: DURATION.ui, ease: EASE_EDITORIAL }}
                  className="grid grid-cols-1 sm:grid-cols-2 gap-5"
                >
                  <div className="space-y-1.5">
                    <label
                      className="font-label text-[11.5px] font-medium uppercase tracking-[0.12em] text-[#151311] dark:text-[#f4efe8] block"
                      htmlFor="inq-visit-date"
                    >
                      Preferred Date
                    </label>
                    <input
                      id="inq-visit-date"
                      type="date"
                      value={visitDate}
                      onChange={(e) => setVisitDate(e.target.value)}
                      className={inputBaseClass}
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      className="font-label text-[11.5px] font-medium uppercase tracking-[0.12em] text-[#151311] dark:text-[#f4efe8] block"
                      htmlFor="inq-phone"
                    >
                      Phone / WhatsApp
                    </label>
                    <input
                      id="inq-phone"
                      type="tel"
                      autoComplete="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 94090 40767"
                      className={inputBaseClass}
                    />
                  </div>

                  <div className="sm:col-span-2 space-y-2">
                    <span className="font-label text-[11.5px] font-medium uppercase tracking-[0.12em] text-[#151311] dark:text-[#f4efe8] block">
                      Preferred Studio Window
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {VISIT_SLOTS.map((slot) => {
                        const active = visitSlot === slot;
                        return (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setVisitSlot(slot)}
                            className={`relative rounded-full px-3.5 py-1.5 text-[12px] font-medium transition-colors duration-150 cursor-pointer border ${
                              active
                                ? "border-transparent text-white"
                                : "border-black/[0.08] dark:border-white/10 bg-white/75 dark:bg-[#24201c] text-[#6f6962] dark:text-[#a89f95] hover:bg-white dark:hover:bg-[#2d2823] hover:text-[#151311] dark:hover:text-[#f4efe8]"
                            }`}
                          >
                            {active && (
                              <motion.span
                                layoutId="contact-slot-shuttle"
                                transition={shuttleSpring}
                                aria-hidden="true"
                                className="absolute inset-0 rounded-full bg-[var(--color-brand-terracotta)]"
                              />
                            )}
                            <span className="relative z-10">{slot}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Step 4: Project Notes */}
            <motion.div variants={itemVariants} className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <label
                  className="font-label text-[11.5px] font-medium uppercase tracking-[0.12em] text-[#151311] dark:text-[#f4efe8]"
                  htmlFor="inq-notes"
                >
                  Space &amp; Design Notes
                </label>
                <span className="font-label text-[11px] uppercase tracking-[0.1em] text-[#6f6962] dark:text-[#a89f95]">
                  Optional
                </span>
              </div>
              <textarea
                id="inq-notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder={
                  mode === "visit"
                    ? "Tell us which collections, finishes, or room dimensions you'd like to explore during your visit."
                    : "Tell us about your room, desired finishes, dimensions, or architectural style."
                }
                className="brand-input w-full resize-y rounded-[14px] border border-black/[0.08] dark:border-white/10 bg-white dark:bg-[#24201c] px-4 py-3 font-body text-[14.5px] leading-[1.6] text-[#151311] dark:text-[#f4efe8] placeholder:text-[#6f6962]/70 dark:placeholder:text-[#a89f95]/75 hover:border-black/20 dark:hover:border-white/20"
              />
            </motion.div>

            {/* Step 5: Reference Plans / Images */}
            <motion.div variants={itemVariants} className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <label
                  className="font-label text-[11.5px] font-medium uppercase tracking-[0.12em] text-[#151311] dark:text-[#f4efe8]"
                  htmlFor="inq-file"
                >
                  Plans &amp; Reference Photos
                </label>
                <span className="font-label text-[11px] uppercase tracking-[0.1em] text-[#6f6962] dark:text-[#a89f95]">
                  Up to 5 files · 10 MB max
                </span>
              </div>

              <motion.div
                animate={
                  reduceMotion ? undefined : { scale: dragActive ? 1.008 : 1 }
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
                    ? "border-[var(--color-brand-terracotta)] bg-white dark:bg-[#24201c]"
                    : "border-black/15 dark:border-white/15 bg-white/65 dark:bg-[#24201c]/70 hover:border-black/25 dark:hover:border-white/25 hover:bg-white dark:hover:bg-[#24201c]"
                }`}
              >
                <input
                  ref={fileInputRef}
                  id="inq-file"
                  type="file"
                  multiple
                  accept=".jpg,.jpeg,.png,.webp,.pdf"
                  onChange={handleFileChange}
                  className="hidden"
                />

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3.5">
                  <div className="flex items-start sm:items-center gap-3">
                    <span
                      className={`flex size-10 shrink-0 items-center justify-center rounded-full bg-[#f4f2ef] dark:bg-[#1d1a17] text-[var(--color-brand-terracotta)] transition-transform duration-300 ${
                        dragActive
                          ? "-translate-y-0.5 scale-105"
                          : "group-hover:-translate-y-0.5"
                      }`}
                    >
                      <UploadIcon className="size-4" />
                    </span>
                    <div className="space-y-0.5">
                      <p className="font-body text-[14px] font-medium text-[#151311] dark:text-[#f4efe8]">
                        Drop floor plans, elevations, or moodboard images
                      </p>
                      <p className="font-body text-[12.5px] text-[#6f6962] dark:text-[#a89f95]">
                        JPG, PNG, WEBP, or PDF accepted.
                      </p>
                    </div>
                  </div>

                  <motion.button
                    type="button"
                    whileTap={reduceMotion ? undefined : { scale: 0.97 }}
                    onClick={() => fileInputRef.current?.click()}
                    className="brand-button-secondary h-9 rounded-full bg-white dark:bg-[#1d1a17] px-4 text-[13px] font-medium shrink-0 self-start sm:self-auto cursor-pointer"
                  >
                    Browse Files
                  </motion.button>
                </div>

                {fileNotice && (
                  <p className="mt-2.5 text-[12.5px] text-[var(--bp-coral)]">
                    {fileNotice}
                  </p>
                )}

                <AnimatePresence initial={false}>
                  {files.length > 0 && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: DURATION.ui, ease: EASE_OUT }}
                      className="mt-3.5 space-y-2 overflow-hidden"
                    >
                      {files.map((item, index) => (
                        <div
                          key={`${item.name}-${item.size}`}
                          className="flex items-center justify-between gap-3 rounded-[10px] bg-[#f4f2ef] dark:bg-[#1d1a17] px-3.5 py-2.5 text-[13px] border border-black/[0.06] dark:border-white/[0.08]"
                        >
                          <div className="flex items-center gap-2 min-w-0">
                            <PaperclipIcon className="size-3.5 text-[var(--color-brand-terracotta)] shrink-0" />
                            <span className="truncate font-medium text-[#151311] dark:text-[#f4efe8]">
                              {item.name}
                            </span>
                            <span className="text-[12px] text-[#6f6962] dark:text-[#a89f95] shrink-0">
                              ({formatFileSize(item.size)})
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeFile(index)}
                            aria-label={`Remove ${item.name}`}
                            className="inline-flex items-center gap-1 text-[12px] text-[#6f6962] dark:text-[#a89f95] hover:text-[var(--bp-coral)] transition-colors shrink-0 cursor-pointer"
                          >
                            <CloseIcon className="size-3" />
                            <span>Remove</span>
                          </button>
                        </div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </motion.div>

            {/* Submit */}
            <motion.div
              variants={itemVariants}
              className="pt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-t border-black/10 dark:border-white/10"
            >
              <p className="font-body text-[12.5px] text-[#6f6962] dark:text-[#a89f95]">
                Required fields are marked with{" "}
                <span className="text-[var(--color-brand-terracotta)]">*</span>{" "}
                · Response within 24 hours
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
                    <span>
                      {mode === "visit"
                        ? "Request Studio Visit"
                        : "Send Inquiry"}
                    </span>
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
