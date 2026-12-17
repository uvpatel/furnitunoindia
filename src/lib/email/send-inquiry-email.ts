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
  customerEmailId: string;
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
    process.env.NODE_ENV === "development" &&
    params.fromEmail.toLowerCase() !== RESEND_DEV_SANDBOX_FROM &&
    isUnverifiedDomainError(error)
  ) {
    console.warn(
      `[checkout] dev_fallback: "${params.fromEmail}" domain is not verified in Resend. Retrying with ${RESEND_DEV_SANDBOX_FROM} for local development. Verify your domain at https://resend.com/domains for production.`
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
        ? { idempotencyKey: `${params.idempotencyKey}-dev` }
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
 * 1. Customer confirmation is sent first; if Resend rejects it, an error is
 *    thrown and checkout does NOT report success.
 * 2. If the customer email succeeds (or was already accepted in an earlier
 *    partial attempt), the admin notification is sent without resending the
 *    customer email. If the admin email fails after one quick retry, the error
 *    is safely logged and surfaced cleanly without duplicating the customer email.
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
      break;
    } catch (err) {
      adminNotificationFailed = true;
      const errName =
        err instanceof EmailDeliveryError ? err.errorName ?? "unknown" : "unknown";
      console.error(
        `[checkout] admin notification attempt=${attempt + 1} failed ref=${input.inquiryReference} customerEmailId=${customerEmailId} code=${errName}`
      );
    }
  }

  return {
    inquiryReference: input.inquiryReference,
    customerEmailId,
    adminEmailId,
    adminNotificationFailed,
  };
}
