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
import { resolveSafeEmailImageUrl } from "@/lib/checkout/security";
import type { CheckoutCustomerInput } from "@/lib/validations/checkout-schema";
import {
  EMAIL_COLORS,
  EMAIL_FONT_STACK,
  emailStyles,
  formatCurrencyINR,
  formatSummaryTotal,
} from "./email-styles";

export const CUSTOMER_INQUIRY_SUBJECT =
  "Your Furniture Inquiry Has Been Received | Furnituno India";

export interface CustomerInquiryConfirmationProps {
  inquiryReference: string;
  submittedAtDisplay: string;
  customer: CheckoutCustomerInput;
  summary: TrustedInquirySummary;
  siteUrl: string;
}

export function CustomerInquiryConfirmation({
  inquiryReference,
  submittedAtDisplay,
  customer,
  summary,
  siteUrl,
}: CustomerInquiryConfirmationProps) {
  const safeSiteUrl =
    /^https?:\/\//i.test(siteUrl) ? siteUrl : BRAND.catalogueUrl;

  return (
    <Html lang="en">
      <Head />
      <Preview>
        {`Inquiry ${inquiryReference} received for ${summary.totalPieces} furniture piece(s) | Furnituno India`}
      </Preview>
      <Body style={emailStyles.body}>
        <Container style={emailStyles.outerContainer}>
          {/* Brand Header */}
          <Section style={emailStyles.headerSection}>
            <Row>
              <Column>
                <Text style={emailStyles.brandTitle}>FURNITUNO INDIA</Text>
                <Text style={emailStyles.brandSubtitle}>
                  Bespoke Furniture &amp; Design Studio
                </Text>
              </Column>
              <Column align="right">
                <Text style={emailStyles.statusPill}>Inquiry Confirmed</Text>
              </Column>
            </Row>
          </Section>

          {/* Editorial Intro & Greeting */}
          <Section style={emailStyles.contentSection}>
            <Text style={emailStyles.eyebrow}>
              Quotation Inquiry Confirmation
            </Text>
            <Heading as="h1" style={emailStyles.heading}>
              Your furniture inquiry has been received.
            </Heading>
            <Text style={emailStyles.greeting}>
              {`Hello ${customer.fullName},`}
            </Text>
            <Text style={emailStyles.paragraph}>
              Thank you for choosing Furnituno India. We have successfully
              received your furniture inquiry and project details.
            </Text>
            <Text style={emailStyles.paragraph}>
              Our team will review your selected furniture and contact you with
              a personalized quotation.
            </Text>
          </Section>

          {/* Inquiry Information Card */}
          <Section style={emailStyles.paddedSection}>
            <Section style={emailStyles.surfaceCard}>
              <Row>
                <Column>
                  <Text style={emailStyles.labelSmall}>Inquiry Reference</Text>
                  <Text style={emailStyles.refValue}>{inquiryReference}</Text>
                </Column>
                <Column align="right">
                  <Text style={emailStyles.labelSmall}>Submission Date</Text>
                  <Text
                    style={{
                      ...emailStyles.detailValue,
                      marginTop: "5px",
                      textAlign: "right",
                    }}
                  >
                    {submittedAtDisplay}
                  </Text>
                </Column>
              </Row>
              <Hr style={emailStyles.divider} />
              <Row>
                <Column style={{ width: "42%" }}>
                  <Text style={emailStyles.detailLabel}>Project Name</Text>
                </Column>
                <Column>
                  <Text style={emailStyles.detailValue}>
                    {customer.projectName ?? "Not specified"}
                  </Text>
                </Column>
              </Row>
              <Row style={{ marginTop: "6px" }}>
                <Column style={{ width: "42%" }}>
                  <Text style={emailStyles.detailLabel}>Project Location</Text>
                </Column>
                <Column>
                  <Text style={emailStyles.detailValue}>
                    {customer.projectLocation}
                  </Text>
                </Column>
              </Row>
              <Row style={{ marginTop: "6px" }}>
                <Column style={{ width: "42%" }}>
                  <Text style={emailStyles.detailLabel}>
                    Coordination Preference
                  </Text>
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

          {/* Selected Furniture */}
          <Section style={emailStyles.paddedSection}>
            <Heading as="h2" style={emailStyles.sectionTitle}>
              {`Selected Furniture (${summary.totalPieces} ${
                summary.totalPieces === 1 ? "piece" : "pieces"
              })`}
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
                        {item.category}
                        {item.badge ? ` · ${item.badge}` : ""}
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
                          lineHeight: "1.45",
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
                          lineHeight: "1.45",
                          color: EMAIL_COLORS.secondaryText,
                        }}
                      >
                        {item.customization}
                        {item.primaryDimension
                          ? ` · ${item.primaryDimension}`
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
                            Quantity:{" "}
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
                  <Text style={emailStyles.detailLabel}>
                    Selection Summary ({summary.itemCount}{" "}
                    {summary.itemCount === 1 ? "design" : "designs"},{" "}
                    {summary.totalPieces} total)
                  </Text>
                </Column>
                <Column align="right">
                  <Text
                    style={{
                      ...emailStyles.detailValue,
                      fontWeight: "600",
                      textAlign: "right",
                    }}
                  >
                    {formatSummaryTotal(summary)}
                  </Text>
                </Column>
              </Row>
            </Section>
          </Section>

          {/* Customer Details */}
          <Section style={emailStyles.paddedSection}>
            <Heading as="h2" style={emailStyles.subSectionTitle}>
              Customer Details
            </Heading>
            <Row style={{ marginTop: "10px" }}>
              <Column style={{ width: "42%" }}>
                <Text style={emailStyles.detailLabel}>Customer Name</Text>
              </Column>
              <Column>
                <Text style={emailStyles.detailValue}>{customer.fullName}</Text>
              </Column>
            </Row>
            <Hr style={emailStyles.divider} />
            <Row>
              <Column style={{ width: "42%" }}>
                <Text style={emailStyles.detailLabel}>Email</Text>
              </Column>
              <Column>
                <Text style={emailStyles.detailValue}>{customer.email}</Text>
              </Column>
            </Row>
            <Hr style={emailStyles.divider} />
            <Row>
              <Column style={{ width: "42%" }}>
                <Text style={emailStyles.detailLabel}>Phone / WhatsApp</Text>
              </Column>
              <Column>
                <Text style={emailStyles.detailValue}>{customer.phone}</Text>
              </Column>
            </Row>
          </Section>

          {/* Next Steps */}
          <Section style={emailStyles.paddedSection}>
            <Section style={emailStyles.ivoryCard}>
              <Heading
                as="h3"
                style={{
                  margin: "0",
                  fontFamily: EMAIL_FONT_STACK.heading,
                  fontSize: "16px",
                  lineHeight: "1.3",
                  fontWeight: "normal",
                  color: EMAIL_COLORS.primaryText,
                }}
              >
                Next Steps
              </Heading>
              <Text
                style={{
                  margin: "10px 0 0 0",
                  fontFamily: EMAIL_FONT_STACK.body,
                  fontSize: "13.5px",
                  lineHeight: "1.6",
                  color: EMAIL_COLORS.secondaryText,
                }}
              >
                The Furnituno India team will review your requirements, confirm
                material finishes and dimensions, and respond with a tailored
                bespoke quotation and delivery timeline.
              </Text>
              <Section style={{ marginTop: "18px" }}>
                <Button href={safeSiteUrl} style={emailStyles.ctaButton}>
                  Visit Furnituno India
                </Button>
              </Section>
            </Section>
          </Section>

          {/* Branded Footer */}
          <Section style={emailStyles.footerSection}>
            <Text
              style={{
                margin: "0",
                fontFamily: EMAIL_FONT_STACK.heading,
                fontSize: "14px",
                color: EMAIL_COLORS.primaryText,
              }}
            >
              {BRAND.fullName}
            </Text>
            <Text
              style={{
                margin: "6px 0 0 0",
                fontFamily: EMAIL_FONT_STACK.body,
                fontSize: "12px",
                lineHeight: "1.6",
                color: EMAIL_COLORS.secondaryText,
              }}
            >
              {BRAND.address}
              <br />
              Phone:{" "}
              <a
                href={BRAND.phoneHref}
                style={{
                  color: EMAIL_COLORS.primaryText,
                  textDecoration: "underline",
                }}
              >
                {BRAND.phone}
              </a>{" "}
              · Email:{" "}
              <a
                href={BRAND.emailHref}
                style={{
                  color: EMAIL_COLORS.primaryText,
                  textDecoration: "underline",
                }}
              >
                {BRAND.email}
              </a>{" "}
              · Website:{" "}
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
            <Hr style={emailStyles.divider} />
            <Text
              style={{
                margin: "0",
                fontFamily: EMAIL_FONT_STACK.body,
                fontSize: "11px",
                lineHeight: "1.5",
                color: EMAIL_COLORS.secondaryText,
              }}
            >
              {BRAND.copyright} Bespoke Indian craftsmanship &amp; curated global
              sourcing.
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
}

