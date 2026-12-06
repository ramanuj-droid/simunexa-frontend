
"use client";

import Link from "next/link";
import {
  Code2,
  Database,
  Network,
  Cpu,
  ArrowUpRight,
  Play,
} from "lucide-react";

import "./ComputerLabs.scss";

const laboratories = [
  {
    title: "Programming Laboratory",
    description:
      "Practice programming concepts, execute code, and understand program execution.",
    category: "Programming",
    icon: Code2,
    color: "blue",
    slug: "programming-lab",
  },
  {
    title: "Database Management Lab",
    description:
      "Practice SQL queries, database operations, and relational database concepts.",
    category: "Database Systems",
    icon: Database,
    color: "purple",
    slug: "database-management",
  },
  {
    title: "Computer Networks Lab",
    description:
      "Explore network configurations, IP addressing, and packet transmission.",
    category: "Computer Networks",
    icon: Network,
    color: "green",
    slug: "computer-networks",
  },
  {
    title: "Operating Systems Lab",
    description:
      "Experiment with process scheduling, memory allocation, and synchronization.",
    category: "Operating Systems",
    icon: Cpu,
    color: "orange",
    slug: "operating-systems",
  },
];

export default function ComputerLabs() {
  return (
    <section className="computer-labs">
      <div className="computer-labs__header">
        <div className="computer-labs__heading">
          <div className="computer-labs__heading-icon">
            <Code2 size={21} />
          </div>

          <div>
            <h2>Virtual Laboratories</h2>
            <p>
              Practice computer science concepts in an interactive environment.
            </p>
          </div>
        </div>

        <Link
          href="/user/explore/computer/laboratories"
          className="computer-labs__view-all"
        >
          View All Labs
          <ArrowUpRight size={16} />
        </Link>
      </div>

      <div className="computer-labs__grid">
        {laboratories.map((lab) => {
          const Icon = lab.icon;

          return (
            <Link
              href={`/user/explore/computer/laboratories/${lab.slug}`}
              className="computer-labs__card"
              key={lab.slug}
            >
              <div className={`computer-labs__visual ${lab.color}`}>
                <div className="computer-labs__visual-icon">
                  <Icon size={58} strokeWidth={1.4} />
                </div>

                <span className="computer-labs__category">
                  {lab.category}
                </span>

                <div className="computer-labs__play">
                  <Play size={16} fill="currentColor" />
                </div>
              </div>

              <div className="computer-labs__content">
                <h3>{lab.title}</h3>

                <p>{lab.description}</p>

                <span className="computer-labs__launch">
                  Explore Laboratory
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
