// lib/invoiceCounter.ts
import fs from "fs";
import path from "path";

const counterFile = path.resolve(process.cwd(), "invoiceCounter.json");

function readCounter(): number {
  try {
    const data = fs.readFileSync(counterFile, "utf-8");
    return JSON.parse(data).currentInvoiceNumber || 0;
  } catch (err) {
    return 0; // if file doesn't exist, start fresh
  }
}

function writeCounter(value: number) {
  fs.writeFileSync(counterFile, JSON.stringify({ currentInvoiceNumber: value }, null, 2));
}


// getNextInvoiceNumber increments the invoice each time an invoice is created
export function getNextInvoiceNumber(): string {
    let current = readCounter();
    current += 1;
    writeCounter(current);
    return current.toString(16).toUpperCase().padStart(6, "0"); // hex format
}
