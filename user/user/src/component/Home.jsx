import React, { useState, useEffect, useRef } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import "../style/Home.css";
import hero1 from "../assets/hero1.png";
import hero2 from "../assets/hero2.png";
import hero3 from "../assets/hero3.png";

/* ─── HERO SLIDES ───────────────────────────────── */
const HERO_SLIDES = [
  {
    id: 1,
    eyebrow: "WE CREATE",
    title: (
      <>
        STORIES THAT
        <br />
        <span className="accent">INSPIRE</span> MILLIONS
      </>
    ),
    sub: "From vision to victory — we craft powerful stories\nthat entertain, inspire and stay forever.",
    img: hero1,
  },
  {
    id: 2,
    eyebrow: "WE PRODUCE",
    title: (
      <>
        CINEMA THAT
        <br />
        <span className="accent">MOVES</span> THE WORLD
      </>
    ),
    sub: "Bringing dreams to the silver screen with passion,\nprecision and unmatched cinematic craft.",
    img: hero2,
  },
  {
    id: 3,
    eyebrow: "WE TELL",
    title: (
      <>
        POWERFUL
        <br />
        <span className="accent">STORIES</span> FOREVER
      </>
    ),
    sub: "Every frame is a masterpiece. Every story,\na journey that stays with you forever.",
    img: hero3,
  },
];

/* ─── DUMMY DATA ─────────────────────────────────── */
const FEATURED = [
  {
    id: 1,
    title: "Beyond the Horizon",
    genre: "Adventure, Drama",
    year: "2024",
    img: "https://picsum.photos/seed/bh1/400/260",
  },
  {
    id: 2,
    title: "Shadow of Truth",
    genre: "Thriller, Mystery",
    year: "2025",
    img: "https://picsum.photos/seed/st2/400/260",
  },
  {
    id: 3,
    title: "The Last Chapter",
    genre: "Action, Drama",
    year: "2024",
    img: "https://picsum.photos/seed/lc3/400/260",
  },
  {
    id: 4,
    title: "Echoes of Time",
    genre: "Sci-Fi, Thriller",
    year: "2025",
    img: "https://picsum.photos/seed/et4/400/260",
  },
  {
    id: 5,
    title: "The Silent Promise",
    genre: "Romantic, Drama",
    year: "2024",
    img: "https://picsum.photos/seed/sp5/400/260",
  },
];

const LATEST = [
  {
    id: 1,
    badge: "NEW",
    title: "Broken Memories",
    genre: "Drama, Horror",
    year: "2024",
    img: "https://picsum.photos/seed/bm10/360/220",
  },
  {
    id: 2,
    badge: "HOT",
    title: "Lost in the Silence",
    genre: "Thriller, Drama",
    year: "2025",
    img: "https://picsum.photos/seed/ls11/360/220",
  },
  {
    id: 3,
    badge: "NEW",
    title: "Behind the Lights",
    genre: "Drama",
    year: "2025",
    img: "https://picsum.photos/seed/bl12/360/220",
  },
];

const UPCOMING = [
  {
    id: 1,
    badge: "COMING SOON",
    title: "Rise of Destiny",
    genre: "Action, Fantasy",
    date: "AUG 2025",
    img: "https://picsum.photos/seed/rd20/360/220",
  },
  {
    id: 2,
    badge: "COMING SOON",
    title: "The Untold Legacy",
    genre: "Historical, Drama",
    date: "SEP 2025",
    img: "https://picsum.photos/seed/ul21/360/220",
  },
  {
    id: 3,
    badge: "COMING SOON",
    title: "Darkness Within",
    genre: "Horror, Thriller",
    date: "OCT 2025",
    img: "https://picsum.photos/seed/dw22/360/220",
  },
];

const TRENDING = [
  {
    id: 1,
    title: "Edge of Tomorrow",
    sub: "Sci-Fi, Action",
    img: "https://picsum.photos/seed/tr1/320/200",
  },
  {
    id: 2,
    title: "City of Lies",
    sub: "Crime, Drama",
    img: "https://picsum.photos/seed/tr2/320/200",
  },
  {
    id: 3,
    title: "The Forgotten War",
    sub: "History, Action",
    img: "https://picsum.photos/seed/tr3/320/200",
  },
  {
    id: 4,
    title: "Love Beyond Time",
    sub: "Romance, Drama",
    img: "https://picsum.photos/seed/tr4/320/200",
  },
  {
    id: 5,
    title: "The Final Stand",
    sub: "Action, Thriller",
    img: "https://picsum.photos/seed/tr5/320/200",
  },
  {
    id: 6,
    title: "Midnight Shadows",
    sub: "Horror, Mystery",
    img: "https://picsum.photos/seed/tr6/320/200",
  },
];

