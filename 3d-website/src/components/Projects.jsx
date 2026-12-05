import { useEffect, useRef, useState } from "react";
import { SVG } from "./Icons";
import Modal from "./Modal";

import jarvisCover from "../assets/jarvis.png";
import evCover from "../assets/ev-charging.png";
import honeyCover from "../assets/honey-password.png";
import sazsCover from "../assets/sazs-apps.png";
import commerceCover from "../assets/ecommerce.png";
import retinalCover from "../assets/retinal.png";
import creditCover from "../assets/credit-segmentation.png";

const PROJECT_COVERS = {
  jarvis: jarvisCover,
  ev: evCover,
  honey: honeyCover,
  sazs: sazsCover,
  commerce: commerceCover,
  retinal: retinalCover,
  credit: creditCover,
};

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
    github: "https://github.com/ssrikanthssk/EV_Charging_Demand_Analysis",
    title: "EV Charging Demand Analysis",
    desc: "End-to-end data analytics and machine learning application for EV charging demand exploration, feature engineering, predictive modeling, and interactive Streamlit visualization.",
    chips: ["Python", "Machine Learning", "Streamlit", "Data Analytics"],
    icon: <SVG size={24}><line x1="18" y1="20" x2="18" y2="10" /><line x1="12" y1="20" x2="12" y2="4" /><line x1="6" y1="20" x2="6" y2="14" /></SVG>,
    category: "Machine Learning & Data Analytics",
    summary: "Data analytics and predictive modeling platform built to explore electric vehicle charging patterns and estimate demand.",
    bullets: [
      "Performed data cleaning, exploratory data analysis, and temporal feature engineering on charging datasets.",
      "Trained and evaluated machine learning regression models to estimate charging energy demand.",
      "Built an interactive Streamlit dashboard enabling stakeholders to explore charging metrics and inspect model predictions.",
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
    desc: "Production suite of responsive websites, SQL-backed React Native mobile applications, and modern React desktop utilities integrated with RESTful backend services.",
    chips: ["React", "React Native", "JavaScript", "REST APIs"],
    icon: <SVG size={24}><rect x="2" y="3" width="20" height="14" rx="2" ry="2" /><line x1="8" y1="21" x2="16" y2="21" /><line x1="12" y1="17" x2="12" y2="21" /></SVG>,
    category: "Production Full Stack & Mobile",
    summary: "Delivered production web, mobile, and desktop applications during full-time tenure as Software Developer at Sazs Apps Pvt. Ltd., Kovilpatti.",
    bullets: [
      "Engineered responsive websites with HTML5, CSS3, JavaScript, and Bootstrap.",
      "Developed cross-platform mobile modules in React Native backed by structured SQL databases.",
      "Maintained React desktop applications and integrated RESTful APIs with optimized UI/UX responsiveness.",
    ],
    tags: ["React.js", "React Native", "JavaScript", "Bootstrap", "SQL", "REST APIs"],
  },
  {
    key: "commerce",
    title: "Decoding E-Commerce Performance",
    github: "https://github.com/ssrikanthssk/Decoding_E_Commerce_Performance",
    category: "Data Analytics",
    desc: "Analyzed Olist marketplace data to explore sales, customer behavior, seller performance, delivery, and reviews.",
    summary: "Analyzed Olist marketplace data to explore sales, customer behavior, seller performance, delivery, and reviews.",
    chips: ["Python", "MySQL", "Streamlit"],
    bullets: ["Cleaned and joined marketplace data in MySQL.", "Built a Streamlit dashboard covering sales, customers, sellers, delivery, and customer experience.", "Compared review scores for late and on-time deliveries."],
    tags: ["Python", "MySQL", "Streamlit"],
    icon: <SVG size={24}><path d="M3 3v18h18M7 15l4-4 4 2 5-6" /></SVG>,
  },
  {
    key: "retinal",
    title: "Retinal Disease Detection",
    github: "https://github.com/ssrikanthssk/Retinal_Disease_Detection",
    category: "Computer Vision",
    desc: "Classified retinal OCT images into CNV, DME, DRUSEN, and NORMAL using a convolutional neural network.",
    summary: "Classified retinal OCT images into CNV, DME, DRUSEN, and NORMAL using a convolutional neural network.",
    chips: ["Python", "PyTorch", "CNN", "OCT"],
    bullets: ["Used OCT images and a group-aware split to separate training and validation images.", "Trained a custom CNN to classify four retinal OCT categories."],
    tags: ["Python", "PyTorch", "CNN", "OCT"],
    icon: <SVG size={24}><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7Z" /><circle cx="12" cy="12" r="3" /></SVG>,
  },
  {
    key: "credit",
    title: "Credit Portfolio Segmentation",
    github: "https://github.com/ssrikanthssk/credit-portfolio-segmentation",
    category: "Machine Learning & Data Analytics",
    desc: "Explored how credit portfolio records can be grouped into segments for comparison and analysis.",
    summary: "Explored how credit portfolio records can be grouped into segments for comparison and analysis.",
    chips: ["Portfolio Analysis", "Segmentation"],
    bullets: [],
    tags: ["Portfolio Analysis", "Segmentation"],
    icon: <SVG size={24}><rect x="3" y="4" width="7" height="7" rx="1" /><rect x="14" y="4" width="7" height="7" rx="1" /><rect x="9" y="15" width="7" height="7" rx="1" /></SVG>,
  },
];

