import type { Request, Response } from "express";
import { extractInvoiceData } from "../services/anthropicService";

export async function uploadInvoice(
  req: Request,
  res: Response,
): Promise<void> {
  try {
    if (!req.file) {
      res.status(400).json({ error: "No file uploaded" });
      return;
    }

    const pdfBuffer = req.file.buffer;
    const pdfBase64 = pdfBuffer.toString("base64");

    const data = await extractInvoiceData(pdfBase64);

    res.json({ claudeResponse: data });
  } catch (err: unknown) {
    const errorMessage = err instanceof Error ? err.message : "Unknown error";
    res.status(500).json({ error: errorMessage });
  }
}