const SERVICES = [
  { 
    label: 'Film Production', 
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18"/><line x1="7" y1="2" x2="7" y2="22"/><line x1="17" y1="2" x2="17" y2="22"/><line x1="2" y1="12" x2="22" y2="12"/><line x1="2" y1="7" x2="7" y2="7"/><line x1="2" y1="17" x2="7" y2="17"/><line x1="17" y1="17" x2="22" y2="17"/><line x1="17" y1="7" x2="22" y2="7"/></svg>
  },
  { 
    label: 'Script Writing', 
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>
  },
  { 
    label: 'Cinematography', 
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>
  },
  { 
    label: 'Editing & DI', 
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/><polygon points="10 8 15 10 10 12 10 8"/></svg>
  },
  { 
    label: 'VFX & Animation', 
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 2v4m0 12v4M4.93 4.93l2.83 2.83m8.48 8.48l2.83 2.83M2 12h4m12 0h4M4.93 19.07l2.83-2.83m8.48-8.48l2.83-2.83"/><circle cx="12" cy="12" r="3"/></svg>
  },
  { 
    label: 'Post Production', 
    icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/><polygon points="10 8 15 10 10 12 10 8"/></svg>
  },
];

const GALLERY = [
  "https://picsum.photos/seed/gal1/500/320",
  "https://picsum.photos/seed/gal2/500/320",
  "https://picsum.photos/seed/gal3/500/320",
  "https://picsum.photos/seed/gal4/500/320",
  "https://picsum.photos/seed/gal5/500/320",
  "https://picsum.photos/seed/gal6/500/320",
];

const STATS = [
  { num: "50+", label: "Movies Made", icon: "🎥" },
  { num: "20+", label: "International Awards", icon: "🏆" },
  { num: "100+", label: "Team Members", icon: "👥" },
  { num: "500M+", label: "Audience Reach", icon: "🌍" },
];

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

/* ─── PLAY BUTTON SVG ────────────────────────────── */
function PlayBtn() {
  return (
    <div className="play-btn" aria-label="Play">
      <svg viewBox="0 0 24 24" fill="currentColor">
        <polygon points="5 3 19 12 5 21 5 3" />
      </svg>
    </div>
  );
}

/* ─── SECTION HEADING ────────────────────────────── */
function SectionHeading({ children }) {
  return (
    <div className="section-heading">
      <h2>{children}</h2>
      <div className="heading-line">
        <span />
      </div>
    </div>
  );
}

/* ─── CAROUSEL ARROWS ────────────────────────────── */
function Arrow({ dir, onClick }) {
  return (
    <button className={`arrow-btn ${dir}`} onClick={onClick} aria-label={dir}>
      {dir === "prev" ? (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <polyline points="15 18 9 12 15 6" />
        </svg>
      ) : (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <polyline points="9 18 15 12 9 6" />
        </svg>
      )}
    </button>
  );
}

/* =========================================================
   HOME PAGE
   ========================================================= */
