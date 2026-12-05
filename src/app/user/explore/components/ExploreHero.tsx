"use client";

import { useState } from "react";
import "./ExploreHero.scss";

export default function ExploreHero() {

  const [search, setSearch] = useState("");
  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!search.trim()) return;

    // Search integration will be added later.
    console.log("Explore search:", search);
  };

  return (
    <section className="explore-hero">
      <div className="explore-hero__content">
        <div className="explore-hero__eyebrow">
          <span className="explore-hero__eyebrow-line" />
          <span>SIMUNEXA ENGINEERING HUB</span>
        </div>

        <h1>
          Explore the World of
          <span> Engineering</span>
        </h1>

        <p className="explore-hero__description">
          Discover engineering concepts, explore interactive simulations,
          and develop practical skills through virtual experiments and
          hands-on learning.
        </p>

        <form className="explore-hero__search" onSubmit={handleSearch}>
          <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <circle
              cx="11"
              cy="11"
              r="7"
              stroke="currentColor"
              strokeWidth="1.8"
            />
            <path
              d="m16 16 4 4"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>

          <input
            type="text"
            placeholder="Search branches, subjects, simulations..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Search engineering content"
          />

          <button type="submit">
            Explore
            <span aria-hidden="true">→</span>
          </button>
        </form>

        <div className="explore-hero__highlights">
          <span>
            <i />
            Interactive Learning
          </span>
          <span>
            <i />
            Virtual Experiments
          </span>
          <span>
            <i />
            Engineering Simulations
          </span>
        </div>
      </div>

      <div className="explore-hero__visual">
        <div className="explore-hero__visual-glow" />

        <div className="explore-hero__visual-grid" />

        <div className="explore-hero__visual-image">
          <div className="explore-hero__visual-label">
            <span>ENGINEERING</span>
            <strong>01 / EXPLORE</strong>
          </div>
        </div>

        <div className="explore-hero__floating-card">
          <div className="explore-hero__floating-icon">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M12 3v3m0 12v3M3 12h3m12 0h3M5.64 5.64l2.12 2.12m8.48 8.48 2.12 2.12m0-12.72-2.12 2.12m-8.48 8.48-2.12 2.12"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
              />
              <circle cx="12" cy="12" r="4"
                stroke="currentColor"
                strokeWidth="1.7"
              />
            </svg>
          </div>

          <div>
            <strong>Learn by Doing</strong>
            <span>Understand through experiments</span>
          </div>
        </div>
      </div>
    </section>
  );
}