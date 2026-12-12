
import Link from "next/link";
import { CircuitBoard, Radio, Waves, Cpu, ArrowRight,
  FlaskConical,
} from "lucide-react";

import "./ElectronicsLabs.scss";

const laboratories = [
  {
    id: "diode-characteristics",
    title: "PN Junction Diode Experiment",
    description:
      "Study forward and reverse bias characteristics of a PN junction diode.",
    icon: ZapIcon,
    theme: "blue",
    difficulty: "Beginner",
    href: "/user/explore/electronics/laboratories/diode-characteristics",
  },
  {
    id: "transistor-characteristics",
    title: "Transistor Characteristics Lab",
    description:
      "Analyze input and output characteristics of a transistor in different configurations.",
    icon: CircuitBoard,
    theme: "orange",
    difficulty: "Intermediate",
    href: "/user/explore/electronics/laboratories/transistor-characteristics",
  },
  {
    id: "logic-gates",
    title: "Logic Gates Experiment",
    description:
      "Build and verify basic digital logic gates using interactive circuit experiments.",
    icon: Cpu,
    theme: "green",
    difficulty: "Beginner",
    href: "/user/explore/electronics/laboratories/logic-gates",
  },
  {
    id: "amplitude-modulation",
    title: "Amplitude Modulation Lab",
    description:
      "Observe carrier and modulating signals and understand AM wave generation.",
    icon: Radio,
    theme: "purple",
    difficulty: "Intermediate",
    href: "/user/explore/electronics/laboratories/amplitude-modulation",
  },
];

function ZapIcon(props: React.ComponentProps<typeof Waves>) {
  return <Waves {...props} />;
}

export default function EceLabs() {
  return (
    <section className="ece-labs">
      <div className="ece-labs__header">
        <div className="ece-labs__heading">
          <div className="ece-labs__heading-icon">
            <FlaskConical size={19} strokeWidth={2.3} />
          </div>

          <div>
            <h2>Virtual Laboratories</h2>
            <p>
              Perform electronics experiments and understand practical concepts.
            </p>
          </div>
        </div>

        <Link
          href="/user/explore/ece/laboratories"
          className="ece-labs__view-all"
        >
          View All Labs
          <ArrowRight size={15} />
        </Link>
      </div>

      <div className="ece-labs__grid">
        {laboratories.map((lab, index) => {
          const Icon = lab.icon;

          return (
            <article className="ece-lab-card" key={lab.id}>
              <Link
                href={lab.href}
                className={`ece-lab-card__visual ece-lab-card__visual--${lab.theme}`}
                aria-label={`Open ${lab.title}`}
              >
                <span className="ece-lab-card__number">
                  0{index + 1}
                </span>

                <div className="ece-lab-card__icon">
                  <Icon size={52} strokeWidth={1.5} />
                </div>

                <span className="ece-lab-card__badge">
                  <FlaskConical size={12} />
                  Virtual Experiment
                </span>
              </Link>

              <div className="ece-lab-card__content">
                <div className="ece-lab-card__meta">
                  <span>ECE LAB</span>

                  <span
                    className={`ece-lab-card__difficulty ece-lab-card__difficulty--${lab.difficulty.toLowerCase()}`}
                  >
                    {lab.difficulty}
                  </span>
                </div>

                <h3>{lab.title}</h3>

                <p>{lab.description}</p>

                <Link
                  href={lab.href}
                  className="ece-lab-card__action"
                >
                  Start Experiment
                  <ArrowRight size={15} />
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
