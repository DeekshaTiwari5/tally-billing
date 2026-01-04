import React from "react";
import { generatePDFBlob } from "./generatePdf";

const DownloadButton = ({ formData }) => {
  const handleDownload = async () => {
    const blob = await generatePDFBlob(formData);
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `Invoice_${formData.billNo || "Untitled"}.pdf`;
    link.click();
  };

  return <button onClick={handleDownload}>Download PDF</button>;
};

export default DownloadButton;
