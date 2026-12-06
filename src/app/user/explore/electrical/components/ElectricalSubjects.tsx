
import Link from "next/link";
import {
  Zap,
  CircuitBoard,
  Activity,
  Radio,
  Cpu,
  Waves,
  BatteryCharging,
  Plug,
  Gauge,
  Settings,
  Lightbulb,
  Cable,
  ArrowRight,
} from "lucide-react";

import "./ElectricalSubjects.scss";

const subjects = [
  {
    title: "Basic Electrical Engineering",
    slug: "basic-electrical-engineering",
    icon: Zap,
    color: "blue",
  },
  {
    title: "Electrical Circuits",
    slug: "electrical-circuits",
    icon: CircuitBoard,
    color: "purple",
  },
  {
    title: "Electrical Machines",
    slug: "electrical-machines",
    icon: Settings,
    color: "orange",
  },
  {
    title: "Power Systems",
    slug: "power-systems",
    icon: Activity,
    color: "green",
  },
  {
    title: "Control Systems",
    slug: "control-systems",
    icon: Gauge,
    color: "cyan",
  },
  {
    title: "Power Electronics",
    slug: "power-electronics",
    icon: Cpu,
    color: "pink",
  },
  {
    title: "Electrical Measurements",
    slug: "electrical-measurements",
    icon: Plug,
    color: "violet",
  },
  {
    title: "Electromagnetic Theory",
    slug: "electromagnetic-theory",
    icon: Waves,
    color: "sky",
  },
  {
    title: "Digital Electronics",
    slug: "digital-electronics",
    icon: CircuitBoard,
    color: "blue",
  },
  {
    title: "Analog Electronics",
    slug: "analog-electronics",
    icon: Radio,
    color: "purple",
  },
  {
    title: "Renewable Energy Systems",
    slug: "renewable-energy-systems",
    icon: BatteryCharging,
    color: "green",
  },
  {
    title: "Electrical Installation & Wiring",
    slug: "electrical-installation-wiring",
    icon: Cable,
    color: "orange",
  },
];

export default function ElectricalSubjects() {
  return (
    <section className="electrical-subjects">
      <div className="electrical-subjects__header">
        <div className="electrical-subjects__heading">
          <div className="electrical-subjects__heading-icon">
            <Lightbulb size={19} strokeWidth={2.3} />
          </div>

          <div>
            <h2>Core Subjects</h2>
            <p>
              Explore the fundamental subjects of Electrical Engineering.
            </p>
          </div>
        </div>

        <Link
          href="/user/explore/electrical/subjects"
          className="electrical-subjects__view-all"
        >
          View All Subjects
          <ArrowRight size={15} />
        </Link>
      </div>

      <div className="electrical-subjects__grid">
        {subjects.map((subject) => {
          const Icon = subject.icon;

          return (
            <Link
              href={`/user/explore/electrical/subjects/${subject.slug}`}
              key={subject.slug}
              className={`electrical-subjects__card electrical-subjects__card--${subject.color}`}
            >
              <div className="electrical-subjects__card-icon">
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
