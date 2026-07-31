"use client";

import { useState } from "react";
import { Field, RadioGroup, Section, SubmitCard } from "./FormPrimitives";
import useSubmissionForm from "./useSubmissionForm";
import { FORM_TYPES, PAYMENT_METHODS } from "@/lib/forms";

export default function RefundForm() {
  const { loading, error, submitSubmission } = useSubmissionForm();
  const [paymentMethod, setPaymentMethod] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const data = Object.fromEntries(formData.entries());
    data.payment_method = paymentMethod;
    data.age = data.age ? Number(data.age) : null;

    await submitSubmission({
      form_type: FORM_TYPES.REFUND,
      patient_name: data.patient_name,
      phone: data.mobile,
      data,
    });
  }

  return (
    <form onSubmit={handleSubmit} className="grid-fields">
      {error ? <div className="error-box" role="alert">{error}</div> : null}

      <Section number="১" title="ফর্মের তথ্য">
        <div className="grid-fields two">
          <Field label="ফর্ম তৈরির তারিখ">
            <input name="form_created_date" type="date" required />
          </Field>
          <Field label="টাকা ফেরতের তারিখ">
            <input name="refund_date" type="date" required />
          </Field>
        </div>
        <div style={{ marginTop: 15 }}>
          <RadioGroup
            label="রোগীর ধরন"
            name="patient_mode"
            required
            options={[
              { value: "অনলাইন", label: "অনলাইন" },
              { value: "অফলাইন", label: "অফলাইন" },
            ]}
          />
        </div>
      </Section>

      <Section number="২" title="রোগীর তথ্য">
        <div className="grid-fields">
          <div className="grid-fields two">
            <Field label="রোগীর নাম">
              <input name="patient_name" type="text" maxLength={80} required />
            </Field>
            <Field label="বয়স">
              <input name="age" type="number" min="0" max="120" required />
            </Field>
          </div>
          <RadioGroup
            label="লিঙ্গ"
            name="gender"
            required
            options={[
              { value: "পুরুষ", label: "পুরুষ" },
              { value: "নারী", label: "নারী" },
            ]}
          />
          <div className="grid-fields two">
            <Field label="পিতা/স্বামীর নাম">
              <input name="guardian_name" type="text" maxLength={80} />
            </Field>
            <Field label="মাতার নাম">
              <input name="mother_name" type="text" maxLength={80} />
            </Field>
          </div>
          <Field label="মোবাইল নম্বর">
            <input
              name="mobile"
              type="tel"
              inputMode="tel"
              pattern="01[0-9]{9}"
              maxLength={11}
              placeholder="01XXXXXXXXX"
              required
            />
          </Field>
          <Field label="ঠিকানা">
            <textarea name="address" maxLength={240} required />
          </Field>
          <Field label="NID নম্বর" hint="PDF-তে সর্বোচ্চ ২০টি ঘরে বসবে।">
            <input
              name="nid"
              type="text"
              inputMode="numeric"
              maxLength={20}
              pattern="[0-9০-৯]*"
            />
          </Field>
        </div>
      </Section>

      <Section number="৩" title="টাকা ফেরতের কারণ">
        <div className="notice-box">
          PDF-এর ঘোষণাপত্র অনুযায়ী চিকিৎসা গ্রহণের সময়কাল ও চুক্তিকৃত ফেরতের
          পরিমাণ লিখুন।
        </div>
        <div className="grid-fields two" style={{ marginTop: 14 }}>
          <Field label="চিকিৎসা শুরুর তারিখ">
            <input name="treatment_start_date" type="date" required />
          </Field>
          <Field label="চিকিৎসা শেষের তারিখ">
            <input name="treatment_end_date" type="date" required />
          </Field>
          <Field label="চুক্তি অনুযায়ী ফেরতযোগ্য টাকা">
            <input
              name="contract_refund_amount"
              type="number"
              inputMode="decimal"
              min="0"
              step="0.01"
              required
            />
          </Field>
          <Field label="ফেরতের পরিমাণ">
            <input
              name="refund_amount"
              type="number"
              inputMode="decimal"
              min="0"
              step="0.01"
              required
            />
          </Field>
        </div>
      </Section>

      <Section number="৪" title="অফিস ব্যবহারের জন্য">
        <div className="grid-fields two">
          <Field label="ফেরত প্রদানের তারিখ">
            <input name="refund_payment_date" type="date" required />
          </Field>
          <Field label="ফেরত প্রদানের পরিমাণ">
            <input
              name="refund_payment_amount"
              type="number"
              inputMode="decimal"
              min="0"
              step="0.01"
              required
            />
          </Field>
        </div>

        <div className="field" style={{ marginTop: 15 }}>
          <span className="field-label">পরিশোধের মাধ্যম</span>
          <div className="checkbox-grid payment-grid">
            {PAYMENT_METHODS.map((method) => (
              <label className="check-option" key={method}>
                <input
                  type="radio"
                  name="payment_method_control"
                  value={method}
                  checked={paymentMethod === method}
                  onChange={() => setPaymentMethod(method)}
                  required
                />
                {method}
              </label>
            ))}
          </div>
        </div>

        <Field label="মন্তব্য">
          <textarea name="comments" maxLength={180} />
        </Field>
      </Section>

      <Section number="৫" title="স্বাক্ষর (ঐচ্ছিক)">
        <div className="grid-fields two">
          <Field label="রোগীর স্বাক্ষর/নাম">
            <input name="patient_signature" type="text" maxLength={70} />
          </Field>
          <Field label="রাকী/মোদাব্বিরের স্বাক্ষর/নাম">
            <input name="practitioner_signature" type="text" maxLength={70} />
          </Field>
        </div>
      </Section>

      <SubmitCard loading={loading} />
    </form>
  );
}
