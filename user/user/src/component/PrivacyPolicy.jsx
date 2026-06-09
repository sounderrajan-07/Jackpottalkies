import React from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import "../style/PolicyPages.css";

export default function PrivacyPolicy() {
  return (
    <div className="policy-page">
      <Navbar />

      <section className="policy-hero">
        <div className="policy-hero-inner">
          <span className="policy-badge">Legal</span>
          <h1>Privacy Policy</h1>
          <p className="policy-subtitle">
            Last updated: January 1, 2024 &nbsp;·&nbsp; JackpotTakies Film
            Production House
          </p>
        </div>
        <div className="policy-hero-glow" />
      </section>

      <div className="policy-layout">
        {/* Sticky sidebar nav */}
        <nav className="policy-sidebar">
          <p className="sidebar-label">On This Page</p>
          <ul>
            <li><a href="#pp-overview">Overview</a></li>
            <li><a href="#pp-collect">Information We Collect</a></li>
            <li><a href="#pp-use">How We Use It</a></li>
            <li><a href="#pp-share">Sharing of Data</a></li>
            <li><a href="#pp-cookies">Cookies</a></li>
            <li><a href="#pp-rights">Your Rights</a></li>
            <li><a href="#pp-security">Data Security</a></li>
            <li><a href="#pp-children">Children's Privacy</a></li>
            <li><a href="#pp-changes">Policy Changes</a></li>
            <li><a href="#pp-contact">Contact Us</a></li>
          </ul>
        </nav>

        {/* Content */}
        <article className="policy-content">

          <section id="pp-overview" className="policy-section">
            <h2><span className="section-num">01</span> Overview</h2>
            <p>
              JackpotTakies Film Production House ("we", "us" or "our") is
              committed to protecting and respecting your privacy. This Privacy
              Policy explains how we collect, use, disclose and safeguard your
              personal information when you visit our website{" "}
              <strong>www.jackpottakies.com</strong>, contact us about
              productions, apply for roles, or engage with us through any of our
              digital channels.
            </p>
            <p>
              By accessing our website or using our services, you agree to the
              practices described in this policy. If you do not agree, please
              discontinue use of our platform.
            </p>
          </section>

          <div className="policy-divider" />

          <section id="pp-collect" className="policy-section">
            <h2><span className="section-num">02</span> Information We Collect</h2>
            <p>We may collect the following categories of personal data:</p>

            <div className="policy-cards">
              <div className="policy-card">
                <span className="card-icon">👤</span>
                <h4>Identity & Contact Data</h4>
                <p>
                  Name, email address, phone number, and mailing address when
                  you fill out our contact or casting inquiry forms.
                </p>
              </div>
              <div className="policy-card">
                <span className="card-icon">🎬</span>
                <h4>Production Inquiry Data</h4>
                <p>
                  Script synopses, project briefs, portfolio links, and any
                  creative material you share when pitching a project or
                  collaborating with us.
                </p>
              </div>
              <div className="policy-card">
                <span className="card-icon">📊</span>
                <h4>Usage & Analytics Data</h4>
                <p>
                  IP address, browser type, pages visited, time spent on site,
                  and referral sources — collected automatically via cookies and
                  analytics tools.
                </p>
              </div>
              <div className="policy-card">
                <span className="card-icon">💼</span>
                <h4>Professional / Portfolio Data</h4>
                <p>
                  Résumés, showreels, demo reels, and credentials submitted
                  through our talent or career inquiry channels.
                </p>
              </div>
            </div>
          </section>

          <div className="policy-divider" />

          <section id="pp-use" className="policy-section">
            <h2><span className="section-num">03</span> How We Use Your Information</h2>
            <p>The data we collect is used strictly for the following purposes:</p>
            <ul className="policy-list">
              <li>To respond to your production inquiries, casting calls, or collaboration requests.</li>
              <li>To evaluate scripts, project proposals, and talent submissions for potential productions.</li>
              <li>To send you updates about upcoming films, web series, events, and premieres (only with your consent).</li>
              <li>To improve our website experience based on analytics and feedback.</li>
              <li>To process any contractual agreements or service engagements.</li>
              <li>To comply with applicable legal obligations in the Indian film and entertainment industry.</li>
            </ul>
            <div className="policy-highlight">
              <span>🔒</span>
              <p>
                We will <strong>never</strong> sell, rent, or trade your personal
                data to third parties for their own marketing purposes.
              </p>
            </div>
          </section>

          <div className="policy-divider" />

          <section id="pp-share" className="policy-section">
            <h2><span className="section-num">04</span> Sharing of Data</h2>
            <p>
              JackpotTakies may share your information only in the following
              limited circumstances:
            </p>
            <ul className="policy-list">
              <li>
                <strong>Production Partners & Co-producers:</strong> Relevant
                project data may be shared with production partners when
                developing a jointly commissioned project, strictly on a
                need-to-know basis under confidentiality agreements.
              </li>
              <li>
                <strong>Service Providers:</strong> Trusted third-party vendors
                (hosting, analytics, email delivery) who process data on our
                behalf under strict data processing agreements.
              </li>
              <li>
                <strong>Legal Authorities:</strong> Where required by Indian law,
                court order, or governmental authority.
              </li>
              <li>
                <strong>Business Transfers:</strong> In the event of a merger,
                acquisition, or studio restructuring, your data may be
                transferred as part of that transaction.
              </li>
            </ul>
          </section>

          <div className="policy-divider" />

          <section id="pp-cookies" className="policy-section">
            <h2><span className="section-num">05</span> Cookies &amp; Tracking</h2>
            <p>
              Our website uses cookies — small text files stored on your device —
              to enhance your browsing experience. We use:
            </p>
            <ul className="policy-list">
              <li><strong>Essential Cookies:</strong> Required for the website to function correctly.</li>
              <li><strong>Analytics Cookies:</strong> Help us understand visitor behaviour (e.g., Google Analytics).</li>
              <li><strong>Preference Cookies:</strong> Remember your settings and choices across visits.</li>
            </ul>
            <p>
              You can control cookie settings in your browser at any time.
              Disabling certain cookies may affect website functionality.
            </p>
          </section>

          <div className="policy-divider" />

          <section id="pp-rights" className="policy-section">
            <h2><span className="section-num">06</span> Your Rights</h2>
            <p>
              Under applicable data protection laws (including the Digital
              Personal Data Protection Act, 2023), you have the right to:
            </p>
            <div className="rights-grid">
              {[
                { icon: "👁️", title: "Access", desc: "Request a copy of the personal data we hold about you." },
                { icon: "✏️", title: "Correct", desc: "Ask us to correct inaccurate or incomplete data." },
                { icon: "🗑️", title: "Erase", desc: "Request deletion of your data where it is no longer needed." },
                { icon: "🚫", title: "Object", desc: "Object to processing your data for direct marketing." },
                { icon: "📦", title: "Portability", desc: "Receive your data in a structured, machine-readable format." },
                { icon: "↩️", title: "Withdraw Consent", desc: "Withdraw consent at any time for consent-based processing." },
              ].map((r) => (
                <div className="right-item" key={r.title}>
                  <span>{r.icon}</span>
                  <div>
                    <h5>{r.title}</h5>
                    <p>{r.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <div className="policy-divider" />

          <section id="pp-security" className="policy-section">
            <h2><span className="section-num">07</span> Data Security</h2>
            <p>
              We implement industry-standard technical and organisational measures
              to protect your personal data against unauthorised access,
              alteration, disclosure, or destruction. These include SSL
              encryption, access controls, and regular security audits. However,
              no transmission over the internet is 100% secure, and we encourage
              you to use our services responsibly.
            </p>
          </section>

          <div className="policy-divider" />

          <section id="pp-children" className="policy-section">
            <h2><span className="section-num">08</span> Children's Privacy</h2>
            <p>
              Our services are not directed to children under the age of 13. We
              do not knowingly collect personal data from minors. If you believe a
              child has provided us with personal information, please contact us
              immediately so we can take appropriate action.
            </p>
          </section>

          <div className="policy-divider" />

          <section id="pp-changes" className="policy-section">
            <h2><span className="section-num">09</span> Changes to This Policy</h2>
            <p>
              We may update this Privacy Policy from time to time to reflect
              changes in our practices or legal obligations. We will post the
              revised policy on this page with an updated "Last Updated" date.
              We encourage you to review this policy periodically.
            </p>
          </section>

          <div className="policy-divider" />

          <section id="pp-contact" className="policy-section">
            <h2><span className="section-num">10</span> Contact Us</h2>
            <p>
              For any privacy-related queries, requests, or concerns, please
              reach out to us:
            </p>
            <div className="contact-box">
              <div className="contact-row"><span>🏢</span><span>JackpotTakies Film Production House</span></div>
              <div className="contact-row"><span>📍</span><span>Chennai, Tamil Nadu, India</span></div>
              <div className="contact-row"><span>✉️</span><span>privacy@jackpottakies.com</span></div>
              <div className="contact-row"><span>📞</span><span>+91 98765 43210</span></div>
            </div>
          </section>

        </article>
      </div>

      <Footer />
    </div>
  );
}
