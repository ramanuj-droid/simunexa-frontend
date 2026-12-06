
import Link from "next/link";
import {
  CircuitBoard,
  Radio,
  Cpu,
  Waves,
  Activity,
  Microchip,
  Signal,
  Antenna,
  Cable,
  Binary,
  Zap,
  Network,
  ArrowRight,
} from "lucide-react";

import "./ElectronicsSubjects.scss";

const subjects = [
  {
    title: "Electronic Devices",
    slug: "electronic-devices",
    icon: Microchip,
    color: "blue",
  },
  {
    title: "Analog Electronics",
    slug: "analog-electronics",
    icon: Activity,
    color: "purple",
  },
  {
    title: "Digital Electronics",
    slug: "digital-electronics",
    icon: Binary,
    color: "pink",
  },
  {
    title: "Network Theory",
    slug: "network-theory",
    icon: Network,
    color: "cyan",
  },
  {
    title: "Signals & Systems",
    slug: "signals-and-systems",
    icon: Waves,
    color: "orange",
  },
  {
    title: "Communication Systems",
    slug: "communication-systems",
    icon: Radio,
    color: "green",
  },
  {
    title: "Microprocessors",
    slug: "microprocessors",
    icon: Cpu,
    color: "violet",
  },
  {
    title: "Microcontrollers",
    slug: "microcontrollers",
    icon: CircuitBoard,
    color: "sky",
  },
  {
    title: "Electromagnetic Waves",
    slug: "electromagnetic-waves",
    icon: Antenna,
    color: "blue",
  },
  {
    title: "VLSI Design",
    slug: "vlsi-design",
    icon: Microchip,
    color: "purple",
  },
  {
    title: "Digital Signal Processing",
    slug: "digital-signal-processing",
    icon: Signal,
    color: "green",
  },
  {
    title: "Optical Fiber Communication",
    slug: "optical-fiber-communication",
    icon: Cable,
    color: "orange",
  },
];

export default function EceSubjects() {
  return (
    <section className="ece-subjects">
      <div className="ece-subjects__header">
        <div className="ece-subjects__heading">
          <div className="ece-subjects__heading-icon">
            <CircuitBoard size={19} strokeWidth={2.3} />
          </div>

          <div>
            <h2>Core Subjects</h2>
            <p>
              Explore the fundamental subjects of Electronics & Communication Engineering.
            </p>
          </div>
        </div>

        <Link
          href="/user/explore/ece/subjects"
          className="ece-subjects__view-all"
        >
          View All Subjects
          <ArrowRight size={15} />
        </Link>
      </div>

      <div className="ece-subjects__grid">
        {subjects.map((subject) => {
          const Icon = subject.icon;

          return (
            <Link
              href={`/user/explore/ece/subjects/${subject.slug}`}
              key={subject.slug}
              className={`ece-subjects__card ece-subjects__card--${subject.color}`}
            >
              <div className="ece-subjects__card-icon">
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
