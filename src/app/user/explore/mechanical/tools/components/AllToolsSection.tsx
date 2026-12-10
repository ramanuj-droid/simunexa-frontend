import Link from "next/link";
import { ArrowUpRight, Sigma, Calculator, Repeat, Layers, MoveVertical, Gauge,
  Ruler,  Cog,
  Waves,
  Box,
  DraftingCompass,
  Thermometer,
  Search,
  Activity,
  Scale,
  Settings,
  ChartNoAxesCombined,
  Wind,
  FlaskConical,
  type LucideIcon,
} from "lucide-react";

import {
  mechanicalTools,
  mechanicalToolCategories,
  type MechanicalTool,
} from "../constants/tools";

import "./AllToolsSection.scss";

interface AllToolsSectionProps {
  tools?: MechanicalTool[];
}

const toolIcons: Record<string, LucideIcon> = {
  sigma: Sigma,
  calculator: Calculator,
  repeat: Repeat,
  layers: Layers,
  "move-vertical": MoveVertical,
  gauge: Gauge,
  ruler: Ruler,
  cog: Cog,
  waves: Waves,
  box: Box,
  "drafting-compass": DraftingCompass,
  thermometer: Thermometer,
  activity: Activity,
  scale: Scale,
  settings: Settings,
  "chart-no-axes-combined": ChartNoAxesCombined,
  wind: Wind,
  "flask-conical": FlaskConical,
};

const getCategoryIcon = (categoryId: string): LucideIcon => {
  const category = categoryId.toLowerCase();

  if (
    category.includes("strength") ||
    category.includes("mechanics")
  ) {
    return Sigma;
  }

  if (
    category.includes("thermal") ||
    category.includes("thermodynamic") ||
    category.includes("heat")
  ) {
    return Thermometer;
  }

  if (
    category.includes("fluid") ||
    category.includes("hydraulic")
  ) {
    return Waves;
  }

  if (
    category.includes("machine") ||
    category.includes("design")
  ) {
    return Cog;
  }

  if (
    category.includes("measurement") ||
    category.includes("unit")
  ) {
    return Ruler;
  }

  if (
    category.includes("material") ||
    category.includes("property")
  ) {
    return Layers;
  }

  return Calculator;
};

export default function AllToolsSection({
  tools = mechanicalTools,
}: AllToolsSectionProps) {
  const categories = mechanicalToolCategories.filter(
    (category) => category.id !== "All Tools"
  );

  return (
    <section className="all-mechanical-tools">
      {categories.map((category) => {
        const categoryTools = tools.filter(
          (tool) => tool.category === category.id
        );

        if (categoryTools.length === 0) return null;

        const CategoryIcon = getCategoryIcon(category.id);

        return (
          <div
            className="all-mechanical-tools__category"
            key={category.id}
          >
            <div className="all-mechanical-tools__heading">
              <div className="all-mechanical-tools__heading-icon">
                <CategoryIcon size={23} />
              </div>

              <div className="all-mechanical-tools__heading-content">
                <h2>{category.name}</h2>
                <p>{category.description}</p>
              </div>

              <span className="all-mechanical-tools__category-count">
                {categoryTools.length} Tools
              </span>
            </div>

            <div className="all-mechanical-tools__grid">
              {categoryTools.map((tool) => {
                const Icon = toolIcons[tool.icon] || Calculator;

                return (
                  <article
                    className="mechanical-tool-card"
                    key={tool.id}
                  >
                    <div className="mechanical-tool-card__top">
                      <div className="mechanical-tool-card__icon">
                        <Icon size={25} strokeWidth={1.9} />
                      </div>

                      <span
                        className={`mechanical-tool-card__difficulty mechanical-tool-card__difficulty--${tool.difficulty.toLowerCase()}`}
                      >
                        {tool.difficulty}
                      </span>
                    </div>

                    <div className="mechanical-tool-card__content">
                      <h3>{tool.name}</h3>
                      <p>{tool.description}</p>
                    </div>

                    <div className="mechanical-tool-card__footer">
                      <span>{tool.category}</span>

                      <Link
                        href={tool.route}
                        className="mechanical-tool-card__link"
                      >
                        Open Tool
                        <ArrowUpRight size={16} />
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
        <div className="all-mechanical-tools__empty">
          <div className="all-mechanical-tools__empty-icon">
            <Search size={30} />
          </div>

          <h3>No engineering tools found</h3>

          <p>
            We couldn't find any mechanical engineering tools
            matching your search. Try another keyword or
            select a different category.
          </p>
        </div>
      )}
    </section>
  );
}
