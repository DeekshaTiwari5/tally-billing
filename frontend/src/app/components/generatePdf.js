import { pdf } from "@react-pdf/renderer";
import InvoicePDF from "./InvoicePDF"; // Adjust the path as per your file structure

export const generatePDFBlob = async (formData) => {
  // Prevent missing values from crashing PDF generation
  const qty = Number(formData.quantity || 0);
  const rate = Number(formData.rate || 0);
  const cgstPercent = Number(formData.cgstPercent || 0);
  const sgstPercent = Number(formData.sgstPercent || 0);
  const igstPercent = Number(formData.igstPercent || 0);

  // Calculate
  const amount = qty * rate;
  const cgstAmount = (amount * cgstPercent) / 100;
  const sgstAmount = (amount * sgstPercent) / 100;
  const igstAmount = (amount * igstPercent) / 100;
  const total = amount + cgstAmount + sgstAmount + igstAmount;
  const roundedTotal = Math.round(total);

  // Values passed to PDF
  const amounts = {
    amount,
    cgstAmount,
    sgstAmount,
    igstAmount,
    total,
    roundedTotal,
  };

  try {
    const doc = <InvoicePDF formData={formData} amounts={amounts} />;
    const blob = await pdf(doc).toBlob();
    return blob;
  } catch (err) {
    console.error("PDF generation failed:", err);
    throw err;
  }
};
