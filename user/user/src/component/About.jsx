import React from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import "../style/About.css";
import aboutImg from "../assets/hero2.png";

export default function About() {
  

  return (
    <div className="about-page" id="about">
      <Navbar />

      <section className="about-hero">
        <div className="about-hero-copy">
          {/* <p className="eyebrow">About Us</p> */}
          <h1>
            We craft cinematic experiences that stay with audiences forever.
          </h1>
          <p className="about-lead">
            JackpotTakies is a premium film production house focused on
            storytelling, innovation and cinematic excellence. We build powerful
            worlds, unforgettable characters and award-worthy productions.
          </p>
          <div className="about-actions">
            <button className="btn primary">Learn Our Story</button>
            <button className="btn ghost" onClick={() => (window.location.hash = "contact")}>Contact Us</button>
          </div>
        </div>

        <div className="about-hero-media">
          <div className="about-hero-frame">
            <img src={aboutImg} alt="Film set" />
          </div>
        </div>
      </section>

      <section className="about-grid">
        <article className="about-block">
          <h3>Our Story</h3>
          <p>
            Founded with a passion for storytelling, JackpotTakies creates
            cinematic experiences that entertain, inspire and remain
            unforgettable.
          </p>
        </article>
        <article className="about-block">
          <h3>Our Mission</h3>
          <p>
            To craft meaningful and impactful stories that connect with
            audiences worldwide through creativity, innovation and film craft.
          </p>
        </article>
        <article className="about-block">
          <h3>Our Vision</h3>
          <p>
            To be a global leader in the entertainment industry known for
            creativity, innovation and extraordinary storytelling.
          </p>
        </article>
      </section>

      <section className="about-stats">
        <div className="stat-card">
          <span>10+</span>
          <p>Years Experience</p>
        </div>
        <div className="stat-card">
          <span>50+</span>
          <p>Projects Completed</p>
        </div>
        <div className="stat-card">
          <span>25+</span>
          <p>Awards Won</p>
        </div>
        <div className="stat-card">
          <span>100+</span>
          <p>Happy Clients</p>
        </div>
      </section>

      <section className="about-values">
        <div className="value-card">
          <h4>Creative Direction</h4>
          <p>
            We blend art and strategy to produce visuals that feel cinematic and
            emotionally rich.
          </p>
        </div>
        <div className="value-card">
          <h4>Production Quality</h4>
          <p>
            Every production is delivered with polish, premium production values
            and attention to detail.
          </p>
        </div>
        <div className="value-card">
          <h4>Audience Impact</h4>
          <p>
            We design stories that resonate and create memorable audience
            experiences.
          </p>
        </div>
      </section>
      <Footer />
    </div>
  );
}
