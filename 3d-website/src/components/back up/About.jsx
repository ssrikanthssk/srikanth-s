// import PortfolioStyles from "./PortfolioStyles";
const css = `
.about-grid,.projects-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:1.75rem}
@media(max-width:820px){.about-grid{grid-template-columns:1fr}}
.glass-card{background:var(--bg-surface);border:1px solid var(--border-subtle);border-radius:26px;padding:2rem;box-shadow:var(--shadow-card);transition:border-color .25s,box-shadow .25s}
.glass-card:hover{border-color:rgba(255,255,255,.3)}
.edu-box{padding-bottom:1.25rem;margin-bottom:1.25rem;border-bottom:1px solid var(--border-subtle)}
.cgpa-chip{display:inline-block;margin-top:.5rem;font-size:.82rem;font-weight:700;color:#10B981;background:rgba(16,185,129,.12);border:1px solid rgba(16,185,129,.3);padding:.28rem .75rem;border-radius:999px}
.cert-heading{font-family:var(--font-display);font-size:1rem;margin-bottom:.85rem}
`;

export default function About() {
  return (
    <>
      {/* <PortfolioStyles /> */}
      <style>{css}</style>
    <section id="about" className="section-block">
      <div className="pf-container">
        <div className="section-header">
          <span className="section-eyebrow">Background &amp; Credentials</span>
          <h2 className="section-title">Experience &amp; Education</h2>
          <p className="section-desc">Hands-on software engineering across responsive web platforms, cross-platform mobile applications, and Python AI systems.</p>
        </div>

        <div className="about-grid">
          <article className="glass-card">
            <div className="card-badge-row">
              <span className="pill-tag">Professional Experience</span>
              <span className="card-meta">Nov 2024 – May 2026</span>
            </div>
            <h3 className="card-title">Software Developer</h3>
            <p className="card-subtitle">Sazs Apps Pvt. Ltd., Kovilpatti</p>
            <ul className="bullet-list">
              <li>Developed 6+ responsive websites using HTML5, CSS3, JavaScript, and Bootstrap with cross-browser precision.</li>
              <li>Built cross-platform mobile application features using React Native and SQL-backed data management.</li>
              <li>Created and maintained desktop applications using React and modern component architectures.</li>
              <li>Integrated backend REST APIs and collaborated on UI/UX enhancements, debugging, and performance optimization.</li>
            </ul>
          </article>

          <article className="glass-card">
            <div className="edu-box">
              <div className="card-badge-row">
                <span className="pill-tag">Education</span>
                <span className="card-meta">Computer Science &amp; Engineering</span>
              </div>
              <h3 className="card-title">Bachelor of Engineering (B.E.)</h3>
              <p className="card-subtitle" style={{ marginBottom: "0.35rem" }}>Paavai College of Engineering, Namakkal</p>
              <span className="cgpa-chip">CGPA: 7.32 / 10.00</span>
            </div>
            <h4 className="cert-heading">Certifications &amp; Awards</h4>
            <ul className="bullet-list">
              <li><strong>Linux</strong> — Red Hat through Naan Mudhalvan</li>
              <li><strong>Front End Development – HTML</strong> — Great Learning</li>
              <li><strong>Digital 101 Journey &amp; 3D Printing</strong> — FutureSkills Prime</li>
            </ul>
          </article>
        </div>
      </div>
    </section>
    </>
  );
}
