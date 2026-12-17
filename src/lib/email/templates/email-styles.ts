import type React from "react";
import type { TrustedInquirySummary } from "@/lib/checkout/resolve-inquiry-items";

export const EMAIL_COLORS = {
  white: "#FFFFFF",
  ivory: "#F8F5EF",
  warmNeutral: "#EFE9DF",
  primaryText: "#292624",
  secondaryText: "#81766C",
  brandAccent: "#A96749",
  border: "#E3DDD2",
} as const;

export const EMAIL_FONT_STACK = {
  heading: "Georgia, 'Times New Roman', Times, serif",
  body: "'Helvetica Neue', Helvetica, Arial, sans-serif",
} as const;

export const emailStyles = {
  body: {
    margin: "0",
    padding: "0",
    backgroundColor: EMAIL_COLORS.ivory,
    color: EMAIL_COLORS.primaryText,
    fontFamily: EMAIL_FONT_STACK.body,
  } satisfies React.CSSProperties,

  outerContainer: {
    maxWidth: "640px",
    width: "100%",
    margin: "28px auto",
    backgroundColor: EMAIL_COLORS.white,
    border: `1px solid ${EMAIL_COLORS.border}`,
  } satisfies React.CSSProperties,

  headerSection: {
    backgroundColor: EMAIL_COLORS.ivory,
    padding: "28px 32px 22px 32px",
    borderBottom: `2px solid ${EMAIL_COLORS.brandAccent}`,
  } satisfies React.CSSProperties,

  brandTitle: {
    margin: "0",
    fontFamily: EMAIL_FONT_STACK.heading,
    fontSize: "21px",
    lineHeight: "1.15",
    letterSpacing: "0.16em",
    textTransform: "uppercase",
    color: EMAIL_COLORS.primaryText,
    fontWeight: "bold",
  } satisfies React.CSSProperties,

  brandSubtitle: {
    margin: "6px 0 0 0",
    fontFamily: EMAIL_FONT_STACK.body,
    fontSize: "11px",
    lineHeight: "1.4",
    letterSpacing: "0.12em",
    textTransform: "uppercase",
    color: EMAIL_COLORS.secondaryText,
  } satisfies React.CSSProperties,

  statusPill: {
    margin: "0",
    fontFamily: EMAIL_FONT_STACK.body,
    fontSize: "11px",
    lineHeight: "1.4",
    letterSpacing: "0.1em",
    textTransform: "uppercase",
    color: EMAIL_COLORS.brandAccent,
    fontWeight: "600",
    textAlign: "right",
  } satisfies React.CSSProperties,

  contentSection: {
    padding: "32px 32px 24px 32px",
  } satisfies React.CSSProperties,

  paddedSection: {
    padding: "0 32px 26px 32px",
  } satisfies React.CSSProperties,

  eyebrow: {
    margin: "0",
    fontFamily: EMAIL_FONT_STACK.body,
    fontSize: "11px",
    lineHeight: "1.4",
    letterSpacing: "0.14em",
    textTransform: "uppercase",
    color: EMAIL_COLORS.brandAccent,
    fontWeight: "600",
  } satisfies React.CSSProperties,

  heading: {
    margin: "10px 0 0 0",
    fontFamily: EMAIL_FONT_STACK.heading,
    fontSize: "26px",
    lineHeight: "1.22",
    fontWeight: "normal",
    color: EMAIL_COLORS.primaryText,
  } satisfies React.CSSProperties,

  paragraph: {
    margin: "12px 0 0 0",
    fontFamily: EMAIL_FONT_STACK.body,
    fontSize: "15px",
    lineHeight: "1.65",
    color: EMAIL_COLORS.secondaryText,
  } satisfies React.CSSProperties,

  greeting: {
    margin: "18px 0 0 0",
    fontFamily: EMAIL_FONT_STACK.body,
    fontSize: "15px",
    lineHeight: "1.6",
    color: EMAIL_COLORS.primaryText,
    fontWeight: "500",
  } satisfies React.CSSProperties,

  surfaceCard: {
    backgroundColor: EMAIL_COLORS.warmNeutral,
    border: `1px solid ${EMAIL_COLORS.border}`,
    borderLeft: `4px solid ${EMAIL_COLORS.brandAccent}`,
    padding: "18px 20px",
  } satisfies React.CSSProperties,

  ivoryCard: {
    backgroundColor: EMAIL_COLORS.ivory,
    border: `1px solid ${EMAIL_COLORS.border}`,
    padding: "18px 20px",
  } satisfies React.CSSProperties,

  sectionTitle: {
    margin: "0",
    paddingBottom: "10px",
    borderBottom: `1px solid ${EMAIL_COLORS.primaryText}`,
    fontFamily: EMAIL_FONT_STACK.heading,
    fontSize: "18px",
    lineHeight: "1.3",
    fontWeight: "normal",
    color: EMAIL_COLORS.primaryText,
  } satisfies React.CSSProperties,

  subSectionTitle: {
    margin: "0",
    paddingBottom: "10px",
    borderBottom: `1px solid ${EMAIL_COLORS.border}`,
    fontFamily: EMAIL_FONT_STACK.heading,
    fontSize: "17px",
    lineHeight: "1.3",
    fontWeight: "normal",
    color: EMAIL_COLORS.primaryText,
  } satisfies React.CSSProperties,

  labelSmall: {
    margin: "0",
    fontFamily: EMAIL_FONT_STACK.body,
    fontSize: "11px",
    lineHeight: "1.4",
    letterSpacing: "0.1em",
    textTransform: "uppercase",
    color: EMAIL_COLORS.secondaryText,
  } satisfies React.CSSProperties,

  refValue: {
    margin: "4px 0 0 0",
    fontFamily: EMAIL_FONT_STACK.heading,
    fontSize: "20px",
    lineHeight: "1.2",
    color: EMAIL_COLORS.brandAccent,
    fontWeight: "bold",
  } satisfies React.CSSProperties,

  detailLabel: {
    margin: "0",
    fontFamily: EMAIL_FONT_STACK.body,
    fontSize: "13px",
    lineHeight: "1.5",
    color: EMAIL_COLORS.secondaryText,
  } satisfies React.CSSProperties,

  detailValue: {
    margin: "0",
    fontFamily: EMAIL_FONT_STACK.body,
    fontSize: "13px",
    lineHeight: "1.5",
    color: EMAIL_COLORS.primaryText,
    fontWeight: "500",
  } satisfies React.CSSProperties,

  divider: {
    borderColor: EMAIL_COLORS.border,
    margin: "12px 0",
  } satisfies React.CSSProperties,

  ctaButton: {
    display: "inline-block",
    backgroundColor: EMAIL_COLORS.brandAccent,
    color: EMAIL_COLORS.white,
    fontFamily: EMAIL_FONT_STACK.body,
    fontSize: "13px",
    fontWeight: "600",
    letterSpacing: "0.04em",
    textDecoration: "none",
    padding: "12px 24px",
    borderRadius: "9999px",
  } satisfies React.CSSProperties,

  footerSection: {
    backgroundColor: EMAIL_COLORS.warmNeutral,
    borderTop: `1px solid ${EMAIL_COLORS.border}`,
    padding: "24px 32px",
  } satisfies React.CSSProperties,
} as const;

export function formatCurrencyINR(amount: number | null): string {
  if (amount === null || !Number.isFinite(amount)) {
    return "Bespoke Quote";
  }
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatSummaryTotal(summary: TrustedInquirySummary): string {
  if (summary.knownSubtotal === null) {
    return "Bespoke Studio Quote (Upon Review)";
  }
  const formatted = formatCurrencyINR(summary.knownSubtotal);
  return summary.hasBespokePricing
    ? `${formatted} + Bespoke Pieces`
    : formatted;
}
