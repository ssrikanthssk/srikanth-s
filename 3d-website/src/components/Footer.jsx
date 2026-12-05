const css = `
:where(.site-footer, .site-footer *) {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

.site-footer {
  padding: 2.25rem 0;
  // border-top: 1px solid rgba(255, 255, 255, 0.12);
  background: #000;
  color: #7C8798;
  text-align: center;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto,
    "Helvetica Neue", Arial, "Noto Sans", sans-serif, "Apple Color Emoji",
    "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji";
  font-size: 0.86rem;
  line-height: 1.6;
}

.site-footer .pf-container {
  width: 100%;
  max-width: 1200px;
  margin-inline: auto;
  padding-inline: 1.5rem;
}
`;

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <>
      <style>{css}</style>

      <footer className="site-footer">
        <div className="pf-container">
          &copy; {year} Srikanth S. All rights reserved.
        </div>
      </footer>
    </>
  );
}