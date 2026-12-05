import { useEffect, useRef } from "react";

const css = `
#about, #about * {
  box-sizing: border-box;
}

.about-dashboard-section {
  margin: 0;
  background: #000;
  color: #161616;
  font-family: -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Arial,"Noto Sans",sans-serif,"Apple Color Emoji","Segoe UI Emoji","Segoe UI Symbol","Noto Color Emoji";
  line-height: 1.55;
}

#about h2, #about h3, #about h4, #about p {
  margin: 0;
}

#about .about-content {
  width: min(87%,1640px);
  margin: auto;
  padding: clamp(3.25rem,6.4vw,7.625rem) 0 clamp(3rem,6vw,6rem);
}

#about .hero {
  text-align: center;
  margin: 0 auto clamp(2.5rem,5vw,5rem);
  max-width: 48rem;
}

#about .eyebrow {
  font-size: .9375rem;
  letter-spacing: .035em;
  text-transform: uppercase;
  font-weight: 400;
  color: #575757;
}

#about h2, #about h3 {
  letter-spacing: -.045em;
  line-height: 1.2;
  font-weight: 700;
  text-wrap: balance;
}

#about h2 {
  font-size: clamp(2.25rem,4vw,3.25rem);
  margin: .85rem 0 1rem;
}

#about .hero p:last-child, #about .intro p:last-child {
  color: #575757;
  font-size: clamp(1.125rem,1.4vw,1.375rem);
  line-height: 1.45;
}

#about .feature {
  display: grid;
  grid-template-columns: minmax(0,36fr) minmax(0,64fr);
  margin-bottom: 1.65rem;
  border: 1px solid #ddd;
  padding: .3rem;
  border-radius: 2rem;
  background: white;
  box-shadow: 0 0 0 3px #f3f3f3;
  overflow: hidden;
}

#about .work {
  --panel: #ff624e;
  --ink: #a52f20;
  --tint: #fff0ec;
}

#about .education {
  --panel: #0bc773;
  --ink: #006b40;
  --tint: #e9f9ef;
}

#about .intro {
  align-self: center;
  padding: clamp(1.4rem,3.7vw,4.25rem);
}

#about .intro .eyebrow {
  color: var(--ink);
  font-size: 1.125rem;
  font-weight: 650;
}

#about h3 {
  font-size: clamp(2rem,3.3vw,3.25rem);
  margin: 1rem 0 1.25rem;
}

#about .panel {
  display: grid;
  align-items: center;
  min-width: 0;
  padding: clamp(1.25rem,3.5vw,4rem);
  min-height: clamp(28rem,34vw,39rem);
  border-radius: .25rem 1.65rem 1.65rem .25rem;
  background: radial-gradient(#ffffff9e 1px,transparent 1px) 0 0/24px 24px,var(--panel);
}

#about .sheet {
  min-width: 0;
  overflow-wrap: anywhere;
  border: clamp(3px,.4vw,7px) solid #181818;
  border-radius: 1.35rem;
  background: #fff;
  padding: clamp(.9rem,2.2vw,2.2rem);
  box-shadow: 0 12px 28px #0002;
}

#about .sheet-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: .75rem;
  border-bottom: 1px solid #e9e9e9;
  padding-bottom: 1.1rem;
}

#about h4 {
  font-size: 1.1875rem;
  font-weight: 650;
}

#about .chip {
  padding: .35rem .65rem;
  border-radius: .45rem;
  background: var(--tint);
  color: var(--ink);
  font-size: .88rem;
  font-weight: 650;
}

@media(max-width:850px) {
#about .about-content {
  width: calc(100% - 2rem);
}
#about .feature {
  grid-template-columns: minmax(0,1fr);
}
#about .panel {
  min-height: 0;
  border-radius: .35rem .35rem 1.65rem 1.65rem;
}
}

#about .metrics {
  display: grid;
  grid-template-columns: repeat(3,minmax(0,1fr));
  gap: .55rem;
   margin:  0;
}

#about .metric {
  background: var(--tint);
  padding: .75rem .45rem;
  border-radius: .65rem;
  text-align: center;
}

#about .metric span {
  display: block;
  color: #535353;
  font-size: .8rem;
}

#about .metric strong {
  font-size: clamp(1rem,2vw,1.55rem);
  color: var(--ink);
  line-height: 1.3;
}

#about table {
  width: 100%;
  border-collapse: collapse;
  table-layout: fixed;
  font-size: .8125rem;
  text-align: left;
}

#about th, #about td {
  padding: .65rem .55rem;
  border-bottom: 1px solid #ececea;
  vertical-align: top;
}

#about th {
  background: #f5f5f3;
}

#about th:first-child {
  width: 36%;
}

#about td:first-child {
  font-weight: 650;
}

@media(max-width:450px) {
#about th, #about td {
  padding: .5rem .25rem;
}
#about .metric span {
  font-size: .75rem;
}
}

#about .panel {
  align-items: start;
  padding-bottom: 0;
  overflow: hidden;
  background-size: 30px 30px;
}

#about .sheet {
  border: clamp(5px,.5vw,8px) solid #131313;
  border-radius: 1.5rem 1.5rem 0 0;
  box-shadow: none;
  min-height: calc(clamp(28rem,34vw,39rem) - clamp(1.25rem,3.5vw,4rem) + 1rem);
}

#about .sheet-head {
  border: 0;
  padding-bottom: .65rem;
}

#about .chip {
  background: #f5f5f5;
  color: #424242;
}

#about .metrics {
  margin: 0rem;
  gap: 1rem;
}

#about .metric {
  background: white;
  border-bottom: 1px solid #ededed;
  border-radius: 0;
  padding: 1rem .2rem;
}

#about .metric strong {
  color: #191919;
  font-size: clamp(.9rem,1.8vw,1.5rem);
}

#about th {
  background: #fff;
  color: #565656;
  font-weight: 500;
}

#about td:first-child {
  background: #f6f6f6;
}

#about tbody tr:nth-child(even) td:first-child {
  background: #fafafa;
}

@media(max-width:850px) {
#about .sheet {
  min-height: 0;
  padding-bottom: 2rem;
}
#about .metrics {
  gap: .4rem;
}
}
#about .hero p:last-child {
  font-size: clamp(1.125rem,1.65vw,1.5625rem);
}

#about {
  width: 100%;
  background: #fdfdfd;
  border-radius: clamp(1.25rem,1.7vw,2rem);
  overflow: hidden;
}

@media (prefers-reduced-motion: no-preference) {
  #about [data-about-reveal="pending"] {
    opacity: 0;
    transform: translateY(22px);
  }

  #about [data-about-reveal="visible"] {
    animation: about-reveal-in 650ms cubic-bezier(.22, 1, .36, 1) both;
  }
}

@keyframes about-reveal-in {
  from {
    opacity: 0;
    transform: translateY(22px);
  }

  to {
    opacity: 1;
    transform: translateY(0);
  }
}

#about :is(.work, .education) .panel {
  display: block;
  container-type: inline-size;
  padding: clamp(.75rem, 2.6vw, 2.5rem);
  min-height: 0;
}
#about .experience-window {
  overflow: hidden;
  min-width: 0;
  border: 2px solid #17191c;
  border-radius: 1.15rem;
  background: #fff;
  color: #141619;
  box-shadow: 0 .7rem 1.8rem #63221940;
}
#about .experience-bar {
  display: flex;
  align-items: center;
  gap: .85rem;
  padding: .75rem .9rem;
  background: #191b20;
  color: #fff;
  font-size: .82rem;
  font-weight: 650;
}
#about .experience-dots { display: flex; gap: .3rem; }
#about .experience-dots span { width: .5rem; height: .5rem; border-radius: 50%; background: #fa746f; }
#about .experience-dots span:nth-child(2) { background: #f5cb66; }
#about .experience-dots span:nth-child(3) { background: #6bc991; }
#about .experience-body {
  display: grid;
  grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr);
  gap: .4rem;
  padding: .4rem;
  background: #f7f8f9;
}
#about .experience-document, #about .experience-sidebar {
  min-width: 0;
  padding: clamp(.8rem, 1.4vw, 1.35rem);
  border: 1px solid #e3e6e8;
  border-radius: .75rem;
  background: #fff;
}
#about .experience-document h4, #about .experience-sidebar h4 { margin: 0; font-weight: 750; line-height: 1.2; }
#about .experience-document h4 { font-size: clamp(1.25rem, 2vw, 1.8rem); letter-spacing: -.035em; }
#about .experience-sidebar h4 { font-size: 1rem; }
#about .experience-meta { margin: .35rem 0 0; font-size: .77rem; color: #444a53; }
#about .experience-details {
  display: grid;
  gap: .7rem;
  margin: .85rem 0 0;
  padding: .85rem 0 0;
  border-top: 1px solid #e9eaed;
}
#about .experience-details div { border-inline-start: 3px solid #7bd6ab; padding-inline-start: .6rem; }
#about .experience-details dt { font-size: .9rem; font-weight: 750; }
#about .experience-details dd { margin: .12rem 0 0; font-size: .8rem; line-height: 1.4; color: #363b44; }
#about .experience-platforms {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: .35rem;
  list-style: none;
  padding: 0;
  margin: .9rem 0 1rem;
}
#about .experience-platforms li {
  min-width: 0;
  display: grid;
  place-items: center;
  gap: .32rem;
  padding: .65rem .12rem;
  border-radius: .6rem;
  background: #dff5e9;
  font-size: .7rem;
  font-weight: 700;
  overflow-wrap: anywhere;
}
#about .experience-platforms li:nth-child(2) { background: #eee8fb; }
#about .experience-platforms svg {
  width: 1.55rem;
  height: 1.55rem;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.6;
  stroke-linecap: round;
  stroke-linejoin: round;
}
#about .experience-tech { padding-top: 1rem; border-top: 1px solid #e9eaed; }
#about .experience-tags { display: flex; flex-wrap: wrap; gap: .35rem; list-style: none; margin: .6rem 0 0; padding: 0; }
#about .experience-tags li { background: #dff5e9; border-radius: .4rem; padding: .28rem .48rem; font-size: .75rem; font-weight: 650; }
#about .experience-tags li:nth-child(even) { background: #eee8fb; }
@container (max-width: 490px) {
  #about .experience-body { grid-template-columns: minmax(0, 1fr); }
}

#about :is(.work, .education) .panel { padding: clamp(.5rem, 1.45vw, 1.35rem); }
#about .experience-window { border-radius: 1.2rem; }
#about .experience-bar { min-height: 2.65rem; }
#about .experience-bar-icons {
  margin-inline-start: auto;
  display: flex;
  align-items: center;
  gap: clamp(.35rem, 1vw, .9rem);
  color: #f7f7f8;
}
#about .experience-avatar {
  display: grid;
  place-items: center;
  width: 1.45rem;
  height: 1.45rem;
  border-radius: 50%;
  background: #c2aafd;
  color: #302455;
}
#about .experience-body { grid-template-columns: minmax(0, 1.55fr) minmax(0, 1fr); }
#about .experience-document { padding: 0; overflow: hidden; }
#about .experience-toolbar {
  display: flex;
  align-items: center;
  gap: clamp(.35rem, 1vw, .75rem);
  min-height: 2.45rem;
  padding: .35rem .75rem;
  overflow: hidden;
  white-space: nowrap;
  border-bottom: 1px solid #eef0f1;
  background: #fafafb;
  color: #272938;
  font-size: .83rem;
}
#about .experience-toolbar .tool-selected {
  padding: .1rem .35rem;
  border-radius: .25rem;
  background: #eee8fb;
  color: #423174;
  font-weight: 700;
}
#about .experience-toolbar .tool-divider { height: .9rem; border-inline-start: 1px solid #dddde3; }
#about .experience-editor { padding: clamp(.75rem, 1.65vw, 1.25rem); }
#about .experience-role { display: flex; gap: .65rem; align-items: center; }
#about .experience-badge {
  display: grid;
  place-items: center;
  flex: 0 0 auto;
  width: 2.15rem;
  height: 2.15rem;
  border-radius: .45rem;
  background: #dff5e9;
  color: #136a45;
}
#about .experience-badge svg {
  width: 1.2rem;
  height: 1.2rem;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.65;
  stroke-linecap: round;
  stroke-linejoin: round;
}
#about .experience-role .experience-badge { width: 2.8rem; height: 2.8rem; }
#about .experience-role .experience-badge svg { width: 1.55rem; height: 1.55rem; }
#about .experience-meta { display: flex; flex-wrap: wrap; gap: .1rem .65rem; }
#about .experience-sidebar h4 { display: flex; align-items: center; gap: .5rem; }
#about .experience-tech .experience-badge { background: #eee8fb; color: #32244d; }
#about .experience-platforms li { min-height: 4.65rem; }
@container (max-width: 490px) {
  #about .experience-body { grid-template-columns: minmax(0, 1fr); }
}

#about .education-credentials-title { margin: 0; font-size: .95rem; font-weight: 750; }
#about .education-credentials { display: grid; gap: .65rem; margin: 0; }
#about .education-metrics { grid-template-columns: repeat(2, minmax(0, 1fr)); }
#about .education-metrics strong { font-size: clamp(.9rem, 1.5vw, 1.2rem); }

#about .experience-role .experience-logo {
  display: block;
  flex: 0 0 auto;
  width: 3.2rem;
  height: 3.2rem;
  padding: .18rem;
  border: 1px solid #e8e9eb;
  border-radius: .65rem;
  background: #fff;
  object-fit: contain;
}
`;


