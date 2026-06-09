import React from "react";
import "../style/Footer.css";

const FOOTER_LINKS = {
  "Quick Links": [
    "Home",
    "About Us",
    "Productions",
    "Services",
    "Gallery",
    "Contact",
  ],
  Productions: ["Movies", "Short Films", "Web Series", "Upcoming", "Gallery"],
  Services: [
    "Film Production",
    "Cinematography",
    "VFX & Animation",
    "Script Writing",
    "Talent & OD",
  ],
};

export default function Footer() {
  return (
    <footer className="site-footer" id="contact">
      <div className="footer-top">
        {/* Brand */}
        <div className="footer-brand">
          <div className="footer-logo">
            <span>🎬</span>
            <span className="footer-logo-text">JACKPOTTAKIES</span>
          </div>
          <p className="footer-tagline">
            We don't just make movies,
            <br />
            we create worlds that stay
            <br />
            with you forever.
          </p>
          <div className="footer-socials">
            <a href="#!" className="soc-icon">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
              </svg>
            </a>
            <a href="#!" className="soc-icon">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <rect x="2" y="2" width="20" height="20" rx="5" />
                <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>
            <a href="#!" className="soc-icon">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M22.54 6.42a2.78 2.78 0 00-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46A2.78 2.78 0 001.46 6.42 29 29 0 001 12a29 29 0 00.46 5.58 2.78 2.78 0 001.95 1.96C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 001.95-1.96A29 29 0 0023 12a29 29 0 00-.46-5.58z" />
                <polygon
                  points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02"
                  fill="#0b0b0b"
                />
              </svg>
            </a>
            <a href="#!" className="soc-icon">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.18 8.18 0 004.78 1.52V6.76a4.85 4.85 0 01-1.01-.07z" />
              </svg>
            </a>
          </div>
        </div>

        {/* Link columns */}
        {Object.entries(FOOTER_LINKS).map(([col, links]) => (
          <div className="footer-col" key={col}>
            <h4 className="footer-col-title">{col}</h4>
            <ul>
              {links.map((l) => (
                <li key={l}>
                  <a href="#!">{l}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}

        {/* Contact */}
        <div className="footer-col">
          <h4 className="footer-col-title">Contact Info</h4>
          <ul className="footer-contact">
            <li>
              <span className="contact-icon">📞</span>
              <span>+91 98765 43210</span>
            </li>
            <li>
              <span className="contact-icon">✉️</span>
              <span>info@jackpottakies.com</span>
            </li>
            <li>
              <span className="contact-icon">📍</span>
              <span>Chennai, Tamil Nadu, India</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          © 2024 JackpotTakies Film Production House. All Rights Reserved.
        </p>
        <div className="footer-bottom-links">
          <a href="#privacy">Privacy Policy</a>
          <a href="#terms">Terms &amp; Conditions</a>
        </div>
      </div>
    </footer>
  );
}
