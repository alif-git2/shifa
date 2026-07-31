"use client";

import { forwardRef } from "react";
import { getPdfLayout } from "@/lib/pdf-layout";

function formatDayMonth(value) {
  if (!value) return "";

  const [year = "", month = "", day = ""] = String(value).split("-");

  return year && month && day ? `${day}/${month}` : "";
}

function formatFullDate(value) {
  if (!value) return "";

  const [year = "", month = "", day = ""] = String(value).split("-");

  return year && month && day ? `${day}/${month}/${year}` : "";
}

function getFontSize(value, style) {
  const textLength = Array.from(String(value || "")).length;
  const { fontSize, maxChars, minFontSize = fontSize } = style;

  if (!maxChars || textLength <= maxChars) return fontSize;

  return Math.max(
    minFontSize,
    Math.floor(fontSize * (maxChars / Math.max(textLength, 1)))
  );
}

function OverlayText({ layout, field, children }) {
  const style = layout.fields[field];

  if (!style) return null;

  const value = children ?? "";
  const fontSize = getFontSize(value, style);
  const multiline = Boolean(style.multiline);

  return (
    <div
      style={{
        position: "absolute",
        left: style.left,
        top: style.top,
        width: style.width,
        height: style.height,

        display: multiline ? "block" : "flex",
        alignItems: multiline ? undefined : "center",
        justifyContent:
          style.align === "center"
            ? "center"
            : style.align === "right"
              ? "flex-end"
              : "flex-start",

        fontFamily:
          '"Hind Siliguri", "Noto Sans Bengali", "SolaimanLipi", Arial, sans-serif',
        fontSize,
        lineHeight: style.lineHeight || 1.08,
        fontWeight: style.fontWeight || 500,
        color: style.color || "#000000",

        background: style.cover ? "#ffffff" : "transparent",

        paddingTop: multiline ? style.paddingTop || 0 : 0,
        paddingRight: style.paddingRight || (style.cover ? 4 : 0),
        paddingLeft: style.paddingLeft || (style.cover ? 4 : 0),

        overflow: "hidden",
        whiteSpace: multiline ? "normal" : "nowrap",
        overflowWrap: multiline ? "anywhere" : "normal",
        textAlign: style.align || "left",

        letterSpacing: "0px",
        textRendering: "geometricPrecision",
        WebkitFontSmoothing: "antialiased",
        MozOsxFontSmoothing: "grayscale",
      }}
    >
      {value}
    </div>
  );
}

