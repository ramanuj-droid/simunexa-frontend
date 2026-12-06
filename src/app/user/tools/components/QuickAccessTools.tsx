
"use client";

import Link from "next/link";
import {
  Calculator,
  Activity,
  ArrowLeftRight,
  Sigma,
  ArrowUpRight,
} from "lucide-react";

import "./QuickAccessTools.scss";

const quickTools = [
  {
    title: "Calculator",
    description: "Perform engineering calculations.",
    icon: Calculator,
    color: "purple",
    href: "/user/tools/calculator",
  },
  {
    title: "Graph Plotter",
    description: "Plot and analyze mathematical functions.",
    icon: Activity,
    color: "blue",
    href: "/user/tools/graph-plotter",
  },
  {
    title: "Unit Converter",
    description: "Convert between engineering units.",
    icon: ArrowLeftRight,
    color: "indigo",
    href: "/user/tools/unit-converter",
  },
  {
    title: "Equation Solver",
    description: "Solve algebraic and numerical equations.",
    icon: Sigma,
    color: "orange",
    href: "/user/tools/equation-solver",
  },
];

export default function QuickAccessTools() {
  return (
    <section className="quick-access-tools">
      <div className="quick-access-tools__header">
        <div>
          <h2>Quick Access Tools</h2>
          <p>Frequently used engineering utilities.</p>
        </div>

        <Link
          href="/user/tools/all"
          className="quick-access-tools__view-all"
        >
          View All Tools
          <ArrowUpRight size={16} />
        </Link>
      </div>

      <div className="quick-access-tools__grid">
        {quickTools.map((tool) => {
          const Icon = tool.icon;

          return (
            <Link
              href={tool.href}
              key={tool.title}
              className="quick-access-tools__card"
            >
              <div
                className={`quick-access-tools__icon ${tool.color}`}
              >
                <Icon size={25} strokeWidth={1.9} />
              </div>

              <div className="quick-access-tools__content">
                <h3>{tool.title}</h3>
                <p>{tool.description}</p>
              </div>

              <ArrowUpRight
                className="quick-access-tools__arrow"
                size={17}
              />
            </Link>
          );
        })}
      </div>
    </section>
  );
}
