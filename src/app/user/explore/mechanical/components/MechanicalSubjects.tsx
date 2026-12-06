
import Link from "next/link";
import {
  Cog,
  Layers,
  Thermometer,
  Wind,
  Flame,
  Settings,
  DraftingCompass,
  Factory,
  ArrowRight,
} from "lucide-react";

import "./MechanicalSubjects.scss";

const subjects = [
  {
    title: "Engineering Mechanics",
    slug: "engineering-mechanics",
    icon: Cog,
    color: "blue",
  },
  {
    title: "Strength of Materials",
    slug: "strength-of-materials",
    icon: Layers,
    color: "purple",
  },
  {
    title: "Thermodynamics",
    slug: "thermodynamics",
    icon: Thermometer,
    color: "pink",
  },
  {
    title: "Fluid Mechanics",
    slug: "fluid-mechanics",
    icon: Wind,
    color: "cyan",
  },
  {
    title: "Heat Transfer",
    slug: "heat-transfer",
    icon: Flame,
    color: "orange",
  },
  {
    title: "Theory of Machines",
    slug: "theory-of-machines",
    icon: Settings,
    color: "green",
  },
  {
    title: "Machine Design",
    slug: "machine-design",
    icon: DraftingCompass,
    color: "violet",
  },
  {
    title: "Manufacturing Technology",
    slug: "manufacturing-technology",
    icon: Factory,
    color: "sky",
  },
];

export default function MechanicalSubjects() {
  return (
    <section className="mechanical-subjects">
      <div className="mechanical-subjects__header">
        <div className="mechanical-subjects__heading">
          <div className="mechanical-subjects__heading-icon">
            <Cog size={19} strokeWidth={2.4} />
          </div>

          <div>
            <h2>Core Subjects</h2>
            <p>
              Explore the essential subjects in Mechanical Engineering.
            </p>
          </div>
        </div>

        <Link
          href="/user/explore/mechanical/subjects"
          className="mechanical-subjects__view-all"
        >
          View All Subjects
          <ArrowRight size={15} />
        </Link>
      </div>

      <div className="mechanical-subjects__grid">
        {subjects.map((subject) => {
          const Icon = subject.icon;

          return (
            <Link
              href={`/user/explore/mechanical/subjects/${subject.slug}`}
              key={subject.slug}
              className={`mechanical-subjects__card mechanical-subjects__card--${subject.color}`}
            >
              <div className="mechanical-subjects__card-icon">
                <Icon size={25} strokeWidth={2} />
              </div>

              <h3>{subject.title}</h3>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