function CheckMark({ layout, position, checked }) {
  if (!checked || !layout.checks[position]) return null;

  const style = layout.checks[position];
  const width = Number(style.width || 22);
  const height = Number(style.height || 23);
  const strokeWidth = Number(style.strokeWidth || 3.2);

  return (
    <div
      aria-hidden="true"
      style={{
        position: "absolute",
        left: style.left,
        top: style.top,
        width,
        height,
      }}
    >
      <svg
        width={width}
        height={height}
        viewBox="0 0 24 24"
        style={{
          display: "block",
          shapeRendering: "geometricPrecision",
        }}
      >
        <path
          d="M4 12.5 9.2 18 20 4.8"
          fill="none"
          stroke={style.color || "#000000"}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

function CharacterBoxes({ layout, value }) {
  const box = layout.nid;

  if (!box) return null;

  const characters = String(value || "")
    .replace(/\s+/g, "")
    .slice(0, box.cells)
    .split("");

  return characters.map((character, index) => (
    <div
      key={`${index}-${character}`}
      style={{
        position: "absolute",
        left: box.left + index * box.cellWidth,
        top: box.top,
        width: box.cellWidth,
        height: box.cellHeight,

        display: "grid",
        placeItems: "center",
        paddingTop: 1,

        fontFamily:
          '"Hind Siliguri", "Noto Sans Bengali", "SolaimanLipi", Arial, sans-serif',
        fontSize: box.fontSize,
        lineHeight: 1,
        fontWeight: 500,
        color: "#000000",

        textRendering: "geometricPrecision",
        WebkitFontSmoothing: "antialiased",
        MozOsxFontSmoothing: "grayscale",
      }}
    >
      {character}
    </div>
  ));
}

function splitAddress(value, firstLineLimit = 25) {
  const text = String(value || "").trim();

  if (!text) return ["", ""];

  const chars = Array.from(text);

  if (chars.length <= firstLineLimit) return [text, ""];

  const tentative = chars.slice(0, firstLineLimit).join("");
  const lastSpace = tentative.lastIndexOf(" ");
  const cut = lastSpace > firstLineLimit * 0.55 ? lastSpace : firstLineLimit;

  return [
    chars.slice(0, cut).join("").trim(),
    chars.slice(cut).join("").trim(),
  ];
}

function OfficialPdf({ layout, submission }) {
  const data = submission.data || {};
  const workTypes = Array.isArray(data.work_types) ? data.work_types : [];

  return (
    <>
      <OverlayText layout={layout} field="patientId">
        {submission.patient_id}
      </OverlayText>

      <OverlayText layout={layout} field="formCreatedDate">
        {formatDayMonth(data.form_created_date)}
      </OverlayText>

      <OverlayText layout={layout} field="workStartDate">
        {formatDayMonth(data.work_start_date)}
      </OverlayText>

      <CheckMark
        layout={layout}
        position="patientModeOnline"
        checked={data.patient_mode === "অনলাইন"}
      />

      <CheckMark
        layout={layout}
        position="patientModeOffline"
        checked={data.patient_mode === "অফলাইন"}
      />

      <OverlayText layout={layout} field="patientName">
        {data.patient_name}
      </OverlayText>

      <OverlayText layout={layout} field="age">
        {data.age}
      </OverlayText>

      <CheckMark
        layout={layout}
        position="patientGenderMale"
        checked={data.gender === "পুরুষ"}
      />

      <CheckMark
        layout={layout}
        position="patientGenderFemale"
        checked={data.gender === "নারী"}
      />

      <OverlayText layout={layout} field="motherName">
        {data.mother_name}
      </OverlayText>

      <OverlayText layout={layout} field="guardianName">
        {data.guardian_name}
      </OverlayText>

      <OverlayText layout={layout} field="mobile">
        {data.mobile}
      </OverlayText>

      <OverlayText layout={layout} field="address">
        {data.address}
      </OverlayText>

      <CharacterBoxes layout={layout} value={data.nid} />

      <OverlayText layout={layout} field="referrerName">
        {data.referrer_name}
      </OverlayText>

      <OverlayText layout={layout} field="targetName">
        {data.target_name}
      </OverlayText>

      <CheckMark
        layout={layout}
        position="targetGenderMale"
        checked={data.target_gender === "পুরুষ"}
      />

      <CheckMark
        layout={layout}
        position="targetGenderFemale"
        checked={data.target_gender === "নারী"}
      />

      <OverlayText layout={layout} field="targetGuardianName">
        {data.target_guardian_name}
      </OverlayText>

      <OverlayText layout={layout} field="targetMotherName">
        {data.target_mother_name}
      </OverlayText>

      <OverlayText layout={layout} field="targetAddress">
        {data.target_address}
      </OverlayText>

      <CheckMark
        layout={layout}
        position="workTypeControl"
        checked={workTypes.includes("বশীকরণ")}
      />

      <CheckMark
        layout={layout}
        position="workTypeSeparation"
        checked={workTypes.includes("বিচ্ছেদ")}
      />

      <CheckMark
        layout={layout}
        position="workTypeMarriage"
        checked={workTypes.includes("বিবাহ")}
      />

      <CheckMark
        layout={layout}
        position="workTypeJinn"
        checked={workTypes.includes("জিন")}
      />

      <CheckMark
        layout={layout}
        position="workTypeMagic"
        checked={workTypes.includes("যাদু")}
      />

      <CheckMark
        layout={layout}
        position="workTypeFamily"
        checked={workTypes.includes("পারিবারিক সমস্যা")}
      />

      <OverlayText layout={layout} field="otherWorkType">
        {data.other_work_type}
      </OverlayText>

      <OverlayText layout={layout} field="officeEndDate">
        {formatDayMonth(data.office_end_date)}
      </OverlayText>

      <OverlayText layout={layout} field="parcelDate">
        {formatDayMonth(data.parcel_date)}
      </OverlayText>
    </>
  );
}

function MemberPdf({ layout, submission }) {
  const data = submission.data || {};
  const problemTypes = Array.isArray(data.problem_types)
    ? data.problem_types
    : [];

  const [addressFirst, addressRest] = splitAddress(data.target_address, 27);

  return (
    <>
      <OverlayText layout={layout} field="memberId">
        {submission.patient_id}
      </OverlayText>

      <OverlayText layout={layout} field="formCreatedDate">
        {formatFullDate(data.form_created_date)}
      </OverlayText>

      <CheckMark
        layout={layout}
        position="patientModeOnline"
        checked={data.patient_mode === "অনলাইন"}
      />

      <CheckMark
        layout={layout}
        position="patientModeOffline"
        checked={data.patient_mode === "অফলাইন"}
      />

      <OverlayText layout={layout} field="patientName">
        {data.patient_name}
      </OverlayText>

      <OverlayText layout={layout} field="guardianName">
        {data.guardian_name}
      </OverlayText>

      <OverlayText layout={layout} field="motherName">
        {data.mother_name}
      </OverlayText>

      <OverlayText layout={layout} field="village">
        {data.village}
      </OverlayText>

      <OverlayText layout={layout} field="postOffice">
        {data.post_office}
      </OverlayText>

      <OverlayText layout={layout} field="upazila">
        {data.upazila}
      </OverlayText>

      <OverlayText layout={layout} field="district">
        {data.district}
      </OverlayText>

      <CharacterBoxes layout={layout} value={data.nid} />

      <OverlayText layout={layout} field="targetName">
        {data.target_name}
      </OverlayText>

      <OverlayText layout={layout} field="targetGuardianName">
        {data.target_guardian_name}
      </OverlayText>

      <OverlayText layout={layout} field="targetMotherName">
        {data.target_mother_name}
      </OverlayText>

      <OverlayText layout={layout} field="targetAddressFirst">
        {addressFirst}
      </OverlayText>

      <OverlayText layout={layout} field="targetAddressRest">
        {addressRest}
      </OverlayText>

      <OverlayText layout={layout} field="expensePresent">
        {data.expense_present}
      </OverlayText>

      <OverlayText layout={layout} field="expenseControl">
        {data.expense_control}
      </OverlayText>

      <OverlayText layout={layout} field="expenseSeparation">
        {data.expense_separation}
      </OverlayText>

      <OverlayText layout={layout} field="expenseJinnMagic">
        {data.expense_jinn_magic}
      </OverlayText>

      <OverlayText layout={layout} field="expenseOther">
        {data.expense_other}
      </OverlayText>

      <OverlayText layout={layout} field="expenseTotal">
        {data.expense_total}
      </OverlayText>

      <OverlayText layout={layout} field="expensePaid">
        {data.expense_paid}
      </OverlayText>

      <OverlayText layout={layout} field="expenseDue">
        {data.expense_due}
      </OverlayText>

      <CheckMark
        layout={layout}
        position="problemControl"
        checked={problemTypes.includes("বশীকরণ")}
      />

      <CheckMark
        layout={layout}
        position="problemSeparation"
        checked={problemTypes.includes("বিচ্ছেদ")}
      />

      <CheckMark
        layout={layout}
        position="problemMarriage"
        checked={problemTypes.includes("বিবাহ")}
      />

      <CheckMark
        layout={layout}
        position="problemJinn"
        checked={problemTypes.includes("জিন")}
      />

      <CheckMark
        layout={layout}
        position="problemMagic"
        checked={problemTypes.includes("যাদু")}
      />

      <CheckMark
        layout={layout}
        position="problemFamily"
        checked={problemTypes.includes("পারিবারিক সমস্যা")}
      />

      <OverlayText layout={layout} field="patientSignature">
        {data.patient_signature}
      </OverlayText>

      <OverlayText layout={layout} field="patientSignatureDate">
        {formatFullDate(data.patient_signature_date)}
      </OverlayText>

      <OverlayText layout={layout} field="practitionerSignature">
        {data.practitioner_signature}
      </OverlayText>

      <OverlayText layout={layout} field="practitionerSignatureDate">
        {formatFullDate(data.practitioner_signature_date)}
      </OverlayText>
    </>
  );
}

function RefundPdf({ layout, submission }) {
  const data = submission.data || {};
  const method = data.payment_method;

  return (
    <>
      <OverlayText layout={layout} field="refundId">
        {submission.patient_id}
      </OverlayText>

      <OverlayText layout={layout} field="formCreatedDate">
        {formatDayMonth(data.form_created_date)}
      </OverlayText>

      <OverlayText layout={layout} field="refundDate">
        {formatDayMonth(data.refund_date)}
      </OverlayText>

      <CheckMark
        layout={layout}
        position="patientModeOnline"
        checked={data.patient_mode === "অনলাইন"}
      />

      <CheckMark
        layout={layout}
        position="patientModeOffline"
        checked={data.patient_mode === "অফলাইন"}
      />

      <OverlayText layout={layout} field="patientName">
        {data.patient_name}
      </OverlayText>

      <OverlayText layout={layout} field="age">
        {data.age}
      </OverlayText>

      <CheckMark
        layout={layout}
        position="patientGenderMale"
        checked={data.gender === "পুরুষ"}
      />

      <CheckMark
        layout={layout}
        position="patientGenderFemale"
        checked={data.gender === "নারী"}
      />

      <OverlayText layout={layout} field="guardianName">
        {data.guardian_name}
      </OverlayText>

      <OverlayText layout={layout} field="motherName">
        {data.mother_name}
      </OverlayText>

      <OverlayText layout={layout} field="mobile">
        {data.mobile}
      </OverlayText>

      <OverlayText layout={layout} field="address">
        {data.address}
      </OverlayText>

      <CharacterBoxes layout={layout} value={data.nid} />

      <OverlayText layout={layout} field="treatmentStartDate">
        {formatFullDate(data.treatment_start_date)}
      </OverlayText>

      <OverlayText layout={layout} field="treatmentEndDate">
        {formatFullDate(data.treatment_end_date)}
      </OverlayText>

      <OverlayText layout={layout} field="contractRefundAmount">
        {data.contract_refund_amount}
      </OverlayText>

      <OverlayText layout={layout} field="refundAmount">
        {data.refund_amount}
      </OverlayText>

      <OverlayText layout={layout} field="refundPaymentDate">
        {formatDayMonth(data.refund_payment_date)}
      </OverlayText>

      <OverlayText layout={layout} field="refundPaymentAmount">
        {data.refund_payment_amount}
      </OverlayText>

      <CheckMark
        layout={layout}
        position="paymentMfs"
        checked={method === "MFS"}
      />

      <CheckMark
        layout={layout}
        position="paymentCash"
        checked={method === "Hand Cash"}
      />

      <CheckMark
        layout={layout}
        position="paymentBkash"
        checked={method === "bKash"}
      />

      <CheckMark
        layout={layout}
        position="paymentRocket"
        checked={method === "Rocket"}
      />

      <CheckMark
        layout={layout}
        position="paymentBank"
        checked={method === "Bank Transfer"}
      />

      <OverlayText layout={layout} field="comments">
        {data.comments}
      </OverlayText>

      <OverlayText layout={layout} field="patientSignature">
        {data.patient_signature}
      </OverlayText>

      <OverlayText layout={layout} field="practitionerSignature">
        {data.practitioner_signature}
      </OverlayText>
    </>
  );
}

const PdfRecord = forwardRef(function PdfRecord(
  { submission, showTemplate = true },
  ref
) {
  const layout = getPdfLayout(submission.form_type);
  const templateIsPdf = String(layout.template || "")
    .split("?")[0]
    .toLowerCase()
    .endsWith(".pdf");
  const shouldRenderImageTemplate = showTemplate && !templateIsPdf;

  return (
    <div
      ref={ref}
      style={{
        position: "relative",
        width: layout.canvas.width,
        height: layout.canvas.height,
        overflow: "hidden",
        background: shouldRenderImageTemplate ? "#ffffff" : "transparent",
        fontFamily:
          '"Hind Siliguri", "Noto Sans Bengali", "SolaimanLipi", Arial, sans-serif',
        fontSynthesis: "none",
      }}
    >
      {shouldRenderImageTemplate ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={layout.template}
          alt=""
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
          }}
        />
      ) : null}

      {submission.form_type === "member_form" ? (
        <MemberPdf layout={layout} submission={submission} />
      ) : submission.form_type === "refund_form" ? (
        <RefundPdf layout={layout} submission={submission} />
      ) : (
        <OfficialPdf layout={layout} submission={submission} />
      )}
    </div>
  );
});

export default PdfRecord;