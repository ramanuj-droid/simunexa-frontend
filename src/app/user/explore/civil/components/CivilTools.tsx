
"use client";

import Link from "next/link";
import {
  Calculator,
  Building2,
  Ruler,
  Scale,
  Waves,
  Mountain,
  Construction,
  Layers,
  Route,
  Droplets,
  DraftingCompass,
  Gauge,
  ArrowUpRight,
  Settings,
} from "lucide-react";

import "./CivilTools.scss";

const tools = [
  {
    title: "Concrete Mix Calculator",
    description: "Estimate cement, sand, and aggregate quantities.",
    icon: Construction,
    color: "orange",
    slug: "concrete-mix-calculator",
  },
  {
    title: "Beam Load Calculator",
    description: "Calculate beam reactions and bending moments.",
    icon: Building2,
    color: "blue",
    slug: "beam-load-calculator",
  },
  {
    title: "Area & Volume Calculator",
    description: "Calculate areas and volumes of common shapes.",
    icon: Calculator,
    color: "purple",
    slug: "area-volume-calculator",
  },
  {
    title: "Unit Converter",
    description: "Convert common civil engineering measurement units.",
    icon: Ruler,
    color: "green",
    slug: "civil-unit-converter",
  },
  {
    title: "Soil Bearing Capacity Calculator",
    description: "Estimate allowable soil bearing pressure.",
    icon: Mountain,
    color: "orange",
    slug: "soil-bearing-capacity",
  },
  {
    title: "Steel Weight Calculator",
    description: "Calculate steel bar weight from dimensions.",
    icon: Scale,
    color: "indigo",
    slug: "steel-weight-calculator",
  },
  {
    title: "Water Flow Calculator",
    description: "Calculate discharge, velocity, and flow rate.",
    icon: Waves,
    color: "cyan",
    slug: "water-flow-calculator",
  },
  {
    title: "Brick Quantity Calculator",
    description: "Estimate bricks required for a wall.",
    icon: Layers,
    color: "pink",
    slug: "brick-quantity-calculator",
  },
  {
    title: "Road Gradient Calculator",
    description: "Calculate road slope and gradient percentage.",
    icon: Route,
    color: "green",
    slug: "road-gradient-calculator",
  },
  {
    title: "Water Tank Calculator",
    description: "Calculate tank capacity and storage volume.",
    icon: Droplets,
    color: "blue",
    slug: "water-tank-calculator",
  },
  {
    title: "Surveying Calculator",
    description: "Calculate distances, levels, and elevations.",
    icon: DraftingCompass,
    color: "purple",
    slug: "surveying-calculator",
  },
  {
    title: "Pipe Flow Calculator",
    description: "Estimate pipe flow and pressure loss.",
    icon: Gauge,
    color: "yellow",
    slug: "pipe-flow-calculator",
  },
];

export default function CivilTools() {
  return (
    <section className="civil-tools">
      <div className="civil-tools__header">
        <div className="civil-tools__heading">
          <div className="civil-tools__heading-icon">
            <Settings size={21} />
          </div>

          <div>
            <h2>Engineering Tools</h2>
            <p>
              Useful calculators for civil engineering problems.
            </p>
          </div>
        </div>

        <Link
          href="/user/explore/civil/tools"
          className="civil-tools__view-all"
        >
          View All Tools
          <ArrowUpRight size={16} />
        </Link>
      </div>

      <div className="civil-tools__grid">
        {tools.map((tool) => {
          const Icon = tool.icon;

          return (
            <Link
              href={`/user/explore/civil/tools/${tool.slug}`}
              className="civil-tools__card"
              key={tool.slug}
            >
              <div className={`civil-tools__card-icon ${tool.color}`}>
                <Icon size={23} strokeWidth={1.8} />
              </div>

              <div className="civil-tools__card-content">
                <h3>{tool.title}</h3>
                <p>{tool.description}</p>
              </div>

              <ArrowUpRight
                className="civil-tools__card-arrow"
                size={17}
              />
            </Link>
          );
        })}
      </div>
    </section>
  );
}
