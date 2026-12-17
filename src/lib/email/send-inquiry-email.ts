import { render } from "@react-email/components";
import type { TrustedInquirySummary } from "@/lib/checkout/resolve-inquiry-items";
import { sanitizeHeaderText } from "@/lib/checkout/security";
import type { CheckoutCustomerInput } from "@/lib/validations/checkout-schema";
import {
  EmailDeliveryError,
  getEmailServiceConfig,
  getResendClient,
} from "./resend";
import {
  AdminInquiryNotification,
  buildAdminInquirySubject,
  buildAdminInquiryText,
} from "./templates/admin-inquiry";
import {
  CUSTOMER_INQUIRY_SUBJECT,
  CustomerInquiryConfirmation,
  buildCustomerInquiryText,
} from "./templates/customer-inquiry";

export interface SendInquiryEmailsInput {
  inquiryReference: string;
  submittedAt: Date;
  customer: CheckoutCustomerInput;
  summary: TrustedInquirySummary;
  siteOrigin?: string;
  idempotencySeed?: string;
  /**
   * When retrying after a partial failure where the customer confirmation was
   * already accepted by Resend, pass its ID to avoid resending the customer email.
   */
  existingCustomerEmailId?: string;
}

export interface SendInquiryEmailsResult {
  inquiryReference: string;
  customerEmailId?: string;
  customerEmailSent: boolean;
  adminEmailId?: string;
  adminNotificationFailed: boolean;
}

function formatSubmissionTimestamp(date: Date): string {
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Kolkata",
    timeZoneName: "short",
  }).format(date);
}

const RESEND_DEV_SANDBOX_FROM = "onboarding@resend.dev";

function isUnverifiedDomainError(error: {
  message?: string;
  name?: string;
  statusCode?: number | null;
} | null): boolean {
  if (!error) return false;
  const msg = (error.message ?? "").toLowerCase();
  return (
    (error.statusCode === 403 || error.name === "validation_error") &&
    msg.includes("domain") &&
    msg.includes("not verified")
  );
}

function isResendDomainOrSandboxError(error: EmailDeliveryError): boolean {
  const msg = error.message.toLowerCase();
  const isAuthOrValidation =
    error.statusCode === 403 || error.errorName === "validation_error";
  if (!isAuthOrValidation) return false;
  return (
    (msg.includes("domain") && msg.includes("not verified")) ||
    msg.includes("testing emails") ||
    msg.includes("verify a domain")
  );
}

async function sendViaResend(params: {
  fromName: string;
  fromEmail: string;
  to: string;
  replyTo: string;
  subject: string;
  html: string;
  text: string;
  idempotencyKey?: string;
}): Promise<{ id: string }> {
  const client = getResendClient();
  const primaryFrom = `${sanitizeHeaderText(params.fromName)} <${sanitizeHeaderText(params.fromEmail)}>`;

  const { data, error } = await client.emails.send(
    {
      from: primaryFrom,
      to: params.to,
      replyTo: params.replyTo,
      subject: params.subject,
      html: params.html,
      text: params.text,
    },
    params.idempotencyKey
      ? { idempotencyKey: params.idempotencyKey }
      : undefined
  );

  if (
    error &&
    params.fromEmail.toLowerCase() !== RESEND_DEV_SANDBOX_FROM &&
    isUnverifiedDomainError(error)
  ) {
    console.warn(
      `[checkout] sender_fallback: "${params.fromEmail}" domain is not verified in Resend. Retrying with ${RESEND_DEV_SANDBOX_FROM}. Verify your domain at https://resend.com/domains.`
    );
    const fallbackFrom = `${sanitizeHeaderText(params.fromName)} <${RESEND_DEV_SANDBOX_FROM}>`;
    const fallbackResult = await client.emails.send(
      {
        from: fallbackFrom,
        to: params.to,
        replyTo: params.replyTo,
        subject: params.subject,
        html: params.html,
        text: params.text,
      },
      params.idempotencyKey
        ? { idempotencyKey: `${params.idempotencyKey}-fallback` }
        : undefined
    );

    if (!fallbackResult.error && fallbackResult.data?.id) {
      return { id: fallbackResult.data.id };
    }

    throw new EmailDeliveryError(
      fallbackResult.error?.message ||
        "Resend API rejected the fallback email request.",
      fallbackResult.error?.name,
      fallbackResult.error?.statusCode ?? null
    );
  }

  if (error || !data?.id) {
    throw new EmailDeliveryError(
      error?.message || "Resend API rejected the email request.",
      error?.name,
      error?.statusCode ?? null
    );
  }

  return { id: data.id };
}

