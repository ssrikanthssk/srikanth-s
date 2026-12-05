// Shared design tokens + common classes used by About, Projects, Skills and Contact.
const css = `
:root{--bg-base:#000;--bg-surface:#0A0B10;--bg-surface-elevated:#12141D;--nav-bg:rgba(14,16,24,.9);--badge-bg:rgba(16,18,27,.95);--border-subtle:rgba(255,255,255,.12);--border-strong:rgba(255,255,255,.24);--text-primary:#fff;--text-secondary:#B8C1CE;--text-muted:#7C8798;--accent-orange:#fff;--accent-amber:#F8FAFC;--accent-green:#10B981;--shadow-card:0 22px 45px -18px rgba(0,0,0,.85);--font-sans:'Inter',-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;--font-display:'Plus Jakarta Sans','Inter',system-ui,sans-serif;--font-script:'Great Vibes','Brush Script MT','Segoe Script',cursive}
html.light-mode{--bg-base:#FAF9F6;--bg-surface:#fff;--bg-surface-elevated:#F1F5F9;--nav-bg:rgba(255,255,255,.88);--badge-bg:rgba(255,255,255,.96);--border-subtle:rgba(15,23,42,.09);--border-strong:rgba(15,23,42,.16);--text-primary:#0F172A;--text-secondary:#475569;--text-muted:#64748B;--accent-orange:#0F172A;--accent-amber:#334155;--shadow-card:0 20px 40px -15px rgba(15,23,42,.1)}
.pf-container{width:100%;max-width:1200px;margin:0 auto;padding:0 1.5rem;position:relative;z-index:2}
.btn-primary{display:inline-flex;align-items:center;gap:.65rem;background:linear-gradient(135deg,#fff,#F1F5F9);color:#000;font-weight:700;font-size:.95rem;padding:.92rem 1.75rem;border-radius:9999px;text-decoration:none;border:none;cursor:pointer;box-shadow:0 0 28px rgba(255,255,255,.28);transition:transform .25s,box-shadow .25s}
.btn-primary:hover{transform:translateY(-3px);box-shadow:0 18px 36px -6px rgba(255,255,255,.4)}
html.light-mode .btn-primary{background:var(--text-primary);color:#fff;box-shadow:none}
.btn-primary.full{justify-content:center;width:100%}
.section-block{padding:5.5rem 0;border-top:1px solid var(--border-subtle)}
.section-header{margin-bottom:3rem;max-width:650px}
.section-eyebrow{display:inline-block;font-size:.78rem;font-weight:700;text-transform:uppercase;letter-spacing:.12em;color:var(--accent-orange);margin-bottom:.65rem}
.section-title{font-family:var(--font-display);font-size:clamp(1.9rem,3.4vw,2.65rem);font-weight:800;letter-spacing:-.02em;line-height:1.2;margin-bottom:.75rem}
.section-desc{color:var(--text-secondary);font-size:.98rem}
.card-meta{font-size:.82rem;color:var(--text-secondary)}
.pill-tag{font-size:.76rem;font-weight:600;color:var(--text-primary);background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.28);padding:.3rem .8rem;border-radius:999px}
.card-title{font-family:var(--font-display);font-size:1.32rem;font-weight:700;margin-bottom:.3rem}
.card-subtitle{font-size:.92rem;color:var(--accent-orange);font-weight:600;margin-bottom:1.15rem}
.bullet-list{list-style:none;display:flex;flex-direction:column;gap:.7rem}
.bullet-list li{position:relative;padding-left:1.25rem;font-size:.92rem;color:var(--text-secondary)}
.bullet-list li::before{content:'';position:absolute;left:0;top:.58rem;width:6px;height:6px;border-radius:50%;background:var(--accent-orange)}
.tag-row{display:flex;flex-wrap:wrap;gap:.45rem;margin-top:1.1rem}
.tech-chip{font-size:.75rem;font-weight:600;color:var(--text-secondary);background:var(--bg-surface-elevated);border:1px solid var(--border-subtle);padding:.3rem .72rem;border-radius:999px}
.section-block{background:var(--bg-base);color:var(--text-primary);font-family:var(--font-sans);line-height:1.6;transition:background-color .3s,color .3s}
:where(.section-block,.section-block *){box-sizing:border-box;margin:0;padding:0}
`;

export default function PortfolioStyles() {
  return <style>{css}</style>;
}
