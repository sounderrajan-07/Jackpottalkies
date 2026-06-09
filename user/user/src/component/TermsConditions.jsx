import React from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import "../style/PolicyPages.css";

export default function TermsConditions() {
  return (
    <div className="policy-page">
      <Navbar />

      <section className="policy-hero">
        <div className="policy-hero-inner">
          <span className="policy-badge">Legal</span>
          <h1>Terms &amp; Conditions</h1>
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
            <li><a href="#tc-accept">Acceptance of Terms</a></li>
            <li><a href="#tc-services">Our Services</a></li>
            <li><a href="#tc-ip">Intellectual Property</a></li>
            <li><a href="#tc-submissions">Project Submissions</a></li>
            <li><a href="#tc-conduct">User Conduct</a></li>
            <li><a href="#tc-confidential">Confidentiality</a></li>
            <li><a href="#tc-liability">Limitation of Liability</a></li>
            <li><a href="#tc-indemnity">Indemnification</a></li>
            <li><a href="#tc-governing">Governing Law</a></li>
            <li><a href="#tc-contact">Contact Us</a></li>
          </ul>
        </nav>

        {/* Content */}
        <article className="policy-content">

          <section id="tc-accept" className="policy-section">
            <h2><span className="section-num">01</span> Acceptance of Terms</h2>
            <p>
              Welcome to JackpotTakies Film Production House. By accessing or
              using our website (<strong>www.jackpottakies.com</strong>), you
              confirm that you have read, understood, and agree to be bound by
              these Terms &amp; Conditions and our Privacy Policy. These terms
              apply to all visitors, clients, collaborators, talent, and any
              other party who engages with our platform.
            </p>
            <p>
              If you do not agree to these terms, you must stop using our website
              and services immediately.
            </p>
            <div className="policy-highlight">
              <span>📋</span>
              <p>
                These terms constitute a legally binding agreement between you
                and JackpotTakies Film Production House, registered under Indian
                law.
              </p>
            </div>
          </section>

          <div className="policy-divider" />

          <section id="tc-services" className="policy-section">
            <h2><span className="section-num">02</span> Our Services</h2>
            <p>
              JackpotTakies Film Production House provides a range of premium
              entertainment and media production services, including but not
              limited to:
            </p>
            <div className="policy-cards">
              <div className="policy-card">
                <span className="card-icon">🎥</span>
                <h4>Film Production</h4>
                <p>
                  Full-scale feature film and short film production from
                  pre-production to post-production and theatrical/OTT release.
                </p>
              </div>
              <div className="policy-card">
                <span className="card-icon">📺</span>
                <h4>Web Series & Digital Content</h4>
                <p>
                  Original digital content including web series, streaming
                  specials, and branded entertainment for OTT platforms.
                </p>
              </div>
              <div className="policy-card">
                <span className="card-icon">🎞️</span>
                <h4>Cinematography & VFX</h4>
                <p>
                  Professional cinematography, visual effects, animation, and
                  post-production services for external clients.
                </p>
              </div>
              <div className="policy-card">
                <span className="card-icon">📝</span>
                <h4>Script Development</h4>
                <p>
                  Script writing, story development, and screenplay consultancy
                  services for independent filmmakers and studios.
                </p>
              </div>
            </div>
            <p>
              All services are subject to availability, separate service
              agreements, and applicable fees. Descriptions on our website are
              illustrative only and do not constitute contractual offers.
            </p>
          </section>

          <div className="policy-divider" />

          <section id="tc-ip" className="policy-section">
            <h2><span className="section-num">03</span> Intellectual Property</h2>
            <p>
              All content on this website — including but not limited to logos,
              brand identity, text, images, video clips, film stills, production
              artwork, and software code — is the exclusive intellectual property
              of JackpotTakies Film Production House and is protected under the
              Copyright Act, 1957 (India) and applicable international treaties.
            </p>
            <ul className="policy-list">
              <li>
                You may not reproduce, distribute, modify, publicly display, or
                create derivative works from any of our content without prior
                written consent.
              </li>
              <li>
                The JackpotTakies name, logo, and all associated marks are
                registered trademarks. Unauthorised use is strictly prohibited.
              </li>
              <li>
                All films, web series, scripts, storyboards, and production
                materials produced by JackpotTakies remain our sole property
                unless explicitly assigned in writing.
              </li>
              <li>
                Limited, non-commercial use (e.g., sharing links on social
                media) is permitted provided proper attribution is given.
              </li>
            </ul>
          </section>

          <div className="policy-divider" />

          <section id="tc-submissions" className="policy-section">
            <h2><span className="section-num">04</span> Project &amp; Script Submissions</h2>
            <p>
              If you submit a script, film idea, project proposal, showreel, or
              any other creative material to JackpotTakies through our website or
              by direct communication, the following conditions apply:
            </p>
            <ul className="policy-list">
              <li>
                We do not guarantee evaluation, response, or production of any
                submitted material.
              </li>
              <li>
                Submission does not create any obligation on our part to
                compensate, credit, or engage with the submitting party.
              </li>
              <li>
                You confirm that submitted material is your original work and
                does not infringe on the rights of any third party.
              </li>
              <li>
                We maintain a strict non-disclosure posture for unsolicited
                submissions; however, we are not liable if independently
                developed material resembles a submission in concept.
              </li>
              <li>
                For formal co-production proposals, a separate Non-Disclosure
                Agreement (NDA) must be signed before review begins.
              </li>
            </ul>
            <div className="policy-highlight">
              <span>🎬</span>
              <p>
                To initiate a formal collaboration or project pitch, please
                contact us at{" "}
                <strong>productions@jackpottakies.com</strong> to arrange an
                official submission process.
              </p>
            </div>
          </section>

          <div className="policy-divider" />

          <section id="tc-conduct" className="policy-section">
            <h2><span className="section-num">05</span> User Conduct</h2>
            <p>
              When using our website, you agree not to engage in any of the
              following:
            </p>
            <ul className="policy-list">
              <li>Posting or transmitting any unlawful, defamatory, or harmful content.</li>
              <li>Impersonating any individual, production company, or JackpotTakies representative.</li>
              <li>Attempting to gain unauthorised access to our systems or data.</li>
              <li>Using automated tools to scrape, crawl, or harvest content from our website.</li>
              <li>Interfering with the operation or security of our website.</li>
              <li>Submitting false or misleading information in any form or inquiry.</li>
            </ul>
            <p>
              Violations may result in termination of access, legal action, or
              reporting to appropriate authorities.
            </p>
          </section>

          <div className="policy-divider" />

          <section id="tc-confidential" className="policy-section">
            <h2><span className="section-num">06</span> Confidentiality</h2>
            <p>
              During any professional engagement or collaboration with
              JackpotTakies, both parties may have access to confidential
              information including scripts, casting details, production
              schedules, financial data, and creative strategies. You agree to:
            </p>
            <ul className="policy-list">
              <li>Keep all such information strictly confidential.</li>
              <li>Not disclose any production details to the media, social platforms, or third parties without prior written approval.</li>
              <li>Use confidential information solely for the purpose of the engagement.</li>
              <li>
                Return or destroy confidential materials upon request or
                termination of engagement.
              </li>
            </ul>
            <p>
              Breach of confidentiality may result in injunctive relief and
              claims for damages under Indian contract law.
            </p>
          </section>

          <div className="policy-divider" />

          <section id="tc-liability" className="policy-section">
            <h2><span className="section-num">07</span> Limitation of Liability</h2>
            <p>
              To the fullest extent permitted by applicable law, JackpotTakies
              Film Production House shall not be liable for:
            </p>
            <ul className="policy-list">
              <li>Any indirect, incidental, or consequential damages arising from use of our website or services.</li>
              <li>Loss of profits, revenue, data, or business opportunities.</li>
              <li>Inaccuracies or errors in website content, including production schedules and availability details.</li>
              <li>Disruptions in website access due to maintenance, technical failure, or force majeure.</li>
            </ul>
            <p>
              Our maximum liability for any claim arising under these Terms shall
              not exceed the amount paid by you (if any) to JackpotTakies in the
              12 months preceding the claim.
            </p>
          </section>

          <div className="policy-divider" />

          <section id="tc-indemnity" className="policy-section">
            <h2><span className="section-num">08</span> Indemnification</h2>
            <p>
              You agree to indemnify, defend, and hold harmless JackpotTakies
              Film Production House, its directors, producers, employees, and
              agents from and against any claims, damages, losses, liabilities,
              and expenses (including legal fees) arising out of:
            </p>
            <ul className="policy-list">
              <li>Your use of or access to our website or services.</li>
              <li>Your violation of these Terms &amp; Conditions.</li>
              <li>Your infringement of any intellectual property or other rights of a third party.</li>
              <li>Any material you submit to us that is defamatory, infringing, or unlawful.</li>
            </ul>
          </section>

          <div className="policy-divider" />

          <section id="tc-governing" className="policy-section">
            <h2><span className="section-num">09</span> Governing Law &amp; Jurisdiction</h2>
            <p>
              These Terms &amp; Conditions are governed by and construed in
              accordance with the laws of India, specifically applicable statutes
              in the State of Tamil Nadu. Any disputes arising out of or relating
              to these Terms shall be subject to the exclusive jurisdiction of the
              courts in <strong>Chennai, Tamil Nadu, India</strong>.
            </p>
            <p>
              We encourage resolution of disputes through mutual discussion in
              the first instance. Where formal resolution is needed, parties may
              seek mediation before litigation.
            </p>
          </section>

          <div className="policy-divider" />

          <section id="tc-contact" className="policy-section">
            <h2><span className="section-num">10</span> Contact Us</h2>
            <p>
              If you have any questions, concerns, or requests regarding these
              Terms &amp; Conditions, please contact:
            </p>
            <div className="contact-box">
              <div className="contact-row"><span>🏢</span><span>JackpotTakies Film Production House</span></div>
              <div className="contact-row"><span>📍</span><span>Chennai, Tamil Nadu, India</span></div>
              <div className="contact-row"><span>✉️</span><span>legal@jackpottakies.com</span></div>
              <div className="contact-row"><span>📞</span><span>+91 98765 43210</span></div>
            </div>
          </section>

        </article>
      </div>

      <Footer />
    </div>
  );
}
