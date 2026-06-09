import React, { useEffect} from 'react';
// import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import '../style/Team.css';

const FOUNDER = {
  name: "SOUNDAR RAJAN",
  role: "Founder & Creative Director",
  desc: "A passionate filmmaker with over 12 years of experience in the film industry. He believes in crafting stories that connect hearts and leave a lasting impact.",
  stats: [
    { value: "12+", label: "Years Experience" },
    { value: "25+", label: "Projects" },
    { value: "10+", label: "Awards" },
    { value: "100+", label: "Happy Clients" },
  ],
  img: "https://picsum.photos/seed/founder/400/500",
  socials: { facebook: "#!", instagram: "#!", linkedin: "#!" }
};

const TEAM_MEMBERS = [
  { name: "ARUN PRASAD", role: "Film Director", desc: "Visual storyteller with an eye for detail and emotion.", img: "https://picsum.photos/seed/t1/300/400" },
  { name: "MEGHA VARSHA", role: "Producer", desc: "Turning ideas into reality with creativity and perfect planning.", img: "https://picsum.photos/seed/t2/300/400" },
  { name: "KARTHIK RAJ", role: "Cinematographer", desc: "Capturing moments that speak beyond words.", img: "https://picsum.photos/seed/t3/300/400" },
  { name: "VIGNESH K", role: "Editor", desc: "Bringing stories to life through perfect cuts.", img: "https://picsum.photos/seed/t4/300/400" },
  { name: "VIKRAM", role: "VFX Supervisor", desc: "Creating visual magic with imagination.", img: "https://picsum.photos/seed/t5/300/400" },
  { name: "NIVETHA", role: "Script Writer", desc: "Words that create emotions and memories.", img: "https://picsum.photos/seed/t6/300/400" },
  { name: "SATHISH", role: "Sound Designer", desc: "Bringing stories to life with the perfect sound.", img: "https://picsum.photos/seed/t7/300/400" },
  { name: "PRIYA SHREE", role: "Art Director", desc: "Designing the world of every story.", img: "https://picsum.photos/seed/t8/300/400" },
  { name: "MANOJ KUMAR", role: "Marketing Head", desc: "Connecting stories with the right audience.", img: "https://picsum.photos/seed/t9/300/400" },
  { name: "DEEPAK", role: "Still Photographer", desc: "Capturing the moments behind the magic.", img: "https://picsum.photos/seed/t10/300/400" },
];

export default function Team() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
 const navigate = useNavigate();
  const SocialIcons = () => (
    <>
      <a href="#!" className="t-soc-icon"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/></svg></a>
      <a href="#!" className="t-soc-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg></a>
      <a href="#!" className="t-soc-icon"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg></a>
    </>
  );

  return (
    <div className="team-page">
      <Navbar />

      <section className="team-hero">
        <div className="team-hero-bg">
          <img src="https://picsum.photos/seed/team-hero/1920/600" alt="Team Background" />
          <div className="team-hero-overlay"></div>
        </div>
        <div className="team-hero-content">
          <h1 className="team-title-main">OUR CREATIVE <span>TEAM</span></h1>
          <div className="team-hero-divider">
            <span className="line"></span>
            <span className="icon">🎬</span>
            <span className="line"></span>
          </div>
          <p className="team-hero-sub">
            Meet the passionate storytellers, creators and visionaries<br/>
            behind JackpotTakies.
          </p>
        </div>
      </section>

      <section className="founder-section">
        <h3 className="section-subtitle">
          <span className="line"></span> FOUNDER & CREATIVE DIRECTOR <span className="line"></span>
        </h3>
        <div className="founder-card">
          <div className="founder-img">
            <img src={FOUNDER.img} alt={FOUNDER.name} loading="lazy" />
          </div>
          <div className="founder-info">
            <h2>{FOUNDER.name}</h2>
            <h4>{FOUNDER.role}</h4>
            <p>{FOUNDER.desc}</p>
            <div className="founder-stats">
              {FOUNDER.stats.map(s => (
                <div className="f-stat" key={s.label}>
                  <span>{s.value}</span>
                  <small>{s.label.replace(' ', '\n')}</small>
                </div>
              ))}
            </div>
            <div className="founder-socials">
              <SocialIcons />
            </div>
          </div>
        </div>
      </section>

      <section className="core-team-section">
        <h3 className="section-subtitle">
          <span className="line"></span> OUR CORE TEAM <span className="line"></span>
        </h3>
        <div className="team-grid">
          {TEAM_MEMBERS.map(m => (
            <div className="team-member-card" key={m.name}>
              <div className="member-img">
                <img src={m.img} alt={m.name} loading="lazy" />
              </div>
              <div className="member-info">
                <h4>{m.name}</h4>
                <h5>{m.role}</h5>
                <p>{m.desc}</p>
                <div className="member-socials">
                  <SocialIcons />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="team-banner">
        <div className="team-banner-bg">
          <img src="https://picsum.photos/seed/team-banner/1920/400" alt="Team Banner" />
          <div className="team-banner-overlay"></div>
        </div>
        <div className="team-banner-content">
          <div className="banner-icon">🎬</div>
          <div className="banner-text">
            <h2>TOGETHER WE CREATE STORIES<br/>THAT <span>INSPIRE MILLIONS</span></h2>
            <p>Passion. Creativity. Dedication.</p>
          </div>
        </div>
      </section>

      <section className="team-stats-banner">
        <div className="ts-stat">
          <span className="ts-icon">🎬</span>
          <div className="ts-text">
            <span>20+</span>
            <small>Projects Completed</small>
          </div>
        </div>
        <div className="ts-stat">
          <span className="ts-icon">🏆</span>
          <div className="ts-text">
            <span>10+</span>
            <small>Awards Won</small>
          </div>
        </div>
        <div className="ts-stat">
          <span className="ts-icon">👥</span>
          <div className="ts-text">
            <span>50+</span>
            <small>Team Members</small>
          </div>
        </div>
        <div className="ts-stat">
          <span className="ts-icon">⭐</span>
          <div className="ts-text">
            <span>100+</span>
            <small>Happy Clients</small>
          </div>
        </div>
      </section>

      <section className="team-cta">
        <div className="t-cta-left">
          <span className="t-cta-icon">✈️</span>
          <div>
            <h2>WANT TO WORK WITH OUR TEAM?</h2>
            <p>We're always excited to collaborate on amazing projects.</p>
          </div>
        </div>
        <button className="btn-join" onClick={() => navigate("/Contact")}>JOIN OUR TEAM <span>›</span></button>
      </section>

      <Footer />
    </div>
  );
}