function observeAbout(section) {
  if (!section || typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const targets = section.querySelectorAll(".hero, .feature");
  const observer = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      target.dataset.aboutReveal = isIntersecting ? "visible" : "pending";
    }
  }, { rootMargin: "0px 0px -16px 0px" });

  targets.forEach((target) => {
    target.dataset.aboutReveal = "pending";
    observer.observe(target);
  });

  return () => {
    observer.disconnect();
    targets.forEach((target) => delete target.dataset.aboutReveal);
  };
}

export default function About() {

  const sectionRef = useRef(null);

  useEffect(() => observeAbout(sectionRef.current), []);

  return (
    <div className="about-dashboard-section">
      <style>{css}</style>
      <section ref={sectionRef} id="about" aria-labelledby="about-heading">
        <div className="about-content">
          <header className="hero">
            <p className="eyebrow">Background &amp; Credentials</p>
            <h2 id="about-heading">Experience &amp; Education</h2>
            <p>Hands-on software engineering across responsive websites, cross-platform apps, and Python AI systems.</p>
          </header>
          <article className="feature education">
            <div className="intro">
              <p className="eyebrow">Education</p>
              <h3>Computer Science &amp; Engineering</h3>
              <p>Bachelor of Engineering (B.E.) from Paavai College of Engineering, Namakkal.</p>
            </div>
            <div className="panel">
              <div className="experience-window">
                <div className="experience-bar">
                  <span className="experience-dots" aria-hidden="true"><span></span><span></span><span></span></span>
                  <span>Portfolio / Education</span>
                  <span className="experience-bar-icons" aria-hidden="true"><span>⌕</span><span>♧</span><span>♧</span><span className="experience-avatar">●</span></span>
                </div>
                <div className="experience-body">
                  <div className="experience-document">
                    <div className="experience-toolbar" aria-hidden="true">
                      <span className="tool-selected">Aa</span><b>B</b><i>I</i><u>U</u>
                      <span className="tool-divider"></span><span className="tool-selected">☰</span><span>≡</span><span>≣</span>
                      <span className="tool-divider"></span><span>↗</span><span>▧</span><span>&lt;/&gt;</span><span>▦</span><span>⋯</span>
                    </div>
                    <div className="experience-editor">
                      <div className="experience-role">
                        <img className="experience-logo" src="https://cdn-prod.mybharats.in/organization/logo_6153a905-474c-41d9-adab-6dd8d0870b85.jpeg" alt="" />
                        <div>
                          <h4>Bachelor of Engineering (B.E.)</h4>
                          <p className="experience-meta">Computer Science &amp; Engineering</p>
                          <p className="experience-meta">Paavai College of Engineering, Namakkal</p>
                        </div>
                      </div>
                      <div className="experience-details">
                        <h5 className="education-credentials-title">Certifications &amp; Awards</h5>
                        <dl className="education-credentials">
                          <div><dt>Linux</dt><dd>Red Hat · Naan Mudhalvan</dd></div>
                          <div><dt>Front End Development – HTML</dt><dd>Great Learning</dd></div>
                          <div><dt>Digital 101 Journey &amp; 3D Printing</dt><dd>FutureSkills Prime</dd></div>
                        </dl>
                      </div>
                    </div>
                  </div>
                  <aside className="experience-sidebar" aria-label="Education overview">
                    <h4><span className="experience-badge" aria-hidden="true"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m2 9 10-5 10 5-10 5-10-5Zm4 2v5c3 3 9 3 12 0v-5m4-2v6" /></svg></span>Education Overview</h4>
                    <ul className="experience-platforms education-metrics" role="list">
                      <li><span>Degree</span><strong>B.E.</strong></li>
                      <li><span>CGPA</span><strong>7.32 / 10</strong></li>
                    </ul>
                    <div className="experience-tech">
                      <h4><span className="experience-badge" aria-hidden="true"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="5" /><path d="m8 12-2 8 6-3 6 3-2-8" /></svg></span>Credential Providers</h4>
                      <ul className="experience-tags" role="list">
                        <li>Red Hat</li><li>Naan Mudhalvan</li><li>Great Learning</li><li>FutureSkills Prime</li>
                      </ul>
                    </div>
                  </aside>
                </div>
              </div>
            </div>
          </article>
          <article className="feature work">
            <div className="intro">
              <p className="eyebrow">Professional Experience</p>
              <h3>Software Developer</h3>
              <p>Sazs Apps Pvt. Ltd., Kovilpatti</p>
            </div>
            <div className="panel">
              <div className="experience-window">
                <div className="experience-bar">
                  <span className="experience-dots" aria-hidden="true"><span></span><span></span><span></span></span>
                  <span>Portfolio / Work Experience</span>
                  <span className="experience-bar-icons" aria-hidden="true"><span>⌕</span><span>♧</span><span>♧</span><span className="experience-avatar">●</span></span>
                </div>
                <div className="experience-body">
                  <div className="experience-document">
                    <div className="experience-toolbar" aria-hidden="true">
                      <span className="tool-selected">Aa</span><b>B</b><i>I</i><u>U</u>
                      <span className="tool-divider"></span><span className="tool-selected">☰</span><span>≡</span><span>≣</span>
                      <span className="tool-divider"></span><span>↗</span><span>▧</span><span>&lt;/&gt;</span><span>▦</span><span>⋯</span>
                    </div>
                    <div className="experience-editor">
                    <div className="experience-role"><img className="experience-logo" src="https://play-lh.googleusercontent.com/coMwGXkiQZAgF2B7AUC1TvVwtcAr9JLIQarUbMlzauQrQcRvXbkC0XYAj_0gmn-2JzBcsHwWMpHh4mc-YEZE=w240-h480" alt="" /><div><h4>Software Developer</h4>
                    <p className="experience-meta"><span>Sazs Apps Pvt. Ltd., Kovilpatti</span><span><time dateTime="2024-11">November 2024</time> – <time dateTime="2026-05">May 2026</time></span></p></div></div>
                    <dl className="experience-details">
                      <div>
                        <dt>Web Development</dt>
                        <dd>Developed responsive, user-friendly websites using HTML, CSS, JavaScript, and Bootstrap.</dd>
                      </div>
                      <div>
                        <dt>Mobile &amp; Desktop Apps</dt>
                        <dd>Built cross-platform mobile apps with React Native and SQL databases. Developed and maintained React desktop applications.</dd>
                      </div>
                      <div>
                        <dt>API Integration</dt>
                        <dd>Integrated backend APIs to keep data flowing across web, mobile, and desktop applications.</dd>
                      </div>
                      <div>
                        <dt>Quality &amp; Collaboration</dt>
                        <dd>Worked with the team to improve UI/UX, fix bugs, and deliver stable features. Improved performance and application quality through clean, scalable code.</dd>
                      </div>
                    </dl>
                    </div>
                  </div>
                  <aside className="experience-sidebar" aria-label="Experience overview and technologies">
                    <h4><span className="experience-badge" aria-hidden="true"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M8 7V4h8v3M3 12h18m-11 0v2h4v-2" /></svg></span>Experience Overview</h4>
                    <ul className="experience-platforms" role="list">
                      <li><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 9h18M7 6.5h.1M10 6.5h.1" /></svg>Web</li>
                      <li><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="2" width="12" height="20" rx="2" /><path d="M11 18h2" /></svg>Mobile</li>
                      <li><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="3" width="20" height="13" rx="2" /><path d="M12 16v5m-4 0h8" /></svg>Desktop</li>
                    </ul>
                    <div className="experience-tech">
                      <h4><span className="experience-badge" aria-hidden="true"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 10 6-10 6L2 9l10-6ZM2 13l10 6 10-6M2 17l10 6 10-6" /></svg></span>Tech Stack</h4>
                      <ul className="experience-tags" role="list">
                        <li>HTML</li><li>CSS</li><li>JavaScript</li><li>Bootstrap</li>
                        <li>React Native</li><li>React</li><li>SQL</li><li>REST APIs</li>
                      </ul>
                    </div>
                  </aside>
                </div>
              </div>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}
