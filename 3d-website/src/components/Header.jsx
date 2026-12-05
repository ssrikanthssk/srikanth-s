import { useEffect, useState } from "react";
import logoWhite from "../assets/logo_white1.png";
import { SVG, Arrow } from "./Icons";

const NAV = [
  ["home", "Home"],
  ["about", "About"],
  ["projects", "Projects"],
  ["skills", "Skills"],
  ["contact", "Contact"],
];

const css = `
html {
  scroll-behavior: smooth;
}

:is(#home, #about, #projects, #skills, #contact) {
  scroll-margin-top: 5.75rem;
}

.site-header {
  position: sticky;
  top: 0;
  z-index: 50;
  padding: 1.15rem 0;
  background: #000;
  color: #fff;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto,
    "Helvetica Neue", Arial, "Noto Sans", sans-serif, "Apple Color Emoji",
    "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji";
  line-height: 1.6;
}

.site-header * {
  box-sizing: border-box;
  font-family: inherit;
}

.site-header .pf-container {
  position: relative;
  width: 100%;
  max-width: 1412px;
  margin: 0 auto;
  padding: 0 1.5rem;
}

.site-header .nav-wrapper,
.site-header .header-actions {
  display: flex;
  align-items: center;
}

.site-header .nav-wrapper {
  justify-content: space-between;
  gap: 1rem;
}

.site-header .header-actions {
  gap: .65rem;
}

.site-header .brand-logo {
  display: inline-flex;
  align-items: center;
}

.site-header .brand-logo img {
  display: block;
  width: clamp(100px, 15vw, 160px);
  height: auto;
  max-height: 44px;
  object-fit: contain;
}

.site-header .nav-pill {
  display: flex;
  align-items: center;
  gap: .35rem;
  padding: .45rem .75rem;
}

.site-header .nav-link {
  display: inline-flex;
  align-items: center;
  padding: .45rem .95rem;
  color: #bdbdbd;
  font-size: .88rem;
  font-weight: 500;
  text-decoration: none;
}

.site-header .nav-link:hover,
.site-header .nav-link.active {
  color: #fff;
}

.site-header .nav-link.active {
  font-weight: 650;
}

.site-header .btn-hire,
.site-header .mobile-menu-btn {
  align-items: center;
  justify-content: center;
  border: 1px solid #383838;
  background: #111;
  color: #fff;
  cursor: pointer;
}

.site-header .btn-hire {
  display: inline-flex;
  gap: .5rem;
  padding: .65rem 1.35rem;
  border-radius: 999px;
  font-size: .88rem;
  font-weight: 650;
  text-decoration: none;
  white-space: nowrap;
}

.site-header .btn-hire:hover {
  border-color: #fff;
  background: #fff;
  color: #000;
}

.site-header .mobile-menu-btn {
  display: none;
  flex-shrink: 0;
  width: 42px;
  height: 42px;
  border-radius: 12px;
}

.site-header :focus-visible {
  outline: 2px solid #fff;
  outline-offset: 3px;
}

@media (max-width: 820px) {
  .site-header .nav-pill {
    display: none;
    position: absolute;
    top: calc(100% + 1.15rem);
    left: 0;
    right: 0;
    flex-direction: column;
    padding: .75rem 1rem;
    background: #000;
  }

  .site-header .nav-pill.open {
    display: flex;
  }

  .site-header .nav-link {
    width: 100%;
    justify-content: center;
    padding: .65rem;
  }

  .site-header .mobile-menu-btn {
    display: inline-flex;
  }
}

@media (max-width: 380px) {
  .site-header .pf-container {
    padding-inline: 1rem;
  }

  .site-header .btn-hire {
    padding-inline: .75rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }
}
`;

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-25% 0px -50% 0px" }
    );

    for (const [id] of NAV) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === "Escape") setMenuOpen(false);
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  function selectSection(id) {
    setActive(id);
    setMenuOpen(false);
  }

  return (
    <>
      <style>{css}</style>

      <header className="site-header">
        <div className="pf-container nav-wrapper">
          <a
            href="#home"
            className="brand-logo"
            aria-label="Srikanth Home"
            onClick={() => selectSection("home")}
          >
            <img src={logoWhite} alt="" />
          </a>

          <nav
            id="primary-navigation"
            className={`nav-pill${menuOpen ? " open" : ""}`}
            aria-label="Primary navigation"
          >
            {NAV.map(([id, label]) => (
              <a
                key={id}
                href={`#${id}`}
                className={`nav-link${active === id ? " active" : ""}`}
                aria-current={active === id ? "location" : undefined}
                onClick={() => selectSection(id)}
              >
                {label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <a
              href="#contact"
              className="btn-hire"
              onClick={() => selectSection("contact")}
            >
              Hire Me <Arrow />
            </a>

            <button
              type="button"
              className="mobile-menu-btn"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="primary-navigation"
              onClick={() => setMenuOpen((open) => !open)}
            >
              <SVG sw={2.2}>
                {menuOpen ? (
                  <>
                    <line x1="5" y1="5" x2="19" y2="19" />
                    <line x1="19" y1="5" x2="5" y2="19" />
                  </>
                ) : (
                  <>
                    <line x1="3" y1="6" x2="21" y2="6" />
                    <line x1="3" y1="12" x2="21" y2="12" />
                    <line x1="3" y1="18" x2="21" y2="18" />
                  </>
                )}
              </SVG>
            </button>
          </div>
        </div>
      </header>
    </>
  );
}