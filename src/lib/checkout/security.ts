import crypto from "node:crypto";

/**
 * Escapes all HTML-significant characters to prevent XSS / HTML injection.
 */
export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;")
    .replace(/\//g, "&#x2F;");
}

/**
 * Strips CR/LF and control characters to prevent email header injection.
 */
export function sanitizeHeaderText(value: string): string {
  return value.replace(/[\r\n\x00-\x1F\x7F]+/g, " ").replace(/\s+/g, " ").trim();
}

/**
 * Resolves a safe absolute URL for catalog product images in emails, or returns null
 * if the path is invalid or uses an unsafe protocol.
 */
export function resolveSafeEmailImageUrl(
  imagePath: string | undefined | null,
  siteOrigin?: string
): string | null {
  if (!imagePath) return null;
  const trimmed = imagePath.trim();
  if (!trimmed) return null;

  if (/^https:\/\//i.test(trimmed)) {
    try {
      const parsed = new URL(trimmed);
      return parsed.protocol === "https:" ? parsed.toString() : null;
    } catch {
      return null;
    }
  }

  if (trimmed.startsWith("/") && !trimmed.startsWith("//") && siteOrigin) {
    try {
      const origin = new URL(siteOrigin);
      if (origin.protocol === "https:" || origin.protocol === "http:") {
        return new URL(trimmed, origin).toString();
      }
    } catch {
      return null;
    }
  }

  return null;
}

/**
 * Generates a unique, human-readable inquiry reference, e.g. FRN-20261217-A9F2C1.
 */
export function generateInquiryReference(now = new Date()): string {
  const year = now.getUTCFullYear();
  const month = String(now.getUTCMonth() + 1).padStart(2, "0");
  const day = String(now.getUTCDate()).padStart(2, "0");
  const suffix = crypto.randomBytes(3).toString("hex").toUpperCase();
  return `FRN-${year}${month}${day}-${suffix}`;
}

// ---------------------------------------------------------------------------
// Rate Limiter (Upstash Redis REST when configured, process-scoped fallback)
// ---------------------------------------------------------------------------

interface RateLimitBucket {
  timestamps: number[];
}

const RATE_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const RATE_WINDOW_SECONDS = 10 * 60;
const MAX_REQUESTS_PER_IP = 20;
const MAX_REQUESTS_PER_EMAIL = 10;

const rateLimitStore = new Map<string, RateLimitBucket>();

function pruneAndCheckBucket(
  key: string,
  limit: number,
  now: number
): { allowed: boolean; retryAfterSeconds: number } {
  const existing = rateLimitStore.get(key);
  const cutoff = now - RATE_WINDOW_MS;
  const recent = existing
    ? existing.timestamps.filter((ts) => ts > cutoff)
    : [];

  if (recent.length >= limit) {
    const oldest = recent[0] ?? now;
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((oldest + RATE_WINDOW_MS - now) / 1000)
    );
    rateLimitStore.set(key, { timestamps: recent });
    return { allowed: false, retryAfterSeconds };
  }

  recent.push(now);
  rateLimitStore.set(key, { timestamps: recent });

  if (rateLimitStore.size > 2000) {
    for (const [entryKey, bucket] of rateLimitStore.entries()) {
      if (bucket.timestamps.every((ts) => ts <= cutoff)) {
        rateLimitStore.delete(entryKey);
      }
    }
  }

  return { allowed: true, retryAfterSeconds: 0 };
}

async function checkUpstashCounter(
  redisUrl: string,
  redisToken: string,
  key: string,
  limit: number
): Promise<{ allowed: boolean; retryAfterSeconds: number } | null> {
  try {
    const base = redisUrl.replace(/\/+$/, "");
    const res = await fetch(`${base}/pipeline`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${redisToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify([
        ["INCR", key],
        ["EXPIRE", key, RATE_WINDOW_SECONDS, "NX"],
        ["TTL", key],
      ]),
    });
    if (!res.ok) return null;
    const data = (await res.json()) as Array<{ result?: number }>;
    const count = Number(data?.[0]?.result ?? 0);
    const ttl = Math.max(1, Number(data?.[2]?.result ?? RATE_WINDOW_SECONDS));
    if (count > limit) {
      return { allowed: false, retryAfterSeconds: ttl };
    }
    return { allowed: true, retryAfterSeconds: 0 };
  } catch {
    return null;
  }
}

export async function checkCheckoutRateLimit(
  clientIp: string,
  email: string,
  now = Date.now()
): Promise<{ allowed: boolean; retryAfterSeconds: number }> {
  const normalizedIp = clientIp.trim() || "unknown";
  const emailKey = `rl:checkout:email:${email.toLowerCase()}`;
  const ipKey = `rl:checkout:ip:${normalizedIp}`;

  const redisUrl = process.env.UPSTASH_REDIS_REST_URL?.trim();
  const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN?.trim();

  if (redisUrl && redisToken) {
    if (normalizedIp !== "unknown") {
      const ipRes = await checkUpstashCounter(
        redisUrl,
        redisToken,
        ipKey,
        MAX_REQUESTS_PER_IP
      );
      if (ipRes && !ipRes.allowed) return ipRes;
    }

    const emailRes = await checkUpstashCounter(
      redisUrl,
      redisToken,
      emailKey,
      MAX_REQUESTS_PER_EMAIL
    );
    if (emailRes) return emailRes;
  }

  if (normalizedIp !== "unknown") {
    const ipCheck = pruneAndCheckBucket(
      `ip:${normalizedIp}`,
      MAX_REQUESTS_PER_IP,
      now
    );
    if (!ipCheck.allowed) return ipCheck;
  }

  const emailCheck = pruneAndCheckBucket(
    `email:${email.toLowerCase()}`,
    MAX_REQUESTS_PER_EMAIL,
    now
  );
  if (!emailCheck.allowed) return emailCheck;

  return { allowed: true, retryAfterSeconds: 0 };
}

