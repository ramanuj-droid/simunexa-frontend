
import Link from "next/link";
import "./EngineeringBranches.scss";

const branches = [
  {
    id: "mechanical",
    title: "Mechanical Engineering",
    shortTitle: "Mechanical",
    description:
      "Explore machines, thermodynamics, fluid mechanics, design and mechanical systems.",
    href: "/user/explore/mechanical",
    icon: "mechanical",
    subjects: "10+ Subjects",
    simulations: "Interactive Simulations",
    color: "blue",
    number: "01",
  },
  {
    id: "electrical",
    title: "Electrical Engineering",
    shortTitle: "Electrical",
    description:
      "Understand electrical circuits, power systems, electronics and electrical machines.",
    href: "/user/explore/electrical",
    icon: "electrical",
    subjects: "10+ Subjects",
    simulations: "Interactive Simulations",
    color: "orange",
    number: "02",
  },
  {
    id: "civil",
    title: "Civil Engineering",
    shortTitle: "Civil",
    description:
      "Study structures, construction materials, surveying, geotechnical and structural analysis.",
    href: "/user/explore/civil",
    icon: "civil",
    subjects: "10+ Subjects",
    simulations: "Interactive Simulations",
    color: "green",
    number: "03",
  },
  {
    id: "control-systems",
    title: "Control Systems",
    shortTitle: "Control Systems",
    description:
      "Learn control theory, automation, robotics, system modelling and process control.",
    href: "/user/explore/control-systems",
    icon: "control",
    subjects: "8+ Subjects",
    simulations: "Interactive Simulations",
    color: "purple",
    number: "04",
  },
];

function BranchIcon({ type }: { type: string }) {
  switch (type) {
    case "mechanical":
      return (
        <svg viewBox="0 0 48 48" fill="none">
          <path
            d="M19 5h10l1.5 5.2a15 15 0 0 1 3.5 1.5l4.9-2 5 8.7-4 3.6a15 15 0 0 1 0 4l4 3.6-5 8.7-4.9-2a15 15 0 0 1-3.5 1.5L29 43H19l-1.5-5.2a15 15 0 0 1-3.5-1.5l-4.9 2-5-8.7 4-3.6a15 15 0 0 1 0-4l-4-3.6 5-8.7 4.9 2a15 15 0 0 1 3.5-1.5L19 5Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <circle
            cx="24"
            cy="24"
            r="7"
            stroke="currentColor"
            strokeWidth="1.8"
          />
        </svg>
      );

    case "electrical":
      return (
        <svg viewBox="0 0 48 48" fill="none">
          <path
            d="M27 3 10 27h12l-2 18 18-25H25l2-17Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "civil":
      return (
        <svg viewBox="0 0 48 48" fill="none">
          <path
            d="M5 40h38M9 40V20h30v20M5 20l19-13 19 13M16 20v20m16-20v20M18 29h12M18 35h12"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M20 14h8v6h-8z"
            stroke="currentColor"
            strokeWidth="1.8"
          />
        </svg>
      );

    case "control":
      return (
        <svg viewBox="0 0 48 48" fill="none">
          <rect
            x="17"
            y="17"
            width="14"
            height="14"
            rx="2"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <rect
            x="4"
            y="4"
            width="10"
            height="10"
            rx="2"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <rect
            x="34"
            y="4"
            width="10"
            height="10"
            rx="2"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <rect
            x="4"
            y="34"
            width="10"
            height="10"
            rx="2"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <rect
            x="34"
            y="34"
            width="10"
            height="10"
            rx="2"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <path
            d="M14 9h10v8m10-8H24m-10 30h10v-8m10 8H24"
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

export default function EngineeringBranches() {
  return (
    <section className="engineering-branches">
      <div className="engineering-branches__header">
        <div>
          <div className="engineering-branches__eyebrow">
            EXPLORE DISCIPLINES
          </div>

          <h2>Engineering Branches</h2>

          <p>
            Choose your engineering discipline and explore subjects,
            simulations and practical experiments.
          </p>
        </div>

        <span className="engineering-branches__count">
          04 DISCIPLINES
        </span>
      </div>

      <div className="engineering-branches__grid">
        {branches.map((branch) => (
          <Link
            href={branch.href}
            key={branch.id}
            className={`engineering-branch-card engineering-branch-card--${branch.color}`}
          >
            <div className="engineering-branch-card__top">
              <div className="engineering-branch-card__icon">
                <BranchIcon type={branch.icon} />
              </div>

              <span className="engineering-branch-card__number">
                {branch.number}
              </span>
            </div>

            <div className="engineering-branch-card__content">
              <h3>{branch.title}</h3>

              <p>{branch.description}</p>
            </div>

            <div className="engineering-branch-card__footer">
              <div className="engineering-branch-card__meta">
                <span>{branch.subjects}</span>
                <span className="engineering-branch-card__dot" />
                <span>Simulations</span>
              </div>

              <div className="engineering-branch-card__arrow">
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
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
