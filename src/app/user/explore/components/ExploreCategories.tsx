
import Link from "next/link";
import "./ExploreCategories.scss";

const categories = [
  {
    id: "simulations",
    title: "Interactive Simulations",
    description:
      "Experiment with engineering systems, adjust parameters and visualize real-time results.",
    href: "/user/simulations",
    icon: "simulation",
    label: "EXPLORE SIMULATIONS",
    color: "blue",
  },
  {
    id: "laboratories",
    title: "Virtual Laboratories",
    description:
      "Perform practical experiments and understand engineering concepts through virtual labs.",
    href: "/user/laboratory",
    icon: "laboratory",
    label: "EXPLORE LABS",
    color: "purple",
  },
  {
    id: "tools",
    title: "Engineering Tools",
    description:
      "Use calculators, graph plotters, numerical solvers and other engineering utilities.",
    href: "/user/tools",
    icon: "tools",
    label: "EXPLORE TOOLS",
    color: "orange",
  },
  {
    id: "resources",
    title: "Learning Resources",
    description:
      "Access engineering notes, formulas, reference materials and technical documentation.",
    href: "/user/documentation",
    icon: "resources",
    label: "EXPLORE RESOURCES",
    color: "green",
  },
];

function CategoryIcon({ type }: { type: string }) {
  switch (type) {
    case "simulation":
      return (
        <svg viewBox="0 0 48 48" fill="none">
          <rect
            x="5"
            y="7"
            width="38"
            height="27"
            rx="4"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <path
            d="m20 15 11 5.5L20 27V15Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M17 41h14M24 34v7"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );

    case "laboratory":
      return (
        <svg viewBox="0 0 48 48" fill="none">
          <path
            d="M18 5h12M21 5v14L10 38a3 3 0 0 0 2.6 4.5h22.8A3 3 0 0 0 38 38L27 19V5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M16 31h16M19 25h10"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );

    case "tools":
      return (
        <svg viewBox="0 0 48 48" fill="none">
          <path
            d="M27 8a12 12 0 0 0-15 15L5 30a5 5 0 0 0 7 7l7-7a12 12 0 0 0 15-15l-8 8-8-8 9-7Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="m29 29 12 12"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );

    case "resources":
      return (
        <svg viewBox="0 0 48 48" fill="none">
          <path
            d="M9 7h21l9 9v25H9V7Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M29 7v10h10M16 24h16M16 30h16M16 36h11"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );

    default:
      return null;
  }
}

export default function ExploreCategories() {
  return (
    <section className="explore-categories">
      <div className="explore-categories__header">
        <div>
          <span className="explore-categories__eyebrow">
            LEARNING EXPERIENCE
          </span>

          <h2>Explore Learning Categories</h2>

          <p>
            Everything you need to understand engineering through
            practical and interactive learning.
          </p>
        </div>
      </div>

      <div className="explore-categories__grid">
        {categories.map((category, index) => (
          <Link
            href={category.href}
            key={category.id}
            className={`explore-category-card explore-category-card--${category.color}`}
          >
            <div className="explore-category-card__top">
              <div className="explore-category-card__icon">
                <CategoryIcon type={category.icon} />
              </div>

              <span className="explore-category-card__number">
                0{index + 1}
              </span>
            </div>

            <div className="explore-category-card__content">
              <h3>{category.title}</h3>
              <p>{category.description}</p>
            </div>

            <div className="explore-category-card__action">
              <span>{category.label}</span>

              <svg viewBox="0 0 24 24" fill="none">
                <path
                  d="M5 12h14m-6-6 6 6-6 6"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