const css = `
#projects {
  background: #000;
  color: #fff;
  padding: clamp(1.25rem, 3vw, 3rem) 0 2rem;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Noto Sans", sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji";
  line-height: 1.55;
}
#projects *, #projects { box-sizing: border-box; }
#projects .project-shell { width: min(93%, 1700px); margin-inline: auto; }
#projects .project-header {
  display: flex;
  align-items: end;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 1.25rem;
  margin-bottom: clamp(2rem, 4.4vw, 5rem);
}
#projects .project-heading {
  margin: 0;
  font-size: clamp(2rem, 3.05vw, 3.125rem);
  font-weight: 700;
  letter-spacing: -.045em;
  line-height: 1.12;
}
#projects .project-heading span { color: #aaa; }
#projects .project-intro { margin: clamp(1rem, 2vw, 1.5rem) 0 0; color: #b7b7bc; font-size: clamp(1rem, 1.4vw, 1.25rem); }
#projects .project-controls { display: flex; gap: .65rem; }
#projects button { font: inherit; color: inherit; cursor: pointer; }
#projects .project-controls button {
  display: grid;
  place-items: center;
  width: clamp(2.75rem, 3.4vw, 3.75rem);
  height: clamp(2.75rem, 3.4vw, 3.75rem);
  border: 1px solid #303034;
  border-radius: 50%;
  background: #18181a;
  font-size: 1.25rem;
}
#projects .project-controls button:hover { background: #303034; }
#projects button:focus-visible { outline: 2px solid #fff; outline-offset: 3px; }
#projects .project-frame { border: 1px solid #29292b; border-radius: 1.8rem; padding: clamp(.55rem, 1.1vw, 1.25rem); }
#projects .project-track {
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: calc((100% - 1rem) / 2);
  gap: 1rem;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scrollbar-width: none;
}
#projects .project-track::-webkit-scrollbar { display: none; }
#projects .project-card {
  --surface: #284254;
  --glow: #507f98;
  position: relative;
  isolation: isolate;
  scroll-snap-align: start;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 3rem;
  min-height: clamp(26rem, 37.3vw, 42rem);
  padding: clamp(1.25rem, 3vw, 3rem);
  border: 1px solid #ffffff26;
  border-radius: 1.8rem;
  background:
    linear-gradient(160deg, #0001 25%, #09090c 92%),
    radial-gradient(ellipse at 75% 12%, var(--glow), transparent 60%),
    var(--surface);
}
#projects .project-ev { --surface: #244238; --glow: #557d58; }
#projects .project-honey { --surface: #453449; --glow: #91658d; }
#projects .project-sazs { --surface: #4c3930; --glow: #986e56; }
#projects .project-cover { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; z-index: -2; }
#projects .project-card.has-cover::before {
  content: "";
  position: absolute;
  inset: 0;
  z-index: -1;
  background: linear-gradient(180deg, #08080a55, #08080aa6 43%, #08080af7);
}
#projects .project-icon { align-self: start; display: grid; place-items: center; border: 1px solid #fff4; border-radius: .85rem; width: 3.25rem; height: 3.25rem; background: #101014a6; }
#projects .section-eyebrow { color: #e1e1e6; font-size: .875rem; }
#projects .project-title { margin: 1.2rem 0 .35rem; font-size: clamp(1.05rem, 1.3vw, 1.3rem); font-weight: 650; line-height: 1.3; }
#projects .project-desc { margin: 0; color: #eee; max-width: 44ch; font-size: clamp(1.15rem, 1.7vw, 1.95rem); line-height: 1.38; letter-spacing: -.018em; }
#projects .tag-row { display: flex; flex-wrap: wrap; gap: .45rem; margin-top: 1.15rem; }
#projects .tech-chip { border: 1px solid #ffffff32; border-radius: 999px; background: #121216c9; padding: .28rem .65rem; color: #e5e5e8; font-size: .8rem; }
#projects .project-link-btn { display: inline-block; margin-top: 1.4rem; padding: .55rem .85rem; border: 1px solid #ffffff45; border-radius: .55rem; background: #101014c7; }
#projects .project-link-btn:hover { background: #303034; }
#projects .bullet-list { padding-left: 1.3rem; color: #b8c1ce; }

#projects .project-copy { display: flex; flex-direction: column; align-items: flex-start; }
#projects .project-copy .project-desc { order: 1; margin-top: .65rem; }
#projects .project-copy .project-title { order: 2; border-top: 1px solid #ffffff60; padding-top: .85rem; }
#projects .project-copy .tag-row { order: 3; margin-top: .5rem; }
#projects .project-copy .section-eyebrow {
  padding: .25rem .65rem;
  border-radius: 999px;
  background: #0b0b0ce8;
}
#projects .project-title button { border: 0; background: none; padding: 0; text-align: left; }
#projects .project-title button:hover { text-decoration: underline; }

@media (prefers-reduced-motion: no-preference) {
  #projects .project-track { scroll-behavior: smooth; }
  #projects [data-project-revealed] {
    animation: project-reveal 620ms cubic-bezier(.22, 1, .36, 1) both;
  }
  #projects .project-card:nth-child(even) .project-copy[data-project-revealed] {
    animation-delay: 90ms;
  }
  #projects .project-controls button,
  #projects .project-title button {
    transition: background-color 180ms ease, transform 180ms ease;
  }
  #projects .project-controls button:active,
  #projects .project-title button:active {
    transform: scale(.94);
  }
}
@keyframes project-reveal {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

@media (max-width: 760px) {
  #projects .project-track { grid-auto-columns: 100%; }
}

#projects .project-actions { display: flex; justify-content: space-between; align-items: start; gap: .75rem; }
.projects-github-link {
  display: inline-grid;
  place-items: center;
  width: 2.75rem;
  height: 2.75rem;
  border: 1px solid #ffffff50;
  border-radius: .75rem;
  color: #fff;
  background: #19191d;
}
.projects-github-link:hover { background: #34343a; }
.projects-github-link:focus-visible { outline: 2px solid currentColor; outline-offset: 3px; }
.projects-modal-actions {
  display: flex;
  align-items: center;
  gap: .65rem;
  margin-top: 1rem;
}
.projects-modal-actions .projects-modal-close {
  padding: .55rem .9rem;
  border: 1px solid #717177;
  border-radius: .65rem;
  background: #19191d;
  color: #fff;
  font: inherit;
  cursor: pointer;
}
.projects-modal-actions .projects-modal-close:hover { background: #34343a; }
`;


