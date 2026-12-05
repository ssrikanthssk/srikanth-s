import PortfolioStyles from "./PortfolioStyles";
import { useState } from "react";
import { SVG } from "./Icons";
import Modal from "./Modal";

const PROJECTS = [
  {
    key: "jarvis",
    title: "JARVIS AI Assistant",
    desc: "Local voice-assistant prototype featuring wake-word detection, real-time speech recognition, offline LLM inference via Ollama & Qwen, and Windows command-handling modules.",
    chips: ["Python", "Ollama", "Qwen LLM", "Speech Recognition"],
    icon: <SVG size={24}><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" /><path d="M19 10v2a7 7 0 0 1-14 0v-2" /><line x1="12" y1="19" x2="12" y2="23" /><line x1="8" y1="23" x2="16" y2="23" /></SVG>,
    category: "AI & Voice Systems",
    summary: "A privacy-first local voice-assistant prototype engineered in Python that listens for wake words, transcribes speech, and generates intelligent responses offline.",
    bullets: [
      "Implemented wake-word detection and speech recognition pipelines for hands-free interaction.",
      "Integrated locally hosted Ollama and Qwen language models for low-latency offline reasoning.",
      "Built Windows system command-handling modules for opening apps, automating tasks, and voice feedback.",
    ],
    tags: ["Python", "Ollama", "Qwen LLM", "Speech Recognition", "Windows Automation"],
  },
  {
    key: "ev",
    title: "EV Charging Demand Analysis",
    desc: "End-to-end data analytics and machine learning application for EV charging demand exploration, feature engineering, predictive modeling, and interactive Streamlit visualization.",
    chips: ["Python", "Machine Learning", "Streamlit", "Data Analytics"],
    icon: <SVG size={24}><line x1="18" y1="20" x2="18" y2="10" /><line x1="12" y1="20" x2="12" y2="4" /><line x1="6" y1="20" x2="6" y2="14" /></SVG>,
    category: "Machine Learning & Data Analytics",
    summary: "Data analytics and predictive modeling platform designed to forecast electric vehicle charging station demand patterns and visualize peak usage.",
    bullets: [
      "Performed data cleaning, exploratory data analysis, and temporal feature engineering on charging datasets.",
      "Trained and evaluated machine learning regression models to predict station load and demand trends.",
      "Built an interactive Streamlit dashboard enabling stakeholders to filter metrics and inspect forecasts.",
    ],
    tags: ["Python", "Machine Learning", "Streamlit", "Pandas", "Data Visualization"],
  },
  {
    key: "honey",
    title: "Encrypted Honey Password Authentication",
    desc: "Layered online banking security system combining AES-encrypted real and decoy honey passwords with automated intrusion alerts to detect unauthorized access attempts.",
    chips: ["Python", "MySQL", "AES Encryption", "Cybersecurity"],
    icon: <SVG size={24}><rect x="3" y="11" width="18" height="11" rx="2" ry="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></SVG>,
    category: "Cybersecurity & Database Engineering",
    summary: "Deception-based online banking authentication system that protects user accounts using AES-encrypted real and decoy honey passwords.",
    bullets: [
      "Stored AES-encrypted real credentials alongside believable decoy honey passwords in MySQL.",
      "Designed real-time intrusion detection triggers that alert administrators whenever a decoy password is entered.",
      "Added multi-layered verification checks to block credential-stuffing and brute-force attacks.",
    ],
    tags: ["Python", "MySQL", "AES Encryption", "Intrusion Detection", "Security"],
  },
  {
    key: "sazs",
    title: "Sazs Apps Web, Mobile & Desktop Suite",
    desc: "Production suite of 6+ responsive websites, SQL-backed React Native mobile applications, and modern React desktop utilities integrated with RESTful backend services.",
    chips: ["React", "React Native", "JavaScript", "REST APIs"],
    icon: <SVG size={24}><rect x="2" y="3" width="20" height="14" rx="2" ry="2" /><line x1="8" y1="21" x2="16" y2="21" /><line x1="12" y1="17" x2="12" y2="21" /></SVG>,
    category: "Production Full Stack & Mobile",
    summary: "Delivered production web, mobile, and desktop applications during full-time tenure as Software Developer at Sazs Apps Pvt. Ltd., Kovilpatti.",
    bullets: [
      "Engineered 6+ responsive websites with HTML5, CSS3, JavaScript, and Bootstrap.",
      "Developed cross-platform mobile modules in React Native backed by structured SQL databases.",
      "Maintained React desktop applications and integrated RESTful APIs with optimized UI/UX responsiveness.",
    ],
    tags: ["React.js", "React Native", "JavaScript", "Bootstrap", "SQL", "REST APIs"],
  },
];

