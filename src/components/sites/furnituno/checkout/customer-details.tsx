"use client";

import React from "react";
import { BlurRevealHeading } from "@/components/animations/BlurRevealHeading";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { CheckIcon } from "@/components/icons";
import { DURATION, EASE_OUT } from "@/components/animations/motion-tokens";
import {
  COORDINATION_OPTIONS,
  type CoordinationPreference,
  type CustomerFieldName,
} from "@/lib/validations/checkout-schema";

export interface CustomerFormValues {
  fullName: string;
  email: string;
  phone: string;
  projectName: string;
  projectLocation: string;
  coordinationPreference: CoordinationPreference;
}

export type CustomerFormErrors = Partial<Record<CustomerFieldName, string>>;
export type CustomerFormTouched = Partial<Record<CustomerFieldName, boolean>>;

interface CustomerDetailsProps {
  values: CustomerFormValues;
  errors: CustomerFormErrors;
  touched: CustomerFormTouched;
  disabled?: boolean;
  onFieldChange: (field: CustomerFieldName, value: string) => void;
  onFieldBlur: (field: CustomerFieldName) => void;
}

function getInputClassName(options: {
  hasError: boolean;
  isFilled: boolean;
}): string {
  const base =
    "h-12 w-full rounded-[12px] px-4 text-[16px] sm:text-[14px] text-[#292624] dark:text-[#f4efe8] placeholder:text-[#81766C]/75 dark:placeholder:text-[#a89f95]/75 transition-[background-color,border-color,box-shadow] duration-200 focus:outline-none focus:bg-white dark:focus:bg-[#1d1a17] focus:border-[#A96749] dark:focus:border-[#b87356] focus:ring-[3px] focus:ring-[#A96749]/15 dark:focus:ring-[#b87356]/25 disabled:opacity-60 disabled:cursor-not-allowed border";

  if (options.hasError) {
    return `${base} bg-white dark:bg-[#1d1a17] border-[#c2584b] dark:border-[#df7467]`;
  }
  if (options.isFilled) {
    return `${base} bg-white dark:bg-[#1d1a17] border-[#292624]/16 dark:border-white/15 hover:border-[#292624]/25 dark:hover:border-white/25`;
  }
  return `${base} bg-[#F8F5EF] dark:bg-[#24201c] border-[#292624]/10 dark:border-white/10 hover:bg-[#EFE9DF]/75 dark:hover:bg-[#2d2823]`;
}

function FieldStatusCheck({ visible }: { visible: boolean }) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.span
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.7 }}
          transition={{ duration: DURATION.fast }}
          aria-hidden="true"
          className="inline-flex items-center gap-1 text-[11.5px] font-medium text-[#3e7b57]"
        >
          <CheckIcon className="size-3" />
        </motion.span>
      )}
    </AnimatePresence>
  );
}

function FieldError({
  id,
  message,
  reduceMotion,
}: {
  id: string;
  message?: string;
  reduceMotion: boolean | null;
}) {
  return (
    <AnimatePresence initial={false}>
      {message && (
        <motion.p
          id={id}
          initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
          animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: DURATION.fast, ease: EASE_OUT }}
          className="text-[12.5px] text-[#c2584b] pt-0.5"
        >
          {message}
        </motion.p>
      )}
    </AnimatePresence>
  );
}

