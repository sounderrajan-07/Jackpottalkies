import React, { useEffect } from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import '../style/Services.css';

const icons = {
  film: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18"/><line x1="7" y1="2" x2="7" y2="22"/><line x1="17" y1="2" x2="17" y2="22"/><line x1="2" y1="12" x2="22" y2="12"/><line x1="2" y1="7" x2="7" y2="7"/><line x1="2" y1="17" x2="7" y2="17"/><line x1="17" y1="17" x2="22" y2="17"/><line x1="17" y1="7" x2="22" y2="7"/></svg>,
  script: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>,
  camera: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>,
  edit: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>,
  vfx: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="2" y="2" width="20" height="20" rx="2"/><path d="M8 6l3 12"/><path d="M16 6l-3 12"/><path d="M6 12h12"/></svg>,
  trailer: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="10"/><polygon points="10 8 16 12 10 16 10 8"/></svg>,
  ad: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M3 11l18-5v12L3 14v-3z"/><path d="M11 19a4 4 0 0 1-8 0"/></svg>,
  web: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="2" y="7" width="20" height="15" rx="2" ry="2"/><polyline points="17 2 12 7 7 2"/></svg>
};

const SERVICES_DATA = [
  { id: 1, title: 'Film Production', desc: 'End-to-end film production services from concept development to final cut.', img: 'https://picsum.photos/seed/srv1/600/400', icon: icons.film },
  { id: 2, title: 'Script Writing', desc: 'Creative stories and engaging screenplays that connect and inspire.', img: 'https://picsum.photos/seed/srv2/600/400', icon: icons.script },
  { id: 3, title: 'Cinematography', desc: 'Capturing moments beautifully with the perfect angles and light.', img: 'https://picsum.photos/seed/srv3/600/400', icon: icons.camera },
  { id: 4, title: 'Editing & Post Production', desc: 'Professional editing, color grading, sound design and post production services.', img: 'https://picsum.photos/seed/srv4/600/400', icon: icons.edit },
  { id: 5, title: 'VFX & Animation', desc: 'Stunning visual effects and animation that elevate your story.', img: 'https://picsum.photos/seed/srv5/600/400', icon: icons.vfx },
  { id: 6, title: 'Trailer Production', desc: 'Powerful trailers and teasers that create hype and excitement.', img: 'https://picsum.photos/seed/srv6/600/400', icon: icons.trailer },
  { id: 7, title: 'Advertisement Shoots', desc: 'Creative ad films and commercial shoots that promote your brand.', img: 'https://picsum.photos/seed/srv7/600/400', icon: icons.ad },
  { id: 8, title: 'Web Series Production', desc: 'High-quality web series production for OTT platforms and networks.', img: 'https://picsum.photos/seed/srv8/600/400', icon: icons.web },
];

export default function Services() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="services-page">
      <Navbar />

      <section className="services-hero">
        <div className="services-hero-bg">
          <img src="https://picsum.photos/seed/serv-hero/1920/600" alt="Services Background" />
          <div className="services-hero-overlay"></div>
        </div>
        <div className="services-hero-content">
          <span className="eyebrow-text">WHAT WE DO</span>
          <h1 className="services-title-main">OUR <span>SERVICES</span></h1>
          <div className="hero-divider">
            <span className="line"></span>
            <span className="icon">
              <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18"><path d="M18 4l2 4h-3l-2-4h-2l2 4h-3l-2-4H8l2 4H7L5 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V4h-4z"/></svg>
            </span>
            <span className="line"></span>
          </div>
          <p className="services-hero-sub">
            From concept to creation, we offer end-to-end solutions<br/>
            to bring your stories to life with creativity and perfection.
          </p>
        </div>
      </section>

      <section className="services-grid-section">
        <div className="services-grid-container">
          {SERVICES_DATA.map((s) => (
            <div className="srv-card" key={s.id}>
              <div className="srv-card-img">
                <img src={s.img} alt={s.title} loading="lazy" />
                <div className="srv-card-gradient"></div>
              </div>
              <div className="srv-card-content">
                <div className="srv-icon">{s.icon}</div>
                <h3 className="srv-title">{s.title}</h3>
                <p className="srv-desc">{s.desc}</p>
                <a href="#!" className="srv-link">Learn More <span>→</span></a>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="services-cta">
         <div className="cta-inner">
            <div className="cta-left">
               <div className="cta-icon">
                 <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="3"/><circle cx="12" cy="6" r="2"/><circle cx="12" cy="18" r="2"/><circle cx="6" cy="12" r="2"/><circle cx="18" cy="12" r="2"/></svg>
               </div>
               <div className="cta-text">
                  <h2>HAVE A <span>PROJECT</span> IN MIND?</h2>
                  <p>Let's work together and create something amazing.</p>
               </div>
            </div>
            <div className="cta-right">
               <button className="btn-get-in-touch">GET IN TOUCH <span>›</span></button>
            </div>
         </div>
      </section>

      <Footer />
    </div>
  )
}