/**
 * Renders and dispatches the Customer Confirmation and Admin Notification emails
 * via Resend.
 *
 * Reliability behavior:
 * 1. Customer confirmation is attempted first; if Resend rejects it solely due
 *    to unverified sender domain / sandbox recipient restrictions, we continue
 *    to deliver the Admin Notification so studio leads are not lost.
 * 2. If the customer email succeeds (or was already accepted in an earlier
 *    partial attempt), the admin notification is sent without resending the
 *    customer email. If both fail, an error is thrown so checkout never reports
 *    false success.
 */
export async function sendInquiryEmails(
  input: SendInquiryEmailsInput
): Promise<SendInquiryEmailsResult> {
  const config = getEmailServiceConfig();
  const siteUrl = input.siteOrigin || config.siteUrl;
  const submittedAtDisplay = formatSubmissionTimestamp(input.submittedAt);
  const submittedAtIso = input.submittedAt.toISOString();

  const customerTo = sanitizeHeaderText(input.customer.email);
  const adminTo = sanitizeHeaderText(config.adminEmail);
  const seed = input.idempotencySeed || input.inquiryReference;

  // 1. Customer Confirmation Email (skip if already accepted on an earlier attempt)
  let customerEmailId = input.existingCustomerEmailId;
  let deferredCustomerError: EmailDeliveryError | undefined;
  if (!customerEmailId) {
    const customerProps = {
      inquiryReference: input.inquiryReference,
      submittedAtDisplay,
      customer: input.customer,
      summary: input.summary,
      siteUrl,
    };
    const customerElement = CustomerInquiryConfirmation(customerProps);
    const customerHtml = await render(customerElement);
    const customerText = buildCustomerInquiryText(customerProps);

    try {
      const sentCustomer = await sendViaResend({
        fromName: config.fromName,
        fromEmail: config.fromEmail,
        to: customerTo,
        replyTo: adminTo,
        subject: CUSTOMER_INQUIRY_SUBJECT,
        html: customerHtml,
        text: customerText,
        idempotencyKey: `customer-${seed}`,
      });
      customerEmailId = sentCustomer.id;
    } catch (err) {
      if (
        err instanceof EmailDeliveryError &&
        isResendDomainOrSandboxError(err)
      ) {
        deferredCustomerError = err;
        console.warn(
          `[checkout] customer confirmation skipped ref=${input.inquiryReference} code=${err.errorName ?? "unknown"} status=${err.statusCode ?? "unknown"} — continuing with studio notification.`
        );
      } else {
        throw err;
      }
    }
  }

  // 2. Admin Notification Email (replyTo customer's email for direct studio response)
  const adminProps = {
    inquiryReference: input.inquiryReference,
    submittedAtDisplay,
    submittedAtIso,
    customer: input.customer,
    summary: input.summary,
    siteUrl,
  };
  const adminElement = AdminInquiryNotification(adminProps);
  const adminHtml = await render(adminElement);
  const adminText = buildAdminInquiryText(adminProps);
  const adminSubject = buildAdminInquirySubject(
    input.customer.fullName,
    input.inquiryReference
  );

  let adminEmailId: string | undefined;
  let adminNotificationFailed = false;
  let lastAdminError: unknown;

  for (let attempt = 0; attempt < 2; attempt += 1) {
    try {
      const sentAdmin = await sendViaResend({
        fromName: config.fromName,
        fromEmail: config.fromEmail,
        to: adminTo,
        replyTo: customerTo,
        subject: adminSubject,
        html: adminHtml,
        text: adminText,
        idempotencyKey: `admin-${seed}`,
      });
      adminEmailId = sentAdmin.id;
      adminNotificationFailed = false;
      lastAdminError = undefined;
      break;
    } catch (err) {
      adminNotificationFailed = true;
      lastAdminError = err;
      const errName =
        err instanceof EmailDeliveryError ? err.errorName ?? "unknown" : "unknown";
      console.error(
        `[checkout] admin notification attempt=${attempt + 1} failed ref=${input.inquiryReference} customerEmailId=${customerEmailId ?? "deferred"} code=${errName}`
      );
    }
  }

  if (!customerEmailId && adminNotificationFailed) {
    throw (
      lastAdminError ??
      deferredCustomerError ??
      new EmailDeliveryError("Unable to send inquiry emails.")
    );
  }

  return {
    inquiryReference: input.inquiryReference,
    customerEmailId,
    customerEmailSent: Boolean(customerEmailId),
    adminEmailId,
    adminNotificationFailed,
  };
}
