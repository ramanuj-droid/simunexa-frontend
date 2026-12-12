
"use client";

import Link from "next/link";
import {
  Palette,
  Zap,
  Timer,
  Waves,
  Activity,
  Radio,
  Volume2,
  Binary,
  ArrowLeftRight,
  Gauge,
  Signal,
  CircuitBoard,
  Settings,
  ArrowUpRight,
} from "lucide-react";

import "./ElectronicsTools.scss";

const tools = [
  {
    title: "Resistor Color Code Calculator",
    description: "Decode resistor values using color bands.",
    icon: Palette,
    color: "purple",
    slug: "resistor-color-code",
  },
  {
    title: "Ohm's Law Calculator",
    description: "Calculate voltage, current, and resistance.",
    icon: Zap,
    color: "orange",
    slug: "ohms-law",
  },
  {
    title: "RC Time Constant Calculator",
    description: "Calculate time constants for RC circuits.",
    icon: Timer,
    color: "blue",
    slug: "rc-time-constant",
  },
  {
    title: "LC Resonance Calculator",
    description: "Find resonant frequency in LC circuits.",
    icon: Waves,
    color: "green",
    slug: "lc-resonance",
  },
  {
    title: "Op-Amp Calculator",
    description: "Calculate gain for operational amplifier circuits.",
    icon: Activity,
    color: "pink",
    slug: "op-amp",
  },
  {
    title: "Frequency Calculator",
    description: "Calculate frequency, period, and cycle time.",
    icon: Radio,
    color: "indigo",
    slug: "frequency",
  },
  {
    title: "Wavelength Calculator",
    description: "Calculate wavelength using frequency and velocity.",
    icon: Signal,
    color: "cyan",
    slug: "wavelength",
  },
  {
    title: "Decibel Calculator",
    description: "Convert and calculate signal levels in decibels.",
    icon: Volume2,
    color: "yellow",
    slug: "decibel",
  },
  {
    title: "Logic Gate Truth Table",
    description: "Generate truth tables for digital logic gates.",
    icon: Binary,
    color: "blue",
    slug: "logic-gate-truth-table",
  },
  {
    title: "Binary Converter",
    description: "Convert binary, decimal, hexadecimal, and octal.",
    icon: ArrowLeftRight,
    color: "green",
    slug: "binary-converter",
  },
  {
    title: "Bandwidth Calculator",
    description: "Calculate bandwidth and signal data rates.",
    icon: Gauge,
    color: "orange",
    slug: "bandwidth",
  },
  {
    title: "Signal Sampling Calculator",
    description: "Explore sampling frequency and Nyquist rate.",
    icon: CircuitBoard,
    color: "purple",
    slug: "signal-sampling",
  },
];

export default function EceTools() {
  return (
    <section className="ece-tools">
      <div className="ece-tools__header">
        <div className="ece-tools__heading">
          <div className="ece-tools__heading-icon">
            <Settings size={21} />
          </div>

          <div>
            <h2>Engineering Tools</h2>
            <p>Useful calculators for electronics and communication engineering</p>
          </div>
        </div>

        <Link href="/user/explore/electronics/tools" className="ece-tools__view-all">
          View all tools
          <ArrowUpRight size={16} />
        </Link>
      </div>

      <div className="ece-tools__grid">
        {tools.map((tool) => {
          const Icon = tool.icon;

          return (
            <Link
              href={`/user/explore/electronics/tools/${tool.slug}`}
              className="ece-tools__card"
              key={tool.slug}
            >
              <div className={`ece-tools__card-icon ${tool.color}`}>
                <Icon size={23} strokeWidth={1.8} />
              </div>

              <div className="ece-tools__card-content">
                <h3>{tool.title}</h3>
                <p>{tool.description}</p>
              </div>

              <ArrowUpRight
                className="ece-tools__card-arrow"
                size={17}
              />
            </Link>
          );
        })}
      </div>
    </section>
  );
}
