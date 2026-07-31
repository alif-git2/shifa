export function Field({ label, hint, children }) {
  return (
    <div className="field">
      <label>{label}</label>
      {children}
      {hint ? <small className="field-hint">{hint}</small> : null}
    </div>
  );
}

export function Section({ number, title, children }) {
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

export function RadioGroup({ label, name, options, required = false }) {
  return (
    <div className="field">
      <span className="field-label">{label}</span>
      <div className="desktop-two-col">
        {options.map((option) => (
          <label className="check-option" key={option.value}>
            <input
              name={name}
              type="radio"
              value={option.value}
              required={required}
            />
            {option.label}
          </label>
        ))}
      </div>
    </div>
  );
}

export function SubmitCard({ loading, warning }) {
  return (
    <section className="card section-card">
      <div
        className="page-subtitle"
        style={{ margin: "0 0 13px", color: "var(--danger)" }}
      >
        {warning || "জমা দেওয়ার আগে সব তথ্য ভালোভাবে যাচাই করুন।"}
      </div>
      <button
        type="submit"
        className="button button-primary button-full"
        disabled={loading}
      >
        {loading ? "সংরক্ষণ হচ্ছে..." : "তথ্য সংরক্ষণ করুন"}
      </button>
    </section>
  );
}
