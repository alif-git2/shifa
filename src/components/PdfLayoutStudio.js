"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { PDF_LAYOUTS } from "@/lib/pdf-layout";
import {
  downloadPdfWithRealTemplate,
  isPdfTemplate,
  waitForImages,
} from "@/lib/pdf-template-browser";

const STORAGE_KEY = "shifa-pdf-layout-studio-v1";

const FORM_OPTIONS = [
  { value: "member_form", label: "সদস্য ফর্ম" },
  { value: "official_record", label: "অফিসিয়াল রেকর্ড ফর্ম" },
  { value: "refund_form", label: "টাকা ফেরত ফর্ম" },
];

const SAMPLE_VALUES = {
  official_record: {
    patientId: "SRC-2026-000001",
    formCreatedDate: "৩০/০৭",
    workStartDate: "৩০/০৭",
    patientName: "মোঃ রোমানুল্লাহ আল মাসউদ",
    age: "২৬",
    motherName: "মোছাঃ বিদ্যুৎনা",
    guardianName: "মোঃ আব্দুল্লাহ",
    mobile: "০১৭৬৭৭৪৫৪৫২",
    address: "গ্রাম: কলসিন্দুর, ডাকঘর: কলসিন্দুর-২৪১৬, থানা: ধোবাউড়া, জেলা: ময়মনসিংহ",
    referrerName: "সার্ভিস হাফিজী",
    targetName: "শাম্মু আক্তার",
    targetGuardianName: "মোঃ ওবায়দুল্লাহ",
    targetMotherName: "মোছাঃ শিরিন",
    targetAddress: "গ্রাম: গাজীপুর, ডাকঘর: গাজীপুর-১৭০০, থানা: দাউদকান্দি, জেলা: কুমিল্লা",
    otherWorkType: "",
    officeEndDate: "০২/০৮",
    parcelDate: "০২/০৮",
  },
  member_form: {
    memberId: "MBR-2026-000001",
    formCreatedDate: "31/07/2026",
    patientName: "Rakib",
    guardianName: "মোঃ আব্দুল্লাহ",
    motherName: "মোছাঃ রহিমা",
    village: "কলসিন্দুর",
    postOffice: "কলসিন্দুর",
    upazila: "ধোবাউড়া",
    district: "ময়মনসিংহ",
    targetName: "শাম্মু আক্তার",
    targetGuardianName: "মোঃ ওবায়দুল্লাহ",
    targetMotherName: "মোছাঃ শিরিন",
    targetAddressFirst: "গ্রাম: গাজীপুর",
    targetAddressRest: "ডাকঘর: গাজীপুর-১৭০০, থানা: দাউদকান্দি, জেলা: কুমিল্লা",
    expensePresent: "500",
    expenseControl: "1000",
    expenseSeparation: "0",
    expenseJinnMagic: "1500",
    expenseOther: "200",
    expenseTotal: "3200",
    expensePaid: "2000",
    expenseDue: "1200",
    patientSignature: "রাকিব",
    patientSignatureDate: "31/07/2026",
    practitionerSignature: "মাওলানা আব্দুল্লাহ",
    practitionerSignatureDate: "31/07/2026",
  },
  refund_form: {
    refundId: "RTF-2026-000001",
    formCreatedDate: "৩০/০৭",
    refundDate: "৩১/০৭",
    patientName: "মোঃ রোমানুল্লাহ আল মাসউদ",
    age: "২৬",
    guardianName: "মোঃ আব্দুল্লাহ",
    motherName: "মোছাঃ রহিমা",
    mobile: "০১৭৬৭৭৪৫৪৫২",
    address: "গ্রাম: কলসিন্দুর, ডাকঘর: কলসিন্দুর-২৪১৬, থানা: ধোবাউড়া, জেলা: ময়মনসিংহ",
    treatmentStartDate: "15/07/2026",
    treatmentEndDate: "30/07/2026",
    contractRefundAmount: "5000",
    refundAmount: "4500",
    refundPaymentDate: "৩১/০৭",
    refundPaymentAmount: "4500",
    comments: "চুক্তির শর্ত অনুযায়ী টাকা ফেরত প্রদান করা হয়েছে।",
    patientSignature: "রোমানুল্লাহ",
    practitionerSignature: "মাওলানা আব্দুল্লাহ",
  },
};

