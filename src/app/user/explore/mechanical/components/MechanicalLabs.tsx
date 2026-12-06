
import Link from "next/link";
import "./MechanicalLabs.scss";

const laboratories = [
  {
    id: "tensile-test",
    title: "Tensile Testing Lab",
    description:
      "Study material strength, stress-strain behaviour and elastic properties through a tensile test.",
    image: "/images/mechanical/labs/tensile-test.png",
    category: "Material Testing",
    level: "Beginner",
    href: "/user/explore/mechanical/laboratories/tensile-test",
  },
  {
    id: "impact-test",
    title: "Impact Testing Lab",
    description:
      "Understand material toughness and energy absorption using impact testing experiments.",
    image: "/images/mechanical/labs/impact-test.png",
    category: "Material Testing",
    level: "Intermediate",
    href: "/user/explore/mechanical/laboratories/impact-test",
  },
  {
    id: "heat-transfer",
    title: "Heat Transfer Lab",
    description:
      "Investigate heat conduction, convection and thermal behaviour of engineering materials.",
    image: "/images/mechanical/labs/heat-transfer.png",
    category: "Thermal Engineering",
    level: "Intermediate",
    href: "/user/explore/mechanical/laboratories/heat-transfer",
  },
  {
    id: "fluid-mechanics",
    title: "Fluid Mechanics Lab",
    description:
      "Explore fluid flow, pressure measurement and fundamental hydraulic experiments.",
    image: "/images/mechanical/labs/fluid-mechanics.png",
    category: "Fluid Engineering",
    level: "Beginner",
    href: "/user/explore/mechanical/laboratories/fluid-mechanics",
  },
];

export default function MechanicalLabs() {
  return (
    <section className="mechanical-labs">
      <div className="mechanical-labs__header">
        <div>
          <span className="mechanical-labs__eyebrow">
            PRACTICAL ENGINEERING
          </span>

          <h2>Virtual Laboratories</h2>

          <p>
            Perform engineering experiments virtually, explore
            equipment and understand practical concepts.
          </p>
        </div>

        <Link
          href="/user/explore/mechanical/laboratories"
          className="mechanical-labs__view-all"
        >
          View All Labs
          <span>→</span>
        </Link>
      </div>

      <div className="mechanical-labs__grid">
        {laboratories.map((lab, index) => (
          <article className="mechanical-lab-card" key={lab.id}>
            <Link
              href={lab.href}
              className="mechanical-lab-card__image"
              aria-label={`Open ${lab.title}`}
            >
              <img
                src={lab.image}
                alt={lab.title}
                loading="lazy"
              />

              <span className="mechanical-lab-card__number">
                0{index + 1}
              </span>

              <span className="mechanical-lab-card__open">
                <svg viewBox="0 0 24 24" fill="none">
                  <path
                    d="M5 12h14m-6-6 6 6-6 6"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </Link>

            <div className="mechanical-lab-card__content">
              <span className="mechanical-lab-card__category">
                {lab.category}
              </span>

              <h3>{lab.title}</h3>

              <p>{lab.description}</p>

              <div className="mechanical-lab-card__footer">
                <span className="mechanical-lab-card__level">
                  {lab.level}
                </span>

                <Link href={lab.href}>
                  Enter Laboratory
                  <span>→</span>
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
