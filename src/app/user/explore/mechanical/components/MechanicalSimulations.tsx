import Link from "next/link";
import Image from "next/image";

import "./MechanicalSimulations.scss";

import exp1 from "../assets/experiments/exp1.jpg";
import exp2 from "../assets/experiments/exp2.jpg";
import exp3 from "../assets/experiments/exp3.jpg";
import exp4 from "../assets/experiments/exp4.jpg";

const simulations = [
  {
    id: "crank-slider",
    title: "Crank-Slider Mechanism",
    description: "Study displacement, velocity and acceleration of a slider-crank system.",
    image: exp1,
    difficulty: "Intermediate",
    href: "/user/explore/mechanical/simulations/crank-slider",
  },
  {
    id: "gear-train",
    title: "Gear Train Simulator",
    description: "Explore gear ratios, rotational speed, torque and direction.",
    image: exp2,
    difficulty: "Beginner",
    href: "/user/explore/mechanical/simulations/gear-train",
  },
  {
    id: "beam-deflection",
    title: "Beam Deflection",
    description: "Visualize beam deformation under different loading conditions.",
    image: exp3,
    difficulty: "Intermediate",
    href: "/user/explore/mechanical/simulations/beam-deflection",
  },
  {
    id: "stress-strain",
    title: "Stress and Strain",
    description: "Understand material behaviour under tensile and compressive loads.",
    image: exp4,
    difficulty: "Beginner",
    href: "/user/explore/mechanical/simulations/stress-strain",
  },
];

export default function MechanicalSimulations() {
  return (
    <section className="mechanical-simulations">
      <div className="mechanical-simulations__header">
        <div>
          <span className="mechanical-simulations__eyebrow">
            INTERACTIVE LEARNING
          </span>
          <h2>Featured Simulations</h2>

          <p>
            Understand mechanical engineering concepts through
            interactive and visual simulations.
          </p>
        </div>

        <Link
          href="/user/explore/mechanical/simulations"
          className="mechanical-simulations__view-all"
        >
          View All Simulations
          <span>→</span>
        </Link>
      </div>

      <div className="mechanical-simulations__grid">
        {simulations.map((simulation, index) => (
          <article
            className="mechanical-simulation-card"
            key={simulation.id}
          >
            <Link
              href={simulation.href}
              className="mechanical-simulation-card__image"
              aria-label={`Open ${simulation.title}`}
            >
              <Image
                src={simulation.image}
                alt={simulation.title}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                style={{ objectFit: "cover" }}
                priority={index === 0}
              />

              <span className="mechanical-simulation-card__number">
                0{index + 1}
              </span>

              <span className="mechanical-simulation-card__play">
                <svg viewBox="0 0 24 24" fill="none">
                  <path
                    d="M9 6L19 12L9 18V6Z"
                    fill="currentColor"
                  />
                </svg>
              </span>
            </Link>

            <div className="mechanical-simulation-card__content">
              <div className="mechanical-simulation-card__meta">
                <span>MECHANICAL ENGINEERING</span>
                <span>{simulation.difficulty}</span>
              </div>

              <h3>{simulation.title}</h3>

              <p>{simulation.description}</p>

              <Link
                href={simulation.href}
                className="mechanical-simulation-card__action"
              >
                Open Simulation
                <span>→</span>
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}