export function buildCustomerInquiryText(
  props: CustomerInquiryConfirmationProps
): string {
  const { inquiryReference, submittedAtDisplay, customer, summary, siteUrl } =
    props;

  return [
    "FURNITUNO INDIA — BESPOKE FURNITURE & DESIGN STUDIO",
    "===================================================",
    "",
    `Hello ${customer.fullName},`,
    "",
    "Thank you for choosing Furnituno India. We have successfully received your furniture inquiry and project details.",
    "Our team will review your selected furniture and contact you with a personalized quotation.",
    "",
    "INQUIRY INFORMATION",
    "-------------------",
    `Inquiry Reference: ${inquiryReference}`,
    `Submission Date: ${submittedAtDisplay}`,
    `Project Name: ${customer.projectName ?? "Not specified"}`,
    `Project Location: ${customer.projectLocation}`,
    `Coordination Preference: ${customer.coordinationPreference}`,
    "",
    "SELECTED FURNITURE",
    "------------------",
    ...summary.items.map(
      (item, index) =>
        `${index + 1}. ${item.name} (${item.category}) | Finish: ${item.finish} | ${item.customization} | Qty: ${item.quantity}${
          item.unitPrice !== null
            ? ` | Unit: ${formatCurrencyINR(item.unitPrice)} | Subtotal: ${formatCurrencyINR(item.subtotal)}`
            : " | Bespoke Quote"
        }`
    ),
    "",
    `Total Pieces: ${summary.totalPieces}`,
    `Summary: ${formatSummaryTotal(summary)}`,
    "",
    "CUSTOMER DETAILS",
    "----------------",
    `Customer Name: ${customer.fullName}`,
    `Email: ${customer.email}`,
    `Phone / WhatsApp: ${customer.phone}`,
    "",
    "NEXT STEPS",
    "----------",
    "The Furnituno India team will review your requirements and contact you with a bespoke quotation.",
    "",
    `Questions? Reach us at ${BRAND.phone} or ${BRAND.email}`,
    `${BRAND.address}`,
    `${siteUrl || BRAND.catalogueUrl}`,
  ].join("\n");
}