const css = `
@media(max-width:820px){.projects-grid{grid-template-columns:1fr}}
.project-card{background:var(--bg-surface);border:1px solid var(--border-subtle);border-radius:26px;padding:2rem;display:flex;flex-direction:column;justify-content:space-between;gap:1.5rem;cursor:pointer;box-shadow:var(--shadow-card);transition:transform .22s,border-color .25s,box-shadow .25s;transform-style:preserve-3d}
.project-card:hover{border-color:rgba(255,255,255,.35);box-shadow:0 24px 50px -15px rgba(255,255,255,.1)}
.project-icon-box{width:48px;height:48px;border-radius:15px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.18);color:var(--accent-orange);display:flex;align-items:center;justify-content:center;margin-bottom:1.15rem}
.project-title{font-family:var(--font-display);font-size:1.28rem;font-weight:700;margin-bottom:.65rem}
.project-desc{font-size:.92rem;color:var(--text-secondary);line-height:1.65}
.project-link-btn{display:inline-flex;align-items:center;gap:.45rem;font-size:.86rem;font-weight:700;color:var(--accent-orange);background:none;border:none;cursor:pointer;padding:0;text-align:left}
.project-card:hover .project-link-btn{text-decoration:underline}
`;

export default function Projects() {
  const [project, setProject] = useState(null);

  const cardMove = (e) => {
    const el = e.currentTarget, r = el.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width - 0.5;
    const ny = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(900px) rotateX(${(-ny * 6).toFixed(2)}deg) rotateY(${(nx * 6).toFixed(2)}deg) translateY(-4px)`;
  };
  const cardLeave = (e) => {
    e.currentTarget.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px)";
  };

  return (
    <>
      <PortfolioStyles />
      <style>{css}</style>
    <section id="projects" className="section-block">
      <div className="pf-container">
        <div className="section-header">
          <span className="section-eyebrow">Featured Work</span>
          <h2 className="section-title">Notable Engineering Projects</h2>
          <p className="section-desc">Click any project card to inspect architecture highlights, core capabilities, and implementation details.</p>
        </div>

        <div className="projects-grid">
          {PROJECTS.map((p) => (
            <article key={p.key} className="project-card" onClick={() => setProject(p)} onMouseMove={cardMove} onMouseLeave={cardLeave}>
              <div>
                <div className="project-icon-box">{p.icon}</div>
                <h3 className="project-title">{p.title}</h3>
                <p className="project-desc">{p.desc}</p>
                <div className="tag-row">{p.chips.map((c) => <span key={c} className="tech-chip">{c}</span>)}</div>
              </div>
              <button type="button" className="project-link-btn">View Architecture Details →</button>
            </article>
          ))}
        </div>
      </div>

      {project && (
        <Modal onClose={() => setProject(null)} labelId="projectModalTitle">
          <span className="section-eyebrow">{project.category}</span>
          <h3 id="projectModalTitle" className="card-title" style={{ fontSize: "1.45rem", marginBottom: "0.6rem" }}>{project.title}</h3>
          <p className="modal-text">{project.summary}</p>
          <ul className="bullet-list" style={{ marginBottom: "1.25rem" }}>
            {project.bullets.map((b) => <li key={b}>{b}</li>)}
          </ul>
          <div className="tag-row">{project.tags.map((t) => <span key={t} className="tech-chip">{t}</span>)}</div>
        </Modal>
      )}
    </section>
    </>
  );
}
