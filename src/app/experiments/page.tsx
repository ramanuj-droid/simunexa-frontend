
import Link from "next/link";
import {
  Cpu,
  Zap,
  Settings,
  Code2,
  FlaskConical,
  ArrowRight,
  CheckCircle2,
  CircuitBoard,
  Activity,
  Atom,
  Cog,
} from "lucide-react";

import Header from "../components/Header";
import Footer from "../components/Footer";

import "./exp.scss";

const branches = [
  {
    name: "ECE",
    description: "Experiments",
    icon: Cpu,
    href: "/experiment?branch=ece",
  },
  {
    name: "Electrical",
    description: "Experiments",
    icon: Zap,
    href: "/experiment?branch=electrical",
  },
  {
    name: "Mechanical",
    description: "Experiments",
    icon: Settings,
    href: "/experiment?branch=mechanical",
  },
  {
    name: "CSE",
    description: "Experiments",
    icon: Code2,
    href: "/experiment?branch=cse",
  },
  {
    name: "Physics",
    description: "Experiments",
    icon: FlaskConical,
    href: "/experiment?branch=physics",
  },
];

const experiments = [
  {
    title: "Ohm's Law Experiment",
    branch: "Electrical",
    subject: "DC Circuits",
    level: "Beginner",
    description:
      "Verify Ohm's Law and study the relationship between voltage, current, and resistance.",
    slug: "ohms-law",
    visual: "circuit",
    icon: CircuitBoard,
  },
  {
    title: "Logic Gates Experiment",
    branch: "ECE",
    subject: "Digital Electronics",
    level: "Intermediate",
    description:
      "Study the operation and truth tables of basic logic gates (AND, OR, NOT, NAND, NOR, XOR).",
    slug: "logic-gates",
    visual: "logic",
    icon: Code2,
  },
  {
    title: "Simple Pendulum Experiment",
    branch: "Physics",
    subject: "Mechanics",
    level: "Beginner",
    description:
      "Determine the time period and study the effect of length on the oscillation of a simple pendulum.",
    slug: "simple-pendulum",
    visual: "pendulum",
    icon: Activity,
  },
  {
    title: "DC Motor Experiment",
    branch: "Electrical",
    subject: "Machines",
    level: "Intermediate",
    description:
      "Study the working principle and characteristics of a DC motor.",
    slug: "dc-motor",
    visual: "motor",
    icon: Cog,
  },
];

const learningPoints = [
  "Experiment Objective",
  "Theory & Principles",
  "Procedure & Setup",
  "Observations & Results",
  "Conclusion & Applications",
];

export default function ExperimentPage() {
  return (
    <>
      <Header />

      <main className="experiment-page">
        {/* Page Introduction */}
        <section className="experiment-intro">
          <span className="experiment-intro__badge">
            ENGINEERING EXPERIMENTS
          </span>

          <h1>
            Explore Engineering <span>Experiments</span>
          </h1>

          <p>
            A collection of virtual and interactive experiments to help
            you learn practical concepts, understand theory, and gain
            hands-on experience across multiple engineering branches.
          </p>
        </section>

        {/* Branch Categories */}
        <section className="experiment-container experiment-branches">
          <div className="experiment-section-heading">
            <div>
              <span className="experiment-heading-line" />
              <h2>Browse Experiments by Branch</h2>
            </div>

            <p>Explore experiments from different engineering disciplines.</p>
          </div>

          <div className="experiment-branch-grid">
            {branches.map((branch) => {
              const Icon = branch.icon;

              return (
                <Link
                  href={branch.href}
                  className="experiment-branch-card"
                  key={branch.name}
                >
                  <div className="experiment-branch-card__icon">
                    <Icon size={34} />
                  </div>

                  <div className="experiment-branch-card__text">
                    <strong>{branch.name}</strong>
                    <span>{branch.description}</span>
                  </div>

                  <ArrowRight
                    size={19}
                    className="experiment-branch-card__arrow"
                  />
                </Link>
              );
            })}
          </div>
        </section>

        {/* Popular Experiments */}
        <section className="experiment-container experiment-popular">
          <div className="experiment-section-heading">
            <div>
              <span className="experiment-heading-line" />
              <h2>Popular Experiments</h2>
            </div>

            <Link
              href="/experiment/all"
              className="experiment-view-all"
            >
              View All Experiments <ArrowRight size={18} />
            </Link>
          </div>

          <div className="experiment-card-grid">
            {experiments.map((experiment) => {
              const Icon = experiment.icon;

              return (
                <article
                  className="experiment-card"
                  key={experiment.slug}
                >
                  <div
                    className={`experiment-card__visual experiment-card__visual--${experiment.visual}`}
                  >
                    <span
                      className={`experiment-level experiment-level--${experiment.level.toLowerCase()}`}
                    >
                      {experiment.level}
                    </span>

                    {experiment.visual === "circuit" && (
                      <div className="experiment-art experiment-art--circuit">
                        <div className="circuit-wire circuit-wire--left" />
                        <div className="circuit-resistor">
                          <span />
                          <span />
                          <span />
                          <span />
                        </div>
                        <div className="circuit-wire circuit-wire--right" />
                        <div className="circuit-node circuit-node--left" />
                        <div className="circuit-node circuit-node--right" />
                      </div>
                    )}

                    {experiment.visual === "logic" && (
                      <div className="experiment-art experiment-art--logic">
                        <span className="logic-input">A</span>
                        <span className="logic-input logic-input--second">B</span>
                        <div className="logic-gate">AND</div>
                        <div className="logic-output" />
                        <span className="logic-result">Y</span>
                      </div>
                    )}

                    {experiment.visual === "pendulum" && (
                      <div className="experiment-art experiment-art--pendulum">
                        <div className="pendulum-support" />
                        <div className="pendulum-string" />
                        <div className="pendulum-ball" />
                      </div>
                    )}

                    {experiment.visual === "motor" && (
                      <div className="experiment-art experiment-art--motor">
                        <div className="motor-shaft" />
                        <div className="motor-body">
                          <span />
                          <span />
                          <span />
                        </div>
                      </div>
                    )}

                    <div className="experiment-card__visual-icon">
                      <Icon size={19} />
                    </div>
                  </div>

                  <div className="experiment-card__content">
                    <h3>{experiment.title}</h3>

                    <div className="experiment-card__meta">
                      <span>{experiment.branch}</span>
                      <i />
                      <span>{experiment.subject}</span>
                    </div>

                    <p>{experiment.description}</p>

                    <Link
                      href={`/experiment/${experiment.slug}`}
                      className="experiment-card__button"
                    >
                      View Experiment <ArrowRight size={17} />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Learning Outcomes */}
        <section className="experiment-container experiment-learning">
          <div className="experiment-learning__icon">
            <FlaskConical size={38} />
          </div>

          <div className="experiment-learning__content">
            <h2>What You'll Learn from Each Experiment?</h2>

            <div className="experiment-learning__points">
              {learningPoints.map((point) => (
                <span key={point}>
                  <CheckCircle2 size={19} />
                  {point}
                </span>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
