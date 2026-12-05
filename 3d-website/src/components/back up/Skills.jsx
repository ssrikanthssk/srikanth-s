// import PortfolioStyles from "./PortfolioStyles";
const SKILLS = [
  ["Programming Languages", ["Python", "JavaScript", "HTML5", "CSS3", "SQL"]],
  ["Frameworks & Libraries", ["React.js", "React Native", "Expo", "Bootstrap"]],
  ["Backend & Databases", ["Node.js", "Express.js", "REST APIs", "MySQL", "Firebase"]],
  ["Developer Tools", ["Git", "GitHub", "GitLab", "VS Code", "Postman", "Figma", "Android Studio", "Xcode"]],
  ["Core Focus Areas", ["Responsive Web Development", "Mobile Applications", "Python Analytics", "Local AI Assistants"]],
];

const css = `
.skills-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:1.35rem}
.skill-group-card{background:var(--bg-surface);border:1px solid var(--border-subtle);border-radius:22px;padding:1.6rem;box-shadow:var(--shadow-card);transition:border-color .25s,transform .25s}
.skill-group-card:hover{border-color:rgba(255,255,255,.3);transform:translateY(-3px)}
.skill-group-title{font-family:var(--font-display);font-size:1.05rem;font-weight:700;margin-bottom:1rem;display:flex;align-items:center;gap:.55rem}
.skill-group-dot{width:8px;height:8px;border-radius:50%;background:var(--accent-orange)}
.skill-pills{display:flex;flex-wrap:wrap;gap:.5rem}
.skill-pill{font-size:.82rem;font-weight:500;background:var(--bg-surface-elevated);border:1px solid var(--border-subtle);padding:.42rem .85rem;border-radius:12px;transition:all .2s}
.skill-pill:hover{border-color:rgba(255,255,255,.65);background:rgba(255,255,255,.18);box-shadow:0 0 18px rgba(255,255,255,.16)}
`;

export default function Skills() {
  return (
    <>
      {/* <PortfolioStyles /> */}
      <style>{css}</style>
    <section id="skills" className="section-block">
      <div className="pf-container">
        <div className="section-header">
          <span className="section-eyebrow">Tech Stack</span>
          <h2 className="section-title">Technical Skills &amp; Focus Areas</h2>
          <p className="section-desc">Full-stack web, mobile, database, and AI/ML tools used to ship reliable software products.</p>
        </div>

        <div className="skills-grid">
          {SKILLS.map(([title, items]) => (
            <div key={title} className="skill-group-card">
              <h3 className="skill-group-title"><span className="skill-group-dot" /> {title}</h3>
              <div className="skill-pills">{items.map((s) => <span key={s} className="skill-pill">{s}</span>)}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
    </>
  );
}
