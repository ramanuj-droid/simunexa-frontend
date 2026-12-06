
"use client";

import Link from "next/link";
import {
  FlaskConical,
  Mountain,
  Droplets,
  Ruler,
  ArrowUpRight,
  Play,
} from "lucide-react";

import "./CivilLabs.scss";

const laboratories = [
  {
    title: "Concrete Testing Lab",
    description:
      "Explore compressive strength, slump tests, and concrete quality testing.",
    category: "Building Materials",
    icon: FlaskConical,
    color: "blue",
    slug: "concrete-testing",
  },
  {
    title: "Soil Mechanics Lab",
    description:
      "Understand soil classification, compaction, and shear strength tests.",
    category: "Geotechnical Engineering",
    icon: Mountain,
    color: "orange",
    slug: "soil-mechanics",
  },
  {
    title: "Fluid Mechanics Lab",
    description:
      "Experiment with fluid pressure, flow measurement, and hydraulic principles.",
    category: "Fluid Mechanics",
    icon: Droplets,
    color: "cyan",
    slug: "fluid-mechanics",
  },
  {
    title: "Surveying Laboratory",
    description:
      "Learn leveling, distance measurement, and surveying techniques.",
    category: "Surveying",
    icon: Ruler,
    color: "purple",
    slug: "surveying",
  },
];

export default function CivilLabs() {
  return (
    <section className="civil-labs">
      <div className="civil-labs__header">
        <div className="civil-labs__heading">
          <div className="civil-labs__heading-icon">
            <FlaskConical size={21} />
          </div>

          <div>
            <h2>Virtual Laboratories</h2>
            <p>
              Practice civil engineering experiments in a virtual environment.
            </p>
          </div>
        </div>

        <Link
          href="/user/explore/civil/laboratories"
          className="civil-labs__view-all"
        >
          View All Labs
          <ArrowUpRight size={16} />
        </Link>
      </div>

      <div className="civil-labs__grid">
        {laboratories.map((lab) => {
          const Icon = lab.icon;

          return (
            <Link
              href={`/user/explore/civil/laboratories/${lab.slug}`}
              className="civil-labs__card"
              key={lab.slug}
            >
              <div className={`civil-labs__visual ${lab.color}`}>
                <div className="civil-labs__visual-icon">
                  <Icon size={58} strokeWidth={1.4} />
                </div>

                <span className="civil-labs__category">
                  {lab.category}
                </span>

                <div className="civil-labs__play">
                  <Play size={16} fill="currentColor" />
                </div>
              </div>

              <div className="civil-labs__content">
                <h3>{lab.title}</h3>

                <p>{lab.description}</p>

                <span className="civil-labs__launch">
                  Explore Laboratory
                  <ArrowUpRight size={15} />
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
