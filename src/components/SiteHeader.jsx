import { useState } from "react";

function Arrow() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
      <path d="M3.5 10h12m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Brand({ homeHref = "#home" }) {
  return (
    <a className="brand" href={homeHref} aria-label="KAFMATHS ACADEMY home">
      <span className="brand-symbol" aria-hidden="true">
        <span>K</span><i />
      </span>
      <span className="brand-word">
        <span className="brand-word-main">KAF<span>MATHS</span></span>
        <span className="brand-academy">ACADEMY</span>
      </span>
    </a>
  );
}

export default function SiteHeader({ activePage = "home" }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const homePrefix = activePage === "home" ? "" : "/";
  const links = [
    ["Learning paths", `${homePrefix}#paths`, "home"],
    ["How it works", `${homePrefix}#how`, "home"],
    ["Meet the tutors", `${homePrefix}#tutors`, "home"],
    ["FAQs", `${homePrefix}#faqs`, "home"],
    ["Playground", "/playground/", "playground"],
    ["Level check", "/diagnostic/", "diagnostic"],
    ["Book a lesson", "/book/", "booking"],
  ];

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="header">
      <div className="header-inner">
        <Brand homeHref={activePage === "home" ? "#home" : "/"} />
        <button
          className={`menu-toggle${menuOpen ? " is-open" : ""}`}
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span /><span />
        </button>
        <nav id="primary-navigation" className={menuOpen ? "nav is-open" : "nav"} aria-label="Main navigation">
          {links.map(([label, href, page]) => (
            <a
              key={href}
              href={href}
              aria-current={activePage === page && page !== "home" ? "page" : undefined}
              onClick={closeMenu}
            >
              {label}
            </a>
          ))}
        </nav>
        <a
          className="button button-dark header-cta"
          href="/book/"
        >
          Plan a lesson <Arrow />
        </a>
      </div>
    </header>
  );
}
