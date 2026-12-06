
import Link from "next/link";
import {
  Settings,
  Zap,
  Building2,
  Cpu,
  Code2,
  Pi,
  ArrowRight,
} from "lucide-react";

import "./FormulaBranchSection.scss";

const branches = [
  {
    title: "Mechanical",
    description: "Thermodynamics, Fluid Mechanics, SOM, etc.",
    count: "180+ Formulas",
    icon: Settings,
    color: "blue",
    href: "/user/formula-sheet/mechanical",
  },
  {
    title: "Electrical",
    description: "Circuits, Machines, Power Systems, etc.",
    count: "200+ Formulas",
    icon: Zap,
    color: "orange",
    href: "/user/formula-sheet/electrical",
  },
  {
    title: "Civil",
    description: "Structural, Strength, Surveying, etc.",
    count: "150+ Formulas",
    icon: Building2,
    color: "green",
    href: "/user/formula-sheet/civil",
  },
  {
    title: "ECE",
    description: "Signals, Communication, VLSI, etc.",
    count: "170+ Formulas",
    icon: Cpu,
    color: "purple",
    href: "/user/formula-sheet/ece",
  },
  {
    title: "CSE",
    description: "Algorithms, DS, Probability, Discrete Math, etc.",
    count: "120+ Formulas",
    icon: Code2,
    color: "cyan",
    href: "/user/formula-sheet/computer",
  },
  {
    title: "General Math",
    description: "Calculus, Algebra, Statistics, etc.",
    count: "250+ Formulas",
    icon: Pi,
    color: "pink",
    href: "/user/formula-sheet/mathematics",
  },
];

export default function FormulaBranchSection() {
  return (
    <section className="formula-branches">
      <div className="formula-branches__heading">
        <span className="formula-branches__heading-bar"></span>
        <h2>Browse by Branch</h2>
      </div>

      <div className="formula-branches__grid">
        {branches.map((branch) => {
          const Icon = branch.icon;

          return (
            <Link
              href={branch.href}
              className={`formula-branch-card formula-branch-card--${branch.color}`}
              key={branch.title}
            >
              <div className="formula-branch-card__top">
                <div className="formula-branch-card__icon">
                  <Icon size={29} strokeWidth={2.2} />
                </div>

                <ArrowRight
                  className="formula-branch-card__arrow"
                  size={21}
                />
              </div>

              <h3>{branch.title}</h3>

              <p>{branch.description}</p>

              <div className="formula-branch-card__bottom">
                <span>{branch.count}</span>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
