
import Link from "next/link";
import {
  CircuitBoard,
  Zap,
  Activity,
  Gauge,
  ArrowRight,
  FlaskConical,
} from "lucide-react";

import "./ElectricalLabs.scss";

const laboratories = [
  {
    id: "ohms-law",
    title: "Ohm's Law Experiment",
    description:
      "Verify the relationship between voltage, current and resistance in an electrical circuit.",
    icon: CircuitBoard,
    theme: "blue",
    difficulty: "Beginner",
    href: "/user/explore/electrical/laboratories/ohms-law",
  },
  {
    id: "transformer-test",
    title: "Transformer Testing Lab",
    description:
      "Perform open-circuit and short-circuit tests to study transformer characteristics.",
    icon: Zap,
    theme: "orange",
    difficulty: "Intermediate",
    href: "/user/explore/electrical/laboratories/transformer-testing",
  },
  {
    id: "motor-characteristics",
    title: "DC Motor Characteristics",
    description:
      "Study speed, torque and efficiency characteristics of a DC motor.",
    icon: Activity,
    theme: "green",
    difficulty: "Intermediate",
    href: "/user/explore/electrical/laboratories/dc-motor-characteristics",
  },
  {
    id: "three-phase",
    title: "Three Phase Circuit Lab",
    description:
      "Explore star and delta connections, phase voltage and line current.",
    icon: Gauge,
    theme: "purple",
    difficulty: "Beginner",
    href: "/user/explore/electrical/laboratories/three-phase-circuit",
  },
];

export default function ElectricalLabs() {
  return (
    <section className="electrical-labs">
      <div className="electrical-labs__header">
        <div className="electrical-labs__heading">
          <div className="electrical-labs__heading-icon">
            <FlaskConical size={19} strokeWidth={2.3} />
          </div>

          <div>
            <h2>Virtual Laboratories</h2>
            <p>
              Perform electrical experiments and understand practical concepts.
            </p>
          </div>
        </div>

        <Link
          href="/user/explore/electrical/laboratories"
          className="electrical-labs__view-all"
        >
          View All Labs
          <ArrowRight size={15} />
        </Link>
      </div>

      <div className="electrical-labs__grid">
        {laboratories.map((lab, index) => {
          const Icon = lab.icon;

          return (
            <article className="electrical-lab-card" key={lab.id}>
              <Link
                href={lab.href}
                className={`electrical-lab-card__visual electrical-lab-card__visual--${lab.theme}`}
                aria-label={`Open ${lab.title}`}
              >
                <span className="electrical-lab-card__number">
                  0{index + 1}
                </span>

                <div className="electrical-lab-card__icon">
                  <Icon size={52} strokeWidth={1.5} />
                </div>

                <span className="electrical-lab-card__badge">
                  <FlaskConical size={12} />
                  Virtual Experiment
                </span>
              </Link>

              <div className="electrical-lab-card__content">
                <div className="electrical-lab-card__meta">
                  <span>ELECTRICAL LAB</span>

                  <span
                    className={`electrical-lab-card__difficulty electrical-lab-card__difficulty--${lab.difficulty.toLowerCase()}`}
                  >
                    {lab.difficulty}
                  </span>
                </div>

                <h3>{lab.title}</h3>

                <p>{lab.description}</p>

                <Link
                  href={lab.href}
                  className="electrical-lab-card__action"
                >
                  Start Experiment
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
