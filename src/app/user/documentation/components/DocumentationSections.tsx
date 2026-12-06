
import Link from "next/link";

import {
  Layers,
  Wrench,
  FlaskConical,
  FunctionSquare,
  ChevronRight,
} from "lucide-react";

import "./DocumentationSections.scss";

const sections = [
  {
    id: 1,
    title: "Tools Guide",
    description:
      "Learn how to use each engineering tool with practical examples.",
    icon: Wrench,
    color: "blue",
    href: "/user/documentation/tools",
  },
  {
    id: 2,
    title: "Simulations Guide",
    description:
      "Step-by-step instructions for running engineering simulations.",
    icon: FlaskConical,
    color: "purple",
    href: "/user/documentation/simulations",
  },
  {
    id: 3,
    title: "Formula Sheet Guide",
    description:
      "Understand formulas, constants, and engineering reference materials.",
    icon: FunctionSquare,
    color: "green",
    href: "/user/documentation/formula-sheet",
  },
];

export default function DocumentationSections() {
  return (
    <section className="documentation-sections">
      <div className="documentation-sections__header">
        <div className="documentation-sections__heading-icon">
          <Layers size={24} />
        </div>

        <div>
          <h2>Documentation Sections</h2>
          <p>Explore detailed guides for all features.</p>
        </div>
      </div>

      <div className="documentation-sections__list">
        {sections.map((section) => {
          const Icon = section.icon;

          return (
            <Link
              href={section.href}
              key={section.id}
              className={`documentation-card documentation-card--${section.color}`}
            >
              <div className="documentation-card__icon">
                <Icon size={26} strokeWidth={2} />
              </div>

              <div className="documentation-card__content">
                <h3>{section.title}</h3>
                <p>{section.description}</p>
              </div>

              <ChevronRight
                size={23}
                className="documentation-card__arrow"
              />
            </Link>
          );
        })}
      </div>
    </section>
  );
}
