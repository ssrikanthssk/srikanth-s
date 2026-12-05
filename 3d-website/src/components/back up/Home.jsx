import portrait from "../assets/chair.png";
import { useEffect, useRef, useState } from "react";
import { SVG, Arrow, ATOM } from "./Icons";
import WireframeCanvas from "./WireframeCanvas";
import Modal from "./Modal";

const css = `
.hero-section{padding:2.5rem 0 4.5rem;min-height:100vh;display:flex;align-items:center;background:var(--bg-base);color:var(--text-primary);font-family:var(--font-sans);line-height:1.6;overflow-x:hidden;transition:background-color .3s,color .3s}
:where(.hero-section,.hero-section *){box-sizing:border-box;margin:0;padding:0}
.hero-grid{display:grid;grid-template-columns:1.08fr .92fr;gap:3.5rem;align-items:center}
.status-badge{display:inline-flex;align-items:center;gap:.6rem;background:var(--bg-surface-elevated);border:1px solid var(--border-strong);padding:.45rem 1rem;border-radius:9999px;font-size:.82rem;font-weight:500;margin-bottom:1.4rem;box-shadow:var(--shadow-card)}
.pulse-dot{width:9px;height:9px;border-radius:50%;background:var(--accent-green);position:relative}
.pulse-dot::after{content:'';position:absolute;inset:-4px;border-radius:50%;background:rgba(16,185,129,.45);animation:pulseRing 1.8s infinite ease-out}
@keyframes pulseRing{0%{transform:scale(.7);opacity:.9}100%{transform:scale(1.9);opacity:0}}
.hero-title{font-family:var(--font-display);font-size:clamp(2.65rem,5vw,4.15rem);font-weight:800;line-height:1.12;letter-spacing:-.03em;margin-bottom:.85rem}
.role-tagline{font-size:.98rem;font-weight:700;color:var(--accent-amber);letter-spacing:.02em;margin-bottom:.9rem}
.name-highlight{position:relative;display:inline-block;color:#fff;text-shadow:0 0 26px rgba(255,255,255,.42)}
html.light-mode .name-highlight{color:var(--text-primary);text-shadow:none}
.signature-underline{position:absolute;left:-2%;bottom:-10px;width:104%;height:16px;pointer-events:none;filter:drop-shadow(0 0 8px rgba(255,255,255,.65))}
html.light-mode .signature-underline{filter:none}
.underline-path{stroke:var(--text-primary);stroke-dasharray:340;stroke-dashoffset:340;animation:drawStroke 1.1s .25s cubic-bezier(.22,1,.36,1) forwards}
@keyframes drawStroke{to{stroke-dashoffset:0}}
.hero-subtitle{font-size:1.06rem;color:var(--text-secondary);max-width:540px;margin-bottom:2rem;line-height:1.7}
.hero-cta-row{display:flex;flex-wrap:wrap;align-items:center;gap:1.1rem;margin-bottom:2.75rem}
.btn-intro{display:inline-flex;align-items:center;gap:.75rem;background:transparent;border:none;color:var(--text-primary);font-size:.95rem;font-weight:600;cursor:pointer;padding:.45rem .75rem;border-radius:9999px;transition:color .2s}
.btn-intro:hover{color:var(--accent-amber)}
.play-circle{width:46px;height:46px;border-radius:50%;background:var(--bg-surface-elevated);border:1px solid var(--border-strong);display:inline-flex;align-items:center;justify-content:center;box-shadow:var(--shadow-card);transition:transform .25s,border-color .25s}
.btn-intro:hover .play-circle{transform:scale(1.08);border-color:var(--accent-orange)}
.hero-stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:1.25rem;padding-top:1.5rem;border-top:1px solid var(--border-subtle);max-width:520px}
.stat-item{display:flex;flex-direction:column;gap:.2rem}
.stat-icon{color:var(--accent-orange);margin-bottom:.2rem;display:inline-flex}
.stat-value{font-family:var(--font-display);font-size:1.75rem;font-weight:800;line-height:1.1}
.stat-label{font-size:.8rem;color:var(--text-secondary)}
@media(max-width:960px){.hero-grid{grid-template-columns:1fr;text-align:center}.hero-subtitle{margin-left:auto;margin-right:auto}.hero-cta-row{justify-content:center}.hero-stats{margin:0 auto}}

.stage-wrapper{position:relative;display:flex;align-items:center;justify-content:center;perspective:1100px;padding:1.5rem}
.tilt-stage{position:relative;width:100%;max-width:410px;aspect-ratio:4/4.45;transform-style:preserve-3d;transition:transform .16s cubic-bezier(.03,.98,.52,.99);will-change:transform}
.showcase-card{position:relative;width:100%;height:100%;border-radius:34px;background:linear-gradient(145deg,#1E202B,#11131B 52%,#090A0F);padding:1.25rem;display:flex;flex-direction:column;justify-content:space-between;transform:rotate(-3.5deg);box-shadow:0 28px 65px -15px rgba(0,0,0,.9),0 0 0 1px rgba(255,255,255,.16) inset;overflow:hidden;transform-style:preserve-3d}
.showcase-card::before{content:'';position:absolute;inset:8px;border-radius:26px;border:1px solid rgba(255,255,255,.14);pointer-events:none;z-index:3}
.canvas-container{position:relative;flex:1;width:100%;border-radius:22px;background:radial-gradient(circle at 50% 45%,rgba(12,14,22,.42),rgba(5,5,7,.72));overflow:hidden;display:flex;align-items:center;justify-content:center;transform:translateZ(20px)}
#hero3dCanvas{width:100%;height:100%;display:block;transition:opacity .35s}
.photo-showcase-layer{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;border-radius:22px;overflow:hidden;transition:opacity .35s,transform .35s;z-index:2}
.photo-showcase-layer.hidden-view{opacity:0;pointer-events:none;transform:scale(.96)}
.profile-hero-img{width:100%;height:100%;object-fit:cover;object-position:center top;display:block}
.hero-section[data-reveals] [data-reveal]{opacity:0;translate:var(--slide-x, 0) var(--slide-y, 24px)}
.hero-section[data-reveals] [data-reveal].is-visible{opacity:1;translate:0 0;transition:opacity .55s ease,translate .65s cubic-bezier(.22,1,.36,1);transition-delay:var(--reveal-delay, 0ms)}
.hero-section[data-reveals] [data-reveal]:focus-within{opacity:1;translate:none;transition:none}
.stage-wrapper{--slide-x:48px;--slide-y:0px}
.profile-hero-img{--slide-x:36px;--slide-y:0px}
.stat-value--platforms{font-size:clamp(1rem, 2.2vw, 1.5rem)}
@media(max-width:480px){
  .hero-stats{gap:.5rem}
  .stat-value{font-size:1.25rem}
  .stat-value--platforms{font-size:1rem}
  .dev-identity-bar{flex-wrap:wrap}
}
.dev-identity-bar{position:relative;z-index:4;margin-top:.95rem;background:rgba(10,12,18,.84);backdrop-filter:blur(12px);border:1px solid rgba(255,255,255,.16);border-radius:18px;padding:.75rem 1rem;display:flex;align-items:center;justify-content:space-between;gap:.75rem;transform:translateZ(35px)}
.dev-id-left{display:flex;align-items:center;gap:.75rem}
.dev-avatar-circle{width:38px;height:38px;border-radius:12px;background:linear-gradient(135deg,#334155,#0F172A);border:1px solid rgba(255,255,255,.2);display:flex;align-items:center;justify-content:center;font-family:var(--font-display);font-weight:800;font-size:.95rem;color:#fff;flex-shrink:0}
.dev-info-text h4{font-size:.88rem;font-weight:700;color:#fff;line-height:1.2}
.dev-info-text p{font-size:.74rem;color:#CBD5E1}
.live-chip{font-size:.7rem;font-weight:700;color:#10B981;background:rgba(16,185,129,.15);border:1px solid rgba(16,185,129,.35);padding:.25rem .6rem;border-radius:999px;white-space:nowrap;cursor:pointer;font-family:var(--font-sans);transition:all .2s}
.live-chip:hover{background:rgba(16,185,129,.28);transform:scale(1.04)}
.tech-float-badge{position:absolute;z-index:10;background:var(--badge-bg);backdrop-filter:blur(14px);border:1px solid var(--border-strong);border-radius:20px;padding:.75rem .95rem;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.35rem;min-width:86px;box-shadow:var(--shadow-card);transform-style:preserve-3d;pointer-events:none}
.tech-float-badge span{font-size:.74rem;font-weight:700;white-space:nowrap}
.badge-react{top:6%;left:-26px;animation:floatBadge1 4.6s ease-in-out infinite}
.badge-js{top:4%;right:-24px;animation:floatBadge2 5.2s ease-in-out infinite}
.badge-node{bottom:14%;left:-24px;animation:floatBadge2 4.8s ease-in-out infinite}
.badge-rn{bottom:12%;right:-28px;animation:floatBadge1 5.4s ease-in-out infinite}
@media(max-width:480px){.badge-react,.badge-node{left:-10px}.badge-js,.badge-rn{right:-10px}.tech-float-badge{padding:.55rem .7rem;min-width:74px}}
@keyframes floatBadge1{0%,100%{transform:translateZ(55px) translateY(0)}50%{transform:translateZ(65px) translateY(-10px)}}
@keyframes floatBadge2{0%,100%{transform:translateZ(55px) translateY(0)}50%{transform:translateZ(65px) translateY(9px)}}
@media(prefers-reduced-motion:reduce){.hero-section[data-reveals] [data-reveal]{opacity:1;translate:none;transition:none}.tech-float-badge,.pulse-dot::after{animation:none}.underline-path{animation:none;stroke-dashoffset:0}.tilt-stage,.photo-showcase-layer{transition:none}}
`;