export function CustomerDetails({
  values,
  errors,
  touched,
  disabled = false,
  onFieldChange,
  onFieldBlur,
}: CustomerDetailsProps) {
  const reduceMotion = useReducedMotion();

  const isFieldValid = (field: CustomerFieldName, minLen = 1) =>
    Boolean(touched[field]) &&
    !errors[field] &&
    values[field].trim().length >= minLen;

  return (
    <div className="space-y-9">
      {/* 01 Contact */}
      <section aria-labelledby="checkout-sec-contact" className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2 pb-1">
          <BlurRevealHeading
            as="h2"
            id="checkout-sec-contact"
            tier="section"
            className="font-heading text-[21px] sm:text-[22px] font-normal text-[#292624] dark:text-[#f4efe8]"
          >
            <span className="font-label text-[13px] font-medium text-[#A96749] mr-2.5">
              01
            </span>
            Contact
          </BlurRevealHeading>
          <span className="text-[12px] text-[#81766C] dark:text-[#a89f95]">
            Required fields marked with{" "}
            <span className="text-[#A96749]">*</span>
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
          <div className="space-y-1.5">
            <label
              htmlFor="checkout-email"
              className="text-[13px] font-medium tracking-[0.005em] text-[#292624] dark:text-[#f4efe8] flex items-center justify-between"
            >
              <span>
                Email address{" "}
                <span aria-hidden="true" className="text-[#A96749]">
                  *
                </span>
              </span>
              <FieldStatusCheck visible={isFieldValid("email", 5)} />
            </label>
            <input
              id="checkout-email"
              name="email"
              type="email"
              required
              disabled={disabled}
              autoComplete="email"
              autoCorrect="off"
              autoCapitalize="none"
              spellCheck={false}
              enterKeyHint="next"
              value={values.email}
              onChange={(e) => onFieldChange("email", e.target.value)}
              onBlur={() => onFieldBlur("email")}
              aria-invalid={errors.email ? "true" : "false"}
              aria-describedby={errors.email ? "checkout-email-error" : undefined}
              placeholder="you@example.com"
              className={getInputClassName({
                hasError: Boolean(errors.email),
                isFilled: values.email.trim().length > 0,
              })}
            />
            <FieldError
              id="checkout-email-error"
              message={errors.email}
              reduceMotion={reduceMotion}
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="checkout-phone"
              className="text-[13px] font-medium tracking-[0.005em] text-[#292624] dark:text-[#f4efe8] flex items-center justify-between"
            >
              <span>
                Phone / WhatsApp{" "}
                <span aria-hidden="true" className="text-[#A96749]">
                  *
                </span>
              </span>
              <FieldStatusCheck visible={isFieldValid("phone", 7)} />
            </label>
            <input
              id="checkout-phone"
              name="phone"
              type="tel"
              inputMode="tel"
              required
              disabled={disabled}
              autoComplete="tel"
              enterKeyHint="next"
              value={values.phone}
              onChange={(e) => onFieldChange("phone", e.target.value)}
              onBlur={() => onFieldBlur("phone")}
              aria-invalid={errors.phone ? "true" : "false"}
              aria-describedby={errors.phone ? "checkout-phone-error" : undefined}
              placeholder="+91 94090 40767"
              className={getInputClassName({
                hasError: Boolean(errors.phone),
                isFilled: values.phone.trim().length > 0,
              })}
            />
            <FieldError
              id="checkout-phone-error"
              message={errors.phone}
              reduceMotion={reduceMotion}
            />
          </div>
        </div>
      </section>

      {/* 02 Project & Location */}
      <section aria-labelledby="checkout-sec-project" className="space-y-4">
        <BlurRevealHeading
          as="h2"
          id="checkout-sec-project"
          tier="section"
          className="font-heading text-[21px] sm:text-[22px] font-normal text-[#292624] dark:text-[#f4efe8]"
        >
          <span className="font-label text-[13px] font-medium text-[#A96749] mr-2.5">
            02
          </span>
          Project &amp; Location
        </BlurRevealHeading>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
          <div className="space-y-1.5">
            <label
              htmlFor="checkout-fullName"
              className="text-[13px] font-medium tracking-[0.005em] text-[#292624] dark:text-[#f4efe8] flex items-center justify-between"
            >
              <span>
                Full name{" "}
                <span aria-hidden="true" className="text-[#A96749]">
                  *
                </span>
              </span>
              <FieldStatusCheck visible={isFieldValid("fullName", 2)} />
            </label>
            <input
              id="checkout-fullName"
              name="fullName"
              type="text"
              required
              disabled={disabled}
              autoComplete="name"
              enterKeyHint="next"
              value={values.fullName}
              onChange={(e) => onFieldChange("fullName", e.target.value)}
              onBlur={() => onFieldBlur("fullName")}
              aria-invalid={errors.fullName ? "true" : "false"}
              aria-describedby={
                errors.fullName ? "checkout-fullName-error" : undefined
              }
              placeholder="Your full name"
              className={getInputClassName({
                hasError: Boolean(errors.fullName),
                isFilled: values.fullName.trim().length > 0,
              })}
            />
            <FieldError
              id="checkout-fullName-error"
              message={errors.fullName}
              reduceMotion={reduceMotion}
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="checkout-projectLocation"
              className="text-[13px] font-medium tracking-[0.005em] text-[#292624] dark:text-[#f4efe8] flex items-center justify-between"
            >
              <span>
                Project location{" "}
                <span aria-hidden="true" className="text-[#A96749]">
                  *
                </span>
              </span>
              <FieldStatusCheck visible={isFieldValid("projectLocation", 2)} />
            </label>
            <input
              id="checkout-projectLocation"
              name="projectLocation"
              type="text"
              required
              disabled={disabled}
              autoComplete="address-level2"
              enterKeyHint="next"
              value={values.projectLocation}
              onChange={(e) => onFieldChange("projectLocation", e.target.value)}
              onBlur={() => onFieldBlur("projectLocation")}
              aria-invalid={errors.projectLocation ? "true" : "false"}
              aria-describedby={
                errors.projectLocation
                  ? "checkout-projectLocation-error"
                  : undefined
              }
              placeholder="City / Project location"
              className={getInputClassName({
                hasError: Boolean(errors.projectLocation),
                isFilled: values.projectLocation.trim().length > 0,
              })}
            />
            <FieldError
              id="checkout-projectLocation-error"
              message={errors.projectLocation}
              reduceMotion={reduceMotion}
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="checkout-projectName"
            className="text-[13px] font-medium tracking-[0.005em] text-[#292624] dark:text-[#f4efe8] flex items-center justify-between"
          >
            <span>
              Project name{" "}
              <span className="font-normal text-[#81766C] dark:text-[#a89f95]">(optional)</span>
            </span>
          </label>
          <input
            id="checkout-projectName"
            name="projectName"
            type="text"
            disabled={disabled}
            enterKeyHint="done"
            value={values.projectName}
            onChange={(e) => onFieldChange("projectName", e.target.value)}
            onBlur={() => onFieldBlur("projectName")}
            aria-invalid={errors.projectName ? "true" : "false"}
            aria-describedby={
              errors.projectName ? "checkout-projectName-error" : undefined
            }
            placeholder="e.g. Mehta Villa, Boutique Hotel"
            className={getInputClassName({
              hasError: Boolean(errors.projectName),
              isFilled: values.projectName.trim().length > 0,
            })}
          />
          <FieldError
            id="checkout-projectName-error"
            message={errors.projectName}
            reduceMotion={reduceMotion}
          />
        </div>
      </section>

      {/* 03 Coordination Preference */}
      <fieldset className="space-y-3.5" disabled={disabled}>
        <legend className="font-heading text-[21px] sm:text-[22px] font-normal text-[#292624] dark:text-[#f4efe8] pb-1">
          <span className="font-label text-[13px] font-medium text-[#A96749] mr-2.5">
            03
          </span>
          Coordination Preference
        </legend>

        <div className="space-y-2.5">
          {COORDINATION_OPTIONS.map((opt) => {
            const selected = values.coordinationPreference === opt.title;
            return (
              <label
                key={opt.title}
                className={`group flex items-start gap-3.5 rounded-[16px] border p-4 sm:p-[18px] transition-all duration-200 ${
                  disabled
                    ? "cursor-not-allowed opacity-70"
                    : "cursor-pointer"
                } ${
                  selected
                    ? "border-[#A96749] dark:border-[#b87356] bg-[#F8F5EF] dark:bg-[#24201c] ring-1 ring-[#A96749]/25 dark:ring-[#b87356]/30"
                    : "border-[#292624]/12 dark:border-white/10 bg-white dark:bg-[#1d1a17] hover:border-[#A58B64] dark:hover:border-white/25 hover:bg-[#F8F5EF]/45 dark:hover:bg-[#24201c]/70"
                }`}
              >
                <span className="relative mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center">
                  <input
                    type="radio"
                    name="coordinationPreference"
                    value={opt.title}
                    checked={selected}
                    disabled={disabled}
                    onChange={() =>
                      onFieldChange("coordinationPreference", opt.title)
                    }
                    className="peer sr-only"
                  />
                  <span
                    aria-hidden="true"
                    className={`h-4 w-4 rounded-full border transition-colors duration-150 flex items-center justify-center ${
                      selected
                        ? "border-[#A96749] bg-[#A96749]"
                        : "border-[#81766C]/55 bg-white dark:bg-[#1d1a17] group-hover:border-[#A58B64]"
                    }`}
                  >
                    {selected && (
                      <span className="h-1.5 w-1.5 rounded-full bg-white" />
                    )}
                  </span>
                </span>

                <span className="min-w-0 flex-1 space-y-0.5">
                  <span className="flex items-center justify-between gap-2">
                    <span className="text-[14px] font-medium text-[#292624] dark:text-[#f4efe8]">
                      {opt.title}
                    </span>
                    {selected && (
                      <span className="font-label text-[11px] uppercase tracking-[0.1em] text-[#A96749] font-medium shrink-0">
                        Selected
                      </span>
                    )}
                  </span>
                  <span className="block text-[13px] leading-[1.45] text-[#81766C] dark:text-[#a89f95]">
                    {opt.desc}
                  </span>
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>
    </div>
  );
}
