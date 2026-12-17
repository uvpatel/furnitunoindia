import { Resend } from "resend";

if (typeof window !== "undefined") {
  throw new Error(
    "Resend email client must only be imported and executed on the server."
  );
}

export interface EmailServiceConfig {
  apiKey: string;
  fromEmail: string;
  fromName: string;
  adminEmail: string;
  siteUrl: string;
}

export class EmailConfigurationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "EmailConfigurationError";
  }
}

export class EmailDeliveryError extends Error {
  constructor(
    message: string,
    public readonly errorName?: string,
    public readonly statusCode?: number | null
  ) {
    super(message);
    this.name = "EmailDeliveryError";
  }
}

export interface ResendClientLike {
  emails: {
    send: (
      payload: Parameters<Resend["emails"]["send"]>[0],
      options?: Parameters<Resend["emails"]["send"]>[1]
    ) => ReturnType<Resend["emails"]["send"]>;
  };
}

const DEFAULT_STUDIO_EMAIL = "info@furnitunoindia.com";
const DEFAULT_STUDIO_NAME = "Furnituno India";
const DEFAULT_SITE_URL = "https://furnitunoindia.com";
const SIMPLE_EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function getEmailServiceConfig(
  env: NodeJS.ProcessEnv = process.env
): EmailServiceConfig {
  const apiKey = env.RESEND_API_KEY?.trim() ?? "";
  if (!apiKey) {
    throw new EmailConfigurationError("Missing RESEND_API_KEY.");
  }

  const fromEmail = env.FROM_EMAIL?.trim() || DEFAULT_STUDIO_EMAIL;
  const fromName = env.FROM_NAME?.trim() || DEFAULT_STUDIO_NAME;
  const adminEmail = env.ADMIN_EMAIL?.trim() || DEFAULT_STUDIO_EMAIL;

  if (!SIMPLE_EMAIL_RE.test(fromEmail)) {
    throw new EmailConfigurationError(
      "FROM_EMAIL must be a valid email address."
    );
  }
  if (!SIMPLE_EMAIL_RE.test(adminEmail)) {
    throw new EmailConfigurationError(
      "ADMIN_EMAIL must be a valid email address."
    );
  }

  let siteUrl = DEFAULT_SITE_URL;
  const rawSiteUrl = env.NEXT_PUBLIC_SITE_URL?.trim();
  if (rawSiteUrl) {
    try {
      const parsed = new URL(rawSiteUrl);
      if (parsed.protocol === "https:" || parsed.protocol === "http:") {
        siteUrl = parsed.origin;
      }
    } catch {
      siteUrl = DEFAULT_SITE_URL;
    }
  }

  return {
    apiKey,
    fromEmail,
    fromName,
    adminEmail,
    siteUrl,
  };
}

let cachedResend: { key: string; client: Resend } | null = null;
let testClientOverride: ResendClientLike | null = null;

/**
 * Allows automated tests to inject a mocked Resend client without calling
 * the live Resend API or modifying environment files.
 */
export function setResendClientOverrideForTesting(
  client: ResendClientLike | null
): void {
  testClientOverride = client;
}

export function getResendClient(apiKey?: string): ResendClientLike {
  if (testClientOverride) {
    return testClientOverride;
  }

  const resolvedKey = apiKey ?? getEmailServiceConfig().apiKey;
  if (cachedResend && cachedResend.key === resolvedKey) {
    return cachedResend.client;
  }

  const client = new Resend(resolvedKey);
  cachedResend = { key: resolvedKey, client };
  return client;
}
