
import Link from "next/link";
import type { ElementType } from "react";

import {
  ArrowUpRight,
  Calculator,
  CircuitBoard,
  Activity,
  Waves,
  Grid2X2,
  Search,
  Code2,
  Lightbulb,
  Palette,
  AudioWaveform,
  Binary,
  GitBranch,
  Workflow,
  RadioTower,
  Signal,
} from "lucide-react";

import {
  electronicsTools,
  electronicsToolCategories,
  type ElectronicsTool,
} from "../constants/tools";

import "./AllToolsSection.scss";

interface AllToolsSectionProps {
  tools?: ElectronicsTool[];
}

const toolIcons: Record<string, ElementType> = {
  calculator: Calculator,
  "circuit-board": CircuitBoard,
  activity: Activity,
  waves: Waves,
  binary: Binary,
  lightbulb: Lightbulb,
  palette: Palette,
  "audio-waveform": AudioWaveform,
  "git-branch": GitBranch,
  workflow: Workflow,
  "radio-tower": RadioTower,
  signal: Signal,
  "grid-2x2": Grid2X2,
};

export default function AllToolsSection({
  tools = electronicsTools,
}: AllToolsSectionProps) {
  const categories = electronicsToolCategories.filter(
    (category) => category.id !== "All Tools"
  );

  return (
    <section className="all-electronics-tools">
      {categories.map((category) => {
        const categoryTools = tools.filter(
          (tool) => tool.category === category.id
        );

        if (categoryTools.length === 0) return null;

        return (
          <div
            className="all-electronics-tools__category"
            key={category.id}
          >
            <div className="all-electronics-tools__heading">
              <div className="all-electronics-tools__heading-icon">
                {category.id === "Basic Circuit Analysis" && (
                  <CircuitBoard size={21} />
                )}

                {category.id === "Analog Electronics" && (
                  <AudioWaveform size={21} />
                )}

                {category.id === "Digital Electronics" && (
                  <Binary size={21} />
                )}

                {category.id === "Communication Systems" && (
                  <RadioTower size={21} />
                )}
              </div>

              <div className="all-electronics-tools__heading-content">
                <h2>{category.name}</h2>
                <p>{category.description}</p>
              </div>

              <span className="all-electronics-tools__category-count">
                {categoryTools.length} Tools
              </span>
            </div>

            <div className="all-electronics-tools__grid">
              {categoryTools.map((tool) => {
                const Icon = toolIcons[tool.icon] || Code2;

                return (
                  <article
                    className="electronics-tool-card"
                    key={tool.id}
                  >
                    <div className="electronics-tool-card__top">
                      <div className="electronics-tool-card__icon">
                        <Icon size={23} strokeWidth={1.9} />
                      </div>

                      <span
                        className={`electronics-tool-card__difficulty electronics-tool-card__difficulty--${tool.difficulty.toLowerCase()}`}
                      >
                        {tool.difficulty}
                      </span>
                    </div>

                    <div className="electronics-tool-card__content">
                      <h3>{tool.name}</h3>
                      <p>{tool.description}</p>
                    </div>

                    <div className="electronics-tool-card__footer">
                      <span>{tool.category}</span>

                      <Link
                        href={tool.route}
                        className="electronics-tool-card__link"
                      >
                        Open Tool
                        <ArrowUpRight size={15} />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        );
      })}

      {tools.length === 0 && (
        <div className="all-electronics-tools__empty">
          <div className="all-electronics-tools__empty-icon">
            <Search size={27} />
          </div>

          <h3>No tools found</h3>

          <p>
            We couldn't find any tools matching your search.
            Try another keyword or select a different category.
          </p>
        </div>
      )}
    </section>
  );
}
