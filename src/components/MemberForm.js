"use client";

import { useMemo, useState } from "react";
import { Field, RadioGroup, Section, SubmitCard } from "./FormPrimitives";
import useSubmissionForm from "./useSubmissionForm";
import { FORM_TYPES, PROBLEM_TYPES } from "@/lib/forms";

const expenseFields = [
  ["expense_present", "হাজিরাত বাবদ খরচ"],
  ["expense_control", "বশীকরণ তাবিজ বাবদ খরচ"],
  ["expense_separation", "বিচ্ছেদ তাবিজ বাবদ খরচ"],
  ["expense_jinn_magic", "জিন/যাদু বাবদ তাবিজ খরচ"],
  ["expense_other", "বিবিধ খরচ"],
];

function toAmount(value) {
  const amount = Number(value || 0);
  return Number.isFinite(amount) && amount > 0 ? amount : 0;
}

export default function MemberForm() {
  const { loading, error, submitSubmission } = useSubmissionForm();
  const [problemTypes, setProblemTypes] = useState([]);
  const [expenses, setExpenses] = useState({});
  const [paid, setPaid] = useState("");

  const total = useMemo(
    () => expenseFields.reduce((sum, [name]) => sum + toAmount(expenses[name]), 0),
    [expenses]
  );
  const due = Math.max(total - toAmount(paid), 0);

  function toggleProblemType(value) {
    setProblemTypes((current) =>
      current.includes(value)
        ? current.filter((item) => item !== value)
        : [...current, value]
    );
  }

  function updateExpense(name, value) {
    setExpenses((current) => ({ ...current, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const data = Object.fromEntries(formData.entries());

    data.problem_types = problemTypes;
    data.expense_total = String(total);
    data.expense_due = String(due);

    await submitSubmission({
      form_type: FORM_TYPES.MEMBER,
      patient_name: data.patient_name,
      phone: null,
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
          <Field label="রোগীর নাম">
            <input name="patient_name" type="text" maxLength={80} required />
          </Field>
          <div className="grid-fields two">
            <Field label="পিতা/স্বামীর নাম">
              <input name="guardian_name" type="text" maxLength={80} />
            </Field>
            <Field label="মাতার নাম">
              <input name="mother_name" type="text" maxLength={80} />
            </Field>
          </div>
          <div className="grid-fields two">
            <Field label="গ্রাম">
              <input name="village" type="text" maxLength={70} />
            </Field>
            <Field label="ডাকঘর">
              <input name="post_office" type="text" maxLength={70} />
            </Field>
          </div>
          <div className="grid-fields two">
            <Field label="থানা/উপজেলা">
              <input name="upazila" type="text" maxLength={70} />
            </Field>
            <Field label="জেলা">
              <input name="district" type="text" maxLength={70} />
            </Field>
          </div>
          <Field label="আইডি নম্বর" hint="PDF-তে সর্বোচ্চ ১০টি ঘরে বসবে।">
            <input
              name="nid"
              type="text"
              inputMode="numeric"
              maxLength={10}
              pattern="[0-9০-৯]*"
              placeholder="১০ সংখ্যার আইডি"
            />
          </Field>
        </div>
      </Section>

      <Section number="৩" title="যার ওপর কাজ করা হচ্ছে">
        <div className="grid-fields">
          <Field label="নাম">
            <input name="target_name" type="text" maxLength={80} />
          </Field>
          <div className="grid-fields two">
            <Field label="পিতা/স্বামীর নাম">
              <input name="target_guardian_name" type="text" maxLength={80} />
            </Field>
            <Field label="মাতার নাম">
              <input name="target_mother_name" type="text" maxLength={80} />
            </Field>
          </div>
          <Field label="ঠিকানা">
            <textarea name="target_address" maxLength={220} />
          </Field>
        </div>
      </Section>

      <Section number="৪" title="খরচের হিসাব">
        <div className="grid-fields">
          {expenseFields.map(([name, label]) => (
            <Field label={label} key={name}>
              <input
                name={name}
                type="number"
                inputMode="decimal"
                min="0"
                step="0.01"
                value={expenses[name] || ""}
                onChange={(event) => updateExpense(name, event.target.value)}
                placeholder="০"
              />
            </Field>
          ))}
          <div className="money-summary">
            <div>
              <span>টাকার পরিমাণ</span>
              <strong>৳ {total}</strong>
              <input type="hidden" name="expense_total" value={total} />
            </div>
            <div>
              <span>জমা</span>
              <input
                name="expense_paid"
                type="number"
                inputMode="decimal"
                min="0"
                step="0.01"
                value={paid}
                onChange={(event) => setPaid(event.target.value)}
                placeholder="০"
              />
            </div>
            <div>
              <span>বাকি</span>
              <strong>৳ {due}</strong>
              <input type="hidden" name="expense_due" value={due} />
            </div>
          </div>
        </div>
      </Section>

      <Section number="৫" title="রোগের বিবরণ">
        <div className="checkbox-grid">
          {PROBLEM_TYPES.map((type) => (
            <label className="check-option" key={type}>
              <input
                type="checkbox"
                checked={problemTypes.includes(type)}
                onChange={() => toggleProblemType(type)}
              />
              {type}
            </label>
          ))}
        </div>
      </Section>

      <Section number="৬" title="স্বাক্ষর ও তারিখ (ঐচ্ছিক)">
        <div className="grid-fields two">
          <Field label="রোগীর স্বাক্ষর/নাম">
            <input name="patient_signature" type="text" maxLength={70} />
          </Field>
          <Field label="রোগীর স্বাক্ষরের তারিখ">
            <input name="patient_signature_date" type="date" />
          </Field>
          <Field label="রাকী/মোদাব্বিরের স্বাক্ষর/নাম">
            <input name="practitioner_signature" type="text" maxLength={70} />
          </Field>
          <Field label="স্বাক্ষরের তারিখ">
            <input name="practitioner_signature_date" type="date" />
          </Field>
        </div>
      </Section>

      <SubmitCard loading={loading} />
    </form>
  );
}
