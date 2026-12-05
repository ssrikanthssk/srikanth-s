// import PortfolioStyles from "./PortfolioStyles";
import { SVG } from "./Icons";
import HireForm from "./HireForm";

const css = `
.contact-grid{display:grid;grid-template-columns:.9fr 1.1fr;gap:2rem;align-items:start}
@media(max-width:860px){.contact-grid{grid-template-columns:1fr}}
.contact-info-list{display:flex;flex-direction:column;gap:1rem;margin-top:1.5rem}
.contact-item{display:flex;align-items:center;gap:1rem;background:var(--bg-surface);border:1px solid var(--border-subtle);padding:1rem 1.25rem;border-radius:18px;text-decoration:none;color:var(--text-primary);box-shadow:var(--shadow-card);transition:border-color .2s}
.contact-item:hover{border-color:var(--accent-orange)}
.contact-icon{width:42px;height:42px;border-radius:12px;background:rgba(255,255,255,.08);color:var(--accent-orange);display:flex;align-items:center;justify-content:center;flex-shrink:0}
.contact-label{font-size:.78rem;color:var(--text-secondary)}
.contact-value{font-weight:600}
.contact-form{background:var(--bg-surface);border:1px solid var(--border-subtle);border-radius:26px;padding:2rem;display:flex;flex-direction:column;gap:1.15rem;box-shadow:var(--shadow-card)}
`;

export default function Contact() {
  return (
    <>
      {/* <PortfolioStyles /> */}
      <style>{css}</style>
    <section id="contact" className="section-block">
      <div className="pf-container contact-grid">
        <div>
          <span className="section-eyebrow">Get In Touch</span>
          <h2 className="section-title">Let's Build Together</h2>
          <p className="section-desc">Open to Software Developer, Full Stack, React Native, and AI/ML engineering roles or freelance collaborations.</p>

          <div className="contact-info-list">
            <a href="mailto:Srikanthssk2003@gmail.com" className="contact-item">
              <div className="contact-icon"><SVG><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></SVG></div>
              <div><div className="contact-label">Email</div><div className="contact-value">Srikanthssk2003@gmail.com</div></div>
            </a>
            <a href="tel:+919629795601" className="contact-item">
              <div className="contact-icon"><SVG><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></SVG></div>
              <div><div className="contact-label">Phone</div><div className="contact-value">+91 9629795601</div></div>
            </a>
            <div className="contact-item">
              <div className="contact-icon"><SVG><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></SVG></div>
              <div><div className="contact-label">Location &amp; Languages</div><div className="contact-value">Salem, Tamil Nadu • Tamil, English</div></div>
            </div>
          </div>
        </div>

        <HireForm
          className="contact-form"
          idPrefix="contact"
          namePh="e.g., Arun Kumar"
          msgLabel="Project or Role Details"
          msgPh="Tell me about your website, mobile app, or engineering opportunity..."
          btn="Send Message"
          delay={5000}
          feedback="Message received! Thank you for reaching out — Srikanth will respond shortly."
        />
      </div>
    </section>
    </>
  );
}
