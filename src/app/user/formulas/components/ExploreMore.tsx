
import Link from "next/link";

import {
  FileText,
  Atom,
  Table2,
  Download,
  ArrowUpRight,
  BookOpen,
} from "lucide-react";

import "./ExploreMore.scss";

const resources = [
  {
    id: 1,
    title: "Cheat Sheets",
    description:
      "Quick reference sheets for important engineering subjects and concepts.",
    icon: FileText,
    color: "blue",
    href: "/user/formula-sheet/cheat-sheets",
    action: "Explore Sheets",
  },
  {
    id: 2,
    title: "Engineering Constants",
    description:
      "Access standard physical constants and commonly used engineering values.",
    icon: Atom,
    color: "purple",
    href: "/user/formula-sheet/constants",
    action: "View Constants",
  },
  {
    id: 3,
    title: "Formula Tables",
    description:
      "Organized mathematical and engineering reference tables.",
    icon: Table2,
    color: "green",
    href: "/user/formula-sheet/tables",
    action: "Browse Tables",
  },
  {
    id: 4,
    title: "Download Sheets",
    description:
      "Get printable formula reference sheets for offline learning.",
    icon: Download,
    color: "orange",
    href: "/user/formula-sheet/downloads",
    action: "Browse Downloads",
  },
];

export default function ExploreMore() {
  return (
    <section className="formula-explore">
      <div className="formula-explore__header">
        <div className="formula-explore__heading">
          <div className="formula-explore__heading-icon">
            <BookOpen size={19} />
          </div>

          <div>
            <h2>Explore More</h2>
            <p>
              Additional resources for engineering learning
            </p>
          </div>
        </div>
      </div>

      <div className="formula-explore__grid">
        {resources.map((resource) => {
          const Icon = resource.icon;

          return (
            <Link
              href={resource.href}
              key={resource.id}
              className={`formula-explore-card formula-explore-card--${resource.color}`}
            >
              <div className="formula-explore-card__top">
                <div className="formula-explore-card__icon">
                  <Icon size={25} strokeWidth={2} />
                </div>

                <ArrowUpRight
                  size={19}
                  className="formula-explore-card__arrow"
                />
              </div>

              <div className="formula-explore-card__content">
                <h3>{resource.title}</h3>

                <p>{resource.description}</p>
              </div>

              <div className="formula-explore-card__bottom">
                <span>{resource.action}</span>
                <ArrowUpRight size={15} />
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
