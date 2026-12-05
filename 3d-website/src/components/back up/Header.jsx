import { useEffect, useState } from "react";
import { SVG, Arrow } from "./Icons";
import Modal from "./Modal";
import HireForm from "./HireForm";

const NAV = ["home", "about", "projects", "skills", "contact"];

const css = `
.site-header,
.hdr-modal {
  color: var(--text-primary, #fff);
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Noto Sans", sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji";
  line-height: 1.6;
}

.site-header *,
.hdr-modal * {
  box-sizing: border-box;
  font-family: inherit;
}

.site-header {
  position: sticky;
  top: 0;
  z-index: 50;
  padding: 1.15rem 0;
  background: #000;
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
  color: inherit;
  font-size: 1.85rem;
  font-weight: 800;
  letter-spacing: -.05em;
  line-height: 1;
  text-decoration: none;
}

.site-header .nav-pill {
  display: flex;
  align-items: center;
  gap: .35rem;
  padding: .45rem .75rem;
  border: 1px solid #262626;
  border-radius: 999px;
  background: #111;
}

.site-header .nav-link {
  display: inline-flex;
  align-items: center;
  gap: .45rem;
  padding: .45rem .95rem;
  border-radius: 999px;
  color: #bdbdbd;
  font-size: .88rem;
  font-weight: 500;
  text-decoration: none;
}

.site-header .nav-link:hover,
.site-header .nav-link.active {
  color: #fff;
  background: #262626;
}

.site-header .nav-link.active {
  font-weight: 650;
}

.site-header .nav-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: currentColor;
  box-shadow: 0 0 8px currentColor;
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
    top: 100%;
    left: 1rem;
    right: 1rem;
    flex-direction: column;
    padding: .75rem;
    border-radius: 20px;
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
  .site-header .brand-logo {
    font-size: 1.45rem;
  }

  .site-header .btn-hire {
    padding-inline: .75rem;
  }
}
`;

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [hireOpen, setHireOpen] = useState(false);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;

    const sections = NAV.map((id) => document.getElementById(id)).filter(
      Boolean
    );

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        setHireOpen(false);
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  function selectSection(id) {
    setActive(id);
    setMenuOpen(false);
  }

  function openHireForm() {
    setMenuOpen(false);
    setHireOpen(true);
  }

  function closeHireForm() {
    setHireOpen(false);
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
            Srikanth
          </a>

          <nav
            id="primary-navigation"
            className={`nav-pill${menuOpen ? " open" : ""}`}
            aria-label="Primary navigation"
          >
            {NAV.map((id) => (
              <a
                key={id}
                href={`#${id}`}
                className={`nav-link${active === id ? " active" : ""}`}
                aria-current={active === id ? "location" : undefined}
                onClick={() => selectSection(id)}
              >
                {active === id && <span className="nav-dot" aria-hidden="true" />}
                {id[0].toUpperCase() + id.slice(1)}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <button type="button" className="btn-hire" onClick={openHireForm}>
              Hire Me <Arrow />
            </button>

            <button
              type="button"
              className="mobile-menu-btn"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="primary-navigation"
              onClick={() => setMenuOpen((open) => !open)}
            >
              <SVG sw={2.2}>
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </SVG>
            </button>
          </div>
        </div>
      </header>

      {hireOpen && (
        <div className="hdr-modal">
          <Modal onClose={closeHireForm} labelId="hireModalTitle">
            <span className="section-eyebrow">Direct Inquiry</span>
            <h3
              id="hireModalTitle"
              className="card-title"
              style={{ fontSize: "1.45rem", marginBottom: "0.5rem" }}
            >
              Hire Srikanth S
            </h3>

            <p className="modal-text">
              Available for Full Stack, React / React Native, and Python AI/ML
              opportunities. Reach out directly at{" "}
              <strong>Srikanthssk2003@gmail.com</strong> or{" "}
              <strong>9629795601</strong>.
            </p>

            <HireForm
              className="modal-form"
              idPrefix="hire"
              namePh="Recruiter or Client Name"
              msgLabel="Opportunity / Message"
              msgPh="Share role details or project scope..."
              btn="Send Hiring Request"
              delay={2500}
              feedback="Thank you! Your inquiry has been sent to Srikanth S."
              onDone={closeHireForm}
            />
          </Modal>
        </div>
      )}
    </>
  );
}