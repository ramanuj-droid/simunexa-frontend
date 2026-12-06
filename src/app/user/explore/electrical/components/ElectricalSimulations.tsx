
import Link from "next/link";
import {
  CircuitBoard,
  Zap,
  Activity,
  Radio,
  ArrowRight,
  Play,
} from "lucide-react";

import "./ElectricalSimulations.scss";

const simulations = [
  {
    id: "dc-circuit",
    title: "DC Circuit Simulator",
    description:
      "Explore voltage, current, resistance and circuit behaviour using Ohm's law.",
    icon: CircuitBoard,
    theme: "blue",
    difficulty: "Beginner",
    href: "/user/explore/electrical/simulations/dc-circuit",
  },
  {
    id: "transformer",
    title: "Transformer Simulator",
    description:
      "Understand voltage transformation, turns ratio and transformer operation.",
    icon: Zap,
    theme: "orange",
    difficulty: "Intermediate",
    href: "/user/explore/electrical/simulations/transformer",
  },
  {
    id: "motor",
    title: "Electric Motor Simulator",
    description:
      "Explore motor speed, torque and the working principles of electric motors.",
    icon: Activity,
    theme: "green",
    difficulty: "Intermediate",
    href: "/user/explore/electrical/simulations/electric-motor",
  },
  {
    id: "ac-circuit",
    title: "AC Circuit Simulator",
    description:
      "Visualize AC waveforms, frequency, phase difference and impedance.",
    icon: Radio,
    theme: "purple",
    difficulty: "Beginner",
    href: "/user/explore/electrical/simulations/ac-circuit",
  },
];

export default function ElectricalSimulations() {
  return (
    <section className="electrical-simulations">
      <div className="electrical-simulations__header">
        <div>
          <span className="electrical-simulations__eyebrow">
            INTERACTIVE LEARNING
          </span>

          <h2>Featured Simulations</h2>

          <p>
            Understand electrical engineering concepts through interactive
            and visual simulations.
          </p>
        </div>

        <Link
          href="/user/explore/electrical/simulations"
          className="electrical-simulations__view-all"
        >
          View All Simulations
          <ArrowRight size={15} />
        </Link>
      </div>

      <div className="electrical-simulations__grid">
        {simulations.map((simulation, index) => {
          const Icon = simulation.icon;

          return (
            <article
              className="electrical-simulation-card"
              key={simulation.id}
            >
              <Link
                href={simulation.href}
                className={`electrical-simulation-card__visual electrical-simulation-card__visual--${simulation.theme}`}
                aria-label={`Open ${simulation.title}`}
              >
                <span className="electrical-simulation-card__number">
                  0{index + 1}
                </span>

                <div className="electrical-simulation-card__icon">
                  <Icon size={55} strokeWidth={1.5} />
                </div>

                <span className="electrical-simulation-card__play">
                  <Play size={17} fill="currentColor" />
                </span>
              </Link>

              <div className="electrical-simulation-card__content">
                <div className="electrical-simulation-card__meta">
                  <span>ELECTRICAL ENGINEERING</span>
                  <span
                    className={`electrical-simulation-card__difficulty electrical-simulation-card__difficulty--${simulation.difficulty.toLowerCase()}`}
                  >
                    {simulation.difficulty}
                  </span>
                </div>

                <h3>{simulation.title}</h3>

                <p>{simulation.description}</p>

                <Link
                  href={simulation.href}
                  className="electrical-simulation-card__action"
                >
                  Open Simulation
                  <ArrowRight size={15} />
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
