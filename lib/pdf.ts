/** Build a PDF from an HTML table already in the page. Libraries load on demand. */
export async function downloadTablePdf(table: HTMLTableElement, title: string, subtitle: string, fileName: string) {
  const [{ jsPDF }, { autoTable }] = await Promise.all([import("jspdf"), import("jspdf-autotable")]);
  const doc = new jsPDF();
  doc.setFillColor(165, 15, 48);
  doc.rect(0, 0, 210, 26, "F");
  doc.setTextColor(255).setFontSize(18).text(title, 14, 12);
  doc.setFontSize(10).text(subtitle, 14, 20);
  autoTable(doc, { html: table, startY: 32, headStyles: { fillColor: [37, 18, 44] }, styles: { fontSize: 9, cellPadding: 3 } });
  doc.save(fileName);
}