const CHECK_LABELS = {
  patientModeOnline: "অনলাইন",
  patientModeOffline: "অফলাইন",
  patientGenderMale: "পুরুষ",
  patientGenderFemale: "নারী",
  targetGenderMale: "লক্ষ্য ব্যক্তি—পুরুষ",
  targetGenderFemale: "লক্ষ্য ব্যক্তি—নারী",
  workTypeControl: "বশীকরণ",
  workTypeSeparation: "বিচ্ছেদ",
  workTypeMarriage: "বিবাহ",
  workTypeJinn: "জিন",
  workTypeMagic: "যাদু",
  workTypeFamily: "পারিবারিক সমস্যা",
  problemControl: "বশীকরণ",
  problemSeparation: "বিচ্ছেদ",
  problemMarriage: "বিবাহ",
  problemJinn: "জিন",
  problemMagic: "যাদু",
  problemFamily: "পারিবারিক সমস্যা",
  paymentMfs: "নগদ MFS",
  paymentCash: "হ্যান্ড ক্যাশ",
  paymentBkash: "বিকাশ",
  paymentRocket: "রকেট",
  paymentBank: "ব্যাংক ট্রান্সফার",
};

function cloneLayouts() {
  return JSON.parse(JSON.stringify(PDF_LAYOUTS));
}

function mergeSavedLayouts(savedLayouts) {
  const merged = cloneLayouts();

  for (const formType of Object.keys(merged)) {
    const saved = savedLayouts?.[formType];
    if (!saved) continue;

    merged[formType] = {
      ...merged[formType],
      ...saved,
      // Always retain the current source PDF and its exact editor preview.
      template: PDF_LAYOUTS[formType].template,
      editorTemplate: PDF_LAYOUTS[formType].editorTemplate,
      canvas: { ...PDF_LAYOUTS[formType].canvas },
      pageMm: { ...PDF_LAYOUTS[formType].pageMm },
      fields: {
        ...PDF_LAYOUTS[formType].fields,
        ...(saved.fields || {}),
      },
      checks: {
        ...(PDF_LAYOUTS[formType].checks || {}),
        ...(saved.checks || {}),
      },
      nid: saved.nid ?? PDF_LAYOUTS[formType].nid,
    };
  }

  return merged;
}

function fitFontSize(value, style) {
  const textLength = Array.from(String(value || "")).length;
  const { fontSize = 24, maxChars, minFontSize = fontSize } = style;
  if (!maxChars || textLength <= maxChars) return fontSize;
  return Math.max(minFontSize, Math.floor(fontSize * (maxChars / Math.max(textLength, 1))));
}

