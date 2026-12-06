
"use client";

import Link from "next/link";
import {
  Calculator,
  Activity,
  Zap,
  Gauge,
  Waves,
  Sigma,
  ArrowUpRight,
  Star,
} from "lucide-react";

import "./PopularTools.scss";

const popularTools = [
  {
    title: "Ohm's Law Calculator",
    description: "Calculate voltage, current, resistance and power.",
    category: "Electrical",
    icon: Zap,
    color: "orange",
    slug: "ohms-law-calculator",
    usage: "2.4k uses",
  },
  {
    title: "Scientific Calculator",
    description: "Perform advanced mathematical calculations.",
    category: "Mathematics",
    icon: Calculator,
    color: "blue",
    slug: "scientific-calculator",
    usage: "2.1k uses",
  },
  {
    title: "Graph Plotter",
    description: "Visualize mathematical functions and equations.",
    category: "Mathematics",
    icon: Activity,
    color: "purple",
    slug: "graph-plotter",
    usage: "1.8k uses",
  },
  {
    title: "Stress Calculator",
    description: "Calculate normal stress and mechanical loads.",
    category: "Mechanical",
    icon: Gauge,
    color: "green",
    slug: "stress-calculator",
    usage: "1.5k uses",
  },
  {
    title: "Frequency Calculator",
    description: "Calculate frequency, period and related values.",
    category: "Electronics",
    icon: Waves,
    color: "cyan",
    slug: "frequency-calculator",
    usage: "1.2k uses",
  },
  {
    title: "Equation Solver",
    description: "Solve algebraic equations and expressions.",
    category: "Mathematics",
    icon: Sigma,
    color: "indigo",
    slug: "equation-solver",
    usage: "980 uses",
  },
];

export default function PopularTools() {
  return (
    <section className="popular-tools">
      <div className="popular-tools__header">
        <div className="popular-tools__title">
          <div className="popular-tools__title-icon">
            <Star size={19} />
          </div>

          <div>
            <h2>Popular Tools</h2>
            <p>Engineering utilities frequently used by students.</p>
          </div>
        </div>

        <Link
          href="/user/tools/popular"
          className="popular-tools__view-all"
        >
          View All
          <ArrowUpRight size={16} />
        </Link>
      </div>

      <div className="popular-tools__grid">
        {popularTools.map((tool) => {
          const Icon = tool.icon;

          return (
            <Link
              href={`/user/tools/${tool.slug}`}
              className="popular-tools__card"
              key={tool.slug}
            >
              <div className="popular-tools__card-top">
                <div className={`popular-tools__icon ${tool.color}`}>
                  <Icon size={23} strokeWidth={1.9} />
                </div>

                <span className="popular-tools__category">
                  {tool.category}
                </span>
              </div>

              <h3>{tool.title}</h3>
              <p>{tool.description}</p>

              <div className="popular-tools__card-footer">
                <span>
                  <Activity size={14} />
                  {tool.usage}
                </span>

                <ArrowUpRight size={17} />
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
