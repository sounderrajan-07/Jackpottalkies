import React from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import "../style/Gallery.css";

const TAB_ITEMS = ["All", "Behind the Scenes", "Events", "Photoshoots"];
const IMAGES = [
  "https://picsum.photos/seed/gallery1/600/420",
  "https://picsum.photos/seed/gallery2/600/420",
  "https://picsum.photos/seed/gallery3/600/420",
  "https://picsum.photos/seed/gallery4/600/420",
  "https://picsum.photos/seed/gallery5/600/420",
  "https://picsum.photos/seed/gallery6/600/420",
];

export default function Gallery() {
  return (
    <div className="gallery-page" id="gallery-page">
      <Navbar />

      <section className="gallery-hero">
        <div className="gallery-hero-copy">
          {/* <p className="gallery-path">Home / Gallery</p> */}
          <h1>Gallery</h1>
        </div>
      </section>

      <section className="gallery-tabs-section">
        <div className="gallery-tabs">
          {TAB_ITEMS.map((tab) => (
            <button
              key={tab}
              className={tab === "All" ? "gallery-tab active" : "gallery-tab"}
            >
              {tab}
            </button>
          ))}
        </div>
      </section>

      <section className="gallery-list-section">
        <div className="gallery-list-grid">
          {IMAGES.map((src, index) => (
            <article className="gallery-card" key={index}>
              <div className="gallery-card-thumb">
                <img
                  src={src}
                  alt={`Gallery still ${index + 1}`}
                  loading="lazy"
                />
                <div className="gallery-card-overlay">
                  <span className="gallery-play-icon">▶</span>
                </div>
              </div>
              <div className="gallery-card-caption">
                <span>Production Set</span>
              </div>
            </article>
          ))}
        </div>
      </section>
      <Footer />
    </div>
  );
}
