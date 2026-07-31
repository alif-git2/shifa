import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { FORM_TYPES, PAYMENT_METHODS, PROBLEM_TYPES } from "@/lib/forms";

const MAX_TEXT = 240;
const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

function text(value, maxLength = MAX_TEXT) {
  return String(value ?? "").trim().slice(0, maxLength);
}

function date(value, required = false) {
  const result = text(value, 10);
  if (!result && !required) return "";
  if (!ISO_DATE.test(result) || Number.isNaN(Date.parse(`${result}T00:00:00Z`))) {
    throw new Error("সঠিক তারিখ নির্বাচন করুন।");
  }
  return result;
}

function enumValue(value, allowed, label, required = false) {
  const result = text(value, 40);
  if (!result && !required) return "";
  if (!allowed.includes(result)) throw new Error(`${label} সঠিকভাবে নির্বাচন করুন।`);
  return result;
}

function amount(value, label, required = false) {
  const result = text(value, 24);
  if (!result && !required) return "";
  const number = Number(result);
  if (!Number.isFinite(number) || number < 0 || number > 100000000) {
    throw new Error(`${label}-এ সঠিক টাকার পরিমাণ লিখুন।`);
  }
  return String(Math.round(number * 100) / 100);
}

function phone(value, required = false) {
  const result = text(value, 11);
  if (!result && !required) return null;
  if (!/^01\d{9}$/.test(result)) throw new Error("সঠিক ১১ সংখ্যার মোবাইল নম্বর লিখুন।");
  return result;
}

function digits(value, maxLength) {
  const result = text(value, maxLength).replace(/\s+/g, "");
  if (result && !/^[0-9০-৯]+$/.test(result)) {
    throw new Error("আইডি/NID নম্বরে শুধু সংখ্যা লিখুন।");
  }
  return result;
}

function requiredText(value, label, maxLength = 100) {
  const result = text(value, maxLength);
  if (!result) throw new Error(`${label} লিখুন।`);
  return result;
}

function cleanArray(value, allowed) {
  if (!Array.isArray(value)) return [];
  return [...new Set(value.map((item) => text(item, 40)).filter((item) => allowed.includes(item)))];
}

function sanitizeOfficial(input) {
  const age = Number(input.age);
  if (!Number.isFinite(age) || age < 0 || age > 120) throw new Error("সঠিক বয়স লিখুন।");

  return {
    form_created_date: date(input.form_created_date, true),
    work_start_date: date(input.work_start_date, true),
    patient_mode: enumValue(input.patient_mode, ["অনলাইন", "অফলাইন"], "রোগীর ধরন", true),
    patient_name: requiredText(input.patient_name, "রোগীর নাম", 80),
    age,
    gender: enumValue(input.gender, ["পুরুষ", "নারী"], "লিঙ্গ", true),
    mother_name: text(input.mother_name, 80),
    guardian_name: text(input.guardian_name, 80),
    mobile: phone(input.mobile, true),
    address: requiredText(input.address, "ঠিকানা", 240),
    nid: digits(input.nid, 20),
    referrer_name: text(input.referrer_name, 100),
    target_name: text(input.target_name, 100),
    target_gender: enumValue(input.target_gender, ["পুরুষ", "নারী"], "কাজের ব্যক্তির লিঙ্গ"),
    target_guardian_name: text(input.target_guardian_name, 100),
    target_mother_name: text(input.target_mother_name, 100),
    target_address: text(input.target_address, 240),
    work_types: cleanArray(input.work_types, PROBLEM_TYPES),
    other_work_type: text(input.other_work_type, 100),
    office_end_date: date(input.office_end_date),
    parcel_date: date(input.parcel_date),
  };
}

function sanitizeMember(input) {
  const cleaned = {
    form_created_date: date(input.form_created_date, true),
    patient_mode: enumValue(input.patient_mode, ["অনলাইন", "অফলাইন"], "রোগীর ধরন", true),
    patient_name: requiredText(input.patient_name, "রোগীর নাম", 80),
    guardian_name: text(input.guardian_name, 80),
    mother_name: text(input.mother_name, 80),
    village: text(input.village, 70),
    post_office: text(input.post_office, 70),
    upazila: text(input.upazila, 70),
    district: text(input.district, 70),
    nid: digits(input.nid, 10),
    target_name: text(input.target_name, 80),
    target_guardian_name: text(input.target_guardian_name, 80),
    target_mother_name: text(input.target_mother_name, 80),
    target_address: text(input.target_address, 220),
    expense_present: amount(input.expense_present, "হাজিরাত খরচ"),
    expense_control: amount(input.expense_control, "বশীকরণ খরচ"),
    expense_separation: amount(input.expense_separation, "বিচ্ছেদ খরচ"),
    expense_jinn_magic: amount(input.expense_jinn_magic, "জিন/যাদু খরচ"),
    expense_other: amount(input.expense_other, "বিবিধ খরচ"),
    expense_paid: amount(input.expense_paid, "জমা"),
    problem_types: cleanArray(input.problem_types, PROBLEM_TYPES),
    patient_signature: text(input.patient_signature, 70),
    patient_signature_date: date(input.patient_signature_date),
    practitioner_signature: text(input.practitioner_signature, 70),
    practitioner_signature_date: date(input.practitioner_signature_date),
  };

  const total = [
    cleaned.expense_present,
    cleaned.expense_control,
    cleaned.expense_separation,
    cleaned.expense_jinn_magic,
    cleaned.expense_other,
  ].reduce((sum, value) => sum + Number(value || 0), 0);
  const paid = Number(cleaned.expense_paid || 0);
  cleaned.expense_total = String(Math.round(total * 100) / 100);
  cleaned.expense_due = String(Math.round(Math.max(total - paid, 0) * 100) / 100);
  return cleaned;
}

