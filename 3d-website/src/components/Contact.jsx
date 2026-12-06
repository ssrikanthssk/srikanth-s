import { useState } from "react";
import { SVG } from "./Icons";

const css = `
#contact, #contact * { box-sizing: border-box; }

#contact {
  background: #000;
  padding: clamp(2.5rem, 6vw, 6rem) clamp(.75rem, 3vw, 3rem);
  color: #171717;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto,
    "Helvetica Neue", Arial, "Noto Sans", sans-serif, "Apple Color Emoji",
    "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji";
  line-height: 1.55;
}

#contact .contact-panel {
  max-width: 1320px;
  margin-inline: auto;
  padding: clamp(1.15rem, 5vw, 5rem);
  border: 1px solid #ddd;
  border-radius: clamp(1.25rem, 3vw, 2.5rem);
  background: #fff;
}

#contact .contact-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.05fr);
  align-items: start;
  gap: clamp(1.75rem, 5vw, 5rem);
}

#contact .contact-eyebrow {
  margin: 0 0 .55rem;
  color: #000;
  font-size: .82rem;
  font-weight: 750;
  letter-spacing: .085em;
  text-transform: uppercase;
}

#contact .contact-title {
  margin: 0;
  font-size: clamp(2rem, 4.5vw, 4rem);
  letter-spacing: -.055em;
  line-height: 1.05;
  text-wrap: balance;
}

#contact .contact-desc {
  max-width: 42ch;
  margin: .9rem 0 1.5rem;
  color: #000;
}

#contact .contact-list {
  display: grid;
  gap: .55rem;
}

#contact .contact-item {
  display: flex;
  min-width: 0;
  gap: .75rem;
  align-items: center;
  padding: .7rem .8rem;
  border: 1px solid #e4e2df;
  border-radius: .85rem;
  background: #fff;
  color: #1e1e1e;
  text-decoration: none;
}

#contact a.contact-item:hover {
  border-color: #777;
  background: #f7f7f7;
}

#contact .contact-icon {
  display: grid;
  place-items: center;
  flex: 0 0 2.35rem;
  height: 2.35rem;
  border-radius: .65rem;
  background: #f3f3f3;
  color: #000;
}

#contact .contact-label {
  display: block;
  color: #000;
  font-size: .78rem;
}

#contact .contact-value {
  font-weight: 650;
  overflow-wrap: anywhere;
}

#contact .contact-links {
  display: flex;
  flex-wrap: wrap;
  gap: .55rem;
  margin-top: 1rem;
}

#contact .contact-links a {
  display: inline-grid;
  place-items: center;
  width: 2.65rem;
  height: 2.65rem;
  border: 1px solid #ddd;
  border-radius: .65rem;
  color: #000;
}

#contact .contact-links a:hover { background: #f3f3f3; }

#contact .contact-form-panel {
  min-width: 0;
  border: 1px solid #e4e2df;
  border-radius: 1.35rem;
  padding: clamp(1rem, 3vw, 2rem);
  background: #faf9f7;
}

#contact .contact-form-panel h3 {
  margin: 0 0 1rem;
  font-size: 1.35rem;
  letter-spacing: -.02em;
}

#contact .contact-form {
  display: grid;
  gap: .9rem;
  margin: 0;
}

#contact .contact-form label {
  display: block;
  margin-bottom: .25rem;
  color: #292929;
  font-weight: 650;
}

#contact .contact-form :is(input, textarea) {
  width: 100%;
  min-width: 0;
  padding: .65rem .75rem;
  border: 1px solid #d7d3cf;
  border-radius: .65rem;
  background: #fff;
  color: #181818;
  font: inherit;
}

#contact .contact-form textarea {
  min-height: 7rem;
  resize: vertical;
}

#contact .contact-form button[type="submit"] {
  width: 100%;
  padding: .7rem 1rem;
  border: 1px solid #171717;
  border-radius: .65rem;
  background: #171717;
  color: #fff;
  font: inherit;
  font-weight: 650;
  cursor: pointer;
}

#contact .contact-form button[type="submit"]:hover { background: #343434; }

#contact .contact-form button:disabled {
  opacity: .65;
  cursor: wait;
}

#contact .contact-feedback {
  margin: 0;
  font-size: .9rem;
}

#contact .contact-feedback.success { color: #176438; }
#contact .contact-feedback.error { color: #a12626; }

#contact :focus-visible {
  outline: 2px solid #000;
  outline-offset: 3px;
}

@media (max-width: 760px) {
  #contact .contact-grid { grid-template-columns: minmax(0, 1fr); }
}
`;

