import { z } from "zod";

export const ExchangeRateSchema = z.object({
  currency: z.string().describe("The currency code e.g USD, GBP, CAD"),
  amount: z
    .number()
    .positive()
    .describe("The conversion rate of the currency in INR"),
});

export const LineItemSchema = z.object({
  lineItemName: z.string().describe("The name or description of the line item"),
  totalInINR: z
    .number()
    .describe(
      "Taxable amount in INR (excluding taxes) rounded to two decimal points",
    ),
  currency: z
    .string()
    .describe("Currency of the charge mentioned in the line item"),
  amountInCurrency: z
    .number()
    .nonnegative()
    .describe("Amount in the original currency"),
});

export const InvoiceSchema = z.object({
  invoiceNumber: z.string().describe("The unique invoice identifier"),
  date: z.string().describe("The invoice date in ISO format"),
  taxableAmount: z
    .number()
    .nonnegative()
    .describe("Total taxable amount in INR before tax"),
  gstPercentage: z
    .number()
    .int()
    .describe("GST percentage rounded to the nearest integer"),
  gstType: z.enum(["inter", "intra"]).describe("Type of GST: inter or intra"),
  totalAmount: z
    .number()
    .nonnegative()
    .describe("Total invoice amount including taxes in INR"),
  exchangeRates: z
    .array(ExchangeRateSchema)
    .optional()
    .describe("Exchange rates for currencies used in the invoice"),
  lineItems: z
    .array(LineItemSchema)
    .describe("List of individual line items and charges"),
});

export type InvoiceData = z.infer<typeof InvoiceSchema>;
