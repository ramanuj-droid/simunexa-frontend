
"use client";

import Link from "next/link";
import {
  Settings,
  Zap,
  Building2,
  GitBranch,
  ChartNoAxesCombined,
  Code2,
  ArrowUpRight,
} from "lucide-react";

import "./ToolCategories.scss";

const categories = [
  {
    title: "Mechanical Tools",
    description: "Calculations and mechanical engineering utilities.",
    count: 12,
    icon: Settings,
    color: "blue",
    slug: "mechanical",
  },
  {
    title: "Electrical Tools",
    description: "Electrical circuits, power and electronics.",
    count: 10,
    icon: Zap,
    color: "orange",
    slug: "electrical",
  },
  {
    title: "Civil Tools",
    description: "Structural, construction and material calculations.",
    count: 8,
    icon: Building2,
    color: "green",
    slug: "civil",
  },
  {
    title: "Control Systems",
    description: "Control theory and system analysis utilities.",
    count: 6,
    icon: GitBranch,
    color: "purple",
    slug: "control-systems",
  },
  {
    title: "Data & Analysis",
    description: "Numerical analysis, statistics and plotting.",
    count: 9,
    icon: ChartNoAxesCombined,
    color: "indigo",
    slug: "data-analysis",
  },
  {
    title: "Programming Tools",
    description: "Coding, algorithms and developer utilities.",
    count: 7,
    icon: Code2,
    color: "cyan",
    slug: "programming",
  },
];

export default function ToolCategories() {
  return (
    <section className="tool-categories">
      <div className="tool-categories__header">
        <div>
          <h2>Browse Tools by Category</h2>
          <p>Choose a field to explore its engineering utilities.</p>
        </div>

        <Link
          href="/user/tools/categories"
          className="tool-categories__view-all"
        >
          View All
          <ArrowUpRight size={16} />
        </Link>
      </div>

      <div className="tool-categories__grid">
        {categories.map((category) => {
          const Icon = category.icon;

          return (
            <Link
              href={`/user/tools/categories/${category.slug}`}
              key={category.slug}
              className="tool-categories__card"
            >
              <div
                className={`tool-categories__icon ${category.color}`}
              >
                <Icon size={25} strokeWidth={1.9} />
              </div>

              <div className="tool-categories__content">
                <h3>{category.title}</h3>
                <p>{category.description}</p>
                <span>{category.count} tools</span>
              </div>

              <ArrowUpRight
                size={17}
                className="tool-categories__arrow"
              />
            </Link>
          );
        })}
      </div>
    </section>
  );
}