function CheckGlyph({ style }) {
  const width = Number(style.width || 22);
  const height = Number(style.height || 23);
  const strokeWidth = Number(style.strokeWidth || 3.2);

  return (
    <svg width={width} height={height} viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M4 12.5 9.2 18 20 4.8"
        fill="none"
        stroke={style.color || "#111111"}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function FieldOverlay({ name, style, value, selected, interactive, onPointerDown, onSelect }) {
  const multiline = Boolean(style.multiline);
  const fontSize = fitFontSize(value, style);

  return (
    <div
      data-layout-kind="field"
      data-layout-name={name}
      onPointerDown={interactive ? (event) => onPointerDown(event, "field", name, "move") : undefined}
      onClick={interactive ? (event) => { event.stopPropagation(); onSelect("field", name); } : undefined}
      style={{
        position: "absolute",
        left: style.left,
        top: style.top,
        width: style.width,
        height: style.height,
        display: multiline ? "block" : "flex",
        alignItems: multiline ? undefined : "center",
        justifyContent:
          style.align === "center" ? "center" : style.align === "right" ? "flex-end" : "flex-start",
        fontSize,
        lineHeight: style.lineHeight || 1.08,
        fontWeight: style.fontWeight || 400,
        color: style.color || "#111111",
        background: style.cover ? "#ffffff" : "transparent",
        paddingTop: multiline ? style.paddingTop || 0 : 0,
        paddingRight: style.paddingRight || (style.cover ? 4 : 0),
        paddingLeft: style.paddingLeft || (style.cover ? 4 : 0),
        overflow: "hidden",
        whiteSpace: multiline ? "normal" : "nowrap",
        overflowWrap: multiline ? "anywhere" : "normal",
        textAlign: style.align || "left",
        letterSpacing: style.letterSpacing ?? "-0.15px",
        cursor: interactive ? "move" : "default",
        outline: interactive ? (selected ? "3px solid #dc2626" : "1.5px dashed rgba(37,99,235,.9)") : "none",
        outlineOffset: -1,
        userSelect: interactive ? "none" : "text",
        zIndex: selected ? 6 : 3,
      }}
    >
      {value}
      {interactive ? (
        <span
          aria-hidden="true"
          style={{
            position: "absolute",
            left: 2,
            top: 1,
            maxWidth: "calc(100% - 4px)",
            padding: "1px 4px",
            borderRadius: 3,
            background: selected ? "#dc2626" : "#2563eb",
            color: "#fff",
            font: "600 11px/1.35 Arial, sans-serif",
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
            opacity: selected ? 1 : 0.82,
            pointerEvents: "none",
          }}
        >
          {name}
        </span>
      ) : null}
      {interactive && selected ? (
        <button
          type="button"
          aria-label={`${name} resize`}
          onPointerDown={(event) => onPointerDown(event, "field", name, "resize")}
          style={{
            position: "absolute",
            right: -7,
            bottom: -7,
            width: 18,
            height: 18,
            minHeight: 18,
            padding: 0,
            border: "2px solid #fff",
            borderRadius: 3,
            background: "#dc2626",
            cursor: "nwse-resize",
          }}
        />
      ) : null}
    </div>
  );
}

function CheckOverlay({ name, style, selected, interactive, onPointerDown, onSelect }) {
  const width = Number(style.width || 22);
  const height = Number(style.height || 23);

  return (
    <div
      data-layout-kind="check"
      data-layout-name={name}
      onPointerDown={interactive ? (event) => onPointerDown(event, "check", name, "move") : undefined}
      onClick={interactive ? (event) => { event.stopPropagation(); onSelect("check", name); } : undefined}
      style={{
        position: "absolute",
        left: style.left,
        top: style.top,
        width,
        height,
        cursor: interactive ? "move" : "default",
        outline: interactive ? (selected ? "3px solid #dc2626" : "1.5px dashed #7c3aed") : "none",
        outlineOffset: 2,
        zIndex: selected ? 7 : 4,
        userSelect: "none",
      }}
    >
      <CheckGlyph style={style} />
      {interactive ? (
        <span
          style={{
            position: "absolute",
            left: 0,
            bottom: height + 4,
            padding: "1px 4px",
            borderRadius: 3,
            background: selected ? "#dc2626" : "#7c3aed",
            color: "#fff",
            font: "600 11px/1.35 Arial, sans-serif",
            whiteSpace: "nowrap",
            pointerEvents: "none",
          }}
        >
          {CHECK_LABELS[name] || name}
        </span>
      ) : null}
    </div>
  );
}

function NidOverlay({ style, selected, interactive, onPointerDown, onSelect }) {
  const characters = Array.from("51229671431234567890").slice(0, style.cells);
  const width = style.cellWidth * style.cells;

  return (
    <div
      data-layout-kind="nid"
      data-layout-name="nid"
      onPointerDown={interactive ? (event) => onPointerDown(event, "nid", "nid", "move") : undefined}
      onClick={interactive ? (event) => { event.stopPropagation(); onSelect("nid", "nid"); } : undefined}
      style={{
        position: "absolute",
        left: style.left,
        top: style.top,
        width,
        height: style.cellHeight,
        cursor: interactive ? "move" : "default",
        outline: interactive ? (selected ? "3px solid #dc2626" : "1.5px dashed #ea580c") : "none",
        outlineOffset: 2,
        zIndex: selected ? 7 : 4,
        userSelect: "none",
      }}
    >
      {characters.map((character, index) => (
        <div
          key={`${index}-${character}`}
          style={{
            position: "absolute",
            left: index * style.cellWidth,
            top: 0,
            width: style.cellWidth,
            height: style.cellHeight,
            display: "grid",
            placeItems: "center",
            paddingTop: 1,
            fontSize: style.fontSize,
            lineHeight: 1,
            fontWeight: 400,
            color: "#111111",
          }}
        >
          {character}
        </div>
      ))}
      {interactive ? (
        <span
          style={{
            position: "absolute",
            left: 0,
            bottom: style.cellHeight + 4,
            padding: "1px 4px",
            borderRadius: 3,
            background: selected ? "#dc2626" : "#ea580c",
            color: "#fff",
            font: "600 11px/1.35 Arial, sans-serif",
            pointerEvents: "none",
          }}
        >
          NID boxes
        </span>
      ) : null}
    </div>
  );
}

function LayoutCanvas({ layout, samples, interactive = false, selected, onSelect, onPointerDown, canvasRef, showGrid, gridSize, renderTemplate = true }) {
  return (
    <div
      ref={canvasRef}
      onClick={interactive ? () => onSelect(null, null) : undefined}
      style={{
        position: "relative",
        width: layout.canvas.width,
        height: layout.canvas.height,
        overflow: "hidden",
        background: renderTemplate ? "#ffffff" : "transparent",
        fontFamily: "inherit",
        fontSynthesis: "none",
      }}
    >
      {renderTemplate ? (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={layout.editorTemplate || layout.template}
            alt="Source PDF page preview"
            width={layout.canvas.width}
            height={layout.canvas.height}
            draggable="false"
            style={{
              position: "absolute",
              inset: 0,
              width: layout.canvas.width,
              height: layout.canvas.height,
              display: "block",
              userSelect: "none",
              pointerEvents: "none",
            }}
          />
        </>
      ) : null}

      {showGrid && interactive ? (
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 2,
            pointerEvents: "none",
            backgroundImage:
              "linear-gradient(rgba(14,116,144,.22) 1px, transparent 1px), linear-gradient(90deg, rgba(14,116,144,.22) 1px, transparent 1px)",
            backgroundSize: `${gridSize}px ${gridSize}px`,
          }}
        />
      ) : null}

      {Object.entries(layout.fields).map(([name, style]) => (
        <FieldOverlay
          key={name}
          name={name}
          style={style}
          value={samples[name] ?? name}
          interactive={interactive}
          selected={selected?.kind === "field" && selected?.name === name}
          onSelect={onSelect}
          onPointerDown={onPointerDown}
        />
      ))}

      {Object.entries(layout.checks || {}).map(([name, style]) => (
        <CheckOverlay
          key={name}
          name={name}
          style={style}
          interactive={interactive}
          selected={selected?.kind === "check" && selected?.name === name}
          onSelect={onSelect}
          onPointerDown={onPointerDown}
        />
      ))}

      {layout.nid ? (
        <NidOverlay
          style={layout.nid}
          interactive={interactive}
          selected={selected?.kind === "nid"}
          onSelect={onSelect}
          onPointerDown={onPointerDown}
        />
      ) : null}
    </div>
  );
}

