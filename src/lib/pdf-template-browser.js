const PDF_LIB_SOURCES = [
  "https://cdn.jsdelivr.net/npm/pdf-lib@1.17.1/dist/pdf-lib.min.js",
  "https://unpkg.com/pdf-lib@1.17.1/dist/pdf-lib.min.js",
];

let pdfLibPromise;

export function isPdfTemplate(template) {
  return String(template || "")
    .split("?")[0]
    .toLowerCase()
    .endsWith(".pdf");
}

export function loadPdfLib() {
  if (typeof window === "undefined") {
    return Promise.reject(new Error("PDF library can only load in the browser."));
  }

  if (window.PDFLib?.PDFDocument) {
    return Promise.resolve(window.PDFLib);
  }

  if (pdfLibPromise) return pdfLibPromise;

  pdfLibPromise = new Promise((resolve, reject) => {
    const scriptId = "shifa-pdf-lib";
    document.getElementById(scriptId)?.remove();

    const loadSource = (sourceIndex) => {
      const source = PDF_LIB_SOURCES[sourceIndex];

      if (!source) {
        pdfLibPromise = undefined;
        reject(new Error("Could not load the PDF processing library."));
        return;
      }

      const script = document.createElement("script");
      script.id = scriptId;
      script.src = source;
      script.async = true;
      script.crossOrigin = "anonymous";

      script.addEventListener(
        "load",
        () => {
          if (window.PDFLib?.PDFDocument) {
            resolve(window.PDFLib);
          } else {
            script.remove();
            loadSource(sourceIndex + 1);
          }
        },
        { once: true }
      );

      script.addEventListener(
        "error",
        () => {
          script.remove();
          loadSource(sourceIndex + 1);
        },
        { once: true }
      );

      document.head.appendChild(script);
    };

    loadSource(0);
  });

  return pdfLibPromise;
}

export async function waitForImages(rootElement) {
  const images = Array.from(rootElement?.querySelectorAll?.("img") || []);

  await Promise.all(
    images.map(async (image) => {
      if (!image.complete || !image.naturalWidth) {
        await new Promise((resolve, reject) => {
          image.addEventListener("load", resolve, { once: true });
          image.addEventListener("error", reject, { once: true });
        });
      }

      if (typeof image.decode === "function") {
        await image.decode().catch(() => undefined);
      }
    })
  );
}

function canvasToBlob(canvas) {
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) resolve(blob);
      else reject(new Error("Could not create the PDF overlay image."));
    }, "image/png");
  });
}

function downloadBytes(bytes, fileName) {
  const blob = new Blob([bytes], { type: "application/pdf" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = fileName;
  link.style.display = "none";
  document.body.appendChild(link);
  link.click();
  link.remove();

  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export async function downloadPdfWithRealTemplate({ canvas, template, fileName }) {
  const [{ PDFDocument }, templateResponse, overlayBlob] = await Promise.all([
    loadPdfLib(),
    fetch(template, { cache: "no-store" }),
    canvasToBlob(canvas),
  ]);

  if (!templateResponse.ok) {
    throw new Error(
      `Template PDF could not be loaded (${templateResponse.status}): ${template}`
    );
  }

  const [templateBytes, overlayBytes] = await Promise.all([
    templateResponse.arrayBuffer(),
    overlayBlob.arrayBuffer(),
  ]);

  const pdfDocument = await PDFDocument.load(templateBytes);
  const [page] = pdfDocument.getPages();

  if (!page) {
    throw new Error("The template PDF does not contain a page.");
  }

  const overlayImage = await pdfDocument.embedPng(overlayBytes);
  const { width, height } = page.getSize();

  page.drawImage(overlayImage, {
    x: 0,
    y: 0,
    width,
    height,
  });

  const pdfBytes = await pdfDocument.save({
    useObjectStreams: true,
    addDefaultPage: false,
  });

  downloadBytes(pdfBytes, fileName);
}
