
import Link from "next/link";
import {
  FileText,
  CircuitBoard,
  Calculator,
  FolderOpen,
  Clock,
  ArrowUpRight,
} from "lucide-react";

import "./PopularGuides.scss";

const guides = [
  {
    id: 1,
    title: "Getting Started with SimuNexa",
    description: "Learn the dashboard, navigation, and essential features.",
    category: "Getting Started",
    readTime: "5 min read",
    icon: FileText,
    color: "blue",
    href: "/user/documentation/getting-started",
  },
  {
    id: 2,
    title: "Running Your First Simulation",
    description: "Understand simulation setup, inputs, and results.",
    category: "Simulations",
    readTime: "8 min read",
    icon: CircuitBoard,
    color: "purple",
    href: "/user/documentation/first-simulation",
  },
  {
    id: 3,
    title: "Using Engineering Tools",
    description: "Explore calculators, graph plotters, and solvers.",
    category: "Tools",
    readTime: "6 min read",
    icon: Calculator,
    color: "green",
    href: "/user/documentation/engineering-tools",
  },
  {
    id: 4,
    title: "Managing Your Projects",
    description: "Learn how to organize and manage saved projects.",
    category: "Projects",
    readTime: "4 min read",
    icon: FolderOpen,
    color: "orange",
    href: "/user/documentation/projects",
  },
];

export default function PopularGuides() {
  return (
    <section className="popular-guides">
      <div className="popular-guides__header">
        <div>
          <h2>Popular Guides</h2>
          <p>Useful guides to help you use SimuNexa effectively.</p>
        </div>

        <Link
          href="/user/documentation/all"
          className="popular-guides__view-all"
        >
          View All
          <ArrowUpRight size={16} />
        </Link>
      </div>

      <div className="popular-guides__grid">
        {guides.map((guide) => {
          const Icon = guide.icon;

          return (
            <Link
              href={guide.href}
              key={guide.id}
              className={`popular-guide popular-guide--${guide.color}`}
            >
              <div className="popular-guide__top">
                <div className="popular-guide__icon">
                  <Icon size={23} />
                </div>

                <ArrowUpRight
                  size={18}
                  className="popular-guide__arrow"
                />
              </div>

              <span className="popular-guide__category">
                {guide.category}
              </span>

              <h3>{guide.title}</h3>

              <p>{guide.description}</p>

              <div className="popular-guide__footer">
                <Clock size={14} />
                <span>{guide.readTime}</span>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
