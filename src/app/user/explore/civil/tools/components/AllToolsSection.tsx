import Link from "next/link";
import type { ElementType } from "react";
import { ArrowUpRight, Calculator, Ruler, Building2,HardHat, Mountain, Route,
  Droplets, Layers, Grid3X3, ChartNoAxesCombined, Search, Network,
  Activity, ShieldCheck, Code2, Settings, Compass, Scale, Waves,
  Construction, Map, Box,
} from "lucide-react";

import { civilTools, civilToolCategories, type CivilTool,} from "../constants/tools";
import "./AllToolsSection.scss";

interface AllToolsSectionProps {
  tools?: CivilTool[];
}

// ================= TOOL ICONS =================

const toolIcons: Record<string, ElementType> = {
  calculator: Calculator,
  ruler: Ruler,
  building: Building2,
  "building-2": Building2,
  "hard-hat": HardHat,
  mountain: Mountain,
  route: Route,
  droplets: Droplets,
  layers: Layers,
  "grid-3x3": Grid3X3,
  "chart-no-axes-combined": ChartNoAxesCombined,
  network: Network,
  activity: Activity,
  "shield-check": ShieldCheck,
  settings: Settings,
  compass: Compass,
  scale: Scale,
  waves: Waves,
  construction: Construction,
  map: Map,
  box: Box,
};

// ================= CATEGORY ICONS =================

const categoryIcons: Record<string, ElementType> = {
  "Structural Engineering": Building2,
  "Construction Management": HardHat,
  "Geotechnical Engineering": Mountain,
  "Transportation Engineering": Route,
  "Water Resources Engineering": Droplets,
  "Surveying": Compass,
  "Building Materials": Layers,
  "Environmental Engineering": Waves,
  "Quantity Surveying": Scale,
  "Civil Engineering": Building2,
  "Structural Analysis": Building2,
  "Fluid Mechanics": Droplets,
  "Hydraulics": Waves,
  "Others": Code2,
};

// ================= MAIN COMPONENT =================

export default function AllToolsSection({
  tools = civilTools,
}: AllToolsSectionProps) {
  const categories = civilToolCategories.filter(
    (category) => category.id !== "All Tools"
  );

  return (
    <section className="all-civil-tools">
      {categories.map((category) => {
        const categoryTools = tools.filter(
          (tool) => tool.category === category.id
        );

        if (categoryTools.length === 0) return null;

        const CategoryIcon =
          categoryIcons[category.id] || Building2;

        return (
          <div
            className="all-civil-tools__category"
            key={category.id}
          >
            <div className="all-civil-tools__heading">
              <div className="all-civil-tools__heading-icon">
                <CategoryIcon size={23} />
              </div>

              <div className="all-civil-tools__heading-content">
                <h2>{category.name}</h2>
                <p>{category.description}</p>
              </div>

              <span className="all-civil-tools__category-count">
                {categoryTools.length} Tools
              </span>
            </div>

            <div className="all-civil-tools__grid">
              {categoryTools.map((tool) => {
                const Icon = toolIcons[tool.icon] || Code2;

                return (
                  <article
                    className="civil-tool-card"
                    key={tool.id}
                  >
                    <div className="civil-tool-card__top">
                      <div className="civil-tool-card__icon">
                        <Icon size={25} strokeWidth={1.9} />
                      </div>

                      <span
                        className={`civil-tool-card__difficulty civil-tool-card__difficulty--${tool.difficulty.toLowerCase()}`}
                      >
                        {tool.difficulty}
                      </span>
                    </div>

                    <div className="civil-tool-card__content">
                      <h3>{tool.name}</h3>

                      <p>{tool.description}</p>
                    </div>

                    <div className="civil-tool-card__footer">
                      <span>{tool.category}</span>

                      <Link
                        href={tool.route}
                        className="civil-tool-card__link"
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
        <div className="all-civil-tools__empty">
          <div className="all-civil-tools__empty-icon">
            <Search size={30} />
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
