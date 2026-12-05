import { useState } from "react";

const css = `
.form-group{display:flex;flex-direction:column;gap:.45rem}
.form-group label{font-size:.84rem;font-weight:600;color:var(--text-secondary)}
.form-control{background:var(--bg-surface-elevated);border:1px solid var(--border-strong);border-radius:14px;padding:.85rem 1rem;color:var(--text-primary);font-family:var(--font-sans);font-size:.94rem;outline:none;transition:border-color .2s}
.form-control:focus{border-color:var(--accent-orange)}
.form-feedback{padding:.85rem 1rem;border-radius:14px;background:rgba(16,185,129,.14);border:1px solid rgba(16,185,129,.35);color:#34D399;font-size:.88rem;font-weight:600}
`;

export default function HireForm({ idPrefix, namePh, msgPh, msgLabel, btn, feedback, onDone, delay, className }) {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    setSent(true);
    setForm({ name: "", email: "", message: "" });
    setTimeout(() => {
      setSent(false);
      onDone && onDone();
    }, delay);
  };

  return (
    <>
      <style>{css}</style>
    <form className={className} onSubmit={submit}>
      <div className="form-group">
        <label htmlFor={`${idPrefix}Name`}>Your Name</label>
        <input id={`${idPrefix}Name`} className="form-control" placeholder={namePh} value={form.name} onChange={set("name")} required />
      </div>
      <div className="form-group">
        <label htmlFor={`${idPrefix}Email`}>Email Address</label>
        <input id={`${idPrefix}Email`} type="email" className="form-control" placeholder="name@company.com" value={form.email} onChange={set("email")} required />
      </div>
      <div className="form-group">
        <label htmlFor={`${idPrefix}Msg`}>{msgLabel}</label>
        <textarea id={`${idPrefix}Msg`} rows={4} className="form-control" placeholder={msgPh} value={form.message} onChange={set("message")} required />
      </div>
      <button type="submit" className="btn-primary full">{btn}</button>
      {sent && <div className="form-feedback">{feedback}</div>}
    </form>
    </>
  );
}
