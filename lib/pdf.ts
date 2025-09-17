// lib/pdf.ts
import PDFDocument from "pdfkit";

// generateInvoicePDF generates a pdf invoice given data of the order
export function generateInvoicePDF(data: { id: string; invoiceNumber: string; title: string; description: string; price: number }) {
    const doc = new PDFDocument({ margin: 50 });

  // header
  doc
    .fontSize(20)
    .text("Garage", 50, 45)
    .fontSize(10)
    .text("17 W 20th St Fl 3", 50, 65)
    .text("New York, NY 10011", 50, 80)
    .text("Phone: (201) 293-7164", 50, 95)
    .fontSize(20)

    doc.fontSize(20).text("INVOICE", 400, 50, { align: "right" });

    // invoice details
    doc.fontSize(10)
        .text(`Invoice #: ${data.invoiceNumber}`, 400, 80, {align: "right"})
        .text(`Date: ${new Date().toLocaleDateString()}`, 400, 95, {align: "right"});

  // bill to section
  doc.fontSize(12).text("Bill To:", 50, 140);
  doc.rect(50, 155, 300, 140).stroke();
  
  drawField(doc, "Name:", 60, 165);
  drawField(doc, "Company:", 60, 185);
  drawField(doc, "Street:", 60, 205);
  drawField(doc, "City, State, ZIP:", 60, 225);
  drawField(doc, "Phone:", 60, 245);
  drawField(doc, "Email:", 60, 265);  

  // table header
  const tableTop = 320;
  doc.fontSize(12).text("DESCRIPTION", 50, tableTop);
  doc.text("AMOUNT", 400, tableTop);
  doc.moveTo(50, tableTop + 15).lineTo(550, tableTop + 15).stroke();

  // table rows
  const items = [
    { desc: data.title, amount: data.price },
    { desc: "Processing Fee", amount: 250 }, //arbitrary number
  ];

  let y = tableTop + 25;
  items.forEach((item) => {
    doc.fontSize(10).text(item.desc, 50, y).text(`$${item.amount.toLocaleString()}`, 400, y);
    y += 20;
  });

  // total
  doc.moveTo(50, y + 10).lineTo(550, y + 10).stroke();
  doc.fontSize(12).text("TOTAL", 300, y + 20).text(`$${items.reduce((sum, i) => sum + i.amount, 0).toLocaleString()}`, 400, y + 20);

  const bottom = doc.page.height - 50; 
  // footer
  doc.fontSize(10).text("Thank you for your business!", 50, bottom - 35, { align: "center" });
  doc
    .fontSize(8)
    .text("If you have any questions about this invoice, please contact Garage, email: support@withgarage.com", 50, bottom-20, {
      align: "center",
    });

  return doc;
}

// drawField makes sure the lins in the "bill to" box end at the same length
function drawField(
    doc: PDFKit.PDFDocument,
    label: string,
    x: number,
    y: number,
    xEnd: number = 320 
  ) {
    doc.fontSize(10).text(label, x, y);
    const labelWidth = doc.widthOfString(label + " ");
    const lineStart = x + labelWidth;
    doc.moveTo(lineStart, y + 12).lineTo(xEnd, y + 12).stroke();
  }