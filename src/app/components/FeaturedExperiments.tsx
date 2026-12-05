
import Image from "next/image";
import Link from "next/link";
import "./FeaturedExperiments.scss";

import E1 from "../assets/experiment/e1.jpg";
import E2 from "../assets/experiment/e2.jpg";
import E3 from "../assets/experiment/e3.jpg";
import E4 from "../assets/experiment/e4.jpg";

const experiments = [
  {
    id: "pendulum",
    title: "Simple Pendulum",
    category: "Mechanical",
    level: "Beginner",
    description:
      "Study the motion of a pendulum and analyze the time period with different parameters.",
    image: E1,
    href: "/experiments/simple-pendulum",
  },
  {
    id: "circuit",
    title: "DC Circuit Analysis",
    category: "Electrical",
    level: "Intermediate",
    description:
      "Build and analyze DC circuits using Ohm's law and Kirchhoff's rules.",
    image: E2,
    href: "/experiments/dc-circuit-analysis",
  },
  {
    id: "projectile",
    title: "Projectile Motion",
    category: "Physics",
    level: "Beginner",
    description:
      "Analyze the trajectory of a projectile with different initial conditions.",
    image: E3,
    href: "/experiments/projectile-motion",
  },
  {
    id: "pid",
    title: "PID Controller",
    category: "Control",
    level: "Advanced",
    description:
      "Design and test a PID controller and observe system response.",
    image: E4,
    href: "/experiments/pid-controller",
  },
];

const FeaturedExperiments = () => {
  return (
    <section className="featured-experiments">
      <div className="featured-experiments__container">
        {/* SECTION HEADER */}
        <div className="featured-experiments__header">
          <div>
            <h2>Featured Experiments</h2>
            <p>
              Try popular and interactive experiments from different subjects.
            </p>
          </div>

          <Link
            href="/experiments"
            className="featured-experiments__view-all"
          >
            View All Experiments
            <i className="ri-arrow-right-line" />
          </Link>
        </div>

        {/* EXPERIMENT CARDS */}
        <div className="featured-experiments__grid">
          {experiments.map((experiment) => (
            <article
              className="experiment-card"
              key={experiment.id}
            >
              {/* IMAGE */}
              <Link
                href={experiment.href}
                className="experiment-card__image"
              >
                <Image
                  src={experiment.image}
                  alt={experiment.title}
                  fill
                  sizes="(max-width: 600px) 100vw, (max-width: 1100px) 50vw, 25vw"
                />
              </Link>

              {/* CONTENT */}
              <div className="experiment-card__content">
                <div className="experiment-card__badges">
                  <span className="experiment-card__category">
                    {experiment.category}
                  </span>

                  <span
                    className={`experiment-card__level experiment-card__level--${experiment.level.toLowerCase()}`}
                  >
                    {experiment.level}
                  </span>
                </div>

                <h3>{experiment.title}</h3>

                <p>{experiment.description}</p>

                {/* ACTION */}
                <Link
                  href={experiment.href}
                  className="experiment-card__button"
                >
                  Try Experiment
                  <i className="ri-arrow-right-line" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedExperiments;
