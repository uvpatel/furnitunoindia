import * as React from "react";
import {
  Body,
  Button,
  Column,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Img,
  Preview,
  Row,
  Section,
  Text,
} from "@react-email/components";
import { BRAND } from "@/lib/furnituno-data";
import type { TrustedInquirySummary } from "@/lib/checkout/resolve-inquiry-items";
import {
  resolveSafeEmailImageUrl,
  sanitizeHeaderText,
} from "@/lib/checkout/security";
import type { CheckoutCustomerInput } from "@/lib/validations/checkout-schema";
import {
  EMAIL_COLORS,
  EMAIL_FONT_STACK,
  emailStyles,
  formatCurrencyINR,
  formatSummaryTotal,
} from "./email-styles";

export interface AdminInquiryNotificationProps {
  inquiryReference: string;
  submittedAtDisplay: string;
  submittedAtIso: string;
  customer: CheckoutCustomerInput;
  summary: TrustedInquirySummary;
  siteUrl: string;
}

export function buildAdminInquirySubject(
  customerName: string,
  inquiryReference: string
): string {
  const safeName = sanitizeHeaderText(customerName);
  const safeRef = sanitizeHeaderText(inquiryReference);
  return `New Furniture Inquiry | ${safeName} | ${safeRef}`;
}

