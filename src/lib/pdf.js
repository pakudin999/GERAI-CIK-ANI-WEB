// Jana PDF invois (delivery) dan sebut harga (majlis).
// Susun atur, pengiraan, nama fail dan format ID sama dengan asal. Hanya label datang dari copy.pdfLabels.
// jsPDF + autotable dimuat dinamik (import()) HANYA bila fungsi ni dipanggil, jadi tak masuk bundle awal.

import { pdfLabels } from '../data/copy.js';
import { PICKUP_OPTION } from '../data/constants.js';

let pdfLibPromise = null;

// Satu tempat sahaja untuk muat jsPDF + plugin autotable.
export const loadPdfLib = () => {
  if (!pdfLibPromise) {
    pdfLibPromise = Promise.all([import('jspdf'), import('jspdf-autotable')])
      .then(([jspdfMod, autoTableMod]) => {
        const jsPDF = jspdfMod.jsPDF || jspdfMod.default;
        if (!jsPDF) throw new Error('jsPDF library not found.');
        // Pasang plugin supaya doc.autoTable dan doc.lastAutoTable berfungsi macam asal.
        autoTableMod.applyPlugin(jsPDF);
        return jsPDF;
      })
      .catch((err) => {
        pdfLibPromise = null; // boleh cuba lagi
        throw err;
      });
  }
  return pdfLibPromise;
};

const primaryColor = '#8B5CF6'; // purple-500
const textColor = '#374151'; // gray-700
const lightTextColor = '#6B7280'; // gray-500

