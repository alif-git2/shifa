"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const workOptions = [
  { value: "বশীকরণ", label: "বশীকরণ" },
  { value: "বিচ্ছেদ", label: "বিচ্ছেদ" },
  { value: "বিবাহ", label: "বিবাহ" },
  { value: "জিন", label: "জিন" },
  { value: "যাদু", label: "যাদু" },
  { value: "পারিবারিক সমস্যা", label: "পারিবারিক সমস্যা" },
];

function Field({ label, children }) {
  return (
    <div className="field">
      <label>{label}</label>
      {children}
    </div>
  );
}

function Section({ number, title, children }) {
  return (
    <section className="card section-card">
      <h2 className="form-section-title">
        <span className="form-section-number">{number}</span>
        {title}
      </h2>
      {children}
    </section>
  );
}

export default function OfficialRecordForm() {
  const router = useRouter();
  const [workTypes, setWorkTypes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function toggleWorkType(value) {
    setWorkTypes((current) =>
      current.includes(value)
        ? current.filter((item) => item !== value)
        : [...current, value]
    );
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setError("");

    const formData = new FormData(event.currentTarget);
    const data = Object.fromEntries(formData.entries());

    data.work_types = workTypes;
    data.age = data.age ? Number(data.age) : null;

    try {
      const response = await fetch("/api/submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          form_type: "official_record",
          patient_name: data.patient_name,
          phone: data.mobile,
          data,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "তথ্য সংরক্ষণ করা যায়নি।");
      }

      router.push(`/history/${result.submission.id}?new=1`);
      router.refresh();
    } catch (submitError) {
      setError(submitError.message || "তথ্য সংরক্ষণ করা যায়নি।");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="grid-fields">
      {error ? <div className="error-box" role="alert">{error}</div> : null}

      <Section number="১" title="ফর্ম ও কাজের তথ্য">
        <div className="grid-fields two">
          <Field label="ফর্ম তৈরির তারিখ">
            <input name="form_created_date" type="date" required />
          </Field>
          <Field label="কাজ শুরুর তারিখ">
            <input name="work_start_date" type="date" required />
          </Field>
        </div>

        <div className="field" style={{ marginTop: 15 }}>
          <span className="field-label">রোগীর ধরন</span>
          <div className="desktop-two-col">
            <label className="check-option">
              <input name="patient_mode" type="radio" value="অনলাইন" required />
              অনলাইন
            </label>
            <label className="check-option">
              <input name="patient_mode" type="radio" value="অফলাইন" required />
              অফলাইন
            </label>
          </div>
        </div>
      </Section>

      <Section number="২" title="রোগীর পরিচয়">
        <div className="grid-fields">
          <div className="grid-fields two">
            <Field label="রোগীর নাম">
              <input
                name="patient_name"
                type="text"
                autoComplete="name"
                placeholder="রোগীর পূর্ণ নাম"
                required
              />
            </Field>
            <Field label="বয়স">
              <input
                name="age"
                type="number"
                inputMode="numeric"
                min="0"
                max="120"
                placeholder="বয়স"
                required
              />
            </Field>
          </div>

          <div className="field">
            <span className="field-label">লিঙ্গ</span>
            <div className="desktop-two-col">
              <label className="check-option">
                <input name="gender" type="radio" value="পুরুষ" required />
                পুরুষ
              </label>
              <label className="check-option">
                <input name="gender" type="radio" value="নারী" required />
                নারী
              </label>
            </div>
          </div>

          <div className="grid-fields two">
            <Field label="মায়ের নাম">
              <input name="mother_name" type="text" placeholder="মায়ের নাম" />
            </Field>
            <Field label="পিতা/স্বামীর নাম">
              <input
                name="guardian_name"
                type="text"
                placeholder="পিতা বা স্বামীর নাম"
              />
            </Field>
          </div>

          <Field label="মোবাইল নম্বর">
            <input
              name="mobile"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="01XXXXXXXXX"
              pattern="01[0-9]{9}"
              title="১১ সংখ্যার বাংলাদেশি মোবাইল নম্বর লিখুন"
              required
            />
          </Field>

          <Field label="ঠিকানা">
            <textarea name="address" placeholder="সম্পূর্ণ ঠিকানা" required />
          </Field>

          <Field label="NID নম্বর">
            <input
              name="nid"
              type="text"
              inputMode="numeric"
              maxLength="20"
              placeholder="জাতীয় পরিচয়পত্র নম্বর"
            />
          </Field>
        </div>
      </Section>

      <Section number="৩" title="রেফারেন্স">
        <Field label="রেফারেন্সকারীর নাম">
          <input
            name="referrer_name"
            type="text"
            placeholder="রেফারেন্সকারীর নাম"
          />
        </Field>
      </Section>

      <Section number="৪" title="যার জন্য কাজ করা হচ্ছে তার তথ্য">
        <div className="grid-fields">
          <Field label="নাম">
            <input name="target_name" type="text" placeholder="পূর্ণ নাম" />
          </Field>

          <div className="field">
            <span className="field-label">লিঙ্গ</span>
            <div className="desktop-two-col">
              <label className="check-option">
                <input name="target_gender" type="radio" value="পুরুষ" />
                পুরুষ
              </label>
              <label className="check-option">
                <input name="target_gender" type="radio" value="নারী" />
                নারী
              </label>
            </div>
          </div>

          <div className="grid-fields two">
            <Field label="পিতা/স্বামীর নাম">
              <input
                name="target_guardian_name"
                type="text"
                placeholder="পিতা বা স্বামীর নাম"
              />
            </Field>
            <Field label="মাতার নাম">
              <input
                name="target_mother_name"
                type="text"
                placeholder="মাতার নাম"
              />
            </Field>
          </div>

          <Field label="ঠিকানা">
            <textarea
              name="target_address"
              placeholder="সম্পূর্ণ ঠিকানা"
            />
          </Field>
        </div>
      </Section>

      <Section number="৫" title="কাজের ধরন">
        <div className="checkbox-grid">
          {workOptions.map((option) => (
            <label className="check-option" key={option.value}>
              <input
                type="checkbox"
                value={option.value}
                checked={workTypes.includes(option.value)}
                onChange={() => toggleWorkType(option.value)}
              />
              {option.label}
            </label>
          ))}
        </div>

        <div className="field" style={{ marginTop: 14 }}>
          <label htmlFor="other_work_type">অন্যান্য</label>
          <input
            id="other_work_type"
            name="other_work_type"
            type="text"
            placeholder="অন্যান্য কাজের ধরন"
          />
        </div>
      </Section>

      <Section number="৬" title="অফিস অংশ">
        <div className="grid-fields two">
          <Field label="কাজ শেষের তারিখ">
            <input name="office_end_date" type="date" />
          </Field>
          <Field label="পার্সেল দেওয়ার তারিখ">
            <input name="parcel_date" type="date" />
          </Field>
        </div>
      </Section>

      <section className="card section-card">
        <div
          className="page-subtitle"
          style={{ margin: "0 0 13px", color: "var(--danger)" }}
        >
          জমা দেওয়ার আগে সব তথ্য ভালোভাবে যাচাই করুন।
        </div>

        <button
          type="submit"
          className="button button-primary button-full"
          disabled={loading}
        >
          {loading ? "সংরক্ষণ হচ্ছে..." : "তথ্য সংরক্ষণ করুন"}
        </button>
      </section>
    </form>
  );
}