/**
 * Refunds the most recent rate-limit token when delivery fails due to a transient
 * provider/server issue so legitimate customers can safely retry.
 */
export function refundCheckoutRateLimit(clientIp: string, email: string): void {
  const normalizedIp = clientIp.trim() || "unknown";
  const keys = [
    ...(normalizedIp !== "unknown" ? [`ip:${normalizedIp}`] : []),
    `email:${email.toLowerCase()}`,
  ];
  for (const key of keys) {
    const bucket = rateLimitStore.get(key);
    if (bucket && bucket.timestamps.length > 0) {
      bucket.timestamps.pop();
    }
  }
}

// ---------------------------------------------------------------------------
// Duplicate Submission / Idempotency Guard (paired with Resend Idempotency-Key)
// ---------------------------------------------------------------------------

export interface CachedInquiryResponse {
  inquiryReference: string;
  submittedAt: string;
  itemCount: number;
  totalPieces: number;
  customerEmail: string;
  customerName: string;
  customerEmailSent?: boolean;
}

export interface PartialInquiryState {
  inquiryReference: string;
  submittedAt: string;
  customerEmailId: string;
}

interface IdempotencyEntry {
  status: "pending" | "partial" | "completed";
  createdAt: number;
  result?: CachedInquiryResponse;
  partial?: PartialInquiryState;
}

const IDEMPOTENCY_TTL_MS = 10 * 60 * 1000; // 10 minutes
const FINGERPRINT_TTL_MS = 90 * 1000; // 90 seconds burst dedupe

const idempotencyStore = new Map<string, IdempotencyEntry>();

export function buildSubmissionFingerprint(input: {
  email: string;
  phone: string;
  coordinationPreference: string;
  items: Array<{ slug: string; finish: string; quantity: number }>;
}): string {
  const canonical = JSON.stringify({
    email: input.email.toLowerCase(),
    phone: input.phone.replace(/\D/g, ""),
    coordinationPreference: input.coordinationPreference,
    items: [...input.items]
      .sort((a, b) =>
        `${a.slug}:${a.finish}`.localeCompare(`${b.slug}:${b.finish}`)
      )
      .map((i) => ({ s: i.slug, f: i.finish.toLowerCase(), q: i.quantity })),
  });
  return crypto.createHash("sha256").update(canonical).digest("hex").slice(0, 24);
}

export function claimSubmissionKeys(
  keys: string[],
  now = Date.now()
):
  | { status: "acquired" }
  | { status: "in_flight" }
  | { status: "partial"; partial: PartialInquiryState }
  | { status: "duplicate"; cachedResult?: CachedInquiryResponse } {
  for (const [k, entry] of idempotencyStore.entries()) {
    const ttl = k.startsWith("fp:") ? FINGERPRINT_TTL_MS : IDEMPOTENCY_TTL_MS;
    if (now - entry.createdAt > ttl) {
      idempotencyStore.delete(k);
    }
  }

  for (const k of keys) {
    const existing = idempotencyStore.get(k);
    if (!existing) continue;
    if (existing.status === "pending") {
      return { status: "in_flight" };
    }
    if (existing.status === "partial" && existing.partial) {
      // Transition back to pending while retrying admin notification
      for (const lockKey of keys) {
        idempotencyStore.set(lockKey, {
          status: "pending",
          createdAt: now,
          partial: existing.partial,
        });
      }
      return { status: "partial", partial: existing.partial };
    }
    return { status: "duplicate", cachedResult: existing.result };
  }

  for (const k of keys) {
    idempotencyStore.set(k, { status: "pending", createdAt: now });
  }

  return { status: "acquired" };
}

export function markPartialSubmissionKeys(
  keys: string[],
  partial: PartialInquiryState,
  now = Date.now()
): void {
  for (const k of keys) {
    idempotencyStore.set(k, {
      status: "partial",
      createdAt: now,
      partial,
    });
  }
}

export function completeSubmissionKeys(
  keys: string[],
  result: CachedInquiryResponse,
  now = Date.now()
): void {
  for (const k of keys) {
    idempotencyStore.set(k, {
      status: "completed",
      createdAt: now,
      result,
    });
  }
}

export function releaseSubmissionKeys(keys: string[]): void {
  for (const k of keys) {
    idempotencyStore.delete(k);
  }
}

export function resetSecurityStoresForTesting(): void {
  rateLimitStore.clear();
  idempotencyStore.clear();
}
