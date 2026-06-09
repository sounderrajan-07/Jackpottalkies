import React, { useState } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import "../style/Productions.css";

const PRODUCTIONS_DATA = {
  all: [
    {
      id: 1,
      title: "Beyond the Horizon",
      genre: "Adventure, Drama",
      year: "2024",
      img: "https://picsum.photos/seed/bh1/400/500",
    },
    {
      id: 2,
      title: "Shadow of Truth",
      genre: "Thriller, Mystery",
      year: "2025",
      img: "https://picsum.photos/seed/st2/400/500",
    },
    {
      id: 3,
      title: "The Last Chapter",
      genre: "Action, Drama",
      year: "2024",
      img: "https://picsum.photos/seed/lc3/400/500",
    },
    {
      id: 4,
      title: "Echoes of Time",
      genre: "Sci-Fi, Thriller",
      year: "2025",
      img: "https://picsum.photos/seed/et4/400/500",
    },
    {
      id: 5,
      title: "The Silent Promise",
      genre: "Romantic, Drama",
      year: "2024",
      img: "https://picsum.photos/seed/sp5/400/500",
    },
    {
      id: 6,
      title: "Broken Memories",
      genre: "Drama, Horror",
      year: "2024",
      img: "https://picsum.photos/seed/bm10/400/500",
    },
  ],
  movies: [
    {
      id: 1,
      title: "Beyond the Horizon",
      genre: "Adventure, Drama",
      year: "2024",
      img: "https://picsum.photos/seed/bh1/400/500",
    },
    {
      id: 2,
      title: "Shadow of Truth",
      genre: "Thriller, Mystery",
      year: "2025",
      img: "https://picsum.photos/seed/st2/400/500",
    },
    {
      id: 3,
      title: "The Last Chapter",
      genre: "Action, Drama",
      year: "2024",
      img: "https://picsum.photos/seed/lc3/400/500",
    },
  ],
  shortFilms: [
    {
      id: 4,
      title: "Echoes of Time",
      genre: "Sci-Fi, Thriller",
      year: "2025",
      img: "https://picsum.photos/seed/et4/400/500",
    },
    {
      id: 5,
      title: "The Silent Promise",
      genre: "Romantic, Drama",
      year: "2024",
      img: "https://picsum.photos/seed/sp5/400/500",
    },
    {
      id: 6,
      title: "Broken Memories",
      genre: "Drama, Horror",
      year: "2024",
      img: "https://picsum.photos/seed/bm10/400/500",
    },
  ],
  webSeries: [
    {
      id: 7,
      title: "Lost in the Silence",
      genre: "Thriller, Drama",
      year: "2025",
      img: "https://picsum.photos/seed/ls11/400/500",
    },
    {
      id: 8,
      title: "Behind the Lights",
      genre: "Drama",
      year: "2025",
      img: "https://picsum.photos/seed/bl12/400/500",
    },
  ],
};

export default function Productions() {
  const [activeTab, setActiveTab] = useState("all");

  const tabMap = {
    all: "all",
    movies: "movies",
    shortFilms: "shortFilms",
    webSeries: "webSeries",
  };

  const currentData =
    PRODUCTIONS_DATA[tabMap[activeTab]] || PRODUCTIONS_DATA.all;

  return (
    <div className="productions-page" id="productions">
      <Navbar />

      {/* Hero Section */}
      <section className="prod-hero">
        <div className="prod-hero-inner">
          {/* <p className="prod-eyebrow">Home / Productions</p> */}
          <h1>Productions</h1>
        </div>
      </section>

      {/* Tabs Section */}
      <section className="prod-section">
        <div className="prod-tabs">
          <button
            className={`tab-btn${activeTab === "all" ? " active" : ""}`}
            onClick={() => setActiveTab("all")}
          >
            All
          </button>
          <button
            className={`tab-btn${activeTab === "movies" ? " active" : ""}`}
            onClick={() => setActiveTab("movies")}
          >
            Movies
          </button>
          <button
            className={`tab-btn${activeTab === "shortFilms" ? " active" : ""}`}
            onClick={() => setActiveTab("shortFilms")}
          >
            Short Films
          </button>
          <button
            className={`tab-btn${activeTab === "webSeries" ? " active" : ""}`}
            onClick={() => setActiveTab("webSeries")}
          >
            Web Series
          </button>
        </div>

        {/* Productions Grid */}
        <div className="prod-grid">
          {currentData.map((prod) => (
            <article className="prod-card" key={prod.id}>
              <div className="prod-thumb">
                <img src={prod.img} alt={prod.title} loading="lazy" />
                <div className="prod-overlay">
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="prod-play"
                  >
                    <polygon points="5 3 19 12 5 21 5 3" />
                  </svg>
                </div>
              </div>
              <h3 className="prod-title">{prod.title}</h3>
              <p className="prod-genre">{prod.genre}</p>
              <p className="prod-year">{prod.year}</p>
            </article>
          ))}
        </div>
      </section>
      <Footer />
    </div>
  );
}
