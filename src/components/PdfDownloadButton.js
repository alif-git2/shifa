"use client";

import { useRef, useState } from "react";
import PdfRecord from "./PdfRecord";
import { getPdfLayout } from "@/lib/pdf-layout";
import {
  downloadPdfWithRealTemplate,
  isPdfTemplate,
  waitForImages,
} from "@/lib/pdf-template-browser";

// The original template PDF stays untouched and sharp. Only the dynamic
// form values are captured as a transparent overlay at this scale.
const PDF_EXPORT_SCALE = 2.5;

export default function PdfDownloadButton({ submission }) {
  const pdfRef = useRef(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const layout = getPdfLayout(submission.form_type);
  const usesRealPdfTemplate = isPdfTemplate(layout.template);

  async function downloadPdf() {
    if (!pdfRef.current || loading) return;

    setLoading(true);
    setError("");

    try {
      await document.fonts.ready;
      await waitForImages(pdfRef.current);

      const { default: html2canvas } = await import("html2canvas");
      const canvas = await html2canvas(pdfRef.current, {
        scale: PDF_EXPORT_SCALE,
        useCORS: true,
        allowTaint: false,
        backgroundColor: usesRealPdfTemplate ? null : "#ffffff",
        logging: false,
        imageTimeout: 15000,
        removeContainer: true,
        width: layout.canvas.width,
        height: layout.canvas.height,
        windowWidth: layout.canvas.width,
        windowHeight: layout.canvas.height,
        scrollX: 0,
        scrollY: 0,
      });

      const fileName = `${submission.patient_id || "shifa-form"}.pdf`;

      if (usesRealPdfTemplate) {
        await downloadPdfWithRealTemplate({
          canvas,
          template: layout.template,
          fileName,
        });
        return;
      }

      const [{ jsPDF }, image] = await Promise.all([
        import("jspdf"),
        Promise.resolve(canvas.toDataURL("image/png")),
      ]);

      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: [layout.pageMm.width, layout.pageMm.height],
        compress: true,
        putOnlyUsedFonts: true,
      });

      pdf.addImage(
        image,
        "PNG",
        0,
        0,
        layout.pageMm.width,
        layout.pageMm.height,
        undefined,
        "FAST"
      );

      pdf.save(fileName);
    } catch (downloadError) {
      console.error(downloadError);
      setError(
        "PDF তৈরি করা যায়নি। টেমপ্লেট ফাইল ও ইন্টারনেট সংযোগ পরীক্ষা করে আবার চেষ্টা করুন।"
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <button
        type="button"
        className="button button-primary button-full"
        onClick={downloadPdf}
        disabled={loading}
      >
        {loading ? "PDF তৈরি হচ্ছে..." : "PDF ডাউনলোড করুন"}
      </button>

      {error ? (
        <div className="error-box" style={{ marginTop: 10 }}>
          {error}
        </div>
      ) : null}

      <div
        aria-hidden="true"
        style={{
          position: "fixed",
          left: "-10000px",
          top: 0,
          width: layout.canvas.width,
          height: layout.canvas.height,
          pointerEvents: "none",
        }}
      >
        <PdfRecord
          ref={pdfRef}
          submission={submission}
          showTemplate={!usesRealPdfTemplate}
        />
      </div>
    </>
  );
}