function numericValue(value, fallback = 0) {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

function PropertyInput({ label, value, onChange, step = 1, min, max }) {
  return (
    <label className="layout-studio-property">
      <span>{label}</span>
      <input
        type="number"
        value={value ?? ""}
        step={step}
        min={min}
        max={max}
        onChange={(event) => onChange(numericValue(event.target.value, value || 0))}
      />
    </label>
  );
}

function cssForSelection(kind, style) {
  if (!style) return "";
  if (kind === "field") {
    return [
      "position: absolute;",
      `left: ${style.left}px;`,
      `top: ${style.top}px;`,
      `width: ${style.width}px;`,
      `height: ${style.height}px;`,
      `font-size: ${style.fontSize}px;`,
      `font-weight: ${style.fontWeight || 400};`,
      `line-height: ${style.lineHeight || 1.08};`,
      `text-align: ${style.align || "left"};`,
      `padding-top: ${style.paddingTop || 0}px;`,
      `padding-right: ${style.paddingRight || 0}px;`,
    ].join("\n");
  }

  if (kind === "check") {
    return [
      "position: absolute;",
      `left: ${style.left}px;`,
      `top: ${style.top}px;`,
      `width: ${style.width || 22}px;`,
      `height: ${style.height || 23}px;`,
      `/* check stroke: ${style.strokeWidth || 3.2}px */`,
    ].join("\n");
  }

  return [
    "position: absolute;",
    `left: ${style.left}px;`,
    `top: ${style.top}px;`,
    `width: ${style.cellWidth * style.cells}px;`,
    `height: ${style.cellHeight}px;`,
    `/* cellWidth: ${style.cellWidth}px; cells: ${style.cells}; fontSize: ${style.fontSize}px */`,
  ].join("\n");
}

async function copyText(text) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  document.execCommand("copy");
  textarea.remove();
}


