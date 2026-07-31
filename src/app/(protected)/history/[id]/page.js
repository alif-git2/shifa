import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import PdfDownloadButton from "@/components/PdfDownloadButton";
import { FORM_TYPES, getFormMeta } from "@/lib/forms";

function Value({ label, children }) {
  const hasValue = children !== null && children !== undefined && children !== "";
  return (
    <div className="record-value">
      <div>{label}</div>
      <strong>{hasValue ? children : "—"}</strong>
    </div>
  );
}

function Amount({ value }) {
  return value !== null && value !== undefined && value !== "" ? `৳ ${value}` : "—";
}

function OfficialDetails({ data }) {
  return (
    <>
      <section className="card section-card record-section">
        <h2 className="form-section-title">রোগীর তথ্য</h2>
        <div className="detail-grid">
          <Value label="নাম">{data.patient_name}</Value>
          <Value label="বয়স">{data.age}</Value>
          <Value label="লিঙ্গ">{data.gender}</Value>
          <Value label="মোবাইল">{data.mobile}</Value>
          <Value label="মায়ের নাম">{data.mother_name}</Value>
          <Value label="পিতা/স্বামী">{data.guardian_name}</Value>
          <Value label="NID">{data.nid}</Value>
          <Value label="রোগীর ধরন">{data.patient_mode}</Value>
        </div>
        <div style={{ marginTop: 15 }}><Value label="ঠিকানা">{data.address}</Value></div>
      </section>

      <section className="card section-card record-section">
        <h2 className="form-section-title">কাজের তথ্য</h2>
        <div className="detail-grid">
          <Value label="ফর্ম তৈরির তারিখ">{data.form_created_date}</Value>
          <Value label="কাজ শুরুর তারিখ">{data.work_start_date}</Value>
          <Value label="রেফারেন্সকারী">{data.referrer_name}</Value>
          <Value label="কাজের ধরন">{[...(data.work_types || []), data.other_work_type].filter(Boolean).join(", ")}</Value>
          <Value label="কাজ শেষের তারিখ">{data.office_end_date}</Value>
          <Value label="পার্সেল দেওয়ার তারিখ">{data.parcel_date}</Value>
        </div>
      </section>

      <section className="card section-card record-section">
        <h2 className="form-section-title">যার জন্য কাজ করা হচ্ছে</h2>
        <div className="detail-grid">
          <Value label="নাম">{data.target_name}</Value>
          <Value label="লিঙ্গ">{data.target_gender}</Value>
          <Value label="পিতা/স্বামী">{data.target_guardian_name}</Value>
          <Value label="মাতার নাম">{data.target_mother_name}</Value>
        </div>
        <div style={{ marginTop: 15 }}><Value label="ঠিকানা">{data.target_address}</Value></div>
      </section>
    </>
  );
}

function MemberDetails({ data }) {
  return (
    <>
      <section className="card section-card record-section">
        <h2 className="form-section-title">রোগীর তথ্য</h2>
        <div className="detail-grid">
          <Value label="নাম">{data.patient_name}</Value>
          <Value label="রোগীর ধরন">{data.patient_mode}</Value>
          <Value label="পিতা/স্বামী">{data.guardian_name}</Value>
          <Value label="মাতার নাম">{data.mother_name}</Value>
          <Value label="গ্রাম">{data.village}</Value>
          <Value label="ডাকঘর">{data.post_office}</Value>
          <Value label="থানা/উপজেলা">{data.upazila}</Value>
          <Value label="জেলা">{data.district}</Value>
          <Value label="আইডি নম্বর">{data.nid}</Value>
          <Value label="ফর্ম তৈরির তারিখ">{data.form_created_date}</Value>
        </div>
      </section>

      <section className="card section-card record-section">
        <h2 className="form-section-title">যার ওপর কাজ করা হচ্ছে</h2>
        <div className="detail-grid">
          <Value label="নাম">{data.target_name}</Value>
          <Value label="পিতা/স্বামী">{data.target_guardian_name}</Value>
          <Value label="মাতার নাম">{data.target_mother_name}</Value>
          <Value label="রোগের বিবরণ">{(data.problem_types || []).join(", ")}</Value>
        </div>
        <div style={{ marginTop: 15 }}><Value label="ঠিকানা">{data.target_address}</Value></div>
      </section>

      <section className="card section-card record-section">
        <h2 className="form-section-title">খরচের হিসাব</h2>
        <div className="detail-grid">
          <Value label="হাজিরাত বাবদ"><Amount value={data.expense_present} /></Value>
          <Value label="বশীকরণ তাবিজ"><Amount value={data.expense_control} /></Value>
          <Value label="বিচ্ছেদ তাবিজ"><Amount value={data.expense_separation} /></Value>
          <Value label="জিন/যাদু তাবিজ"><Amount value={data.expense_jinn_magic} /></Value>
          <Value label="বিবিধ খরচ"><Amount value={data.expense_other} /></Value>
          <Value label="মোট"><Amount value={data.expense_total} /></Value>
          <Value label="জমা"><Amount value={data.expense_paid} /></Value>
          <Value label="বাকি"><Amount value={data.expense_due} /></Value>
        </div>
      </section>
    </>
  );
}