function revealProjects(section) {
  if (!section || typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const targets = section.querySelectorAll(".project-header, .project-copy");
  const observer = new IntersectionObserver((entries) => {
    for (const { isIntersecting, target } of entries) {
      if (!isIntersecting) continue;
      target.setAttribute("data-project-revealed", "");
      observer.unobserve(target);
    }
  }, { threshold: 0.12 });

  targets.forEach((target) => observer.observe(target));
  return () => {
    observer.disconnect();
    targets.forEach((target) => target.removeAttribute("data-project-revealed"));
  };
}

function ProjectGitHub({ project }) {
  if (!project.github) return null;

  return (
    <a
      className="projects-github-link"
      href={project.github}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={project.title + " on GitHub (opens in a new tab)"}
      title="View on GitHub"
    >
      <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54v-2.1c-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.64-1.25-1.64-1.02-.7.08-.69.08-.69 1.13.08 1.72 1.16 1.72 1.16 1 1.72 2.63 1.22 3.27.93.1-.73.39-1.22.71-1.5-2.5-.28-5.13-1.25-5.13-5.56 0-1.23.44-2.23 1.16-3.02-.12-.28-.5-1.43.11-2.98 0 0 .95-.3 3.09 1.15a10.75 10.75 0 0 1 5.63 0c2.14-1.45 3.08-1.15 3.08-1.15.61 1.55.23 2.7.11 2.98.72.79 1.16 1.79 1.16 3.02 0 4.32-2.64 5.27-5.15 5.55.4.35.76 1.04.76 2.1v3.08c0 .3.2.65.78.54A11.25 11.25 0 0 0 12 .75Z" /></svg>
    </a>
  );
}

export default function Projects({ projectImages = {} }) {
  const [project, setProject] = useState(null);
  const trackRef = useRef(null);
  const sectionRef = useRef(null);

  useEffect(() => revealProjects(sectionRef.current), []);

  function move(direction) {
    const track = trackRef.current;
    const [first, second] = track.children;
    const step = second.offsetLeft - first.offsetLeft;
    const end = track.scrollWidth - track.clientWidth;
    const atStart = track.scrollLeft <= 1;
    const atEnd = track.scrollLeft >= end - 1;
    const wrap = direction < 0 ? atStart : atEnd;
    const index = Math.round(track.scrollLeft / step);
    const left = wrap ? (direction < 0 ? end : 0) : (index + direction) * step;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollTo({ left, behavior: reducedMotion ? "auto" : "smooth" });
  }

  return (
    <section ref={sectionRef} id="projects" className="section-block" aria-labelledby="projects-heading">
      <style>{css}</style>
      <div className="project-shell">
        <header className="project-header">
          <div>
            <h2 className="project-heading" id="projects-heading"><span>Selected work.</span> Engineering projects.</h2>
            <p className="project-intro">Explore projects in AI, data analytics, cybersecurity, and software development.</p>
          </div>
          <div className="project-controls" aria-label="Project navigation">
            <button type="button" onClick={() => move(-1)} aria-label="Previous project" aria-controls="project-track">←</button>
            <button type="button" onClick={() => move(1)} aria-label="Next project" aria-controls="project-track">→</button>
          </div>
        </header>

        <div className="project-frame">
          <div id="project-track" className="project-track" ref={trackRef}>
            {PROJECTS.map((item) => {
              const image = projectImages[item.key] ?? PROJECT_COVERS[item.key];
              return (
                <article key={item.key} className={["project-card", "project-" + item.key, image && "has-cover"].filter(Boolean).join(" ")}>
                  {image && <img className="project-cover" src={image} alt="" loading="lazy" />}
                  <div className="project-actions">
                    <div className="project-icon" aria-hidden="true">{item.icon}</div>
                    <ProjectGitHub project={item} />
                  </div>
                  <div className="project-copy">
                    <p className="section-eyebrow">{item.category}</p>
                    <h3 className="project-title"><button type="button" onClick={() => setProject(item)}>{item.title}</button></h3>
                    <p className="project-desc">{item.desc}</p>
                    <div className="tag-row">
                      {item.chips.map((chip) => <span key={chip} className="tech-chip">{chip}</span>)}
                    </div>

                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>

      {project && (
        <Modal onClose={() => setProject(null)} labelId="projectModalTitle">
          <span className="section-eyebrow">{project.category}</span>
          <h3 id="projectModalTitle" className="card-title" style={{ fontSize: "1.45rem", marginBottom: "0.6rem" }}>{project.title}</h3>
          <p className="modal-text">{project.summary}</p>
          {project.bullets.length > 0 && (
            <ul className="bullet-list" style={{ marginBottom: "1.25rem" }}>
              {project.bullets.map((b) => <li key={b}>{b}</li>)}
            </ul>
          )}
          <div className="tag-row">{project.tags.map((t) => <span key={t} className="tech-chip">{t}</span>)}</div>
          <div className="projects-modal-actions">
            {project.github && <ProjectGitHub project={project} />}
            <button
              type="button"
              className="projects-modal-close"
              onClick={() => setProject(null)}
            >
              Close
            </button>
          </div>
        </Modal>
      )}
    </section>
  );
}
