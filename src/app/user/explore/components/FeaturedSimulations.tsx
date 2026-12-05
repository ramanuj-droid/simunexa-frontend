
import Link from "next/link";
import "./FeaturedSimulations.scss";

const simulations = [
  {
    id: "crank-slider",
    title: "Crank-Slider Mechanism",
    branch: "Mechanical Engineering",
    description:
      "Explore the relationship between crank rotation, connecting rod motion and slider displacement.",
    image: "/images/simulations/crank-slider.png",
    difficulty: "Intermediate",
    duration: "10–15 min",
    href: "/user/simulations/crank-slider",
    color: "blue",
    number: "01",
  },
  {
    id: "dc-circuit",
    title: "DC Circuit Analysis",
    branch: "Electrical Engineering",
    description:
      "Understand voltage, current and resistance through an interactive electrical circuit.",
    image: "/images/simulations/dc-circuit.png",
    difficulty: "Beginner",
    duration: "8–12 min",
    href: "/user/simulations/dc-circuit",
    color: "orange",
    number: "02",
  },
  {
    id: "beam-deflection",
    title: "Beam Deflection Analysis",
    branch: "Civil Engineering",
    description:
      "Visualize how loads and support conditions affect beam deflection and bending.",
    image: "/images/simulations/beam-deflection.png",
    difficulty: "Intermediate",
    duration: "12–18 min",
    href: "/user/simulations/beam-deflection",
    color: "green",
    number: "03",
  },
];

export default function FeaturedSimulations() {
  return (
    <section className="featured-simulations">
      <div className="featured-simulations__header">
        <div>
          <span className="featured-simulations__eyebrow">
            LEARN BY EXPERIMENTING
          </span>

          <h2>Featured Simulations</h2>

          <p>
            Explore engineering concepts through interactive
            experiments and visual simulations.
          </p>
        </div>

        <Link
          href="/user/simulations"
          className="featured-simulations__view-all"
        >
          View All Simulations
          <span aria-hidden="true">→</span>
        </Link>
      </div>

      <div className="featured-simulations__grid">
        {simulations.map((simulation) => (
          <article
            className={`simulation-card simulation-card--${simulation.color}`}
            key={simulation.id}
          >
            <Link
              href={simulation.href}
              className="simulation-card__image-link"
              aria-label={`Open ${simulation.title}`}
            >
              <div className="simulation-card__image">
                <img
                  src={simulation.image}
                  alt={simulation.title}
                  loading="lazy"
                />

                <span className="simulation-card__number">
                  {simulation.number}
                </span>

                <span className="simulation-card__play">
                  <svg viewBox="0 0 24 24" fill="none">
                    <path
                      d="m9 6 10 6-10 6V6Z"
                      fill="currentColor"
                    />
                  </svg>
                </span>
              </div>
            </Link>

            <div className="simulation-card__body">
              <span className="simulation-card__branch">
                {simulation.branch}
              </span>

              <h3>{simulation.title}</h3>

              <p>{simulation.description}</p>

              <div className="simulation-card__details">
                <span>
                  <svg viewBox="0 0 24 24" fill="none">
                    <path
                      d="M12 3 14 9l6 3-6 2-2 7-2-7-6-2 6-3 2-6Z"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinejoin="round"
                    />
                  </svg>
                  {simulation.difficulty}
                </span>

                <span>
                  <svg viewBox="0 0 24 24" fill="none">
                    <circle
                      cx="12"
                      cy="12"
                      r="9"
                      stroke="currentColor"
                      strokeWidth="1.6"
                    />
                    <path
                      d="M12 7v5l3 2"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                    />
                  </svg>
                  {simulation.duration}
                </span>
              </div>

              <Link
                href={simulation.href}
                className="simulation-card__action"
              >
                Explore Simulation
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
