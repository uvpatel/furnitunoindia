import { NextResponse, type NextRequest } from "next/server";
import { checkoutRequestSchema } from "@/lib/validations/checkout-schema";
import { resolveTrustedInquiryItems } from "@/lib/checkout/resolve-inquiry-items";
import {
  buildSubmissionFingerprint,
  checkCheckoutRateLimit,
  claimSubmissionKeys,
  completeSubmissionKeys,
  generateInquiryReference,
  markPartialSubmissionKeys,
  refundCheckoutRateLimit,
  releaseSubmissionKeys,
  type CachedInquiryResponse,
} from "@/lib/checkout/security";
import { sendInquiryEmails } from "@/lib/email/send-inquiry-email";
import {
  EmailConfigurationError,
  EmailDeliveryError,
} from "@/lib/email/resend";

const MAX_BODY_BYTES = 32 * 1024; // 32 KB

function jsonNoStore(
  body: Record<string, unknown>,
  init?: ResponseInit
): NextResponse {
  const headers = new Headers(init?.headers);
  headers.set("Cache-Control", "no-store");
  return NextResponse.json(body, {
    ...init,
    headers,
  });
}

function getClientIp(request: NextRequest): string {
  const forwarded =
    request.headers.get("x-forwarded-for") ||
    request.headers.get("x-vercel-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  const cfIp = request.headers.get("cf-connecting-ip")?.trim();
  if (cfIp) return cfIp;
  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;
  return "unknown";
}

function formatRetryWaitMessage(seconds: number): string {
  if (seconds < 60) {
    return `${seconds} second${seconds === 1 ? "" : "s"}`;
  }
  const minutes = Math.ceil(seconds / 60);
  return `${minutes} minute${minutes === 1 ? "" : "s"}`;
}

function resolveSiteOrigin(request: NextRequest): string | undefined {
  const configured =
    process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
    process.env.SITE_URL?.trim();
  if (configured) {
    try {
      const parsed = new URL(configured);
      const isLocalhost =
        parsed.hostname === "localhost" || parsed.hostname === "127.0.0.1";
      if (
        (parsed.protocol === "https:" || parsed.protocol === "http:") &&
        !(process.env.NODE_ENV === "production" && isLocalhost)
      ) {
        return parsed.origin;
      }
    } catch {
      // ignore invalid configured URL
    }
  }

  const host =
    request.headers.get("x-forwarded-host")?.split(",")[0]?.trim() ||
    request.headers.get("host")?.trim();
  if (!host || !/^[a-zA-Z0-9.-]+(:\d+)?$/.test(host)) {
    return undefined;
  }
  const protoHeader = request.headers
    .get("x-forwarded-proto")
    ?.split(",")[0]
    ?.trim()
    .toLowerCase();
  const proto =
    protoHeader === "https" || protoHeader === "http" ? protoHeader : "https";
  return `${proto}://${host}`;
}

/**
 * POST /api/checkout
 *
 * Validates customer details and shopping bag items against the server catalog,
 * guards against duplicate submissions and abuse, and dispatches both the
 * Customer Confirmation and Admin Notification emails via Resend + React Email.
 *
 * Note: Inquiries are delivered via Resend without server-side database
 * persistence; browser inquiry history continues to live in localStorage.
 */
export async function POST(request: NextRequest) {
  const contentLengthHeader = request.headers.get("content-length");
  if (contentLengthHeader) {
    const contentLength = Number.parseInt(contentLengthHeader, 10);
    if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
      return jsonNoStore(
        {
          ok: false,
          error: "Request payload exceeds the maximum allowed size.",
        },
        { status: 413 }
      );
    }
  }

  let rawBody: string;
  try {
    rawBody = await request.text();
  } catch {
    return jsonNoStore(
      { ok: false, error: "Unable to read request body." },
      { status: 400 }
    );
  }

  if (Buffer.byteLength(rawBody, "utf8") > MAX_BODY_BYTES) {
    return jsonNoStore(
      {
        ok: false,
        error: "Request payload exceeds the maximum allowed size.",
      },
      { status: 413 }
    );
  }

  let parsedJson: unknown;
  try {
    parsedJson = JSON.parse(rawBody);
  } catch {
    return jsonNoStore(
      { ok: false, error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const validation = checkoutRequestSchema.safeParse(parsedJson);
  if (!validation.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of validation.error.issues) {
      const pathKey = issue.path.join(".");
      if (pathKey && !fieldErrors[pathKey]) {
        fieldErrors[pathKey] = issue.message;
      }
    }
    return jsonNoStore(
      {
        ok: false,
        error:
          validation.error.issues[0]?.message ??
          "Please review the highlighted checkout details.",
        fieldErrors,
      },
      { status: 400 }
    );
  }

  const { customer, items, idempotencyKey } = validation.data;

  const resolvedBag = resolveTrustedInquiryItems(items);
  if (!resolvedBag.ok) {
    return jsonNoStore(
      {
        ok: false,
        error: resolvedBag.message,
        invalidSlugs: resolvedBag.invalidSlugs,
      },
      { status: 400 }
    );
  }

  const fingerprint = buildSubmissionFingerprint({
    email: customer.email,
    phone: customer.phone,
    coordinationPreference: customer.coordinationPreference,
    items: resolvedBag.summary.items,
  });

  const lockKeys = idempotencyKey
    ? [`idem:${idempotencyKey}`, `fp:${fingerprint}`]
    : [`fp:${fingerprint}`];

  const claim = claimSubmissionKeys(lockKeys);
  if (claim.status === "in_flight") {
    return jsonNoStore(
      {
        ok: false,
        error:
          "Your inquiry is already being sent. Please wait a moment for confirmation.",
      },
      { status: 409 }
    );
  }

  if (claim.status === "duplicate") {
    if (claim.cachedResult) {
      return jsonNoStore(
        {
          ok: true,
          ...claim.cachedResult,
          deduplicated: true,
        },
        { status: 200 }
      );
    }
    return jsonNoStore(
      {
        ok: false,
        error:
          "This inquiry was already submitted moments ago. Please check your email for confirmation.",
      },
      { status: 409 }
    );
  }

  const clientIp = getClientIp(request);
  const rateLimit = await checkCheckoutRateLimit(clientIp, customer.email);
  if (!rateLimit.allowed) {
    if (claim.status === "partial") {
      markPartialSubmissionKeys(lockKeys, claim.partial);
    } else {
      releaseSubmissionKeys(lockKeys);
    }
    const waitText = formatRetryWaitMessage(rateLimit.retryAfterSeconds);
    return jsonNoStore(
      {
        ok: false,
        error: `Too many inquiry attempts in a short period. Please wait about ${waitText} before trying again.`,
        retryAfterSeconds: rateLimit.retryAfterSeconds,
      },
      {
        status: 429,
        headers: {
          "Retry-After": String(rateLimit.retryAfterSeconds),
        },
      }
    );
  }

  const submittedAt =
    claim.status === "partial"
      ? new Date(claim.partial.submittedAt)
      : new Date();
  const inquiryReference =
    claim.status === "partial"
      ? claim.partial.inquiryReference
      : generateInquiryReference(submittedAt);
  const existingCustomerEmailId =
    claim.status === "partial" ? claim.partial.customerEmailId : undefined;

  const siteOrigin = resolveSiteOrigin(request);

  try {
    const emailResult = await sendInquiryEmails({
      inquiryReference,
      submittedAt,
      customer,
      summary: resolvedBag.summary,
      siteOrigin,
      idempotencySeed: idempotencyKey || inquiryReference,
      existingCustomerEmailId,
    });

    const responsePayload: CachedInquiryResponse = {
      inquiryReference,
      submittedAt: submittedAt.toISOString(),
      itemCount: resolvedBag.summary.itemCount,
      totalPieces: resolvedBag.summary.totalPieces,
      customerEmail: customer.email,
      customerName: customer.fullName,
      customerEmailSent: emailResult.customerEmailSent,
    };

    if (emailResult.adminNotificationFailed && emailResult.customerEmailId) {
      // Customer confirmation was accepted by Resend, but admin notification
      // failed after retry. Preserve partial idempotency state so any retry
      // will NOT resend the customer email, and log non-secret recovery data.
      markPartialSubmissionKeys(lockKeys, {
        inquiryReference,
        submittedAt: submittedAt.toISOString(),
        customerEmailId: emailResult.customerEmailId,
      });

      console.error(
        `[checkout] partial_delivery_admin_failed ref=${inquiryReference} customerEmailId=${emailResult.customerEmailId} items=${JSON.stringify(
          resolvedBag.summary.items.map((i) => ({
            slug: i.slug,
            finish: i.finish,
            qty: i.quantity,
          }))
        )}`
      );
    } else {
      completeSubmissionKeys(lockKeys, responsePayload);
      console.info(
        `[checkout] inquiry accepted ref=${inquiryReference} customerEmailId=${emailResult.customerEmailId ?? "deferred"} adminEmailId=${emailResult.adminEmailId ?? "none"} items=${resolvedBag.summary.itemCount} pieces=${resolvedBag.summary.totalPieces}`
      );
    }

    return jsonNoStore(
      {
        ok: true,
        ...responsePayload,
      },
      { status: 200 }
    );
  } catch (error) {
    releaseSubmissionKeys(lockKeys);
    refundCheckoutRateLimit(clientIp, customer.email);

    if (error instanceof EmailConfigurationError) {
      console.error(
        `[checkout] email configuration error ref=${inquiryReference}`
      );
      return jsonNoStore(
        {
          ok: false,
          error:
            "Our inquiry email service is temporarily unavailable. Please try again shortly or reach our studio directly.",
        },
        { status: 503 }
      );
    }

    if (error instanceof EmailDeliveryError) {
      const isProviderConfigOrDomainIssue =
        error.statusCode === 403 || error.errorName === "validation_error";
      console.error(
        `[checkout] resend delivery failed ref=${inquiryReference} code=${error.errorName ?? "unknown"} status=${error.statusCode ?? "unknown"} reason=${error.message}`
      );
      return jsonNoStore(
        {
          ok: false,
          error: isProviderConfigOrDomainIssue
            ? "Our inquiry email service is temporarily unavailable while sender configuration is being finalized. Please contact us directly at info@furnitunoindia.com or +91 94090 40767."
            : "We could not send your inquiry right now. Please try again in a moment.",
        },
        { status: isProviderConfigOrDomainIssue ? 503 : 502 }
      );
    }

    console.error(`[checkout] unexpected error ref=${inquiryReference}`);
    return jsonNoStore(
      {
        ok: false,
        error:
          "An unexpected error occurred while sending your inquiry. Please try again.",
      },
      { status: 500 }
    );
  }
}
