
"use client";

import Link from "next/link";
import {
  Building2,
  Ruler,
  HardHat,
  Waves,
  Mountain,
  Route,
  Droplets,
  Layers,
  DraftingCompass,
  Calculator,
  Leaf,
  ClipboardList,
  ArrowUpRight,
} from "lucide-react";

import "./CivilSubjects.scss";

const subjects = [
  {
    title: "Structural Engineering",
    description: "Study structural systems, loads, and stability.",
    icon: Building2,
    color: "blue",
    slug: "structural-engineering",
  },
  {
    title: "Engineering Mechanics",
    description: "Understand forces, motion, and equilibrium.",
    icon: Ruler,
    color: "purple",
    slug: "engineering-mechanics",
  },
  {
    title: "Construction Technology",
    description: "Explore construction methods and materials.",
    icon: HardHat,
    color: "orange",
    slug: "construction-technology",
  },
  {
    title: "Fluid Mechanics",
    description: "Learn fluid properties, flow, and pressure.",
    icon: Waves,
    color: "cyan",
    slug: "fluid-mechanics",
  },
  {
    title: "Geotechnical Engineering",
    description: "Study soil properties and foundation systems.",
    icon: Mountain,
    color: "green",
    slug: "geotechnical-engineering",
  },
  {
    title: "Transportation Engineering",
    description: "Understand highways, traffic, and transport planning.",
    icon: Route,
    color: "pink",
    slug: "transportation-engineering",
  },
  {
    title: "Environmental Engineering",
    description: "Explore water treatment and environmental protection.",
    icon: Leaf,
    color: "green",
    slug: "environmental-engineering",
  },
  {
    title: "Hydraulics Engineering",
    description: "Study hydraulic systems and water flow.",
    icon: Droplets,
    color: "blue",
    slug: "hydraulics-engineering",
  },
  {
    title: "Building Materials",
    description: "Understand concrete, steel, and construction materials.",
    icon: Layers,
    color: "orange",
    slug: "building-materials",
  },
  {
    title: "Surveying",
    description: "Learn land measurement and surveying techniques.",
    icon: DraftingCompass,
    color: "purple",
    slug: "surveying",
  },
  {
    title: "Estimation & Costing",
    description: "Calculate project quantities and construction costs.",
    icon: Calculator,
    color: "yellow",
    slug: "estimation-costing",
  },
  {
    title: "Concrete Technology",
    description: "Study concrete properties, testing, and mix design.",
    icon: ClipboardList,
    color: "indigo",
    slug: "concrete-technology",
  },
];

export default function CivilSubjects() {
  return (
    <section className="civil-subjects">
      <div className="civil-subjects__header">
        <div className="civil-subjects__heading">
          <div className="civil-subjects__heading-icon">
            <Building2 size={21} />
          </div>

          <div>
            <h2>Core Subjects</h2>
            <p>
              Explore the fundamental subjects of Civil Engineering.
            </p>
          </div>
        </div>

        <Link
          href="/user/explore/civil/subjects"
          className="civil-subjects__view-all"
        >
          View All Subjects
          <ArrowUpRight size={16} />
        </Link>
      </div>

      <div className="civil-subjects__grid">
        {subjects.map((subject) => {
          const Icon = subject.icon;

          return (
            <Link
              href={`/user/explore/civil/subjects/${subject.slug}`}
              className="civil-subjects__card"
              key={subject.slug}
            >
              <div className={`civil-subjects__card-icon ${subject.color}`}>
                <Icon size={25} strokeWidth={1.8} />
              </div>

              <h3>{subject.title}</h3>

              <p>{subject.description}</p>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
