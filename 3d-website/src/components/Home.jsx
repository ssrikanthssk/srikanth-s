import { useEffect, useRef, useState } from "react";
import portrait from "../assets/srikanth-portrait.jpg";
import { SVG, Arrow } from "./Icons";
import Modal from "./Modal";

const css = `
.hero-section {
  position: relative;
  isolation: isolate;
  display: flex;
  align-items: center;
  min-height: 100vh;
  padding: .5rem 0 4.5rem;
  overflow-x: hidden;
  background: #000;
  color: #fff;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Noto Sans", sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji";
  line-height: 1.6;
}

:where(.hero-section, .hero-section *) {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}
  @media (min-width: 761px) {
  .hero-section::before {
    inset-inline-start: 20%;
  }

  .hero-section .hero-copy {
    margin-inline-start: rem;
  }
}

.hero-section::before,
.hero-section::after {
  content: "";
  position: absolute;
  pointer-events: none;
}

.hero-section::before {
  inset: 0 0 0 24%;
  z-index: -2;
  background: var(--hero-photo) center 44% / cover no-repeat;
}

.hero-section::after {
  inset: 0;
  z-index: -1;
  background:
    linear-gradient(90deg, #000 8%, rgba(0,0,0,.97) 27%, rgba(0,0,0,.82) 40%, rgba(0,0,0,.14) 65%),
    linear-gradient(0deg, rgba(0,0,0,.72), transparent 32%);
}

:where(.hero-section) .pf-container {
  position: relative;
  z-index: 2;
  width: 100%;
  max-width: 1360px;
  margin: 0 auto;
  padding: 0 1.5rem;
}

.hero-copy {
  max-width: 560px;
}

.status-badge {
  display: inline-flex;
  align-items: center;
  gap: .6rem;
  margin-bottom: 1.4rem;
  padding: .45rem 1rem;
  border: 1px solid rgba(255,255,255,.24);
  border-radius: 9999px;
  background: #12141d;
  box-shadow: 0 22px 45px -18px rgba(0,0,0,.85);
  font-size: .82rem;
  font-weight: 500;
}

.pulse-dot {
  position: relative;
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: #10b981;
}

.pulse-dot::after {
  content: "";
  position: absolute;
  inset: -4px;
  border-radius: 50%;
  background: rgba(16,185,129,.45);
  animation: heroPulse 1.8s infinite ease-out;
}

@keyframes heroPulse {
  from { transform: scale(.7); opacity: .9; }
  to { transform: scale(1.9); opacity: 0; }
}

.hero-title {
  margin-bottom: .85rem;
  font-size: clamp(2.65rem, 5vw, 4.15rem);
  font-weight: 800;
  line-height: 1.12;
  letter-spacing: -.03em;
}

.name-highlight {
  position: relative;
  display: inline-block;
  color: #fff;
  text-shadow: 0 0 26px rgba(255,255,255,.42);
}

.signature-underline {
  position: absolute;
  left: -2%;
  bottom: -10px;
  width: 104%;
  height: 16px;
  pointer-events: none;
  filter: drop-shadow(0 0 8px rgba(255,255,255,.65));
}

.underline-path {
  stroke: #fff;
  stroke-dasharray: 340;
  stroke-dashoffset: 340;
  animation: heroUnderline 1.1s .25s cubic-bezier(.22,1,.36,1) forwards;
}

@keyframes heroUnderline {
  to { stroke-dashoffset: 0; }
}

.role-tagline {
  margin-bottom: .9rem;
  color: #f8fafc;
  font-size: .98rem;
  font-weight: 700;
  letter-spacing: .02em;
}

.hero-subtitle {
  max-width: 540px;
  margin-bottom: 2rem;
  color: #b8c1ce;
  font-size: 1.06rem;
  line-height: 1.7;
}

.hero-cta-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1.1rem;
  margin-bottom: 2.75rem;
}

:where(.hero-section) .btn-primary {
  display: inline-flex;
  align-items: center;
  gap: .65rem;
  padding: .92rem 1.75rem;
  border: 0;
  border-radius: 9999px;
  background: linear-gradient(135deg, #fff, #f1f5f9);
  color: #000;
  box-shadow: 0 0 28px rgba(255,255,255,.28);
  font-size: .95rem;
  font-weight: 700;
  text-decoration: none;
  cursor: pointer;
  transition: transform .25s, box-shadow .25s;
}

:where(.hero-section) .btn-primary:hover {
  transform: translateY(-3px);
  box-shadow: 0 18px 36px -6px rgba(255,255,255,.4);
}

#home :where(h1, h2, h3, p, span, a, button, ul, li) {
  font-family: inherit;
}

.btn-intro {
  display: inline-flex;
  align-items: center;
  gap: .75rem;
  padding: .45rem .75rem;
  border: 0;
  border-radius: 9999px;
  background: transparent;
  color: #fff;
  font-size: .95rem;
  font-weight: 600;
  cursor: pointer;
}

.play-circle {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 46px;
  height: 46px;
  border: 1px solid rgba(255,255,255,.24);
  border-radius: 50%;
  background: #12141d;
  box-shadow: 0 22px 45px -18px rgba(0,0,0,.85);
  transition: transform .25s, border-color .25s;
}

.btn-intro:hover .play-circle {
  transform: scale(1.08);
  border-color: #fff;
}

.hero-stats {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1.25rem;
  max-width: 520px;
  padding-top: 1.5rem;
  border-top: 1px solid rgba(255,255,255,.12);
}

.stat-item {
  display: flex;
  flex-direction: column;
  gap: .2rem;
}

.stat-icon {
  display: inline-flex;
  margin-bottom: .2rem;
}

.stat-value {
  font-size: 1.75rem;
  font-weight: 800;
  line-height: 1.1;
}

.stat-value--platforms {
  font-size: clamp(1rem, 2.2vw, 1.5rem);
}

.stat-label {
  color: #b8c1ce;
  font-size: .8rem;
}

:where(.hero-section) .section-eyebrow {
  display: inline-block;
  margin-bottom: .65rem;
  font-size: .78rem;
  font-weight: 700;
  letter-spacing: .12em;
  text-transform: uppercase;
}

:where(.hero-section) .card-title {
  margin-bottom: .65rem;
  font-size: 1.45rem;
  font-weight: 700;
}

:where(.hero-section) .bullet-list {
  display: flex;
  flex-direction: column;
  gap: .7rem;
  margin-bottom: 1.5rem;
  list-style: none;
}

:where(.hero-section) .bullet-list li {
  position: relative;
  padding-left: 1.25rem;
  color: #b8c1ce;
  font-size: .92rem;
}

:where(.hero-section) .bullet-list li::before {
  content: "";
  position: absolute;
  top: .58rem;
  left: 0;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #fff;
}

.hero-section[data-reveals] [data-reveal] {
  opacity: 0;
  translate: 0 24px;
}

.hero-section[data-reveals] [data-reveal].is-visible {
  opacity: 1;
  translate: 0 0;
  transition: opacity .55s ease, translate .65s cubic-bezier(.22,1,.36,1);
  transition-delay: var(--reveal-delay, 0ms);
}

.hero-section[data-reveals] [data-reveal]:focus-within {
  opacity: 1;
  translate: none;
  transition: none;
}

@media (max-width: 760px) {
  .hero-section {
    align-items: flex-end;
    padding: clamp(15rem, 57vw, 23rem) 0 3rem;
  }

  .hero-section::before {
    inset: 0 0 auto;
    height: 30rem;
    background-position: center 24%;
  }

  .hero-section::after {
    background: linear-gradient(180deg, transparent 4rem, rgba(0,0,0,.25) 10rem, #000 28rem);
  }

  .hero-copy {
    margin-inline: auto;
  }
}

@media (max-width: 480px) {
  .hero-stats { gap: .5rem; }
  .stat-value { font-size: 1.25rem; }
  .stat-value--platforms { font-size: 1rem; }
}

@media (prefers-reduced-motion: reduce) {
  .hero-section[data-reveals] [data-reveal],
  .hero-section[data-reveals] [data-reveal].is-visible {
    opacity: 1;
    translate: none;
    transition: none;
  }

  .pulse-dot::after,
  .underline-path {
    animation: none;
  }

  .underline-path {
    stroke-dashoffset: 0;
  }
}
`;

