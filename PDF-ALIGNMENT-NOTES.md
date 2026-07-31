# PDF alignment notes

The project contains three fixed-position forms. Every final download uses the original source PDF as the background; only the entered values, checkmarks, and NID characters are captured as a transparent overlay.

| Form | Canvas | Source PDF page |
|---|---:|---:|
| Official record | 1240 x 1755 px | A4, 595 x 842.258 pt |
| Member form | 1240 x 1860 px | 595 x 892.5 pt |
| Refund form | 1240 x 1860 px | 595 x 892.5 pt |

## Real template files

- `public/templates/shifa-record-template-source.pdf`
- `public/templates/shifa-member-template-source.pdf`
- `public/templates/shifa-refund-template-source.pdf`

The PDF Layout Studio uses exact 1240 px page previews rendered from those source PDFs:

- `public/templates/shifa-record-template-editor-preview.png`
- `public/templates/shifa-member-template-editor-preview.png`
- `public/templates/shifa-refund-template-editor-preview.png`

These preview images are editor backgrounds only. The downloaded form and the editor's Test PDF both use the real PDF selected in `src/lib/pdf-layout.js`.

## Files to edit

- `src/lib/pdf-layout.js`: source-PDF paths, editor-preview paths, page sizes, text regions, checkboxes, and ID/NID cell coordinates.
- `src/components/PdfRecord.js`: form-specific overlay rendering, date formatting, checkmarks, and character boxes.
- `src/components/PdfDownloadButton.js`: captures the transparent overlay and combines it with the real PDF.
- `src/components/PdfLayoutStudio.js`: live editor and real-PDF Test PDF export.
- `src/lib/pdf-template-browser.js`: shared browser PDF-overlay helper.

## Date rules

- Official header and office dates: `DD/MM`, because `/ 2026` is already printed.
- Refund header and payment dates: `DD/MM`, because `/ 2026` is already printed.
- Refund treatment-period dates: full `DD/MM/YYYY`.
- Member dates: full `DD/MM/YYYY`; the dotted date region is covered before rendering.

## ID rules

- Official: `SRC-YYYY-######`
- Member: `MBR-YYYY-######`
- Refund: `RTF-YYYY-######`

## Important details

- ID/NID characters are rendered one per printed box.
- Checkbox coordinates target the printed square borders.
- Dynamic content is captured at 2.5x for normal downloads and 4x for Layout Studio test exports.
- The original PDF page stays sharp. The dynamic overlay is rasterized, so entered text is not selectable/searchable.
- The canvas aspect ratio must continue to match the source PDF page ratio.
- Do not point an `<img>` element directly at a PDF. The editor uses `editorTemplate`, while final export uses `template`.
