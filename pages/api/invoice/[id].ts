import type { NextApiRequest, NextApiResponse } from "next";
import { generateInvoicePDF } from "../../../lib/pdf";
import { getNextInvoiceNumber } from "../../../lib/invoiceCounter";
import inventory from "../../../lib/inventory.json";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { id, mode } = req.query;

  if (typeof id !== "string") {
    res.status(400).json({ error: "Invalid ID" });
    return;
  }

  // Lookup truck from mock JSON
  const item = (inventory as Record<string, { title: string; description: string; price: number }>)[id];

  if (!item) {
    res.status(404).json({ error: "Item not found" });
    return;
  }

  // Generate sequential invoice number
  const invoiceNumber = getNextInvoiceNumber();

  const data = {
    id,
    invoiceNumber,
    ...item
  };

  res.setHeader("Content-Type", "application/pdf");
  res.setHeader(
    "Content-Disposition",
    mode === "inline"
      ? `inline; filename=invoice-${invoiceNumber}.pdf`
      : `attachment; filename=invoice-${invoiceNumber}.pdf`
  );

  const doc = generateInvoicePDF(data);
  doc.pipe(res);
  doc.end();
}