export default function Home() {
  const [introOpen, setIntroOpen] = useState(false);
  const heroRef = useRef(null);

  useEffect(() => {
    const hero = heroRef.current;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (!("IntersectionObserver" in window) || reducedMotion.matches) return;

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.12 });

    hero.setAttribute("data-reveals", "");
    hero.querySelectorAll("[data-reveal]").forEach((element) => {
      observer.observe(element);
    });

    return () => {
      observer.disconnect();
      hero.removeAttribute("data-reveals");
    };
  }, []);

  return (
    <>
      <style>{css}</style>

      <section
        id="home"
        className="hero-section"
        ref={heroRef}
        style={{ "--hero-photo": `url("${portrait}")` }}
      >
        <div className="pf-container">
          <div className="hero-copy">
            <div className="status-badge" data-reveal>
              <span className="pulse-dot" aria-hidden="true" />
              <span>Available for new opportunities</span>
            </div>

            <h1 className="hero-title" data-reveal style={{ "--reveal-delay": "90ms" }}>
              Hi, I'm{" "}
              <span className="name-highlight">
                Srikanth
                <svg
                  className="signature-underline"
                  viewBox="0 0 320 18"
                  fill="none"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    className="underline-path"
                    d="M4 13C82 4 218 3 316 11"
                    strokeWidth="5.5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              <br />
              Software Developer
            </h1>

            <p className="role-tagline" data-reveal style={{ "--reveal-delay": "180ms" }}>
              Full Stack Developer | AI/ML Enthusiast
            </p>

            <p className="hero-subtitle" data-reveal style={{ "--reveal-delay": "270ms" }}>
              Computer Science and Engineering graduate building responsive web
              apps, cross-platform mobile apps with React Native, and local
              Python AI assistants.
            </p>

            <div className="hero-cta-row" data-reveal style={{ "--reveal-delay": "360ms" }}>
              <a href="#projects" className="btn-primary">
                View My Projects <Arrow size={18} />
              </a>
              <button type="button" className="btn-intro" onClick={() => setIntroOpen(true)}>
                <span className="play-circle" aria-hidden="true">
                  <SVG size={15} fill="currentColor">
                    <polygon points="6 4 20 12 6 20 6 4" />
                  </SVG>
                </span>
                Watch Intro
              </button>
            </div>

            <div className="hero-stats">
              <div className="stat-item" data-reveal style={{ "--reveal-delay": "450ms" }}>
                <span className="stat-icon" aria-hidden="true">
                  <SVG sw={2.2}>
                    <polyline points="16 18 22 12 16 6" />
                    <polyline points="8 6 2 12 8 18" />
                  </SVG>
                </span>
                <span className="stat-value stat-value--platforms">Web + Mobile</span>
                <span className="stat-label">App Development</span>
              </div>

              <div className="stat-item" data-reveal style={{ "--reveal-delay": "540ms" }}>
                <span className="stat-icon" aria-hidden="true">
                  <SVG sw={2.2}>
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                  </SVG>
                </span>
                <span className="stat-value">1.5+</span>
                <span className="stat-label">Years Experience</span>
              </div>

              <div className="stat-item" data-reveal style={{ "--reveal-delay": "630ms" }}>
                <span className="stat-icon" aria-hidden="true">
                  <SVG sw={2.2}>
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                    <polyline points="22 4 12 14.01 9 11.01" />
                  </SVG>
                </span>
                <span className="stat-value">100%</span>
                <span className="stat-label">Project Delivery</span>
              </div>
            </div>
          </div>
        </div>

        {introOpen && (
          <Modal onClose={() => setIntroOpen(false)} labelId="introModalTitle">
            <span className="section-eyebrow">Developer Overview</span>
            <h3 id="introModalTitle" className="card-title">Hi, I'm Srikanth S</h3>

            <p className="modal-text">
              I am a Computer Science and Engineering graduate (Paavai College
              of Engineering, 7.32 CGPA) and previously worked as a Software
              Developer at Sazs Apps Pvt. Ltd. I specialize in building
              responsive React web apps, cross-platform React Native mobile
              apps, and local Python AI/ML assistants.
            </p>

            <ul className="bullet-list">
              <li>Built responsive websites, SQL-backed mobile apps, and React desktop apps.</li>
              <li>Built offline voice-activated AI systems using Python, Ollama, and Qwen.</li>
              <li>Experienced in REST API integration, MySQL, Firebase, and UI/UX optimization.</li>
            </ul>

            <a href="#contact" className="btn-primary" onClick={() => setIntroOpen(false)}>
              Hire Me Now <Arrow size={16} />
            </a>
          </Modal>
        )}
      </section>
    </>
  );
}