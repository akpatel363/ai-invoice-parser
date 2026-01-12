import Anthropic from "@anthropic-ai/sdk";
import { config } from "../config/env";
import { invoiceExtractionTool } from "../utils/tools";
import { InvoiceSchema } from "../validators/invoiceValidator";

const client = new Anthropic({
  apiKey: config.anthropicApiKey,
});

export async function extractInvoiceData(pdfBase64: string): Promise<unknown> {
  try {
    const response = await client.messages.create({
      model: "claude-3-5-sonnet-20241022",
      max_tokens: 8000,
      tools: [invoiceExtractionTool()],
      tool_choice: { type: "tool", name: "extract_invoice_data" },
      messages: [
        {
          role: "user",
          content: [
            {
              type: "document",
              source: {
                media_type: "application/pdf",
                type: "base64",
                data: pdfBase64,
              },
              cache_control: { type: "ephemeral" },
            },
            {
              type: "text",
              text: `Extract detailed information from this invoice PDF. Please identify the invoice number, date, taxable amount, GST percentage, total amount and all line items with their details. This request was made on ${Date.now()}`,
            },
          ],
        },
      ],
    });

    const toolUseBlock = response.content.find(
      (block) => block.type === "tool_use",
    );

    if (toolUseBlock) {
      return InvoiceSchema.parse(toolUseBlock.input);
    }

    return null;
  } catch (error) {
    console.error("Error calling Anthropic API:", error);
    throw error;
  }
}