export function AdminInquiryNotification({
  inquiryReference,
  submittedAtDisplay,
  submittedAtIso,
  customer,
  summary,
  siteUrl,
}: AdminInquiryNotificationProps) {
  const safeSiteUrl =
    /^https?:\/\//i.test(siteUrl) ? siteUrl : BRAND.catalogueUrl;
  const replySubject = encodeURIComponent(
    `Re: Furnituno India Inquiry ${inquiryReference}`
  );
  const replyHref = `mailto:${encodeURIComponent(customer.email)}?subject=${replySubject}`;
  const telHref = `tel:${customer.phone.replace(/[^\d+]/g, "")}`;

  return (
    <Html lang="en">
      <Head />
      <Preview>
        {`${inquiryReference} — ${customer.fullName} (${summary.totalPieces} pieces, ${customer.projectLocation})`}
      </Preview>
      <Body style={emailStyles.body}>
        <Container style={emailStyles.outerContainer}>
          {/* Header */}
          <Section style={emailStyles.headerSection}>
            <Row>
              <Column>
                <Text style={emailStyles.brandTitle}>FURNITUNO INDIA</Text>
                <Text style={emailStyles.brandSubtitle}>
                  Studio Inquiry Desk · Internal Notification
                </Text>
              </Column>
              <Column align="right">
                <Text style={emailStyles.statusPill}>{inquiryReference}</Text>
              </Column>
            </Row>
          </Section>

          {/* Lead Overview */}
          <Section style={emailStyles.contentSection}>
            <Text style={emailStyles.eyebrow}>Action Required · New Inquiry</Text>
            <Heading as="h1" style={emailStyles.heading}>
              Inquiry from {customer.fullName}
            </Heading>
            <Text
              style={{
                ...emailStyles.paragraph,
                fontSize: "13px",
              }}
            >
              Submitted on {submittedAtDisplay} ({submittedAtIso})
            </Text>
          </Section>

          {/* Customer & Project Card */}
          <Section style={emailStyles.paddedSection}>
            <Section style={emailStyles.surfaceCard}>
              <Text style={emailStyles.labelSmall}>
                Customer &amp; Project Overview
              </Text>
              <Hr style={emailStyles.divider} />

              <Row>
                <Column style={{ width: "38%" }}>
                  <Text style={emailStyles.detailLabel}>Full Name</Text>
                </Column>
                <Column>
                  <Text
                    style={{
                      ...emailStyles.detailValue,
                      fontWeight: "600",
                    }}
                  >
                    {customer.fullName}
                  </Text>
                </Column>
              </Row>

              <Row style={{ marginTop: "6px" }}>
                <Column style={{ width: "38%" }}>
                  <Text style={emailStyles.detailLabel}>Email</Text>
                </Column>
                <Column>
                  <Text style={emailStyles.detailValue}>
                    <a
                      href={`mailto:${encodeURIComponent(customer.email)}`}
                      style={{
                        color: EMAIL_COLORS.brandAccent,
                        textDecoration: "underline",
                      }}
                    >
                      {customer.email}
                    </a>
                  </Text>
                </Column>
              </Row>

              <Row style={{ marginTop: "6px" }}>
                <Column style={{ width: "38%" }}>
                  <Text style={emailStyles.detailLabel}>Phone / WhatsApp</Text>
                </Column>
                <Column>
                  <Text style={emailStyles.detailValue}>
                    <a
                      href={telHref}
                      style={{
                        color: EMAIL_COLORS.primaryText,
                        textDecoration: "underline",
                        fontWeight: "600",
                      }}
                    >
                      {customer.phone}
                    </a>
                  </Text>
                </Column>
              </Row>

              <Row style={{ marginTop: "6px" }}>
                <Column style={{ width: "38%" }}>
                  <Text style={emailStyles.detailLabel}>Project Name</Text>
                </Column>
                <Column>
                  <Text style={emailStyles.detailValue}>
                    {customer.projectName ?? "Not specified"}
                  </Text>
                </Column>
              </Row>

              <Row style={{ marginTop: "6px" }}>
                <Column style={{ width: "38%" }}>
                  <Text style={emailStyles.detailLabel}>Project Location</Text>
                </Column>
                <Column>
                  <Text style={emailStyles.detailValue}>
                    {customer.projectLocation}
                  </Text>
                </Column>
              </Row>

              <Row style={{ marginTop: "6px" }}>
                <Column style={{ width: "38%" }}>
                  <Text style={emailStyles.detailLabel}>Coordination</Text>
                </Column>
                <Column>
                  <Text
                    style={{
                      ...emailStyles.detailValue,
                      color: EMAIL_COLORS.brandAccent,
                      fontWeight: "600",
                    }}
                  >
                    {customer.coordinationPreference}
                  </Text>
                </Column>
              </Row>
            </Section>
          </Section>

          {/* Requested Pieces */}
          <Section style={emailStyles.paddedSection}>
            <Heading as="h2" style={emailStyles.sectionTitle}>
              Requested Pieces ({summary.itemCount}{" "}
              {summary.itemCount === 1 ? "line" : "lines"} ·{" "}
              {summary.totalPieces} total)
            </Heading>

            {summary.items.map((item) => {
              const safeImageUrl = resolveSafeEmailImageUrl(
                item.image,
                safeSiteUrl
              );
              const monogram =
                item.category.slice(0, 2).toUpperCase() || "FN";
              const hasPrice =
                item.unitPrice !== null && item.subtotal !== null;

              return (
                <Section
                  key={`${item.slug}-${item.finish}`}
                  style={{
                    padding: "16px 0",
                    borderBottom: `1px solid ${EMAIL_COLORS.border}`,
                  }}
                >
                  <Row>
                    <Column
                      style={{
                        width: "84px",
                        verticalAlign: "top",
                        paddingRight: "14px",
                      }}
                    >
                      {safeImageUrl ? (
                        <Img
                          src={safeImageUrl}
                          alt={item.name}
                          width="72"
                          height="72"
                          style={{
                            display: "block",
                            width: "72px",
                            height: "72px",
                            objectFit: "contain",
                            backgroundColor: EMAIL_COLORS.ivory,
                            border: `1px solid ${EMAIL_COLORS.border}`,
                            borderRadius: "8px",
                          }}
                        />
                      ) : (
                        <Section
                          style={{
                            width: "72px",
                            height: "72px",
                            backgroundColor: EMAIL_COLORS.warmNeutral,
                            border: `1px solid ${EMAIL_COLORS.border}`,
                            borderRadius: "8px",
                            textAlign: "center",
                          }}
                        >
                          <Text
                            style={{
                              margin: "25px 0 0 0",
                              fontFamily: EMAIL_FONT_STACK.heading,
                              fontSize: "15px",
                              letterSpacing: "0.08em",
                              color: EMAIL_COLORS.brandAccent,
                              fontWeight: "bold",
                            }}
                          >
                            {monogram}
                          </Text>
                        </Section>
                      )}
                    </Column>
                    <Column style={{ verticalAlign: "top" }}>
                      <Text
                        style={{
                          margin: "0",
                          fontFamily: EMAIL_FONT_STACK.body,
                          fontSize: "10px",
                          lineHeight: "1.3",
                          letterSpacing: "0.12em",
                          textTransform: "uppercase",
                          color: EMAIL_COLORS.secondaryText,
                          fontWeight: "600",
                        }}
                      >
                        {item.category} · [{item.slug}]
                      </Text>
                      <Text
                        style={{
                          margin: "4px 0 0 0",
                          fontFamily: EMAIL_FONT_STACK.heading,
                          fontSize: "16px",
                          lineHeight: "1.35",
                          color: EMAIL_COLORS.primaryText,
                          wordBreak: "break-word",
                        }}
                      >
                        {item.name}
                      </Text>
                      <Text
                        style={{
                          margin: "4px 0 0 0",
                          fontFamily: EMAIL_FONT_STACK.body,
                          fontSize: "13px",
                          color: EMAIL_COLORS.secondaryText,
                        }}
                      >
                        Finish:{" "}
                        <span
                          style={{
                            color: EMAIL_COLORS.primaryText,
                            fontWeight: "500",
                          }}
                        >
                          {item.finish}
                        </span>
                      </Text>
                      <Text
                        style={{
                          margin: "2px 0 0 0",
                          fontFamily: EMAIL_FONT_STACK.body,
                          fontSize: "12px",
                          color: EMAIL_COLORS.secondaryText,
                        }}
                      >
                        {item.customization}
                        {item.primaryDimension
                          ? ` · Dimensions: ${item.primaryDimension}`
                          : ""}
                      </Text>
                      <Row style={{ marginTop: "8px" }}>
                        <Column>
                          <Text
                            style={{
                              margin: "0",
                              fontFamily: EMAIL_FONT_STACK.body,
                              fontSize: "12px",
                              color: EMAIL_COLORS.secondaryText,
                            }}
                          >
                            Qty:{" "}
                            <strong style={{ color: EMAIL_COLORS.primaryText }}>
                              {item.quantity}
                            </strong>
                            {hasPrice
                              ? ` · Unit ${formatCurrencyINR(item.unitPrice)}`
                              : ""}
                          </Text>
                        </Column>
                        <Column align="right">
                          <Text
                            style={{
                              margin: "0",
                              fontFamily: EMAIL_FONT_STACK.body,
                              fontSize: "12px",
                              color: EMAIL_COLORS.brandAccent,
                              fontWeight: "600",
                              textAlign: "right",
                            }}
                          >
                            {hasPrice
                              ? formatCurrencyINR(item.subtotal)
                              : "Bespoke Quote"}
                          </Text>
                        </Column>
                      </Row>
                    </Column>
                  </Row>
                </Section>
              );
            })}

            <Section
              style={{
                marginTop: "14px",
                backgroundColor: EMAIL_COLORS.ivory,
                border: `1px solid ${EMAIL_COLORS.border}`,
                padding: "14px 16px",
              }}
            >
              <Row>
                <Column>
                  <Text style={emailStyles.detailLabel}>Quote Summary</Text>
                </Column>
                <Column align="right">
                  <Text
                    style={{
                      ...emailStyles.detailValue,
                      color: EMAIL_COLORS.brandAccent,
                      fontWeight: "700",
                      textAlign: "right",
                    }}
                  >
                    {formatSummaryTotal(summary)}
                  </Text>
                </Column>
              </Row>
            </Section>
          </Section>

          {/* Reply CTA */}
          <Section style={emailStyles.paddedSection}>
            <Button href={replyHref} style={emailStyles.ctaButton}>
              Reply to {customer.fullName}
            </Button>
          </Section>

          {/* Footer */}
          <Section style={emailStyles.footerSection}>
            <Text
              style={{
                margin: "0",
                fontFamily: EMAIL_FONT_STACK.body,
                fontSize: "12px",
                lineHeight: "1.6",
                color: EMAIL_COLORS.secondaryText,
              }}
            >
              {BRAND.fullName} · {BRAND.address} ·{" "}
              <a
                href={safeSiteUrl}
                style={{
                  color: EMAIL_COLORS.brandAccent,
                  textDecoration: "underline",
                }}
              >
                {safeSiteUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")}
              </a>
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
}

export function buildAdminInquiryText(
  props: AdminInquiryNotificationProps
): string {
  const {
    inquiryReference,
    submittedAtDisplay,
    submittedAtIso,
    customer,
    summary,
  } = props;

  return [
    `NEW FURNITURE INQUIRY | ${inquiryReference}`,
    `Submitted: ${submittedAtDisplay} (${submittedAtIso})`,
    "===================================================",
    "",
    "CUSTOMER & PROJECT DETAILS",
    "--------------------------",
    `Name: ${customer.fullName}`,
    `Email: ${customer.email}`,
    `Phone: ${customer.phone}`,
    `Project Name: ${customer.projectName ?? "Not specified"}`,
    `Project Location: ${customer.projectLocation}`,
    `Coordination Preference: ${customer.coordinationPreference}`,
    "",
    "PRODUCT SELECTION",
    "-----------------",
    ...summary.items.map(
      (item, index) =>
        `${index + 1}. ${item.name} [${item.slug}] | Category: ${item.category} | Finish: ${item.finish} | ${item.customization} | Qty: ${item.quantity}${
          item.unitPrice !== null
            ? ` | Unit: ${formatCurrencyINR(item.unitPrice)} | Subtotal: ${formatCurrencyINR(item.subtotal)}`
            : " | Bespoke Quote"
        }${item.primaryDimension ? ` | ${item.primaryDimension}` : ""}`
    ),
    "",
    `Total Lines: ${summary.itemCount} | Total Pieces: ${summary.totalPieces}`,
    `Quote Total: ${formatSummaryTotal(summary)}`,
  ].join("\n");
}