export const generateDeliveryPdf = async (orderItems, customerDetails, deliveryOption, totalAmount) => {
  const L = pdfLabels.delivery;
  try {
    const jsPDF = await loadPdfLib();

    const doc = new jsPDF({ unit: 'pt', format: 'a4' });
    const pageW = doc.internal.pageSize.getWidth();
    const margin = 40;
    let y = 0;

    // --- 1. Header ---
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(primaryColor);
    doc.setFontSize(28);
    doc.text(L.brand, margin, 60);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    doc.setTextColor(lightTextColor);
    doc.text(L.sub, margin, 78);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(16);
    doc.setTextColor(textColor);
    doc.text(L.title, pageW - margin, 60, { align: 'right' });

    y = 100;
    doc.setDrawColor('#E5E7EB'); // gray-200
    doc.setLineWidth(1.5);
    doc.line(margin, y, pageW - margin, y);
    y += 10;

    // --- 2. Invoice Details ---
    const now = new Date();
    const invoiceId = `GCA-${now.getFullYear()}${(now.getMonth() + 1).toString().padStart(2, '0')}${now.getDate().toString().padStart(2, '0')}-${now.getHours().toString().padStart(2, '0')}${now.getMinutes().toString().padStart(2, '0')}`;
    const issueDate = now.toLocaleDateString('ms-MY', { day: '2-digit', month: '2-digit', year: 'numeric' });

    let leftColY = y + 30;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(lightTextColor);
    doc.text(L.to, margin, leftColY);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(11);
    doc.setTextColor(textColor);
    doc.text(customerDetails.name, margin, leftColY + 15);
    doc.text(customerDetails.phone, margin, leftColY + 30);
    const addressLines = doc.splitTextToSize(customerDetails.address, (pageW / 2) - margin - 20);
    doc.text(addressLines, margin, leftColY + 45);
    const leftColEndY = leftColY + 45 + ((addressLines.length - 1) * 12 * 1.15);

    let rightColY = y + 30;
    const rightDetailsX = pageW - margin;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(lightTextColor);
    doc.text(L.number, rightDetailsX - 100, rightColY, { align: 'left' });
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(11);
    doc.setTextColor(textColor);
    doc.text(invoiceId, rightDetailsX, rightColY, { align: 'right' });

    rightColY += 20;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(lightTextColor);
    doc.text(L.date, rightDetailsX - 100, rightColY, { align: 'left' });
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(11);
    doc.setTextColor(textColor);
    doc.text(issueDate, rightDetailsX, rightColY, { align: 'right' });
    const rightColEndY = rightColY;

    y = Math.max(leftColEndY, rightColEndY) + 40;

    // --- 3. Order Table ---
    const head = [L.head];
    let itemCounter = 1;
    const body = Object.entries(orderItems).map(([name, { quantity, price }]) => [
      (itemCounter++).toString(),
      name,
      quantity.toString(),
      `RM ${price.toFixed(2)}`,
      `RM ${(price * quantity).toFixed(2)}`,
    ]);

    if (doc.autoTable) {
      doc.autoTable({
        startY: y,
        head: head,
        body: body,
        theme: 'grid',
        headStyles: {
          fillColor: primaryColor,
          textColor: '#FFFFFF',
          fontStyle: 'bold',
        },
        styles: {
          font: 'helvetica',
          fontSize: 10,
          cellPadding: 8,
        },
        columnStyles: {
          0: { halign: 'center', cellWidth: 35 },
          2: { halign: 'center' },
          3: { halign: 'right' },
          4: { halign: 'right' },
        },
      });
      y = doc.lastAutoTable.finalY;
    }

    // --- 4. Totals ---
    const totalsX = pageW - margin;
    const subTotal = Object.values(orderItems).reduce((acc, item) => acc + item.price * item.quantity, 0);
    let totalsY = y + 30;

    doc.setFontSize(11);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(textColor);
    doc.text(L.subtotal, totalsX - 120, totalsY, { align: 'right' });
    doc.text(`RM ${subTotal.toFixed(2)}`, totalsX, totalsY, { align: 'right' });
    totalsY += 20;

    const isPickup = deliveryOption.location === PICKUP_OPTION.location;
    doc.text(isPickup ? L.pickup : L.delivery, totalsX - 120, totalsY, { align: 'right' });
    doc.text(`RM ${deliveryOption.fee.toFixed(2)}`, totalsX, totalsY, { align: 'right' });
    totalsY += 20;

    doc.setLineWidth(1);
    doc.setDrawColor(lightTextColor);
    doc.line(totalsX - 250, totalsY, totalsX, totalsY);
    totalsY += 5;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(14);
    doc.setTextColor(primaryColor);
    doc.text(L.total, totalsX - 120, totalsY + 15, { align: 'right' });
    doc.text(`RM ${totalAmount.toFixed(2)}`, totalsX, totalsY + 15, { align: 'right' });
    y = totalsY + 15;

    // --- 5. Footer ---
    const pageHeight = doc.internal.pageSize.getHeight();
    const footerStartY = pageHeight - 80;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(textColor);
    doc.text(L.payTitle, margin, footerStartY);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(lightTextColor);
    doc.text(L.payNote, margin, footerStartY + 15);

    doc.setDrawColor('#E5E7EB'); // gray-200
    doc.line(margin, pageHeight - 40, pageW - margin, pageHeight - 40);

    doc.setFontSize(9);
    doc.setTextColor(lightTextColor);
    doc.text(L.thanks, pageW / 2, pageHeight - 25, { align: 'center' });

    // --- 6. Save ---
    const filename = `Invois_GeraiCikAni_${invoiceId}.pdf`;
    doc.save(filename);
  } catch (error) {
    console.error('Failed to generate PDF:', error);
    throw error;
  }
};

