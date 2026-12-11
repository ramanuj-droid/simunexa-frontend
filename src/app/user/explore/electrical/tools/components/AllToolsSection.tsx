
import Link from "next/link";
import {
  ArrowUpRight,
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
  Search,
  type LucideIcon,
} from "lucide-react";

import {
  electricalTools,
  electricalToolCategories,
  type ElectricalTool,
} from "../constants/tools";

import "./AllToolsSection.scss";

interface AllToolsSectionProps {
  tools?: ElectricalTool[];
}

const toolIcons: Record<string, LucideIcon> = {
  zap: Zap,
  activity: Activity,
  "battery-charging": BatteryCharging,
  gauge: Gauge,
  calculator: Calculator,
  waves: Waves,
  "circuit-board": CircuitBoard,
  radio: Radio,
  cable: Cable,
  power: Power,
  magnet: Magnet,
  "arrow-left-right": ArrowLeftRight,
};

const getCategoryIcon = (categoryId: string): LucideIcon => {
  const category = categoryId.toLowerCase();

  if (
    category.includes("circuit") ||
    category.includes("network")
  ) {
    return CircuitBoard;
  }

  if (
    category.includes("electronic") ||
    category.includes("semiconductor")
  ) {
    return Zap;
  }

  if (
    category.includes("machine") ||
    category.includes("transformer")
  ) {
    return Activity;
  }

  if (
    category.includes("power") ||
    category.includes("energy")
  ) {
    return Power;
  }

  if (
    category.includes("magnetic") ||
    category.includes("electromagnetic")
  ) {
    return Magnet;
  }

  if (
    category.includes("measurement") ||
    category.includes("unit")
  ) {
    return Gauge;
  }

  if (
    category.includes("battery") ||
    category.includes("storage")
  ) {
    return BatteryCharging;
  }

  return Zap;
};

export default function AllToolsSection({
  tools = electricalTools,
}: AllToolsSectionProps) {
  const categories = electricalToolCategories.filter(
    (category) => category.id !== "All Tools"
  );

  return (
    <section className="all-electrical-tools">
      {categories.map((category) => {
        const categoryTools = tools.filter(
          (tool) => tool.category === category.id
        );

        if (categoryTools.length === 0) return null;

        const CategoryIcon = getCategoryIcon(category.id);

        return (
          <div
            className="all-electrical-tools__category"
            key={category.id}
          >
            <div className="all-electrical-tools__heading">
              <div className="all-electrical-tools__heading-icon">
                <CategoryIcon size={23} />
              </div>

              <div className="all-electrical-tools__heading-content">
                <h2>{category.name}</h2>
                <p>{category.description}</p>
              </div>

              <span className="all-electrical-tools__category-count">
                {categoryTools.length} Tools
              </span>
            </div>

            <div className="all-electrical-tools__grid">
              {categoryTools.map((tool) => {
                const Icon = toolIcons[tool.icon] || Calculator;

                return (
                  <article
                    className="electrical-tool-card"
                    key={tool.id}
                  >
                    <div className="electrical-tool-card__top">
                      <div className="electrical-tool-card__icon">
                        <Icon size={25} strokeWidth={1.9} />
                      </div>

                      <span
                        className={`electrical-tool-card__difficulty electrical-tool-card__difficulty--${tool.difficulty.toLowerCase()}`}
                      >
                        {tool.difficulty}
                      </span>
                    </div>

                    <div className="electrical-tool-card__content">
                      <h3>{tool.name}</h3>
                      <p>{tool.description}</p>
                    </div>

                    <div className="electrical-tool-card__footer">
                      <span>{tool.category}</span>

                      <Link
                        href={tool.route}
                        className="electrical-tool-card__link"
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
        <div className="all-electrical-tools__empty">
          <div className="all-electrical-tools__empty-icon">
            <Search size={30} />
          </div>

          <h3>No electrical tools found</h3>

          <p>
            We couldn't find any electrical engineering tools
            matching your search. Try another keyword or
            select a different category.
          </p>
        </div>
      )}
    </section>
  );
}