export default function Contact() {
  const [sending, setSending] = useState(false);
  const [feedback, setFeedback] = useState(null);

  async function handleSubmit(event) {
    event.preventDefault();
    if (sending) return;

    const form = event.currentTarget;
    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY?.trim();

    if (!accessKey || accessKey === "PASTE_YOUR_ACCESS_KEY_HERE") {
      setFeedback({
        type: "error",
        message: "The contact form is unavailable. Please use the email link.",
      });
      return;
    }

    const formData = new FormData(form);
    formData.set("access_key", accessKey);
    formData.set("subject", "New message from Srikanth's portfolio");

    setSending(true);
    setFeedback(null);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: formData,
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error("Web3Forms did not accept the submission.");
      }

      form.reset();
      setFeedback({
        type: "success",
        message: "Message sent. Thank you for reaching out!",
      });
    } catch {
      setFeedback({
        type: "error",
        message: "Your message could not be sent. Please try again or use the email link.",
      });
    } finally {
      setSending(false);
    }
  }

  return (
    <section id="contact" className="section-block" aria-labelledby="contact-title">
      <style>{css}</style>

      <div className="contact-panel">
        <div className="contact-grid">
          <div>
            <p className="contact-eyebrow">Get In Touch</p>
            <h2 id="contact-title" className="contact-title">
              Let's Build Together
            </h2>
            <p className="contact-desc">
              Open to Software Developer, Full Stack, React Native, and AI/ML
              engineering roles or freelance collaborations.
            </p>

            <div className="contact-list">
              <a href="mailto:Srikanthssk2003@gmail.com" className="contact-item">
                <span className="contact-icon" aria-hidden="true">
                  <SVG>
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="m2 6 10 7 10-7" />
                  </SVG>
                </span>
                <span>
                  <span className="contact-label">Email</span>
                  <span className="contact-value">Srikanthssk2003@gmail.com</span>
                </span>
              </a>

              <a href="tel:+919629795601" className="contact-item">
                <span className="contact-icon" aria-hidden="true">
                  <SVG>
                    <path d="M22 16.9v3a2 2 0 0 1-2.2 2A18 18 0 0 1 2.1 4.2a2 2 0 0 1 2-2.2h3a2 2 0 0 1 2 1.7l.7 2.8a2 2 0 0 1-.5 2l-1.3 1.3a14 14 0 0 0 6.2 6.2l1.3-1.3a2 2 0 0 1 2-.5l2.8.7a2 2 0 0 1 1.7 2z" />
                  </SVG>
                </span>
                <span>
                  <span className="contact-label">Phone</span>
                  <span className="contact-value">+91 9629795601</span>
                </span>
              </a>

              <div className="contact-item">
                <span className="contact-icon" aria-hidden="true">
                  <SVG>
                    <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </SVG>
                </span>
                <span>
                  <span className="contact-label">Location &amp; Languages</span>
                  <span className="contact-value">
                    Salem, Tamil Nadu · Tamil, English
                  </span>
                </span>
              </div>
            </div>

            <nav className="contact-links" aria-label="Social profiles">
              <a
                href="https://github.com/ssrikanthssk"
                aria-label="GitHub profile"
                title="GitHub profile"
              >
                <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
                  <path d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54v-2.1c-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.64-1.25-1.64-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 1.72 2.63 1.22 3.27.93.1-.73.39-1.22.71-1.5-2.5-.28-5.13-1.25-5.13-5.56 0-1.23.44-2.23 1.16-3.02-.12-.28-.5-1.43.11-2.98 0 0 .95-.3 3.09 1.15a10.75 10.75 0 0 1 5.63 0c2.14-1.45 3.08-1.15 3.08-1.15.61 1.55.23 2.7.11 2.98.72.79 1.16 1.79 1.16 3.02 0 4.32-2.64 5.27-5.15 5.55.4.35.76 1.04.76 2.1v3.08c0 .3.2.65.78.54A11.25 11.25 0 0 0 12 .75Z" />
                </svg>
              </a>

              <a
                href="https://www.linkedin.com/in/srikanth-s-478251240"
                aria-label="LinkedIn profile"
                title="LinkedIn profile"
              >
                <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
                  <path d="M20.5 2h-17A1.5 1.5 0 0 0 2 3.5v17A1.5 1.5 0 0 0 3.5 22h17a1.5 1.5 0 0 0 1.5-1.5v-17A1.5 1.5 0 0 0 20.5 2ZM8 19H5V9h3v10ZM6.5 7.7a1.7 1.7 0 1 1 0-3.4 1.7 1.7 0 0 1 0 3.4ZM19 19h-3v-5.3c0-1.3-.5-2-1.5-2-1.1 0-1.7.8-1.7 2V19h-3V9h2.9v1.3c.6-1 1.5-1.5 2.7-1.5 2.2 0 3.6 1.3 3.6 4V19Z" />
                </svg>
              </a>
            </nav>
          </div>

          <div className="contact-form-panel">
            <h3>Send a message</h3>

            <form className="contact-form" onSubmit={handleSubmit}>
              <div>
                <label htmlFor="contact-name">Name</label>
                <input
                  id="contact-name"
                  name="name"
                  autoComplete="name"
                  placeholder="e.g., Srikanth"
                  required
                />
              </div>

              <div>
                <label htmlFor="contact-email">Email</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  required
                />
              </div>

              <div>
                <label htmlFor="contact-message">Project or Role Details</label>
                <textarea
                  id="contact-message"
                  name="message"
                  placeholder="Tell me about your website, mobile app, or engineering opportunity..."
                  rows={5}
                  required
                />
              </div>

              <button type="submit" disabled={sending}>
                {sending ? "Sending..." : "Send Message"}
              </button>

              {feedback && (
                <p
                  className={`contact-feedback ${feedback.type}`}
                  role={feedback.type === "error" ? "alert" : "status"}
                >
                  {feedback.message}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}