function RefundDetails({ data }) {
  return (
    <>
      <section className="card section-card record-section">
        <h2 className="form-section-title">রোগীর তথ্য</h2>
        <div className="detail-grid">
          <Value label="নাম">{data.patient_name}</Value>
          <Value label="বয়স">{data.age}</Value>
          <Value label="লিঙ্গ">{data.gender}</Value>
          <Value label="মোবাইল">{data.mobile}</Value>
          <Value label="পিতা/স্বামী">{data.guardian_name}</Value>
          <Value label="মাতার নাম">{data.mother_name}</Value>
          <Value label="NID">{data.nid}</Value>
          <Value label="রোগীর ধরন">{data.patient_mode}</Value>
        </div>
        <div style={{ marginTop: 15 }}><Value label="ঠিকানা">{data.address}</Value></div>
      </section>

      <section className="card section-card record-section">
        <h2 className="form-section-title">ফেরতের তথ্য</h2>
        <div className="detail-grid">
          <Value label="ফর্ম তৈরির তারিখ">{data.form_created_date}</Value>
          <Value label="ফেরতের তারিখ">{data.refund_date}</Value>
          <Value label="চিকিৎসা শুরু">{data.treatment_start_date}</Value>
          <Value label="চিকিৎসা শেষ">{data.treatment_end_date}</Value>
          <Value label="চুক্তিকৃত ফেরত"><Amount value={data.contract_refund_amount} /></Value>
          <Value label="ফেরতের পরিমাণ"><Amount value={data.refund_amount} /></Value>
          <Value label="প্রদানের তারিখ">{data.refund_payment_date}</Value>
          <Value label="প্রদত্ত পরিমাণ"><Amount value={data.refund_payment_amount} /></Value>
          <Value label="পরিশোধের মাধ্যম">{data.payment_method}</Value>
          <Value label="মন্তব্য">{data.comments}</Value>
        </div>
      </section>
    </>
  );
}

export default async function RecordDetailsPage({ params, searchParams }) {
  const { id } = await params;
  const query = await searchParams;
  const isNew = query?.new === "1";

  const supabase = await createClient();
  const { data: submission, error } = await supabase.from("submissions").select("*").eq("id", id).single();
  if (error || !submission) notFound();

  const data = submission.data || {};
  const meta = getFormMeta(submission.form_type);

  return (
    <main className="page">
      {isNew ? <div className="success-box" style={{ marginBottom: 15 }}>তথ্য সফলভাবে লাইভ ডেটাবেজে সংরক্ষণ হয়েছে।</div> : null}

      <section className="card section-card record-section">
        <Link href="/history" className="back-link">← ইতিহাস</Link>
        <span className="record-type-badge">{meta.title}</span>
        <div className="record-id">{submission.patient_id}</div>
        <h1 className="page-title">{submission.patient_name}</h1>
        <p className="page-subtitle">
          সংরক্ষণের তারিখ: {new Intl.DateTimeFormat("bn-BD", { dateStyle: "long", timeStyle: "short" }).format(new Date(submission.created_at))}
        </p>
      </section>

      {submission.form_type === FORM_TYPES.MEMBER ? (
        <MemberDetails data={data} />
      ) : submission.form_type === FORM_TYPES.REFUND ? (
        <RefundDetails data={data} />
      ) : (
        <OfficialDetails data={data} />
      )}

      <section className="card section-card">
        <h2 className="form-section-title">PDF</h2>
        <p className="page-subtitle" style={{ marginBottom: 14 }}>
          নির্বাচিত ফর্মের মূল টেমপ্লেটের ওপর সংরক্ষিত তথ্য বসিয়ে PDF তৈরি হবে।
        </p>
        <PdfDownloadButton submission={submission} />
      </section>
    </main>
  );
}
