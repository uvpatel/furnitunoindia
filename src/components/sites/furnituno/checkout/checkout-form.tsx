"use client";

import React, { useCallback, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRightIcon } from "@/components/icons";
import { LoadingSpinner } from "@/components/animations/loading-spinner";
import { DURATION, EASE_OUT } from "@/components/animations/motion-tokens";
import { useStore } from "@/components/sites/furnituno/store-provider";
import {
  COORDINATION_PREFERENCES,
  checkoutCustomerSchema,
  validateCustomerField,
  type CustomerFieldName,
} from "@/lib/validations/checkout-schema";
import {
  CustomerDetails,
  type CustomerFormErrors,
  type CustomerFormTouched,
  type CustomerFormValues,
} from "./customer-details";
import { OrderSummary } from "./order-summary";
import {
  CheckoutSuccess,
  type CheckoutConfirmationData,
} from "./checkout-success";

type SubmitStatus = "idle" | "submitting" | "success" | "error";

function createIdempotencyKey(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID().replace(/-/g, "");
  }
  return `${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 12)}`;
}

export function CheckoutForm() {
  const { bag, submitInquiryOrder } = useStore();
  const reduceMotion = useReducedMotion();

  const [values, setValues] = useState<CustomerFormValues>({
    fullName: "",
    email: "",
    phone: "",
    projectName: "",
    projectLocation: "Ahmedabad / Anand",
    coordinationPreference: COORDINATION_PREFERENCES[0],
  });
  const [errors, setErrors] = useState<CustomerFormErrors>({});
  const [touched, setTouched] = useState<CustomerFormTouched>({});
  const [bagError, setBagError] = useState<string | undefined>(undefined);
  const [submitError, setSubmitError] = useState<string | undefined>(undefined);
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [confirmation, setConfirmation] =
    useState<CheckoutConfirmationData | null>(null);

  const submittingLockRef = useRef(false);
  const idempotencyKeyRef = useRef<string>(createIdempotencyKey());

  const handleFieldChange = useCallback(
    (field: CustomerFieldName, value: string) => {
      setValues((prev) => ({ ...prev, [field]: value }));

      if (status === "error") {
        setStatus("idle");
        setSubmitError(undefined);
      }

      if (touched[field] || errors[field]) {
        const nextError = validateCustomerField(field, value);
        setErrors((prev) => ({ ...prev, [field]: nextError }));
      }
    },
    [errors, status, touched]
  );

  const handleFieldBlur = useCallback(
    (field: CustomerFieldName) => {
      setTouched((prev) => ({ ...prev, [field]: true }));
      const nextError = validateCustomerField(field, values[field]);
      setErrors((prev) => ({ ...prev, [field]: nextError }));
    },
    [values]
  );

  const focusFirstInvalidField = useCallback(
    (fieldErrors: CustomerFormErrors) => {
      const order: CustomerFieldName[] = [
        "email",
        "phone",
        "fullName",
        "projectLocation",
        "projectName",
      ];
      for (const key of order) {
        if (fieldErrors[key]) {
          document.getElementById(`checkout-${key}`)?.focus();
          return;
        }
      }
    },
    []
  );

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (
      submittingLockRef.current ||
      status === "submitting" ||
      status === "success"
    ) {
      return;
    }

    setSubmitError(undefined);
    setBagError(undefined);

    const parsedCustomer = checkoutCustomerSchema.safeParse(values);
    const nextErrors: CustomerFormErrors = {};

    if (!parsedCustomer.success) {
      for (const issue of parsedCustomer.error.issues) {
        const field = issue.path[0] as CustomerFieldName | undefined;
        if (field && !nextErrors[field]) {
          nextErrors[field] = issue.message;
        }
      }
    }

    setTouched({
      email: true,
      phone: true,
      fullName: true,
      projectLocation: true,
      projectName: true,
      coordinationPreference: true,
    });
    setErrors(nextErrors);

    if (!parsedCustomer.success) {
      setStatus("error");
      focusFirstInvalidField(nextErrors);
      return;
    }

    if (bag.length === 0) {
      setBagError(
        "Your shopping bag is empty. Add at least one furniture piece before sending an inquiry."
      );
      setStatus("error");
      return;
    }

    submittingLockRef.current = true;
    setStatus("submitting");

    const itemsSnapshot = bag.map((item) => ({ ...item }));

    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          customer: parsedCustomer.data,
          items: itemsSnapshot.map((item) => ({
            slug: item.slug,
            finish: item.finish,
            quantity: item.quantity,
          })),
          idempotencyKey: idempotencyKeyRef.current,
        }),
      });

      const payload = (await response.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
        fieldErrors?: Record<string, string>;
        inquiryReference?: string;
        submittedAt?: string;
        itemCount?: number;
        totalPieces?: number;
        customerEmail?: string;
        customerName?: string;
        customerEmailSent?: boolean;
      } | null;

      if (!response.ok || !payload?.ok || !payload.inquiryReference) {
        if (payload?.fieldErrors) {
          const mappedErrors: CustomerFormErrors = {};
          for (const [k, msg] of Object.entries(payload.fieldErrors)) {
            const fieldName = k.replace(/^customer\./, "") as CustomerFieldName;
            mappedErrors[fieldName] = msg;
          }
          if (Object.keys(mappedErrors).length > 0) {
            setErrors((prev) => ({ ...prev, ...mappedErrors }));
            focusFirstInvalidField(mappedErrors);
          }
        }

        setSubmitError(
          payload?.error ||
            (response.status === 503
              ? "Our inquiry email service is temporarily unavailable. Please contact us directly at info@furnitunoindia.com or +91 94090 40767."
              : "We could not send your inquiry right now. Please try again.")
        );
        setStatus("error");
        if (response.status === 400 || response.status === 409) {
          idempotencyKeyRef.current = createIdempotencyKey();
        }
        return;
      }

      const formattedDate = new Date(
        payload.submittedAt || Date.now()
      ).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      });

      submitInquiryOrder({
        id: payload.inquiryReference,
        createdAt: formattedDate,
        customerName: parsedCustomer.data.fullName,
        email: parsedCustomer.data.email,
        phone: parsedCustomer.data.phone,
        projectName: parsedCustomer.data.projectName,
        city: parsedCustomer.data.projectLocation,
        deliveryMethod: parsedCustomer.data.coordinationPreference,
      });

      setConfirmation({
        inquiryReference: payload.inquiryReference,
        customerEmail: payload.customerEmail || parsedCustomer.data.email,
        customerName: payload.customerName || parsedCustomer.data.fullName,
        customerEmailSent: payload.customerEmailSent ?? true,
        projectLocation: parsedCustomer.data.projectLocation,
        projectName: parsedCustomer.data.projectName,
        coordinationPreference: parsedCustomer.data.coordinationPreference,
        itemCount: payload.itemCount ?? itemsSnapshot.length,
        totalPieces:
          payload.totalPieces ??
          itemsSnapshot.reduce((sum, i) => sum + i.quantity, 0),
        items: itemsSnapshot,
      });
      setStatus("success");
      if (typeof window !== "undefined") {
        window.scrollTo({
          top: 0,
          behavior: reduceMotion ? "auto" : "smooth",
        });
      }
    } catch {
      setSubmitError(
        "Unable to reach our server. Please check your connection and try again."
      );
      setStatus("error");
    } finally {
      submittingLockRef.current = false;
    }
  };

  if (status === "success" && confirmation) {
    return <CheckoutSuccess confirmation={confirmation} />;
  }

  const isSubmitting = status === "submitting";
  const totalPieces = bag.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      aria-labelledby="checkout-page-heading"
      className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start"
    >
      {/* Mobile quick selection jump bar */}
      {bag.length > 0 && (
        <div className="lg:hidden flex items-center justify-between gap-3 rounded-[14px] bg-[#F8F5EF] dark:bg-[#1d1a17] border border-[#E3DDD2] dark:border-white/10 px-4 py-3 text-[13px]">
          <span className="text-[#292624] dark:text-[#f4efe8]">
            <strong className="font-medium">{totalPieces}</strong>{" "}
            {totalPieces === 1 ? "piece" : "pieces"} selected ({bag.length}{" "}
            {bag.length === 1 ? "design" : "designs"})
          </span>
          <a
            href="#selected-furniture"
            className="font-medium text-[#A96749] dark:text-[var(--color-brand-terracotta)] underline underline-offset-4 shrink-0"
          >
            Review selection
          </a>
        </div>
      )}

      <div className="lg:col-span-8 space-y-8">
        <CustomerDetails
          values={values}
          errors={errors}
          touched={touched}
          disabled={isSubmitting}
          onFieldChange={handleFieldChange}
          onFieldBlur={handleFieldBlur}
        />

        <div className="space-y-4 border-t border-[#292624]/10 dark:border-white/10 pt-6">
          <p className="text-[13px] text-[#81766C] dark:text-[#a89f95]">
            Complete your details to continue — our Anand studio will review your
            selection and respond with a bespoke quotation.
          </p>

          <AnimatePresence initial={false}>
            {(submitError || bagError) && (
              <motion.div
                role="alert"
                initial={
                  reduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }
                }
                animate={
                  reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }
                }
                exit={{ opacity: 0 }}
                transition={{ duration: DURATION.fast, ease: EASE_OUT }}
                className="rounded-[12px] border border-[#c2584b]/35 dark:border-[#df7467]/40 bg-[#c2584b]/8 dark:bg-[#df7467]/12 px-4 py-3 text-[13.5px] text-[#9b3b30] dark:text-[#f4a49a]"
              >
                {submitError || bagError}
              </motion.div>
            )}
          </AnimatePresence>

          <button
            type="submit"
            disabled={isSubmitting}
            className={`h-12 w-full rounded-full text-[15px] font-medium inline-flex items-center justify-center gap-2.5 transition-all duration-200 ${
              isSubmitting
                ? "bg-[#A96749]/80 text-white cursor-not-allowed"
                : "brand-button cursor-pointer"
            }`}
          >
            {isSubmitting ? (
              <>
                <LoadingSpinner size="sm" light label="Sending inquiry" />
                <span>Sending Inquiry...</span>
              </>
            ) : (
              <>
                <span>
                  {status === "error" ? "Try Again" : "Send Inquiry"}
                </span>
                <ArrowRightIcon aria-hidden="true" className="size-4" />
              </>
            )}
          </button>
        </div>
      </div>

      <OrderSummary bag={bag} bagError={bagError} />
    </form>
  );
}
