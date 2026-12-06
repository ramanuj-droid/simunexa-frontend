
"use client";

import Link from "next/link";
import {
  Workflow,
  Cpu,
  Network,
  Binary,
  ArrowUpRight,
  Play,
} from "lucide-react";

import "./ComputerSimulations.scss";

const simulations = [
  {
    title: "Algorithm Visualizer",
    description:
      "Visualize sorting, searching, and graph algorithms step by step.",
    category: "Data Structures & Algorithms",
    icon: Workflow,
    color: "blue",
    slug: "algorithm-visualizer",
  },
  {
    title: "CPU Scheduling Simulator",
    description:
      "Explore FCFS, SJF, Round Robin, and priority scheduling algorithms.",
    category: "Operating Systems",
    icon: Cpu,
    color: "purple",
    slug: "cpu-scheduling",
  },
  {
    title: "Computer Network Simulator",
    description:
      "Understand network topologies, packet transmission, and routing.",
    category: "Computer Networks",
    icon: Network,
    color: "green",
    slug: "network-simulator",
  },
  {
    title: "Digital Logic Simulator",
    description:
      "Build and test logic gates and understand digital circuits.",
    category: "Digital Logic",
    icon: Binary,
    color: "orange",
    slug: "digital-logic",
  },
];

export default function ComputerSimulations() {
  return (
    <section className="computer-simulations">
      <div className="computer-simulations__header">
        <div className="computer-simulations__heading">
          <div className="computer-simulations__heading-icon">
            <Workflow size={21} />
          </div>

          <div>
            <h2>Featured Simulations</h2>
            <p>
              Explore computer science concepts through interactive simulations.
            </p>
          </div>
        </div>

        <Link
          href="/user/explore/computer/simulations"
          className="computer-simulations__view-all"
        >
          View All Simulations
          <ArrowUpRight size={16} />
        </Link>
      </div>

      <div className="computer-simulations__grid">
        {simulations.map((simulation) => {
          const Icon = simulation.icon;

          return (
            <Link
              href={`/user/explore/computer/simulations/${simulation.slug}`}
              className="computer-simulations__card"
              key={simulation.slug}
            >
              <div
                className={`computer-simulations__visual ${simulation.color}`}
              >
                <div className="computer-simulations__visual-pattern">
                  <Icon size={66} strokeWidth={1.2} />
                </div>

                <span className="computer-simulations__category">
                  {simulation.category}
                </span>

                <div className="computer-simulations__play">
                  <Play size={17} fill="currentColor" />
                </div>
              </div>

              <div className="computer-simulations__content">
                <h3>{simulation.title}</h3>

                <p>{simulation.description}</p>

                <span className="computer-simulations__launch">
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