export const generateMajlisPdf = async (orderItems, customerDetails, totalAmount, deposit, eventDate) => {
  const L = pdfLabels.majlis;
  try {
    const jsPDF = await loadPdfLib();

    const doc = new jsPDF({ unit: 'pt', format: 'a4' });
    const pageW = doc.internal.pageSize.getWidth();
    const margin = 40;
    let y = 0;

    doc.setFont('helvetica', 'bold');
    doc.setTextColor(primaryColor);
    doc.setFontSize(28);
    doc.text(L.brand, margin, 60);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    doc.setTextColor(lightTextColor);
    doc.text(L.sub, margin, 78);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(16);
    doc.setTextColor(textColor);
    doc.text(L.title, pageW - margin, 60, { align: 'right' });

    y = 100;
    doc.setDrawColor('#E5E7EB');
    doc.setLineWidth(1.5);
    doc.line(margin, y, pageW - margin, y);
    y += 10;

    const now = new Date();
    const invoiceId = `GCA-M-${now.getFullYear()}${(now.getMonth() + 1).toString().padStart(2, '0')}${now.getDate().toString().padStart(2, '0')}-${now.getHours().toString().padStart(2, '0')}${now.getMinutes().toString().padStart(2, '0')}`;
    const issueDate = now.toLocaleDateString('ms-MY', { day: '2-digit', month: '2-digit', year: 'numeric' });

    let leftColY = y + 30;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(lightTextColor);
    doc.text(L.to, margin, leftColY);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(11);
    doc.setTextColor(textColor);
    doc.text(customerDetails.name, margin, leftColY + 15);
    doc.text(customerDetails.phone, margin, leftColY + 30);
    const addressLines = doc.splitTextToSize(`${L.addressPrefix}${customerDetails.address}`, (pageW / 2) - margin - 20);
    doc.text(addressLines, margin, leftColY + 45);
    const leftColEndY = leftColY + 45 + ((addressLines.length) * 12 * 1.15);

    let rightColY = y + 30;
    const rightDetailsX = pageW - margin;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(lightTextColor);
    doc.text(L.number, rightDetailsX - 110, rightColY, { align: 'left' });
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(11);
    doc.setTextColor(textColor);
    doc.text(invoiceId, rightDetailsX, rightColY, { align: 'right' });

    rightColY += 20;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(lightTextColor);
    doc.text(L.date, rightDetailsX - 110, rightColY, { align: 'left' });
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(11);
    doc.setTextColor(textColor);
    doc.text(issueDate, rightDetailsX, rightColY, { align: 'right' });

    rightColY += 20;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(lightTextColor);
    doc.text(L.eventDate, rightDetailsX - 110, rightColY, { align: 'left' });
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(11);
    doc.setTextColor(textColor);
    doc.text(eventDate ? new Date(eventDate).toLocaleDateString('ms-MY', { day: '2-digit', month: '2-digit', year: 'numeric' }) : L.noDate, rightDetailsX, rightColY, { align: 'right' });
    const rightColEndY = rightColY;

    y = Math.max(leftColEndY, rightColEndY) + 40;

    const head = [L.head];
    let itemCounter = 1;
    const body = Object.entries(orderItems).map(([name, { quantity, price }]) => [
      (itemCounter++).toString(),
      name,
      quantity.toString(),
      `RM ${price.toFixed(2)}`,
      `RM ${(price * quantity).toFixed(2)}`,
    ]);

    doc.autoTable({
      startY: y, head, body, theme: 'grid',
      headStyles: { fillColor: primaryColor, textColor: '#FFFFFF', fontStyle: 'bold' },
      styles: { font: 'helvetica', fontSize: 10, cellPadding: 8 },
      columnStyles: {
        0: { halign: 'center', cellWidth: 35 },
        2: { halign: 'center' },
        3: { halign: 'right' },
        4: { halign: 'right' },
      },
    });
    y = doc.lastAutoTable.finalY;

    const totalsX = pageW - margin;
    let totalsY = y + 30;

    doc.setFontSize(11);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(textColor);
    doc.text(L.total, totalsX - 120, totalsY, { align: 'right' });
    doc.text(`RM ${totalAmount.toFixed(2)}`, totalsX, totalsY, { align: 'right' });
    totalsY += 20;

    const depositAmount = parseFloat(deposit) || 0;
    doc.text(L.deposit, totalsX - 120, totalsY, { align: 'right' });
    doc.text(`RM ${depositAmount.toFixed(2)}`, totalsX, totalsY, { align: 'right' });
    totalsY += 20;

    doc.setLineWidth(1);
    doc.setDrawColor(lightTextColor);
    doc.line(totalsX - 250, totalsY, totalsX, totalsY);
    totalsY += 5;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(14);
    doc.setTextColor(primaryColor);
    doc.text(L.balance, totalsX - 120, totalsY + 15, { align: 'right' });
    doc.text(`RM ${(totalAmount - depositAmount).toFixed(2)}`, totalsX, totalsY + 15, { align: 'right' });

    const pageHeight = doc.internal.pageSize.getHeight();
    const footerStartY = pageHeight - 80;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(textColor);
    doc.text(L.noteTitle, margin, footerStartY);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(lightTextColor);
    doc.text(L.note, margin, footerStartY + 15);

    doc.setDrawColor('#E5E7EB');
    doc.line(margin, pageHeight - 40, pageW - margin, pageHeight - 40);

    doc.setFontSize(9);
    doc.setTextColor(lightTextColor);
    doc.text(L.thanks, pageW / 2, pageHeight - 25, { align: 'center' });

    const filename = `SebutHarga_Majlis_GeraiCikAni_${invoiceId}.pdf`;
    doc.save(filename);
  } catch (error) {
    console.error('Failed to generate Majlis PDF:', error);
    throw error;
  }
};
