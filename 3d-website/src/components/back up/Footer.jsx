// import PortfolioStyles from "./PortfolioStyles";

const css = `
.site-footer{background:var(--bg-base);border-top:1px solid var(--border-subtle);padding:2.25rem 0;text-align:center;color:var(--text-muted);font-family:var(--font-sans);font-size:.86rem;line-height:1.6;transition:background-color .3s}
:where(.site-footer,.site-footer *){box-sizing:border-box;margin:0;padding:0}
`;

export default function Footer() {
  return (
    <>
      {/* <PortfolioStyles /> */}
      <style>{css}</style>
      <footer className="site-footer">
        <div className="pf-container">
          &copy; 2026 Srikanth S. Crafted with clean 3D motion &amp; modern engineering.
        </div>
      </footer>
    </>
  );
}