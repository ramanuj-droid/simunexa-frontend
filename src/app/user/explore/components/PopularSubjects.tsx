
import Link from "next/link";
import "./PopularSubjects.scss";

const subjects = [
  {
    id: "thermodynamics",
    title: "Thermodynamics",
    branch: "Mechanical Engineering",
    description:
      "Understand heat, work, energy transfer and thermodynamic cycles.",
    href: "/user/explore/mechanical/thermodynamics",
    icon: "thermodynamics",
    color: "blue",
    level: "Core Subject",
  },
  {
    id: "engineering-mechanics",
    title: "Engineering Mechanics",
    branch: "Mechanical Engineering",
    description:
      "Explore forces, equilibrium, motion and the mechanics of physical systems.",
    href: "/user/explore/mechanical/mechanics",
    icon: "mechanics",
    color: "orange",
    level: "Core Subject",
  },
  {
    id: "circuit-theory",
    title: "Circuit Theory",
    branch: "Electrical Engineering",
    description:
      "Learn circuit laws, network analysis, voltage and current relationships.",
    href: "/user/explore/electrical/circuit-theory",
    icon: "circuit",
    color: "purple",
    level: "Core Subject",
  },
  {
    id: "strength-of-materials",
    title: "Strength of Materials",
    branch: "Mechanical Engineering",
    description:
      "Study stress, strain, bending, torsion and material behaviour.",
    href: "/user/explore/mechanical/strength-of-materials",
    icon: "materials",
    color: "green",
    level: "Core Subject",
  },
  {
    id: "structural-analysis",
    title: "Structural Analysis",
    branch: "Civil Engineering",
    description:
      "Understand structural forces, reactions, bending moments and deflection.",
    href: "/user/explore/civil/structural-analysis",
    icon: "structure",
    color: "blue",
    level: "Core Subject",
  },
  {
    id: "control-theory",
    title: "Control Theory",
    branch: "Control Systems",
    description:
      "Explore feedback systems, stability, transfer functions and controllers.",
    href: "/user/explore/control-systems/control-theory",
    icon: "control",
    color: "orange",
    level: "Core Subject",
  },
];

function SubjectIcon({ type }: { type: string }) {
  switch (type) {
    case "thermodynamics":
      return (
        <svg viewBox="0 0 48 48" fill="none">
          <path
            d="M19 8a5 5 0 0 1 10 0v19a10 10 0 1 1-10 0V8Z"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <path
            d="M24 15v19m0 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M35 11c3 2 3 5 0 7m4-12c4 3 4 9 0 12"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );

    case "mechanics":
      return (
        <svg viewBox="0 0 48 48" fill="none">
          <path
            d="M8 39h32M12 39V13h24v26M18 13V7h12v6M17 24h14M17 30h14"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle
            cx="24"
            cy="19"
            r="3"
            stroke="currentColor"
            strokeWidth="1.8"
          />
        </svg>
      );

    case "circuit":
      return (
        <svg viewBox="0 0 48 48" fill="none">
          <path
            d="M8 24h8m16 0h8M16 17v14m4-10v6m-4-3h4m8-10v14m4-14v14M20 24h8"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <circle cx="8" cy="24" r="2" fill="currentColor" />
          <circle cx="40" cy="24" r="2" fill="currentColor" />
          <path
            d="M24 8v5m-5-5h10M24 35v5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );

    case "materials":
      return (
        <svg viewBox="0 0 48 48" fill="none">
          <path
            d="M8 12h32v24H8zM8 18h32M8 30h32M16 12v24m16-24v24"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="m19 24 5-4 5 4-5 4-5-4Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "structure":
      return (
        <svg viewBox="0 0 48 48" fill="none">
          <path
            d="M5 39h38M9 39V18l15-10 15 10v21M9 18h30M15 18v21m18-21v21M9 29h30"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="m17 18 7 11 7-11"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "control":
      return (
        <svg viewBox="0 0 48 48" fill="none">
          <rect
            x="7"
            y="15"
            width="12"
            height="18"
            rx="2"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <rect
            x="29"
            y="15"
            width="12"
            height="18"
            rx="2"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <path
            d="M19 24h10m-4-4 4 4-4 4M13 10v5m22-5v5M13 33v5m22-5v5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    default:
      return null;
  }
}

export default function PopularSubjects() {
  return (
    <section className="popular-subjects">
      <div className="popular-subjects__header">
        <div>
          <span className="popular-subjects__eyebrow">
            DISCOVER WHAT TO LEARN
          </span>

          <h2>Popular Subjects</h2>

          <p>
            Explore important engineering subjects and start
            learning through concepts, examples and simulations.
          </p>
        </div>

        <Link
          href="/user/explore"
          className="popular-subjects__view-all"
        >
          Explore All Subjects
          <span aria-hidden="true">→</span>
        </Link>
      </div>

      <div className="popular-subjects__grid">
        {subjects.map((subject) => (
          <Link
            href={subject.href}
            key={subject.id}
            className={`popular-subject-card popular-subject-card--${subject.color}`}
          >
            <div className="popular-subject-card__top">
              <div className="popular-subject-card__icon">
                <SubjectIcon type={subject.icon} />
              </div>

              <span className="popular-subject-card__level">
                {subject.level}
              </span>
            </div>

            <div className="popular-subject-card__content">
              <span className="popular-subject-card__branch">
                {subject.branch}
              </span>

              <h3>{subject.title}</h3>

              <p>{subject.description}</p>
            </div>

            <div className="popular-subject-card__footer">
              <span>Explore Subject</span>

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
