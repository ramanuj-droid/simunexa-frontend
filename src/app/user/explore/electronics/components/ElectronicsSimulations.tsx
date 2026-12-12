
import Link from "next/link";
import {
  CircuitBoard,
  Binary,
  Waves,
  Radio,
  ArrowRight,
  Play,
} from "lucide-react";

import "./ElectronicsSimulations.scss";

const simulations = [
  {
    id: "circuit-analysis",
    title: "Circuit Analysis Simulator",
    description:
      "Analyze voltage, current and resistance in electronic circuits using circuit laws.",
    icon: CircuitBoard,
    theme: "blue",
    difficulty: "Beginner",
    href: "/user/explore/electronics/simulations/circuit-analysis",
  },
  {
    id: "digital-logic",
    title: "Digital Logic Simulator",
    description:
      "Build logic circuits and explore AND, OR, NOT, NAND and other logic gates.",
    icon: Binary,
    theme: "purple",
    difficulty: "Beginner",
    href: "/user/explore/electronics/simulations/digital-logic",
  },
  {
    id: "signal-processing",
    title: "Signal Processing Simulator",
    description:
      "Visualize signals, waveforms, frequency and basic signal transformations.",
    icon: Waves,
    theme: "green",
    difficulty: "Intermediate",
    href: "/user/explore/electronics/simulations/signal-processing",
  },
  {
    id: "amplitude-modulation",
    title: "Communication System Simulator",
    description:
      "Explore amplitude modulation, carrier signals and communication waveforms.",
    icon: Radio,
    theme: "orange",
    difficulty: "Intermediate",
    href: "/user/explore/electronics/simulations/communication-system",
  },
];

export default function EceSimulations() {
  return (
    <section className="ece-simulations">
      <div className="ece-simulations__header">
        <div>
          <span className="ece-simulations__eyebrow">
            INTERACTIVE LEARNING
          </span>

          <h2>Featured Simulations</h2>

          <p>
            Understand electronics and communication concepts through
            interactive and visual simulations.
          </p>
        </div>

        <Link
          href="/user/explore/ece/simulations"
          className="ece-simulations__view-all"
        >
          View All Simulations
          <ArrowRight size={15} />
        </Link>
      </div>

      <div className="ece-simulations__grid">
        {simulations.map((simulation, index) => {
          const Icon = simulation.icon;

          return (
            <article className="ece-simulation-card" key={simulation.id}>
              <Link
                href={simulation.href}
                className={`ece-simulation-card__visual ece-simulation-card__visual--${simulation.theme}`}
                aria-label={`Open ${simulation.title}`}
              >
                <span className="ece-simulation-card__number">
                  0{index + 1}
                </span>

                <div className="ece-simulation-card__icon">
                  <Icon size={55} strokeWidth={1.5} />
                </div>

                <span className="ece-simulation-card__play">
                  <Play size={17} fill="currentColor" />
                </span>
              </Link>

              <div className="ece-simulation-card__content">
                <div className="ece-simulation-card__meta">
                  <span>ELECTRONICS & COMMUNICATION</span>

                  <span
                    className={`ece-simulation-card__difficulty ece-simulation-card__difficulty--${simulation.difficulty.toLowerCase()}`}
                  >
                    {simulation.difficulty}
                  </span>
                </div>

                <h3>{simulation.title}</h3>

                <p>{simulation.description}</p>

                <Link
                  href={simulation.href}
                  className="ece-simulation-card__action"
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
