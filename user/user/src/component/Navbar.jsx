import React, { useState, useEffect } from "react";
import "../style/Navbar.css";

const navLinks = [
  "Home",
  "About",
  "Productions",
  "Services",
  "Gallery",
  "Team",
  "Contact",
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    const onHashChange = () => {
      setActiveLink(window.location.hash.replace("#", "") || "home");
      setMenuOpen(false);
    };

    onHashChange();
    window.addEventListener("scroll", onScroll);
    window.addEventListener("hashchange", onHashChange);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("hashchange", onHashChange);
    };
  }, []);

  return (
    <nav className={`navbar${scrolled ? " scrolled" : ""}`}>
      <div className="nav-inner">
        {/* Logo */}
        <div className="nav-logo">
          <span className="logo-icon">🎬</span>
          <span className="logo-text">JACKPOTTAKIES</span>
        </div>

        {/* Links */}
        <ul className={`nav-links${menuOpen ? " open" : ""}`}>
          {navLinks.map((link) => {
            const target = link.toLowerCase();
            return (
              <li key={link}>
                <a
                  href={`#${target}`}
                  className={activeLink === target ? "active" : ""}
                  onClick={() => setMenuOpen(false)}
                >
                  {link}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Social + Hamburger */}
        <div className="nav-right">
          <div className="social-icons">
            <a href="#!" aria-label="Facebook" className="soc-icon">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
              </svg>
            </a>
            <a href="#!" aria-label="Instagram" className="soc-icon">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>
            <a href="#!" aria-label="YouTube" className="soc-icon">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M22.54 6.42a2.78 2.78 0 00-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 001.46 6.42 29 29 0 001 12a29 29 0 00.46 5.58 2.78 2.78 0 001.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 001.95-1.96A29 29 0 0023 12a29 29 0 00-.46-5.58z" />
                <polygon
                  points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02"
                  fill="#0b0b0b"
                />
              </svg>
            </a>
          </div>
          <button
            className={`hamburger${menuOpen ? " open" : ""}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </nav>
  );
}
