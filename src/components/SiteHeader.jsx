import { useState } from "react";
import { createWhatsAppUrl } from "../config/site.js";

function Arrow() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none">
      <path d="M3.5 10h12m-5-5 5 5-5 5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Brand({ homeHref = "#home" }) {
  return (
    <a className="brand" href={homeHref} aria-label="KafMaths home">
      <span className="brand-symbol" aria-hidden="true">
        <span>K</span><i />
      </span>
      <span className="brand-word">kaf<span>maths</span></span>
    </a>
  );
}

export default function SiteHeader({ isPlayground = false }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const homePrefix = isPlayground ? "/" : "";
  const links = [
    ["Learning paths", `${homePrefix}#paths`],
    ["How it works", `${homePrefix}#how`],
    ["Meet the tutors", `${homePrefix}#tutors`],
    ["FAQs", `${homePrefix}#faqs`],
    ["Playground", "/playground/"],
  ];

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="header">
      <div className="header-inner">
        <Brand homeHref={isPlayground ? "/" : "#home"} />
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
          {links.map(([label, href]) => (
            <a
              key={href}
              href={href}
              aria-current={isPlayground && href === "/playground/" ? "page" : undefined}
              onClick={closeMenu}
            >
              {label}
            </a>
          ))}
        </nav>
        <a
          className="button button-dark header-cta"
          href={createWhatsAppUrl("Hello KafMaths! I'd like help finding the right learning path.")}
          target="_blank"
          rel="noopener noreferrer"
        >
          Find your starting point <Arrow />
        </a>
      </div>
    </header>
  );
}