export default function Home() {
  const trendRef = useRef(null);
  const [slide, setSlide] = useState(0);
  const [animating, setAnimating] = useState(false);
  const [showVideoModal, setShowVideoModal] = useState(false);

  /* Auto-advance every 5 s */
  useEffect(() => {
    const timer = setInterval(
      () => goTo((slide + 1) % HERO_SLIDES.length),
      5000,
    );
    return () => clearInterval(timer);
  }, [slide]);

  function goTo(idx) {
    if (animating || idx === slide) return;
    setAnimating(true);
    setTimeout(() => {
      setSlide(idx);
      setAnimating(false);
    }, 400);
  }

  const scrollTrend = (dir) => {
    if (trendRef.current) {
      trendRef.current.scrollBy({
        left: dir === "next" ? 300 : -300,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="home-page" id="home">
      <Navbar />

      {/* ── HERO CAROUSEL ────────────────────────────── */}
      <section className="hero-section" id="home">
        {/* Slide backgrounds — all mounted, only active is visible */}
        {HERO_SLIDES.map((s, i) => (
          <div
            key={s.id}
            className={`hero-bg${i === slide ? " active" : ""}${animating && i === slide ? " fading" : ""}`}
          >
            <img src={s.img} alt="" className="hero-bg-img" />
            <div className="hero-overlay" />
          </div>
        ))}

        {/* Prev / Next arrows */}
        <button
          className="hero-arrow hero-arrow-prev"
          onClick={() =>
            goTo((slide - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
          }
          aria-label="Previous slide"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
          >
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>
        <button
          className="hero-arrow hero-arrow-next"
          onClick={() => goTo((slide + 1) % HERO_SLIDES.length)}
          aria-label="Next slide"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
          >
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </button>

        {/* Content — fades with the slide */}
        <div className={`hero-content${animating ? " hero-content-fade" : ""}`}>
          <p className="eyebrow">{HERO_SLIDES[slide].eyebrow}</p>
          <h1 className="hero-title">{HERO_SLIDES[slide].title}</h1>
          <p className="hero-sub">
            {HERO_SLIDES[slide].sub.split("\n").map((line, i) => (
              <React.Fragment key={i}>
                {line}
                {i === 0 && <br />}
              </React.Fragment>
            ))}
          </p>
          <div className="hero-actions">
            <button className="btn primary" id="btn-explore" onClick={() => window.location.hash = "productions"}>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                width="15"
                height="15"
              >
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              Explore Productions
            </button>
            <button className="btn ghost" id="btn-showreel" onClick={() => setShowVideoModal(true)}>
              <span className="play-ring">
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  width="10"
                  height="10"
                >
                  <polygon points="5 3 19 12 5 21 5 3" />
                </svg>
              </span>
              Watch Showreel
            </button>
          </div>

          {/* Dot indicators */}
          <div className="hero-dots">
            {HERO_SLIDES.map((_, i) => (
              <button
                key={i}
                className={`dot${i === slide ? " active" : ""}`}
                onClick={() => goTo(i)}
                aria-label={`Slide ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURED PRODUCTIONS ─────────────────────── */}
      <section className="section featured-section" id="productions">
        <SectionHeading>Featured Productions</SectionHeading>
        <div className="feat-grid">
          {FEATURED.map((f) => (
            <article className="feat-card" key={f.id}>
              <div className="feat-thumb">
                <img src={f.img} alt={f.title} loading="lazy" />
                <div className="feat-overlay">
                  <PlayBtn />
                </div>
              </div>
              <h3 className="feat-title">{f.title}</h3>
              <p className="feat-meta">{f.genre}</p>
              <p className="feat-year">{f.year}</p>
            </article>
          ))}
        </div>
        <div className="centered">
          <button
            className="btn outline"
            id="btn-view-all"
            onClick={() => (window.location.hash = "productions")}
          >
            View All Productions
          </button>
        </div>
      </section>

      {/* ── LATEST + UPCOMING ────────────────────────── */}
      <section className="section two-col-section">
        {/* Latest */}
        <div className="two-col-block">
          <div className="two-col-head">
            <h2 className="two-col-title">Latest Releases</h2>
            <div className="two-col-arrows">
              <Arrow dir="prev" onClick={() => {}} />
              <Arrow dir="next" onClick={() => {}} />
            </div>
          </div>
          <div className="release-list">
            {LATEST.map((r) => (
              <article className="release-card" key={r.id}>
                <div className="release-thumb">
                  <img src={r.img} alt={r.title} loading="lazy" />
                  <span className={`badge badge-${r.badge.toLowerCase()}`}>
                    {r.badge}
                  </span>
                  <div className="release-overlay">
                    <PlayBtn />
                  </div>
                </div>
                <h3 className="release-title">{r.title}</h3>
                <p className="release-meta">{r.genre}</p>
                <p className="release-year">{r.year}</p>
              </article>
            ))}
          </div>
        </div>

        {/* Upcoming */}
        <div className="two-col-block">
          <div className="two-col-head">
            <h2 className="two-col-title">Upcoming Movies</h2>
            <div className="two-col-arrows">
              <Arrow dir="prev" onClick={() => {}} />
              <Arrow dir="next" onClick={() => {}} />
            </div>
          </div>
          <div className="release-list">
            {UPCOMING.map((u) => (
              <article className="release-card" key={u.id}>
                <div className="release-thumb">
                  <img src={u.img} alt={u.title} loading="lazy" />
                  <span className="badge badge-coming">COMING SOON</span>
                  <div className="release-overlay">
                    <span className="coming-date">{u.date}</span>
                  </div>
                </div>
                <h3 className="release-title">{u.title}</h3>
                <p className="release-meta">{u.genre}</p>
                <p className="release-year">{u.date}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── TRENDING NOW ─────────────────────────────── */}
      <section className="section trending-section">
        <div className="trending-head">
          <SectionHeading>Trending Now</SectionHeading>
          <div className="trend-arrows">
            <Arrow dir="prev" onClick={() => scrollTrend("prev")} />
            <Arrow dir="next" onClick={() => scrollTrend("next")} />
          </div>
        </div>
        <div className="trend-scroll" ref={trendRef}>
          {TRENDING.map((t) => (
            <article className="trend-card" key={t.id}>
              <div className="trend-thumb">
                <img src={t.img} alt={t.title} loading="lazy" />
                <div className="trend-overlay">
                  <PlayBtn />
                </div>
              </div>
              <h3 className="trend-title">{t.title}</h3>
              <p className="trend-sub">{t.sub}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ── ABOUT + SERVICES ─────────────────────────── */}
      <section className="section about-services-section" id="about">
        <div className="about-block">
          <h2 className="about-title">ABOUT JACKPOTTAKIES</h2>
          <p className="about-text">
            JackpotTakies is a passionate film production house dedicated to
            crafting meaningful stories that connect with audiences
            worldwide. We believe in creativity, innovation and cinematic
            excellence.
          </p>
          <div className="about-stats-mini">
            <div className="mini-stat">
              <span>10+</span>
              <small>Years<br/>Experience</small>
            </div>
            <div className="mini-stat">
              <span>50+</span>
              <small>Projects<br/>Completed</small>
            </div>
            <div className="mini-stat">
              <span>25+</span>
              <small>Awards<br/>Won</small>
            </div>
            <div className="mini-stat">
              <span>100+</span>
              <small>Happy<br/>Clients</small>
            </div>
          </div>
          <button
            className="btn ghost small"
            id="btn-about"
            onClick={() => (window.location.hash = "about")}
          >
            READ MORE ABOUT US
          </button>
        </div>

        <div className="services-block" id="services">
          <h2 className="services-title">OUR SERVICES</h2>
          <div className="services-grid services-tiles">
            {SERVICES.map((s) => (
              <div className="service-item" key={s.label}>
                <span className="service-icon">{s.icon}</span>
                <span className="service-label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── GALLERY PREVIEW ──────────────────────────── */}
      <section className="section gallery-section" id="gallery">
        <SectionHeading>Gallery Preview</SectionHeading>
        <div className="gallery-grid">
          {GALLERY.map((img, i) => (
            <div className="gallery-item" key={i}>
              <img src={img} alt={`Gallery ${i + 1}`} loading="lazy" />
              <div className="gallery-overlay">
                <PlayBtn />
              </div>
            </div>
          ))}
        </div>
        <div className="centered" style={{ marginTop: "28px" }}>
          <button
            className="btn outline"
            id="btn-gallery"
            onClick={() => (window.location.hash = "gallery")}
          >
            View Full Gallery
          </button>
        </div>
      </section>

      {/* ── STATS ────────────────────────────────────── */}
      <section className="stats-section">
        <div className="stats-inner">
          {STATS.map((s) => (
            <div className="stat-item" key={s.label}>
              <span className="stat-icon">{s.icon}</span>
              <span className="stat-num">{s.num}</span>
              <span className="stat-label">{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────── */}
      <section className="cta-section">
        <div className="cta-bg">
          <img src="https://picsum.photos/seed/cta88/1400/500" alt="" />
          <div className="cta-overlay" />
        </div>
        <div className="cta-content">
          <div className="cta-reel-icon">🎞️</div>
          <h2 className="cta-title">HAVE A STORY IN MIND?</h2>
          <p className="cta-sub">
            Let's bring your vision to life with creativity and passion.
          </p>
          <button 
            className="btn primary large" 
            id="btn-contact"
            onClick={() => window.location.hash = "contact"}
          >
            Contact Us 
          </button>
        </div>
      </section>

      {/* ── FOOTER ───────────────────────────────────── */}
      <Footer />

      {/* ── VIDEO MODAL ──────────────────────────────── */}
      {showVideoModal && (
        <div 
          className="video-modal-overlay" 
          style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(0,0,0,0.85)', zIndex: 9999, display: 'flex', justifyContent: 'center', alignItems: 'center' }} 
          onClick={() => setShowVideoModal(false)}
        >
          <div 
            className="video-modal-content" 
            style={{ position: 'relative', width: '90%', maxWidth: '1000px', aspectRatio: '16/9' }}
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              className="video-modal-close" 
              style={{ position: 'absolute', top: '-40px', right: '0', background: 'none', border: 'none', color: '#fff', fontSize: '36px', cursor: 'pointer', lineHeight: 1 }} 
              onClick={() => setShowVideoModal(false)}
              aria-label="Close video modal"
            >
              &times;
            </button>
            <iframe 
              width="100%" 
              height="100%" 
              src="https://www.youtube.com/embed/LXb3EKWsInQ?autoplay=1" 
              title="YouTube video player" 
              frameBorder="0" 
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
              allowFullScreen 
              style={{ borderRadius: '8px', boxShadow: '0 10px 30px rgba(0,0,0,0.5)' }}
            ></iframe>
          </div>
        </div>
      )}
    </div>
  );
}
