import { useState } from "react";

const css = `
:where(.portfolio-hire-form, .portfolio-hire-form *){box-sizing:border-box;font-family:-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Noto Sans", sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji"}
:where(.portfolio-hire-form) .btn-primary{display:inline-flex;align-items:center;gap:.65rem;background:linear-gradient(135deg,#fff,#F1F5F9);color:#000;font-weight:700;font-size:.95rem;padding:.92rem 1.75rem;border-radius:9999px;text-decoration:none;border:none;cursor:pointer;box-shadow:0 0 28px rgba(255,255,255,.28);transition:transform .25s,box-shadow .25s}
:where(.portfolio-hire-form) .btn-primary:hover{transform:translateY(-3px);box-shadow:0 18px 36px -6px rgba(255,255,255,.4)}
:where(.portfolio-hire-form) .btn-primary.full{justify-content:center;width:100%}
:where(.portfolio-hire-form) .form-group{display:flex;flex-direction:column;gap:.45rem}
:where(.portfolio-hire-form) .form-group label{font-size:.84rem;font-weight:600;color:#B8C1CE}
:where(.portfolio-hire-form) .form-control{background:#12141D;border:1px solid rgba(255,255,255,.24);border-radius:14px;padding:.85rem 1rem;color:#fff;font-family:-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Noto Sans", sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji";font-size:.94rem;outline:none;transition:border-color .2s}
:where(.portfolio-hire-form) .form-control:focus{border-color:#fff}
:where(.portfolio-hire-form) .form-feedback{padding:.85rem 1rem;border-radius:14px;background:rgba(16,185,129,.14);border:1px solid rgba(16,185,129,.35);color:#34D399;font-size:.88rem;font-weight:600}
`;

export default function HireForm({ idPrefix, namePh, msgPh, msgLabel, btn, feedback, onDone, delay, className }) {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = (e) => {
    e.preventDefault() ;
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
    <form className={["portfolio-hire-form", className].filter(Boolean).join(" ")} onSubmit={submit}>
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