export default function Home() {
  const [showPhoto, setShowPhoto] = useState(true);
  const [stageTf, setStageTf] = useState("rotateX(0deg) rotateY(0deg)");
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
    hero.querySelectorAll("[data-reveal]").forEach((element) => observer.observe(element));

    return () => {
      observer.disconnect();
      hero.removeAttribute("data-reveals");
    };
  }, []);

  const pointerRef = useRef({ x: 0, y: 0 });

  const onStageMove = (e) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width - 0.5;
    const ny = (e.clientY - r.top) / r.height - 0.5;
    pointerRef.current = { x: nx, y: ny };
    setStageTf(`rotateX(${(-ny * 14).toFixed(2)}deg) rotateY(${(nx * 16).toFixed(2)}deg)`);
  };

  const onStageLeave = () => {
    pointerRef.current = { x: 0, y: 0 };
    setStageTf("rotateX(0deg) rotateY(0deg)");
  };

  return (
    <>
      <style>{css}</style>

      <section id="home" className="hero-section" ref={heroRef}>
        <div className="pf-container hero-grid">
          <div>
            <div className="status-badge" data-reveal style={{ "--reveal-delay": "0ms" }}><span className="pulse-dot" /><span>Available for new opportunities</span></div>

            <h1 className="hero-title" data-reveal style={{ "--reveal-delay": "90ms" }}>
              Hi, I'm{" "}
              <span className="name-highlight">
                Srikanth
                <svg className="signature-underline" viewBox="0 0 320 18" fill="none" preserveAspectRatio="none">
                  <path className="underline-path" d="M4 13C82 4 218 3 316 11" strokeWidth="5.5" strokeLinecap="round" />
                </svg>
              </span>
              <br />Software Developer
            </h1>

            <div className="role-tagline" data-reveal style={{ "--reveal-delay": "180ms" }}>Full Stack Developer | AI/ML Enthusiast</div>
            <p className="hero-subtitle" data-reveal style={{ "--reveal-delay": "270ms" }}>
              Computer Science and Engineering graduate building responsive web apps, cross-platform mobile apps with React Native, and local Python AI assistants.
            </p>

            <div className="hero-cta-row" data-reveal style={{ "--reveal-delay": "360ms" }}>
              <a href="#projects" className="btn-primary"><span>View My Projects</span><Arrow size={18} /></a>
              <button type="button" className="btn-intro" onClick={() => setIntroOpen(true)}>
                <span className="play-circle"><SVG size={15} fill="currentColor"><polygon points="6 4 20 12 6 20 6 4" /></SVG></span>
                <span>Watch Intro</span>
              </button>
            </div>

            <div className="hero-stats">
              <div className="stat-item" data-reveal style={{ "--reveal-delay": "450ms" }}>
                <span className="stat-icon"><SVG sw={2.2}><polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" /></SVG></span>
                <span className="stat-value stat-value--platforms">Web + Mobile</span><span className="stat-label">App Development</span>
              </div>
              <div className="stat-item" data-reveal style={{ "--reveal-delay": "540ms" }}>
                <span className="stat-icon"><SVG sw={2.2}><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></SVG></span>
                <span className="stat-value">1.5+</span><span className="stat-label">Years Experience</span>
              </div>
              <div className="stat-item" data-reveal style={{ "--reveal-delay": "630ms" }}>
                <span className="stat-icon"><SVG sw={2.2}><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" /></SVG></span>
                <span className="stat-value">100%</span><span className="stat-label">Project Delivery</span>
              </div>
            </div>
          </div>

          <div className="stage-wrapper" data-reveal style={{ "--reveal-delay": "450ms" }} onMouseMove={onStageMove} onMouseLeave={onStageLeave}>
            <div className="tilt-stage" style={{ transform: stageTf }}>
              <div className="showcase-card">
                <div className="canvas-container">
                  <div className={`photo-showcase-layer ${showPhoto ? "" : "hidden-view"}`}>
                    <img className="profile-hero-img" data-reveal style={{ "--reveal-delay": "550ms" }} src={portrait} alt="Srikanth S — Software Developer" />
                  </div>
                  <WireframeCanvas pointerRef={pointerRef} opacity={showPhoto ? 0.22 : 1} />
                </div>

                <div className="dev-identity-bar">
                  <div className="dev-id-left">
                    <div className="dev-avatar-circle">SS</div>
                    <div className="dev-info-text"><h4>Srikanth S</h4><p>Full Stack &amp; AI/ML Developer</p></div>
                  </div>
                  <button type="button" className="live-chip" title="Switch between Photo and 3D Wireframe" onClick={() => setShowPhoto(!showPhoto)}>
                    {showPhoto ? "3D Interactive" : "Show Photo"}
                  </button>
                </div>
              </div>

              <div className="tech-float-badge badge-react" data-reveal style={{ "--reveal-delay": "650ms" }}>
                <svg width="30" height="30" viewBox="-11.5 -10.23174 23 20.46348">{ATOM}</svg><span>React</span>
              </div>
              <div className="tech-float-badge badge-js" data-reveal style={{ "--reveal-delay": "750ms" }}>
                <svg width="30" height="30" viewBox="0 0 32 32">
                  <rect width="32" height="32" rx="7" fill="#F7DF1E" />
                  <path d="M13.6 22.8c0 1.9-1.1 2.8-2.8 2.8-1.5 0-2.4-.8-2.8-1.7l1.6-1c.3.5.6.9 1.2.9.6 0 1-.2 1-1.2v-6.4h1.8v6.6zm5.5 2.8c-1.8 0-3-.8-3.6-2l1.6-.9c.4.7 1 1.2 2 1.2.8 0 1.4-.4 1.4-1 0-.7-.5-.9-1.5-1.3l-.5-.2c-1.5-.6-2.5-1.4-2.5-3.1 0-1.5 1.2-2.7 3-2.7 1.3 0 2.2.5 2.9 1.6l-1.5 1c-.3-.6-.7-.8-1.3-.8-.6 0-1 .4-1 .8 0 .6.4.9 1.3 1.2l.5.2c1.8.8 2.8 1.5 2.8 3.2 0 1.8-1.4 2.8-3.6 2.8z" fill="#050507" />
                </svg>
                <span>JavaScript</span>
              </div>
              <div className="tech-float-badge badge-node" data-reveal style={{ "--reveal-delay": "850ms" }}>
                <svg width="30" height="30" viewBox="0 0 32 32">
                  <path d="M16 3L27.5 9.6V22.4L16 29L4.5 22.4V9.6L16 3Z" fill="rgba(74,222,128,0.16)" stroke="#4ADE80" strokeWidth="1.8" />
                  <text x="16" y="19.5" textAnchor="middle" fill="#4ADE80" fontFamily="Inter, sans-serif" fontWeight="800" fontSize="9.5">JS</text>
                </svg>
                <span>Node.js</span>
              </div>
              <div className="tech-float-badge badge-rn" data-reveal style={{ "--reveal-delay": "950ms" }}>
                <svg width="30" height="30" viewBox="-11.5 -10.23174 23 20.46348">{ATOM}</svg><span>React Native</span>
              </div>
            </div>
          </div>
        </div>

        {introOpen && (
          <Modal onClose={() => setIntroOpen(false)} labelId="introModalTitle">
            <span className="section-eyebrow">Developer Overview</span>
            <h3 id="introModalTitle" className="card-title" style={{ fontSize: "1.45rem", marginBottom: "0.65rem" }}>Hi, I'm Srikanth S</h3>
            <p className="modal-text">
              I am a Computer Science and Engineering graduate (Paavai College of Engineering, 7.32 CGPA) and previously worked as a Software Developer at Sazs Apps Pvt. Ltd. I specialize in building responsive React web apps, cross-platform React Native mobile apps, and local Python AI/ML assistants.
            </p>
            <ul className="bullet-list" style={{ marginBottom: "1.5rem" }}>
              <li>Built responsive websites, SQL-backed mobile apps, and React desktop apps.</li>
              <li>Built offline voice-activated AI systems using Python, Ollama, and Qwen.</li>
              <li>Experienced in REST API integration, MySQL, Firebase, and UI/UX optimization.</li>
            </ul>
            <a href="#contact" className="btn-primary" onClick={() => setIntroOpen(false)}>Hire Me Now <Arrow size={16} /></a>
          </Modal>
        )}
      </section>
    </>
  );
}