export default function PdfLayoutStudio() {
  const [formType, setFormType] = useState("member_form");
  const [layouts, setLayouts] = useState(cloneLayouts);
  const [samples, setSamples] = useState(() => JSON.parse(JSON.stringify(SAMPLE_VALUES)));
  const [selected, setSelected] = useState({ kind: "field", name: "memberId" });
  const [zoom, setZoom] = useState(60);
  const [showGrid, setShowGrid] = useState(true);
  const [gridSize, setGridSize] = useState(10);
  const [snapToGrid, setSnapToGrid] = useState(false);
  const [notice, setNotice] = useState("");
  const [downloading, setDownloading] = useState(false);
  const dragRef = useRef(null);
  const captureRef = useRef(null);

  const layout = layouts[formType];
  const scale = zoom / 100;
  const selectedStyle = useMemo(() => {
    if (!selected) return null;
    if (selected.kind === "field") return layout.fields[selected.name] || null;
    if (selected.kind === "check") return layout.checks[selected.name] || null;
    if (selected.kind === "nid") return layout.nid || null;
    return null;
  }, [layout, selected]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) return;
      const parsed = JSON.parse(saved);
      if (parsed?.layouts) setLayouts(mergeSavedLayouts(parsed.layouts));
      if (parsed?.samples) setSamples(parsed.samples);
    } catch (error) {
      console.warn("Could not restore PDF layout draft", error);
    }
  }, []);

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({ layouts, samples }));
      } catch (error) {
        console.warn("Could not save PDF layout draft", error);
      }
    }, 250);
    return () => window.clearTimeout(timeout);
  }, [layouts, samples]);

  useEffect(() => {
    function onPointerMove(event) {
      const drag = dragRef.current;
      if (!drag) return;
      const dx = (event.clientX - drag.startX) / scale;
      const dy = (event.clientY - drag.startY) / scale;

      setLayouts((current) => {
        const next = JSON.parse(JSON.stringify(current));
        const currentLayout = next[formType];
        const target =
          drag.kind === "field"
            ? currentLayout.fields[drag.name]
            : drag.kind === "check"
              ? currentLayout.checks[drag.name]
              : currentLayout.nid;

        if (drag.action === "resize" && drag.kind === "field") {
          target.width = Math.max(20, Math.round(drag.original.width + dx));
          target.height = Math.max(20, Math.round(drag.original.height + dy));
        } else {
          let left = drag.original.left + dx;
          let top = drag.original.top + dy;
          if (snapToGrid) {
            left = Math.round(left / gridSize) * gridSize;
            top = Math.round(top / gridSize) * gridSize;
          }
          target.left = Math.round(left);
          target.top = Math.round(top);
        }
        return next;
      });
    }

    function onPointerUp() {
      dragRef.current = null;
      document.body.style.cursor = "";
    }

    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("pointercancel", onPointerUp);
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
    };
  }, [formType, gridSize, scale, snapToGrid]);

  useEffect(() => {
    function onKeyDown(event) {
      if (!selected || !["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(event.key)) return;
      const targetTag = event.target?.tagName?.toLowerCase();
      if (["input", "textarea", "select"].includes(targetTag)) return;
      event.preventDefault();
      const amount = event.shiftKey ? 10 : 1;
      const delta = {
        ArrowLeft: [-amount, 0],
        ArrowRight: [amount, 0],
        ArrowUp: [0, -amount],
        ArrowDown: [0, amount],
      }[event.key];
      updateSelected((style) => ({ ...style, left: style.left + delta[0], top: style.top + delta[1] }));
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  function selectItem(kind, name) {
    setSelected(kind ? { kind, name } : null);
  }

  function beginDrag(event, kind, name, action) {
    event.preventDefault();
    event.stopPropagation();
    selectItem(kind, name);
    const style =
      kind === "field" ? layout.fields[name] : kind === "check" ? layout.checks[name] : layout.nid;
    dragRef.current = {
      kind,
      name,
      action,
      startX: event.clientX,
      startY: event.clientY,
      original: { ...style },
    };
    document.body.style.cursor = action === "resize" ? "nwse-resize" : "move";
    event.currentTarget.setPointerCapture?.(event.pointerId);
  }

  function updateSelected(updater) {
    if (!selected) return;
    setLayouts((current) => {
      const next = JSON.parse(JSON.stringify(current));
      const currentLayout = next[formType];
      const source =
        selected.kind === "field"
          ? currentLayout.fields[selected.name]
          : selected.kind === "check"
            ? currentLayout.checks[selected.name]
            : currentLayout.nid;
      const updated = updater({ ...source });
      if (selected.kind === "field") currentLayout.fields[selected.name] = updated;
      else if (selected.kind === "check") currentLayout.checks[selected.name] = updated;
      else currentLayout.nid = updated;
      return next;
    });
  }

  function setSelectedProperty(key, value) {
    updateSelected((style) => ({ ...style, [key]: value }));
  }

  function changeForm(nextFormType) {
    setFormType(nextFormType);
    const firstField = Object.keys(layouts[nextFormType].fields)[0];
    setSelected({ kind: "field", name: firstField });
  }

  function resetCurrentForm() {
    setLayouts((current) => ({ ...current, [formType]: JSON.parse(JSON.stringify(PDF_LAYOUTS[formType])) }));
    setSamples((current) => ({ ...current, [formType]: JSON.parse(JSON.stringify(SAMPLE_VALUES[formType])) }));
    setNotice("এই ফর্মের layout মূল অবস্থায় ফিরিয়ে দেওয়া হয়েছে।");
  }

  async function copySelectedCss() {
    if (!selectedStyle || !selected) return;
    await copyText(cssForSelection(selected.kind, selectedStyle));
    setNotice("Selected item-এর CSS কপি হয়েছে।");
  }

  async function copyFormConfig() {
    const code = `${formType}: ${JSON.stringify(layout, null, 2)},`;
    await copyText(code);
    setNotice("পুরো form layout config কপি হয়েছে। এটি src/lib/pdf-layout.js-এ সংশ্লিষ্ট block-এর জায়গায় paste করুন।");
  }

  function downloadJson() {
    const blob = new Blob([JSON.stringify({ [formType]: layout }, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${formType}-pdf-layout.json`;
    link.click();
    URL.revokeObjectURL(url);
  }

  async function downloadTestPdf() {
    if (!captureRef.current || downloading) return;
    setDownloading(true);
    setNotice("");

    try {
      await document.fonts.ready;
      await waitForImages(captureRef.current);

      const { default: html2canvas } = await import("html2canvas");
      const canvas = await html2canvas(captureRef.current, {
        scale: 4,
        useCORS: true,
        allowTaint: false,
        backgroundColor: null,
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

      const fileName = `${formType}-layout-test.pdf`;

      if (isPdfTemplate(layout.template)) {
        await downloadPdfWithRealTemplate({
          canvas,
          template: layout.template,
          fileName,
        });
      } else {
        const { jsPDF } = await import("jspdf");
        const pdf = new jsPDF({
          orientation: "portrait",
          unit: "mm",
          format: [layout.pageMm.width, layout.pageMm.height],
          compress: true,
          putOnlyUsedFonts: true,
        });
        pdf.addImage(
          canvas.toDataURL("image/png"),
          "PNG",
          0,
          0,
          layout.pageMm.width,
          layout.pageMm.height,
          undefined,
          "SLOW"
        );
        pdf.save(fileName);
      }

      setNotice("Real source PDF-এর ওপর current layout বসিয়ে Test PDF ডাউনলোড হয়েছে।");
    } catch (error) {
      console.error(error);
      setNotice("Test PDF তৈরি করা যায়নি। Template path, internet connection এবং Browser Console পরীক্ষা করুন।");
    } finally {
      setDownloading(false);
    }
  }

  const selectionList = [
    ...Object.keys(layout.fields).map((name) => ({ kind: "field", name, label: `Text: ${name}` })),
    ...Object.keys(layout.checks || {}).map((name) => ({ kind: "check", name, label: `✓ ${CHECK_LABELS[name] || name}` })),
    ...(layout.nid ? [{ kind: "nid", name: "nid", label: "NID boxes" }] : []),
  ];

  return (
    <main className="layout-studio-page">
      <section className="layout-studio-heading">
        <div>
          <h1 className="page-title">PDF Layout Studio</h1>
          <p className="page-subtitle">
            Real source PDF-এর exact page preview-এর ওপর text, checkbox এবং NID box drag করে position ঠিক করুন। কাজ শেষে config কপি করে
            <code> src/lib/pdf-layout.js</code>-এ paste করুন।
          </p>
        </div>
        <a href="/dashboard" className="button button-secondary">ড্যাশবোর্ডে ফিরুন</a>
      </section>

      <section className="layout-studio-toolbar card">
        <label>
          <span>ফর্ম</span>
          <select value={formType} onChange={(event) => changeForm(event.target.value)}>
            {FORM_OPTIONS.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
          </select>
        </label>
        <div className="layout-studio-source-badge" title={layout.template}>
          <span>Source PDF</span>
          <strong>{layout.template.split("/").pop()}</strong>
        </div>
        <label>
          <span>Zoom</span>
          <select value={zoom} onChange={(event) => setZoom(Number(event.target.value))}>
            {[35, 45, 55, 60, 70, 80, 100].map((value) => <option key={value} value={value}>{value}%</option>)}
          </select>
        </label>
        <label>
          <span>Grid size</span>
          <input type="number" min="2" max="100" value={gridSize} onChange={(event) => setGridSize(Math.max(2, Number(event.target.value) || 10))} />
        </label>
        <label className="layout-studio-toggle">
          <input type="checkbox" checked={showGrid} onChange={(event) => setShowGrid(event.target.checked)} />
          <span>Grid দেখান</span>
        </label>
        <label className="layout-studio-toggle">
          <input type="checkbox" checked={snapToGrid} onChange={(event) => setSnapToGrid(event.target.checked)} />
          <span>Grid snap</span>
        </label>
      </section>

      {notice ? <div className="success-box layout-studio-notice">{notice}</div> : null}

      <section className="layout-studio-workspace">
        <aside className="layout-studio-sidebar card">
          <h2>Elements</h2>
          <div className="layout-studio-element-list">
            {selectionList.map((item) => (
              <button
                type="button"
                key={`${item.kind}-${item.name}`}
                className={selected?.kind === item.kind && selected?.name === item.name ? "is-selected" : ""}
                onClick={() => selectItem(item.kind, item.name)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </aside>

        <div className="layout-studio-preview card">
          <div
            className="layout-studio-scaled-stage"
            style={{ width: layout.canvas.width * scale, height: layout.canvas.height * scale }}
          >
            <div style={{ transform: `scale(${scale})`, transformOrigin: "top left" }}>
              <LayoutCanvas
                layout={layout}
                samples={samples[formType]}
                interactive
                selected={selected}
                onSelect={selectItem}
                onPointerDown={beginDrag}
                showGrid={showGrid}
                gridSize={gridSize}
              />
            </div>
          </div>
        </div>

        <aside className="layout-studio-properties card">
          <h2>Properties</h2>
          {!selectedStyle || !selected ? (
            <p className="page-subtitle">কোনো element নির্বাচন করুন।</p>
          ) : (
            <>
              <div className="layout-studio-selected-name">
                <strong>{selected.name}</strong>
                <span>{selected.kind}</span>
              </div>
              <div className="layout-studio-property-grid">
                <PropertyInput label="Left (X)" value={selectedStyle.left} onChange={(value) => setSelectedProperty("left", value)} />
                <PropertyInput label="Top (Y)" value={selectedStyle.top} onChange={(value) => setSelectedProperty("top", value)} />

                {selected.kind === "field" ? (
                  <>
                    <PropertyInput label="Width" value={selectedStyle.width} min={20} onChange={(value) => setSelectedProperty("width", value)} />
                    <PropertyInput label="Height" value={selectedStyle.height} min={20} onChange={(value) => setSelectedProperty("height", value)} />
                    <PropertyInput label="Font size" value={selectedStyle.fontSize} min={8} onChange={(value) => setSelectedProperty("fontSize", value)} />
                    <PropertyInput label="Min font" value={selectedStyle.minFontSize ?? selectedStyle.fontSize} min={8} onChange={(value) => setSelectedProperty("minFontSize", value)} />
                    <PropertyInput label="Line height" value={selectedStyle.lineHeight || 1.08} step={0.05} min={0.5} max={3} onChange={(value) => setSelectedProperty("lineHeight", value)} />
                    <PropertyInput label="Font weight" value={selectedStyle.fontWeight || 400} step={100} min={100} max={900} onChange={(value) => setSelectedProperty("fontWeight", value)} />
                    <PropertyInput label="Padding top" value={selectedStyle.paddingTop || 0} onChange={(value) => setSelectedProperty("paddingTop", value)} />
                    <PropertyInput label="Padding right" value={selectedStyle.paddingRight || 0} onChange={(value) => setSelectedProperty("paddingRight", value)} />
                    <PropertyInput label="Max chars" value={selectedStyle.maxChars || 0} min={0} onChange={(value) => setSelectedProperty("maxChars", value)} />
                    <label className="layout-studio-property layout-studio-property-wide">
                      <span>Alignment</span>
                      <select value={selectedStyle.align || "left"} onChange={(event) => setSelectedProperty("align", event.target.value)}>
                        <option value="left">Left</option>
                        <option value="center">Center</option>
                        <option value="right">Right</option>
                      </select>
                    </label>
                    <label className="layout-studio-property layout-studio-property-wide">
                      <span>Preview text</span>
                      <textarea
                        value={samples[formType][selected.name] ?? ""}
                        onChange={(event) => setSamples((current) => ({
                          ...current,
                          [formType]: { ...current[formType], [selected.name]: event.target.value },
                        }))}
                      />
                    </label>
                    <label className="layout-studio-toggle layout-studio-property-wide">
                      <input type="checkbox" checked={Boolean(selectedStyle.multiline)} onChange={(event) => setSelectedProperty("multiline", event.target.checked)} />
                      <span>Multiline text</span>
                    </label>
                    <label className="layout-studio-toggle layout-studio-property-wide">
                      <input type="checkbox" checked={Boolean(selectedStyle.cover)} onChange={(event) => setSelectedProperty("cover", event.target.checked)} />
                      <span>White background cover</span>
                    </label>
                  </>
                ) : null}

                {selected.kind === "check" ? (
                  <>
                    <PropertyInput label="Width" value={selectedStyle.width || 22} min={8} onChange={(value) => setSelectedProperty("width", value)} />
                    <PropertyInput label="Height" value={selectedStyle.height || 23} min={8} onChange={(value) => setSelectedProperty("height", value)} />
                    <PropertyInput label="Stroke" value={selectedStyle.strokeWidth || 3.2} step={0.1} min={1} max={8} onChange={(value) => setSelectedProperty("strokeWidth", value)} />
                  </>
                ) : null}

                {selected.kind === "nid" ? (
                  <>
                    <PropertyInput label="Cell width" value={selectedStyle.cellWidth} step={0.1} min={10} onChange={(value) => setSelectedProperty("cellWidth", value)} />
                    <PropertyInput label="Cell height" value={selectedStyle.cellHeight} step={0.1} min={10} onChange={(value) => setSelectedProperty("cellHeight", value)} />
                    <PropertyInput label="Cells" value={selectedStyle.cells} min={1} max={30} onChange={(value) => setSelectedProperty("cells", Math.round(value))} />
                    <PropertyInput label="Font size" value={selectedStyle.fontSize} min={8} onChange={(value) => setSelectedProperty("fontSize", value)} />
                  </>
                ) : null}
              </div>
              <p className="layout-studio-tip">Arrow key = 1px, Shift + Arrow = 10px.</p>
              <button type="button" className="button button-secondary button-full" onClick={copySelectedCss}>Selected CSS কপি</button>
            </>
          )}

          <div className="layout-studio-actions">
            <button type="button" className="button button-primary button-full" onClick={copyFormConfig}>পুরো config কপি</button>
            <button type="button" className="button button-secondary button-full" onClick={downloadTestPdf} disabled={downloading}>
              {downloading ? "PDF তৈরি হচ্ছে..." : "Test PDF ডাউনলোড"}
            </button>
            <button type="button" className="button button-secondary button-full" onClick={downloadJson}>JSON ডাউনলোড</button>
            <button type="button" className="button button-danger button-full" onClick={resetCurrentForm}>এই ফর্ম Reset</button>
          </div>
        </aside>
      </section>

      <section className="card section-card layout-studio-guide">
        <h2>কীভাবে ব্যবহার করবেন</h2>
        <ol>
          <li>উপরে ফর্ম নির্বাচন করুন।</li>
          <li>নীল text box, বেগুনি checkbox বা কমলা NID group-এ click করুন।</li>
          <li>Mouse দিয়ে drag করুন; text box-এর লাল handle ধরে width/height পরিবর্তন করুন।</li>
          <li>ডান পাশ থেকে font size, line height, padding ও alignment ঠিক করুন।</li>
          <li><strong>Test PDF ডাউনলোড</strong> করে Chrome PDF viewer এবং print preview-তে পরীক্ষা করুন।</li>
          <li><strong>পুরো config কপি</strong> করে <code>src/lib/pdf-layout.js</code>-এ একই form block replace করুন।</li>
        </ol>
        <p className="notice-box">
          Browser Inspect দিয়ে সাময়িক CSS বদলানো যায়, কিন্তু refresh করলে হারিয়ে যায়। Layout Studio changes localStorage-এ draft হিসেবে থাকে এবং copy করার জন্য valid JavaScript config তৈরি করে।
        </p>
      </section>

      <div aria-hidden="true" className="layout-studio-capture">
        <LayoutCanvas layout={layout} samples={samples[formType]} canvasRef={captureRef} renderTemplate={false} />
      </div>
    </main>
  );
}
