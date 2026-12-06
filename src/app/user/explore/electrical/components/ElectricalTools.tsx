
import Link from "next/link";
import {
  Zap,
  Activity,
  BatteryCharging,
  Gauge,
  Calculator,
  Waves,
  CircuitBoard,
  Radio,
  Cable,
  Power,
  Magnet,
  ArrowLeftRight,
  ArrowRight,
  Settings,
} from "lucide-react";

import "./ElectricalTools.scss";

const tools = [
  {
    title: "Ohm's Law Calculator",
    slug: "ohms-law-calculator",
    icon: Zap,
  },
  {
    title: "Power Calculator",
    slug: "power-calculator",
    icon: Activity,
  },
  {
    title: "Battery Capacity Calculator",
    slug: "battery-capacity-calculator",
    icon: BatteryCharging,
  },
  {
    title: "Electrical Energy Calculator",
    slug: "electrical-energy-calculator",
    icon: Gauge,
  },
  {
    title: "Resistance Calculator",
    slug: "resistance-calculator",
    icon: Calculator,
  },
  {
    title: "AC Circuit Calculator",
    slug: "ac-circuit-calculator",
    icon: Waves,
  },
  {
    title: "Series & Parallel Calculator",
    slug: "series-parallel-calculator",
    icon: CircuitBoard,
  },
  {
    title: "Transformer Calculator",
    slug: "transformer-calculator",
    icon: Radio,
  },
  {
    title: "Wire Size Calculator",
    slug: "wire-size-calculator",
    icon: Cable,
  },
  {
    title: "Power Factor Calculator",
    slug: "power-factor-calculator",
    icon: Power,
  },
  {
    title: "Magnetic Field Calculator",
    slug: "magnetic-field-calculator",
    icon: Magnet,
  },
  {
    title: "Electrical Unit Converter",
    slug: "electrical-unit-converter",
    icon: ArrowLeftRight,
  },
];

export default function ElectricalTools() {
  return (
    <section className="electrical-tools">
      <div className="electrical-tools__header">
        <div className="electrical-tools__heading">
          <div className="electrical-tools__heading-icon">
            <Settings size={19} strokeWidth={2.3} />
          </div>

          <div>
            <h2>Engineering Tools</h2>
            <p>
              Calculate, convert and analyze with electrical engineering tools.
            </p>
          </div>
        </div>

        <Link
          href="/user/explore/electrical/tools"
          className="electrical-tools__view-all"
        >
          View All
          <ArrowRight size={15} />
        </Link>
      </div>

      <div className="electrical-tools__grid">
        {tools.map((tool) => {
          const Icon = tool.icon;

          return (
            <Link
              href={`/user/explore/electrical/tools/${tool.slug}`}
              key={tool.slug}
              className="electrical-tools__card"
            >
              <div className="electrical-tools__card-icon">
                <Icon size={19} strokeWidth={2.1} />
              </div>

              <span className="electrical-tools__card-title">
                {tool.title}
              </span>

              <ArrowRight
                className="electrical-tools__card-arrow"
                size={15}
              />
            </Link>
          );
        })}
      </div>
    </section>
  );
}
