
import Link from "next/link";
import {
  Sigma,
  Thermometer,
  ArrowLeftRight,
  Layers,
  MoveVertical,
  Gauge,
  Ruler,
  Calculator,
  CircleDot,
  Waves,
  Box,
  DraftingCompass,
  ArrowRight,
  Cog,
} from "lucide-react";

import "./MechanicalTools.scss";

const tools = [
  {
    title: "Stress & Strain Calculator",
    slug: "stress-strain-calculator",
    icon: Sigma,
  },
  {
    title: "Thermodynamics Calculator",
    slug: "thermodynamics-calculator",
    icon: Thermometer,
  },
  {
    title: "Unit Converter",
    slug: "unit-converter",
    icon: ArrowLeftRight,
  },
  {
    title: "Material Property Reference",
    slug: "material-property-reference",
    icon: Layers,
  },
  {
    title: "Beam Deflection Calculator",
    slug: "beam-deflection-calculator",
    icon: MoveVertical,
  },
  {
    title: "Fluid Mechanics Calculator",
    slug: "fluid-mechanics-calculator",
    icon: Gauge,
  },
  {
    title: "Engineering Measurement",
    slug: "engineering-measurement",
    icon: Ruler,
  },
  {
    title: "Power & Efficiency Calculator",
    slug: "power-efficiency-calculator",
    icon: Calculator,
  },
  {
    title: "Gear Ratio Calculator",
    slug: "gear-ratio-calculator",
    icon: Cog,
  },
  {
    title: "Heat Transfer Calculator",
    slug: "heat-transfer-calculator",
    icon: Waves,
  },
  {
    title: "Volume & Mass Calculator",
    slug: "volume-mass-calculator",
    icon: Box,
  },
  {
    title: "Engineering Drawing Helper",
    slug: "engineering-drawing-helper",
    icon: DraftingCompass,
  },
];

export default function MechanicalTools() {
  return (
    <section className="mechanical-tools">
      <div className="mechanical-tools__header">
        <div className="mechanical-tools__heading">
          <div className="mechanical-tools__heading-icon">
            <Cog size={19} strokeWidth={2.3} />
          </div>

          <div>
            <h2>Engineering Tools</h2>
            <p>
              Calculate, convert and analyze with engineering tools.
            </p>
          </div>
        </div>

        <Link
          href="/user/explore/mechanical/tools"
          className="mechanical-tools__view-all"
        >
          View All
          <ArrowRight size={15} />
        </Link>
      </div>

      <div className="mechanical-tools__grid">
        {tools.map((tool) => {
          const Icon = tool.icon;

          return (
            <Link
              href={`/user/explore/mechanical/tools/${tool.slug}`}
              key={tool.slug}
              className="mechanical-tools__card"
            >
              <div className="mechanical-tools__card-icon">
                <Icon size={19} strokeWidth={2.1} />
              </div>

              <span className="mechanical-tools__card-title">
                {tool.title}
              </span>

              <ArrowRight
                className="mechanical-tools__card-arrow"
                size={15}
              />
            </Link>
          );
        })}
      </div>
    </section>
  );
}
