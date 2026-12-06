
"use client";

import Link from "next/link";
import {
  Activity,
  Network,
  Mountain,
  Waves,
  ArrowUpRight,
  Play,
} from "lucide-react";

import "./CivilSimulations.scss";

const simulations = [
  {
    title: "Beam Analysis Simulator",
    description:
      "Explore support reactions, shear force diagrams, and bending moments under different loads.",
    category: "Structural Engineering",
    icon: Activity,
    color: "blue",
    slug: "beam-analysis",
  },
  {
    title: "Structural Truss Simulator",
    description:
      "Analyze truss structures and understand tension and compression in members.",
    category: "Structural Engineering",
    icon: Network,
    color: "purple",
    slug: "structural-truss",
  },
  {
    title: "Soil Bearing Capacity Simulator",
    description:
      "Explore soil strength, foundation loads, and safe bearing capacity.",
    category: "Geotechnical Engineering",
    icon: Mountain,
    color: "orange",
    slug: "soil-bearing-capacity",
  },
  {
    title: "Open Channel Flow Simulator",
    description:
      "Understand water flow, channel velocity, discharge, and hydraulic behavior.",
    category: "Fluid Mechanics",
    icon: Waves,
    color: "cyan",
    slug: "open-channel-flow",
  },
];

export default function CivilSimulations() {
  return (
    <section className="civil-simulations">
      <div className="civil-simulations__header">
        <div className="civil-simulations__heading">
          <div className="civil-simulations__heading-icon">
            <Activity size={21} />
          </div>

          <div>
            <h2>Featured Simulations</h2>
            <p>
              Experiment with interactive civil engineering models.
            </p>
          </div>
        </div>

        <Link
          href="/user/explore/civil/simulations"
          className="civil-simulations__view-all"
        >
          View All Simulations
          <ArrowUpRight size={16} />
        </Link>
      </div>

      <div className="civil-simulations__grid">
        {simulations.map((simulation) => {
          const Icon = simulation.icon;

          return (
            <Link
              href={`/user/explore/civil/simulations/${simulation.slug}`}
              className="civil-simulations__card"
              key={simulation.slug}
            >
              <div
                className={`civil-simulations__visual ${simulation.color}`}
              >
                <div className="civil-simulations__visual-pattern">
                  <Icon size={66} strokeWidth={1.2} />
                </div>

                <span className="civil-simulations__category">
                  {simulation.category}
                </span>

                <div className="civil-simulations__play">
                  <Play size={17} fill="currentColor" />
                </div>
              </div>

              <div className="civil-simulations__content">
                <h3>{simulation.title}</h3>

                <p>{simulation.description}</p>

                <span className="civil-simulations__launch">
                  Explore Simulation
                  <ArrowUpRight size={15} />
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