function sanitizeRefund(input) {
  const age = Number(input.age);
  if (!Number.isFinite(age) || age < 0 || age > 120) throw new Error("সঠিক বয়স লিখুন।");

  return {
    form_created_date: date(input.form_created_date, true),
    refund_date: date(input.refund_date, true),
    patient_mode: enumValue(input.patient_mode, ["অনলাইন", "অফলাইন"], "রোগীর ধরন", true),
    patient_name: requiredText(input.patient_name, "রোগীর নাম", 80),
    age,
    gender: enumValue(input.gender, ["পুরুষ", "নারী"], "লিঙ্গ", true),
    guardian_name: text(input.guardian_name, 80),
    mother_name: text(input.mother_name, 80),
    mobile: phone(input.mobile, true),
    address: requiredText(input.address, "ঠিকানা", 240),
    nid: digits(input.nid, 20),
    treatment_start_date: date(input.treatment_start_date, true),
    treatment_end_date: date(input.treatment_end_date, true),
    contract_refund_amount: amount(input.contract_refund_amount, "চুক্তিকৃত ফেরত", true),
    refund_amount: amount(input.refund_amount, "ফেরতের পরিমাণ", true),
    refund_payment_date: date(input.refund_payment_date, true),
    refund_payment_amount: amount(input.refund_payment_amount, "প্রদত্ত ফেরত", true),
    payment_method: enumValue(input.payment_method, PAYMENT_METHODS, "পরিশোধের মাধ্যম", true),
    comments: text(input.comments, 180),
    patient_signature: text(input.patient_signature, 70),
    practitioner_signature: text(input.practitioner_signature, 70),
  };
}

function sanitizeData(formType, input) {
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    throw new Error("ফর্মের তথ্য পাওয়া যায়নি।");
  }
  if (formType === FORM_TYPES.OFFICIAL) return sanitizeOfficial(input);
  if (formType === FORM_TYPES.MEMBER) return sanitizeMember(input);
  if (formType === FORM_TYPES.REFUND) return sanitizeRefund(input);
  throw new Error("সঠিক ফর্ম নির্বাচন করা হয়নি।");
}

export async function POST(request) {
  try {
    const contentLength = Number(request.headers.get("content-length") || 0);
    if (contentLength > 100_000) {
      return NextResponse.json({ error: "ফর্মের তথ্য অনুমোদিত সীমার চেয়ে বড়।" }, { status: 413 });
    }

    if (request.headers.get("sec-fetch-site") === "cross-site") {
      return NextResponse.json({ error: "অননুমোদিত অনুরোধ।" }, { status: 403 });
    }

    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "আপনার সেশন শেষ হয়েছে। আবার লগইন করুন।" }, { status: 401 });
    }

    const body = await request.json();
    const formType = text(body.form_type, 40);
    const data = sanitizeData(formType, body.data);
    const canonicalPhone = formType === FORM_TYPES.MEMBER ? null : data.mobile;

    const { data: submission, error } = await supabase
      .from("submissions")
      .insert({
        form_type: formType,
        patient_name: data.patient_name,
        phone: canonicalPhone,
        data,
        created_by: user.id,
      })
      .select("id, patient_id, form_type, created_at")
      .single();

    if (error) {
      console.error("Submission insert failed:", error);
      return NextResponse.json({ error: "ডেটাবেজে তথ্য সংরক্ষণ করা যায়নি। Supabase schema আপডেট হয়েছে কি না পরীক্ষা করুন।" }, { status: 500 });
    }

    return NextResponse.json({ submission }, { status: 201 });
  } catch (error) {
    console.error("Submission route failed:", error);
    return NextResponse.json({ error: error.message || "সার্ভারে সমস্যা হয়েছে। আবার চেষ্টা করুন।" }, { status: 400 });
  }
}
