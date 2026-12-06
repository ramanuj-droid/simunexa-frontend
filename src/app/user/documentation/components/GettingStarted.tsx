
import {
  Rocket,
  ArrowRight,
  Play,
  BookOpen,
} from "lucide-react";

import "./GettingStarted.scss";

export default function GettingStarted() {
  return (
    <section className="getting-started">
      <div className="getting-started__content">
        <div className="getting-started__heading">
          <Rocket size={27} />
          <h2>Getting Started</h2>
        </div>

        <p className="getting-started__description">
          New to SimuNexa? Learn the basics and get up
          and running in minutes.
        </p>

        <div className="getting-started__illustration">
          <div className="getting-started__book">
            <BookOpen size={76} strokeWidth={1.5} />
          </div>

          <div className="getting-started__book-lines">
            <span></span>
            <span></span>
            <span></span>
          </div>

          <div className="getting-started__base"></div>
        </div>

        <div className="getting-started__actions">
          <button
            type="button"
            className="getting-started__start-btn"
          >
            Start Guide
            <ArrowRight size={20} />
          </button>

          <button
            type="button"
            className="getting-started__watch-btn"
          >
            <Play size={18} />
            Watch Overview
          </button>
        </div>
      </div>
    </section>
  );
}
