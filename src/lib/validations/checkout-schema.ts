import { z } from "zod";

export const COORDINATION_PREFERENCES = [
  "Doorstep delivery across India",
  "Turnkey project coordination",
  "Anand studio consultation",
] as const;

export type CoordinationPreference = (typeof COORDINATION_PREFERENCES)[number];

export const COORDINATION_OPTIONS: ReadonlyArray<{
  title: CoordinationPreference;
  desc: string;
}> = [
  {
    title: "Doorstep delivery across India",
    desc: "Coordinated manufacturing, imports, and doorstep delivery",
  },
  {
    title: "Turnkey project coordination",
    desc: "Concept-to-completion management for homes, hotels & offices",
  },
  {
    title: "Anand studio consultation",
    desc: "Anand, Gujarat, India - 388001",
  },
];

const PHONE_ALLOWED_CHARS = /^[+\d\s().-]+$/;

export function isValidPhoneNumber(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed || trimmed.length > 24 || !PHONE_ALLOWED_CHARS.test(trimmed)) {
    return false;
  }
  const digits = trimmed.replace(/\D/g, "");
  return digits.length >= 7 && digits.length <= 15;
}

export const checkoutItemSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(1, "Product identifier is required.")
    .max(120, "Invalid product identifier.")
    .regex(/^[a-z0-9-]+$/i, "Invalid product identifier."),
  finish: z
    .string()
    .trim()
    .min(1, "Finish or variant is required.")
    .max(100, "Finish description is too long."),
  quantity: z
    .number()
    .int("Quantity must be a whole number.")
    .min(1, "Quantity must be at least 1.")
    .max(99, "Quantity per piece cannot exceed 99."),
});

export const checkoutCustomerSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(100, "Full name must be 100 characters or fewer."),
  email: z
    .string()
    .trim()
    .min(1, "Please enter your email address.")
    .max(160, "Email address is too long.")
    .email("Enter an email address in the format you@example.com.")
    .transform((v) => v.toLowerCase()),
  phone: z
    .string()
    .trim()
    .min(1, "Please enter your phone or WhatsApp number.")
    .max(24, "Phone number is too long.")
    .refine(isValidPhoneNumber, {
      message: "Enter a valid phone number with 7 to 15 digits (e.g. +91 94090 40767).",
    }),
  projectName: z
    .string()
    .trim()
    .max(120, "Project name must be 120 characters or fewer.")
    .optional()
    .transform((v) => (v && v.length > 0 ? v : undefined)),
  projectLocation: z
    .string()
    .trim()
    .min(2, "Please enter your city or project location.")
    .max(140, "Project location must be 140 characters or fewer."),
  coordinationPreference: z.enum(COORDINATION_PREFERENCES),
});

export const checkoutRequestSchema = z.object({
  customer: checkoutCustomerSchema,
  items: z
    .array(checkoutItemSchema)
    .min(1, "Your shopping bag is empty. Add at least one piece to request a quote.")
    .max(50, "Too many items in a single inquiry (maximum 50 line items)."),
  idempotencyKey: z
    .string()
    .trim()
    .min(8)
    .max(80)
    .regex(/^[a-zA-Z0-9_-]+$/)
    .optional(),
});

export type CheckoutItemInput = z.infer<typeof checkoutItemSchema>;
export type CheckoutCustomerInput = z.infer<typeof checkoutCustomerSchema>;
export type CheckoutRequestInput = z.infer<typeof checkoutRequestSchema>;

export type CustomerFieldName = keyof CheckoutCustomerInput;

export function validateCustomerField(
  field: CustomerFieldName,
  value: string
): string | undefined {
  const shape = checkoutCustomerSchema.shape[field];
  const result = shape.safeParse(value);
  if (result.success) return undefined;
  return result.error.issues[0]?.message ?? "Please check this field.";
}
